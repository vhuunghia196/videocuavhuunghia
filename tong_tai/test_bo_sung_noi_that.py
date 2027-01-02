import os
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = """TÊN: Kiểm tra đội hình và tư thế
VAI: Nam = tong_tai; Lan = nu_tong_tai
CẢNH: phòng tổng tài
CÓ: Nam; Lan
Nam (đứng): Chúng ta cần nói chuyện.
Lan (đứng): Tôi đang nghe đây.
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
      const nam = first.P.Nam, lan = first.P.Lan;
      if (nam.cu.includes("ngồi") || lan.cu.includes("ngồi"))
        throw new Error("Bộ dựng tự ý ép nhân vật ngồi");
      if (!nam.cu.includes("đứng") || !lan.cu.includes("đứng"))
        throw new Error("Mất tư thế đứng từ kịch bản");
      if (Math.abs(nam.x - lan.x) < 250 * (first.cs || .84))
        throw new Error("Hai nhân vật còn quá sát/đè lên nhau");
      if (tl.__sanKhauBoSung?.forcedSeated !== 0)
        throw new Error("Bộ bổ sung vẫn ép tư thế ngồi");
      const cv = document.createElement("canvas"); cv.width = 800; cv.height = 900;
      const cx = cv.getContext("2d");
      nguoi(cx, "tong_tai", {x:250,y:800,s:1,t:0,di:13,chan:[90,-90]});
      const data = cx.getImageData(0,0,cv.width,cv.height).data;
      let pixels=0; for(let i=3;i<data.length;i+=4) if(data[i]) pixels++;
      if (pixels < 10000) throw new Error("Nhân vật không được vẽ đầy đủ sau hiệu chỉnh chân");
      return {posesPreserved:true, spacing:Math.abs(nam.x-lan.x), addon:tl.__sanKhauBoSung, renderedPixels:pixels};
    }""", SCRIPT)
    if errors:
        raise RuntimeError("Lỗi JavaScript: " + "; ".join(errors))
    print("OK: tư thế kịch bản được giữ, đội hình có khoảng cách, chân bước được giới hạn:", result)
    browser.close()
