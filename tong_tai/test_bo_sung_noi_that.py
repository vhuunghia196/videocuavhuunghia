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
      const canvas = document.getElementById("c");
      const graspPixels = canvas.getContext("2d").getImageData(0,0,canvas.width,canvas.height).data;
      let visible = 0; for(let i=3;i<graspPixels.length;i+=4) if(graspPixels[i]) visible++;
      if (visible < 100000) throw new Error("Khung hành động cầm không được render đầy đủ");

      const kb2 = doc(sitLie);
      const tl2 = dung(kb2, [2.2,2.2]);
      await nap(kb2);
      const seated = tl2.cu.find(s => s.P?.Nam?.cu?.includes("ngồi"));
      const lying = tl2.cu.find(s => s.P?.Lan?.nam || s.P?.Lan?.cu?.includes("nằm"));
      if (!seated || !lying) throw new Error("Thiếu tư thế ngồi hoặc nằm");
      ve(lying.t0 + (lying.t1-lying.t0)*0.55,0);
      const liePixels = canvas.getContext("2d").getImageData(0,0,canvas.width,canvas.height).data;
      let lieVisible=0; for(let i=3;i<liePixels.length;i+=4) if(liePixels[i]) lieVisible++;
      if(lieVisible<100000) throw new Error("Tư thế nằm không render");

      const cv = document.createElement("canvas"); cv.width=800; cv.height=900;
      const cx=cv.getContext("2d");
      nguoi(cx,"tong_tai",{x:250,y:800,s:1,t:0,di:13,chan:[90,-90]});
      const data=cx.getImageData(0,0,cv.width,cv.height).data;
      let pixels=0; for(let i=3;i<data.length;i+=4) if(data[i]) pixels++;
      if(pixels<10000) throw new Error("Nhân vật không được vẽ đầy đủ sau hiệu chỉnh chân");
      return {standing:true,grasp:true,place:true,sitting:true,lying:true,graspPixels:visible,lyingPixels:lieVisible,renderedPixels:pixels,addon:tl.__sanKhauBoSung};
    }""", [SCRIPT, SCRIPT_SIT_LIE])
    if errors:
        raise RuntimeError("Lỗi JavaScript: " + "; ".join(errors))
    Path(os.environ.get("RUNNER_TEMP", ".")).joinpath("renderer-actions-test.png").write_bytes(page.locator("#c").screenshot())
    print("OK: tư thế đứng/ngồi/nằm, cầm/đặt đồ vật và khung hình render:", result)
    browser.close()
