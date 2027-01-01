/* Bộ bổ sung sân khấu: chỉ can thiệp timeline sau khi bộ dựng gốc phân tích xong.
   Không sửa thuật toán dựng cũ, không dùng tọa độ ghế đoán từ ảnh nền.
   Ghế được vẽ ngay dưới nhân vật tại đúng tọa độ chân của nhân vật. */
(() => {
  'use strict';
  if (window.__SAN_KHAU_BO_SUNG__) return;
  const dungGoc = window.dung;
  if (typeof dungGoc !== 'function') throw new Error('Không tìm thấy bộ dựng timeline gốc: dung()');
  const CAN_NGOI = new Set([
    'phong_tong_tai','biet_thu_trong','phong_hop','phong_benh_vip',
    'quan_ca_phe','phong_co_dau','khue_phong','sanh_tiec','hieu_thuoc_nam',
    'cu/van_phong_trong','cu/ky_tuc_xa','cu/phong_tro_dai','cu/phong_tro_dai_dem',
    'cu/lop_hoc','cu/thu_vien','cu/bep_nha','cu/bep_quan','cu/quan_an_dai',
    'cu/quan_tra_sua','cu/ngan_hang','cu/xom_tro'
  ]);
  const TU_THE = new Set(['ngồi','đứng','nằm','quỳ']);
  function canNgoi(p) {
    if (!p || p.nam || !Array.isArray(p.cu)) return false;
    return !p.cu.some(x => TU_THE.has(x)) || p.cu.includes('ngồi');
  }
  function suaTimeline(tl) {
    let daSua = 0;
    for (const shot of (tl?.cu || [])) {
      if (!CAN_NGOI.has(shot.nen) || !shot.P) continue;
      for (const p of Object.values(shot.P)) {
        if (!p || p.nam) continue;
        if (canNgoi(p)) {
          if (!p.cu.includes('ngồi')) p.cu = [...p.cu, 'ngồi'];
          // Không dùng NGOI_DIEM cũ: các tọa độ đó nằm ngoài vùng nhân vật của nền.
          // Ghế bổ sung được vẽ ngay tại chân nhân vật, tránh phụ thuộc nội thất trong ảnh.
          p.anGhe = 0;
          daSua++;
        }
      }
    }
    tl.__sanKhauBoSung = { version: 1, shots: tl.cu?.length || 0, actorsAnchored: daSua };
    return tl;
  }
  window.dung = function (...args) {
    return suaTimeline(dungGoc.apply(this, args));
  };
  window.__SAN_KHAU_BO_SUNG__ = { version: 1, suaTimeline, canNgoi };
})();
