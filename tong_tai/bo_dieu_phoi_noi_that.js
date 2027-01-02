/* Bộ hiệu chỉnh sân khấu bổ sung: không can thiệp biên độ khớp chân. */
(() => {
  'use strict';
  if (window.__SAN_KHAU_BO_SUNG__?.version >= 3) return;
  const dungGoc=window.dung, nguoiGoc=window.nguoi;
  if(typeof dungGoc!=='function'||typeof nguoiGoc!=='function') throw new Error('Thiếu hàm dựng gốc dung()/nguoi()');
  const VUNG={phong_tong_tai:[620,1800],biet_thu_trong:[660,1760],cong_biet_thu_mua:[640,1780],phong_hop:[620,1780],le_duong:[780,1640],sanh_tiec:[720,1700],phong_co_dau:[640,1780],cua_khach_san:[730,1690],phong_benh_vip:[1090,1690],quan_ca_phe:[640,1780],ham_xe:[640,1780],nha_kho_hoang:[640,1780],dao_quan:[560,1860],hieu_thuoc_nam:[640,1800],dai_dien:[690,1730],ngu_hoa_vien:[600,1820],khue_phong:[660,1720],pho_co:[660,1600],san_hoang_cung:[600,1820],nha_lao_co:[640,1780]};
  function suaTimeline(tl){let shots=0,actors=0,adjusted=0;
    for(const shot of tl?.cu||[]){if(!shot.P)continue;shots++;const names=Object.keys(shot.P),range=VUNG[shot.nen];
      const eligible=names.filter(n=>{const p=shot.P[n];return p&&!p.nam&&!p.cu?.includes('ngồi')&&Number.isFinite(p.x);});
      if(range&&eligible.length>1){eligible.sort((a,b)=>shot.P[a].x-shot.P[b].x);const gap=Math.min(260*(shot.cs||.84),(range[1]-range[0])/(eligible.length-1));
        eligible.forEach((name,i)=>{const p=shot.P[name],target=range[0]+(i+.5)*(range[1]-range[0])/eligible.length;if(i&&p.x-shot.P[eligible[i-1]].x<gap){p.x=target;adjusted++;}});
      } for(const p of Object.values(shot.P))if(p)actors++;
    }
    tl.__sanKhauBoSung={version:3,shots,actorsChecked:actors,spacingAdjusted:adjusted,forcedSeated:0};return tl;
  }
  window.dung=function(...args){return suaTimeline(dungGoc.apply(this,args));};
  window.nguoi=function(g,ten,p){return nguoiGoc(g,ten,p);};
  window.__SAN_KHAU_BO_SUNG__={version:3,suaTimeline};
})();