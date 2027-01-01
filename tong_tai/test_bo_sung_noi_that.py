import os
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = """TÊN: Kiểm tra ghế bổ sung
VAI: Nam = tong_tai; Lan = nu_tong_tai
CẢNH: phòng tổng tài
CÓ: Nam; Lan
Nam: Chúng ta cần nói chuyện.
Lan: Tôi đang nghe đây.
"""

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1080, "height": 1920})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto("file://" + os.path.join(HERE, "may_bo_sung.html"))
    result = page.evaluate("""async script => {
      const kb = doc(script);
      const tl = dung(kb, [3.2, 3.2]);
      await nap(kb);
      const first = tl.cu.find(s => s.P && s.P.Nam && s.P.Lan);
      if (!first) throw new Error("Không tạo được cảnh có hai nhân vật");
      const actors = [first.P.Nam, first.P.Lan];
      for (const p of actors) {
        if (!p.cu.includes("ngồi")) throw new Error("Timeline chưa áp tư thế ngồi: " + JSON.stringify(p));
        if (p.anGhe !== 0) throw new Error("Ghế bổ sung chưa được bật tại chân nhân vật: " + JSON.stringify(p));
      }
      if (!tl.__sanKhauBoSung || tl.__sanKhauBoSung.actorsAnchored < 2)
        throw new Error("Bộ điều phối bổ sung chưa can thiệp timeline: " + JSON.stringify(tl.__sanKhauBoSung));
      // Kiểm tra hình học ngồi thật trên canvas sạch, không chỉ metadata timeline.
      const cv = document.createElement("canvas"); cv.width = 420; cv.height = 600;
      const cx = cv.getContext("2d");
      nguoi(cx, "tong_tai", { x: 210, y: 520, s: 1, t: 0, ngoi: 1, anGhe: 0 });
      const seated = cx.getImageData(0, 0, cv.width, cv.height).data;
      cx.clearRect(0, 0, cv.width, cv.height);
      nguoi(cx, "tong_tai", { x: 210, y: 520, s: 1, t: 0, ngoi: 0 });
      const standing = cx.getImageData(0, 0, cv.width, cv.height).data;
      let diff = 0;
      for (let i = 0; i < seated.length; i += 4)
        if (seated[i] !== standing[i] || seated[i+1] !== standing[i+1] || seated[i+2] !== standing[i+2]) diff++;
      if (diff < 100) throw new Error("Tư thế ngồi không tạo hình học khác tư thế đứng: " + diff);
      return { scene: first.nen, seatedActors: actors.length, chairsDrawnAtActorFeet: actors.every(p => p.anGhe === 0), changedPixels: diff, addon: tl.__sanKhauBoSung };
    }""", SCRIPT)
    if errors:
        raise RuntimeError("Lỗi JavaScript: " + "; ".join(errors))
    print("OK: bộ bổ sung gắn ghế tại vị trí nhân vật và vẽ tư thế ngồi thực tế:", result)
    browser.close()
