import os
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = """TÊN: Kiểm tra tư thế và hành động thường ngày
VAI: Nam = tong_tai; Lan = nu_tong_tai
CẢNH: phòng tổng tài
CÓ: Nam; Lan
Nam (đứng): Chúng ta cần nói chuyện.
Lan (đứng): Tôi đang nghe đây.
Nam (cầm): Tôi sẽ kiểm tra chiếc điện thoại.
Nam (đặt): Tôi đặt điện thoại xuống bàn.
"""
SCRIPT_SIT_LIE = """TÊN: Kiểm tra ngồi và nằm
VAI: Nam = tong_tai; Lan = nu_tong_tai
CẢNH: phòng tổng tài
CÓ: Nam; Lan
Nam (ngồi): Anh ngồi xuống ghế.
Lan (nằm): Cô ấy nằm nghỉ.
"""

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=1)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto("file://" + os.path.join(HERE, "may_bo_sung.html"))

    result = page.evaluate("""async ([script, sitLie]) => {
      const kb = doc(script);
      const tl = dung(kb, [2.2, 2.2, 2.2, 2.2]);
      await nap(kb);
      const bothStanding = tl.cu.find(s => s.P?.Nam?.cu?.includes("đứng") && s.P?.Lan?.cu?.includes("đứng"));
      if (!bothStanding) throw new Error("Không giữ được tư thế đứng của cả hai nhân vật");
      if (tl.cu.some(s => Object.values(s.P || {}).some(p => p.cu?.includes("ngồi") && !p.cu.includes("đứng"))))
        throw new Error("Bộ dựng tự ý ép nhân vật ngồi");
      const grasp = tl.cu.find(s => s.P?.Nam?.cu?.includes("cầm"));
      const place = tl.cu.find(s => s.P?.Nam?.cu?.includes("đặt"));
      if (!grasp || !place) throw new Error("Thiếu tư thế cầm/nắm hoặc đặt đồ vật");
      ve(grasp.t0 + (grasp.t1-grasp.t0)*0.55, 0);
      const graspPng = await new Promise(resolve => document.getElementById("c").toBlob(resolve,"image/png"));
      if (!graspPng || graspPng.size < 20000) throw new Error("Khung hành động cầm không được render đầy đủ");

      const kb2 = doc(sitLie);
      const tl2 = dung(kb2, [2.2,2.2]);
      await nap(kb2);
      const seated = tl2.cu.find(s => s.P?.Nam?.cu?.includes("ngồi"));
      const lying = tl2.cu.find(s => s.P?.Lan?.nam || s.P?.Lan?.cu?.includes("nằm"));
      if (!seated || !lying) throw new Error("Thiếu tư thế ngồi hoặc nằm");
      ve(lying.t0 + (lying.t1-lying.t0)*0.55,0);
      const liePng = await new Promise(resolve => document.getElementById("c").toBlob(resolve,"image/png"));
      if (!liePng || liePng.size < 20000) throw new Error("Tư thế nằm không render");

      const cv = document.createElement("canvas"); cv.width=800; cv.height=900;
      const cx=cv.getContext("2d");
      nguoi(cx,"tong_tai",{x:250,y:800,s:1,t:0,di:13,chan:[90,-90]});
      const data=cx.getImageData(0,0,cv.width,cv.height).data;
      let pixels=0; for(let i=3;i<data.length;i+=4) if(data[i]) pixels++;
      if(pixels<10000) throw new Error("Nhân vật không được vẽ đầy đủ sau hiệu chỉnh chân");
      return {standing:true,grasp:true,place:true,sitting:true,lying:true,graspBytes:graspPng.size,lyingBytes:liePng.size,renderedPixels:pixels,addon:tl.__sanKhauBoSung};
    }""", [SCRIPT, SCRIPT_SIT_LIE])
    if errors:
        raise RuntimeError("Lỗi JavaScript: " + "; ".join(errors))
    temp = Path(os.environ.get("RUNNER_TEMP", "."))\n    page.locator("#c").screenshot(path=str(temp / "renderer-lying.png"))\n    page.evaluate("ve(1.0,0)")\n    page.locator("#c").screenshot(path=str(temp / "renderer-grasp.png"))
    print("OK: tư thế đứng/ngồi/nằm, cầm/đặt đồ vật và khung hình render:", result)
    browser.close()
