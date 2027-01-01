# Kiểm tra trực tiếp canvas của bộ dựng MP4, không chỉ kiểm tra timeline.
import os
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = """TÊN: Kiểm tra tư thế ngồi
CẢNH: phòng tổng tài | Nam
Nam: Tôi muốn trao đổi chuyện này.
"""

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1080, "height": 1920})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto("file://" + os.path.join(HERE, "may.html"))
    result = page.evaluate("""async script => {
      const kb = doc(script);
      const tl = dung(kb, [3.2]);
      await nap(kb);
      const first = tl.cu.find(s => s.P && s.P.Nam);
      if (!first) throw new Error("Không tạo được cảnh có nhân vật Nam");
      const pose = first.P.Nam.cu.slice();
      if (!pose.includes("ngồi")) throw new Error("Thoại trong phòng tổng tài không được chuyển sang tư thế ngồi: " + JSON.stringify(pose));
      if (first.P.Nam.x !== 220 || !first.P.Nam.anGhe) throw new Error("Nhân vật ngồi không khớp sofa trong ảnh phòng tổng tài: " + JSON.stringify({x:first.P.Nam.x, anGhe:first.P.Nam.anGhe}));
      // Vẽ nhân vật trên canvas sạch riêng để tránh ảnh nền bên ngoài làm taint canvas chính.
      const cv = document.createElement("canvas"); cv.width = 420; cv.height = 600;
      const cx = cv.getContext("2d");
      nguoi(cx, "chutich", { x: 210, y: 520, s: 1, t: 0, ngoi: 1 });
      const seated = cx.getImageData(0, 0, cv.width, cv.height).data;
      cx.clearRect(0, 0, cv.width, cv.height);
      nguoi(cx, "chutich", { x: 210, y: 520, s: 1, t: 0, ngoi: 0 });
      const standing = cx.getImageData(0, 0, cv.width, cv.height).data;
      let diff = 0;
      for (let i = 0; i < seated.length; i += 4) {
        if (seated[i] !== standing[i] || seated[i+1] !== standing[i+1] || seated[i+2] !== standing[i+2]) diff++;
      }
      if (diff < 100) throw new Error("Bộ vẽ nhân vật không thay đổi hình học giữa ngồi và đứng (pixel khác: " + diff + ")");
      return { pose, changedPixels: diff, scene: first.nen, x: first.P.Nam.x, anGhe: first.P.Nam.anGhe };
    }""", SCRIPT)
    pair = page.evaluate("""script => {
      const kb = doc(script);
      const tl = dung(kb, [3.2, 3.2]);
      const first = tl.cu.find(s => s.P && s.P.Nam && s.P.Lan);
      if (!first) throw new Error("Không tạo được cảnh có hai nhân vật");
      return {
        nam: { pose: first.P.Nam.cu.slice(), x: first.P.Nam.x, anGhe: first.P.Nam.anGhe },
        lan: { pose: first.P.Lan.cu.slice(), x: first.P.Lan.x, anGhe: first.P.Lan.anGhe }
      };
    }""", """VAI: Nam = tong_tai; Lan = nu_tong_tai
CẢNH: phòng tổng tài
CÓ: Nam; Lan
Nam: Chúng ta cần nói chuyện.
Lan: Tôi đang nghe đây.
""")
    for ten, x in (("nam", 220), ("lan", 2200)):
        if "ngồi" not in pair[ten]["pose"] or pair[ten]["x"] != x or not pair[ten]["anGhe"]:
            raise RuntimeError("Nhân vật " + ten + " chưa khớp sofa nền: " + str(pair))

    narrator = page.evaluate("""script => {
      const kb = doc(script);
      if (kb.kieu !== "ke") throw new Error("Kịch bản kiểm tra không vào chế độ một người kể");
      const tl = dung(kb, [3.2]);
      const first = tl.cu.find(s => s.P && s.P.Nam);
      if (!first) throw new Error("Chế độ một người kể không tạo được nhân vật Nam");
      return { pose: first.P.Nam.cu.slice(), scene: first.nen, x: first.P.Nam.x, anGhe: first.P.Nam.anGhe };
    }""", """KIỂU: một người kể
VAI: Nam = tong_tai
CẢNH: phòng tổng tài
CÓ: Nam
KỂ: Nam nhìn ra cửa kính, suy nghĩ về chuyện vừa xảy ra.
""")
    if "ngồi" not in narrator["pose"]:
        raise RuntimeError("Chế độ một người kể vẫn để nhân vật đứng trong phòng có chỗ ngồi: " + str(narrator))
    if narrator["x"] != 220 or not narrator["anGhe"]:
        raise RuntimeError("Nhân vật kể chuyện chưa được đặt vào sofa nền: " + str(narrator))
    browser.close()
    if errors:
        raise RuntimeError("Lỗi JavaScript trong trình duyệt: " + "; ".join(errors))
    print("OK: MP4 renderer vẽ tư thế ngồi khác tư thế đứng:", result)
