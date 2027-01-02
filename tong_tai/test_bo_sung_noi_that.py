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
Nam (nắm): Tôi nắm chặt chiếc chìa khóa.
Nam (đi bộ): Tôi đi bộ tới cửa.
"""
SCRIPT_SIT_LIE = """TÊN: Kiểm tra ngồi và nằm
VAI: Nam = tong_tai; Lan = nu_tong_tai
CẢNH: phòng tổng tài
CÓ: Nam; Lan
Nam (ngồi): Anh ngồi xuống ghế.
Lan (nằm): Cô ấy nằm nghỉ.
"""
SCRIPT_NARRATION = """TÊN: Kiểm tra cầm vật thể trong lời kể
KIỂU: một người kể
VAI: Nam = tong_tai
CẢNH: phòng tổng tài
KỂ: Nam cầm điện thoại lên xem. Nam đặt điện thoại xuống bàn.
"""

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=1)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto("file://" + os.path.join(HERE, "may_bo_sung.html"))
    temp = Path(os.environ.get("RUNNER_TEMP", "."))

    standing = page.evaluate("""async script => {
      const kb=doc(script), tl=dung(kb,[2.2,2.2,2.2,2.2,2.2,2.2]);
      await nap(kb);
      const both=tl.cu.find(s=>s.P?.Nam?.cu?.includes("đứng")&&s.P?.Lan?.cu?.includes("đứng"));
      if(!both) throw new Error("Không giữ được tư thế đứng của cả hai nhân vật");
      if(tl.cu.some(s=>Object.values(s.P||{}).some(p=>p.cu?.includes("ngồi"))))
        throw new Error("Bộ dựng tự ý ép nhân vật ngồi");
      const grasp=tl.cu.find(s=>s.P?.Nam?.cu?.includes("cầm"));
      const place=tl.cu.find(s=>s.P?.Nam?.cu?.includes("đặt"));
      const grip=tl.cu.find(s=>s.P?.Nam?.cu?.includes("nắm"));
      const walk=tl.cu.find(s=>s.P?.Nam?.cu?.includes("đi bộ"));
      if(!grasp||!place||!grip||!walk) throw new Error("Thiếu tư thế cầm, nắm, đặt hoặc đi bộ");
      const t=grasp.t0+(grasp.t1-grasp.t0)*.55; ve(t,0);
      return {standing:true,grasp:true,place:true,grip:true,walk:true,frameTime:t,addon:tl.__sanKhauBoSung};
    }""", SCRIPT)
    grasp_png = page.locator("#c").screenshot(path=str(temp/"renderer-grasp.png"))
    if len(grasp_png) < 20000: raise RuntimeError("Ảnh render động tác cầm quá nhỏ")

    lying = page.evaluate("""async script => {
      const kb=doc(script), tl=dung(kb,[2.2,2.2]);
      await nap(kb);
      const seated=tl.cu.find(s=>s.P?.Nam?.cu?.includes("ngồi"));
      const rest=tl.cu.find(s=>s.P?.Lan?.nam || s.P?.Lan?.cu?.includes("nằm"));
      if(!seated||!rest) throw new Error("Thiếu tư thế ngồi hoặc nằm");
      if(!rest.P.Lan || !(rest.P.Lan.nam || rest.P.Lan.cu?.includes("nằm"))) throw new Error("Lan không được đánh dấu tư thế nằm trong timeline");
      const t=rest.t0+(rest.t1-rest.t0)*.55;
      const original=window.nguoi; let lanDraws=0;
      window.nguoi=function(g,ten,p){if(ten===rest.P.Lan.ma)lanDraws++;return original(g,ten,p);};
      ve(t,0);
      const q0=quay(rest,t), actor=rest.P.Lan;
      const screenX=(W/2)+(actor.x-q0.cx)*q0.z;
      const screenY=(H/2)+(actor.y-q0.cy)*q0.z;
      if(screenX<0||screenX>W||screenY<0||screenY>H)
        throw new Error("Tâm nhân vật Lan nằm ngoài khung dọc: "+screenX+","+screenY);
      ve(t,1);
      const q1=quay(rest,t), screenX1=(W/2)+(actor.x-q1.cx)*q1.z;
      const screenY1=(H/2)+(actor.y-q1.cy)*q1.z;
      if(screenX1<0||screenX1>W||screenY1<0||screenY1>H)
        throw new Error("Tâm nhân vật Lan nằm ngoài khung ngang: "+screenX1+","+screenY1);
      if(lanDraws<2) throw new Error("Renderer không gọi hàm vẽ Lan ở đủ hai tỷ lệ");
      window.nguoi=original;
      return {sitting:true,lying:true,frameTime:t,frames:[
        {label:"portrait",width:1080,height:1920,screenX,screenY,zoom:q0.z,drawCalls:1},
        {label:"landscape",width:1920,height:1080,screenX:screenX1,screenY:screenY1,zoom:q1.z,drawCalls:2}
      ]};
    }""", SCRIPT_SIT_LIE)
    for label, landscape, expected_size in (("portrait", 0, (1080, 1920)), ("landscape", 1, (1920, 1080))):
        page.evaluate("(args) => ve(args[0], args[1])", [lying["frameTime"], landscape])
        actual_size = tuple(page.locator("#c").evaluate("(c) => [c.width, c.height]"))
        if actual_size != expected_size:
            raise RuntimeError(f"Canvas {label} sai kích thước: {actual_size}, cần {expected_size}")
        image = page.locator("#c").screenshot(path=str(temp/f"renderer-lying-{label}.png"))
        if len(image) < 20000: raise RuntimeError(f"Ảnh tư thế nằm {label} quá nhỏ")

    carried = page.evaluate("""async script => {
      const kb=doc(script),tl=dung(kb,[2.0,2.0]);
      await nap(kb);
      const action=tl.cu.find(s=>s.P?.Nam?.camDo?.hinh);
      if(!action)throw new Error("Lời kể chưa gắn điện thoại vào tay nhân vật");
      const placed=tl.cu.find(s=>s.P?.Nam?.cu?.includes("đặt"));
      if(!placed||placed.P.Nam.camDo)throw new Error("Đồ vật không được thả khỏi tay sau động tác đặt xuống");
      const t=action.t0+(action.t1-action.t0)*.55;ve(t,0);
      return {objectAttached:true,objectReleased:true,frameTime:t};
    }""", SCRIPT_NARRATION)
    carry_png = page.locator("#c").screenshot(path=str(temp/"renderer-carry-object.png"))
    if len(carry_png) < 20000: raise RuntimeError("Ảnh render cầm điện thoại quá nhỏ")

    leg = page.evaluate("""() => {
      const cv=document.createElement("canvas");cv.width=800;cv.height=900;
      const cx=cv.getContext("2d");
      nguoi(cx,"tong_tai",{x:250,y:800,s:1,t:0,di:13,chan:[28,-28]});
      const d=cx.getImageData(0,0,cv.width,cv.height).data;
      let pixels=0;for(let i=3;i<d.length;i+=4)if(d[i])pixels++;
      if(pixels<10000)throw new Error("Nhân vật không được vẽ đầy đủ sau hiệu chỉnh chân");
      return pixels;
    }""")
    if errors: raise RuntimeError("Lỗi JavaScript: "+"; ".join(errors))
    print("OK: đứng, ngồi, nằm dọc/ngang, cầm, đặt, nắm, đi bộ và kiểm tra chân:", {
        "standing":standing,"lying":lying,"object":carried,"legPixels":leg,
        "graspPngBytes":len(grasp_png)})
    browser.close()
