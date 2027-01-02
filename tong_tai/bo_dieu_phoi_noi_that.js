/* Bộ hiệu chỉnh sân khấu bổ sung.
   Không ép nhân vật ngồi. Giữ nguyên tư thế do kịch bản chỉ định,
   giãn đội hình theo vùng sàn và giới hạn biên độ chân khi bước. */
(() => {
  'use strict';
  if (window.__SAN_KHAU_BO_SUNG__?.version >= 2) return;
  const dungGoc = window.dung;
  const nguoiGoc = window.nguoi;
  if (typeof dungGoc !== 'function' || typeof nguoiGoc !== 'function')
    throw new Error('Thiếu hàm dựng gốc dung()/nguoi()');

  const VUNG = {
    phong_tong_tai:[620,1800], biet_thu_trong:[660,1760], cong_biet_thu_mua:[640,1780],
    phong_hop:[620,1780], le_duong:[780,1640], sanh_tiec:[720,1700],
    phong_co_dau:[640,1780], cua_khach_san:[730,1690], phong_benh_vip:[1090,1690],
    quan_ca_phe:[640,1780], ham_xe:[640,1780], nha_kho_hoang:[640,1780],
    dao_quan:[560,1860], hieu_thuoc_nam:[640,1800], dai_dien:[690,1730],
    ngu_hoa_vien:[600,1820], khue_phong:[660,1720], pho_co:[660,1600],
    san_hoang_cung:[600,1820], nha_lao_co:[640,1780],
    'cu/nha_que':[900,1760], 'cu/lang_que':[560,1300], 'cu/cho':[700,1740],
    'cu/cong_truong':[520,1800], 'cu/xom_tro':[980,1580], 'cu/pho_viet':[580,1840],
    'cu/san_thuong':[480,1880], 'cu/ruong_lua':[640,1700], 'cu/ngan_hang':[520,1740],
    'cu/bep_nha':[540,1760], 'cu/van_phong_trong':[600,1800], 'cu/kho_hang':[650,1770],
    'cu/san_bay':[600,1820], 'cu/ky_tuc_xa':[860,1560], 'cu/phong_tro_dai':[900,1800],
    'cu/phong_tro_dai_dem':[900,1800], 'cu/lop_hoc':[640,1780], 'cu/cong_dai_hoc':[620,1800],
    'cu/thu_vien':[860,1560], 'cu/bep_quan':[640,1780], 'cu/quan_an_dai':[760,1660],
    'cu/quan_tra_sua':[560,1860], 'cu/cua_hang':[660,1700], 'cu/kho_dong_hang':[700,1720],
    'cu/cho_dem':[720,1700], 'cu/pho_dai':[640,1780], 'cu/pho_dai_ngay':[640,1780],
    'cu/san_ga':[440,1180]
  };
  function suaTimeline(tl) {
    let shots = 0, actors = 0, adjusted = 0;
    for (const shot of (tl?.cu || [])) {
      if (!shot.P) continue;
      shots++;
      const names = Object.keys(shot.P);
      const range = VUNG[shot.nen];
      if (range && names.length > 1) {
        const eligible = names.filter(n => !shot.P[n].nam);
        const minGap = 300 * (shot.cs || .84);
        eligible.sort((a,b) => shot.P[a].x - shot.P[b].x);
        for (let i=1;i<eligible.length;i++) {
          const left=shot.P[eligible[i-1]], right=shot.P[eligible[i]];
          const gap=right.x-left.x;
          if (gap < minGap) {
            const mid=(left.x+right.x)/2, half=minGap/2;
            left.x=Math.max(range[0],mid-half);
            right.x=Math.min(range[1],mid+half);
            adjusted++;
          }
        }
      }
      for (const p of Object.values(shot.P)) {
        if (!p) continue;
        // Không tự thêm 'ngồi', không bật ghế giả; giữ đúng tư thế của kịch bản.
        actors++;
      }
    }
    tl.__sanKhauBoSung = {version:2, shots, actorsChecked:actors, spacingAdjusted:adjusted, forcedSeated:0};
    return tl;
  }
  window.dung = function(...args) { return suaTimeline(dungGoc.apply(this,args)); };
  // Bước chân chỉ dao động ngang nhẹ; không làm thay đổi tư thế/tọa độ thân.
  window.nguoi = function(g, ten, p) {
    if (!p || p.ngoi || p.nam || p.quy) return nguoiGoc(g,ten,p);
    const chan = Array.isArray(p.chan) ? p.chan.map(x => Math.max(-12,Math.min(12,Number(x)||0))) : [0,0];
    return nguoiGoc(g,ten,{...p,chan});
  };
  window.__SAN_KHAU_BO_SUNG__ = {version:2,suaTimeline};
})();