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
      ve(first.t0 + .7, 0);
      const seated = G.getImageData(0, 0, C.width, C.height).data;
      first.P.Nam.cu = ["đứng"];
      ve(first.t0 + .7, 0);
      const standing = G.getImageData(0, 0, C.width, C.height).data;
      let diff = 0;
      for (let i = 0; i < seated.length; i += 4) {
        if (seated[i] !== standing[i] || seated[i+1] !== standing[i+1] || seated[i+2] !== standing[i+2]) diff++;
      }
      if (diff < 100) throw new Error("Canvas không thay đổi khi đổi từ ngồi sang đứng; tư thế chưa được vẽ thực tế (pixel khác: " + diff + ")");
      return { pose, changedPixels: diff, scene: first.nen };
    }""", SCRIPT)
    browser.close()
    if errors:
        raise RuntimeError("Lỗi JavaScript trong trình duyệt: " + "; ".join(errors))
    print("OK: MP4 renderer vẽ tư thế ngồi khác tư thế đứng:", result)
