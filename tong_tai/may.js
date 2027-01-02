// MÁY ĐỌC KỊCH BẢN: chữ -> cảnh, góc quay, cử chỉ, phụ đề. Dùng nhan_vat.js + kho.js. Khung ngang và dọc dùng chung.
const C = document.getElementById('c'), G = C.getContext('2d', { alpha: false }), BW = 2420, BH = 1351; let W = 1080, H = 1920, NG = 0, VU = 0; // VU: kiểu một người kể, khung dọc, hình nằm giữa hai dải tên phim
const CHU = (s, w = 900) => `${w} ${s}px T`;
const vien = (g, s, x, y, co_, f, w = 14, v = DEN, cn = 'center') => { g.font = CHU(co_); g.textAlign = cn; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = w; g.strokeStyle = v; g.strokeText(s, x, y); g.fillStyle = f; g.fillText(s, x, y); };
const bo = s => s.normalize('NFC').toLowerCase().trim();
const themNoi = ds => (ds || []).forEach(n => { if (n && /^[a-z0-9_]+$/.test(n.id || '') && n.ten) NOI['cu/' + n.id] = [bo(n.ten)]; }); // hình nền anh tự tải lên (dùng chung kho với Kể chuyện)
const NOI = { // tên gọi trong kịch bản -> hình nền
  phong_tong_tai: ['phòng tổng tài', 'phòng làm việc', 'văn phòng'], biet_thu_trong: ['biệt thự', 'phòng khách biệt thự'], cong_biet_thu_mua: ['cổng biệt thự', 'đêm mưa'], phong_hop: ['phòng họp', 'công ty'],
  le_duong: ['lễ đường', 'đám cưới'], sanh_tiec: ['sảnh tiệc', 'tiệc'], phong_co_dau: ['phòng cô dâu', 'phòng trang điểm'], cua_khach_san: ['khách sạn', 'cửa khách sạn'],
  phong_benh_vip: ['phòng bệnh', 'bệnh viện'], quan_ca_phe: ['quán cà phê', 'cà phê'], ham_xe: ['hầm xe', 'hầm để xe'], nha_kho_hoang: ['nhà kho hoang', 'nhà kho'],
  dao_quan: ['đạo quán', 'trên núi'], hieu_thuoc_nam: ['hiệu thuốc'], dai_dien: ['đại điện', 'hoàng cung'], ngu_hoa_vien: ['ngự hoa viên'], khue_phong: ['khuê phòng', 'phòng cổ trang'], pho_co: ['phố cổ'], san_hoang_cung: ['sân hoàng cung', 'cổng hoàng cung'], nha_lao_co: ['nhà lao', 'ngục'],
  'cu/nha_que': ['nhà quê'], 'cu/lang_que': ['làng quê', 'cổng làng'], 'cu/cho': ['chợ'], 'cu/cong_truong': ['công trường'], 'cu/xom_tro': ['xóm trọ'], 'cu/pho_viet': ['phố', 'đường phố'], 'cu/san_thuong': ['sân thượng'], 'cu/ruong_lua': ['ruộng lúa'], 'cu/ngan_hang': ['ngân hàng'], 'cu/bep_nha': ['bếp'], 'cu/van_phong_trong': ['văn phòng kế toán', 'phòng kế toán', 'phòng tài chính', 'phòng kiểm toán', 'phòng chứng từ'], 'cu/kho_hang': ['phòng lưu trữ', 'kho hồ sơ', 'kho chứng từ', 'phòng lưu trữ kế toán'],
  'cu/san_bay': ['sân bay'], 'cu/ky_tuc_xa': ['ký túc xá'], 'cu/phong_tro_dai': ['phòng trọ'], 'cu/phong_tro_dai_dem': ['phòng trọ đêm', 'phòng trọ, đêm'], 'cu/lop_hoc': ['lớp học'], 'cu/cong_dai_hoc': ['cổng trường', 'trường đại học'], 'cu/thu_vien': ['thư viện'], 'cu/bep_quan': ['bếp quán', 'bếp nhà hàng'], 'cu/quan_an_dai': ['quán mì', 'quán ăn'], 'cu/quan_tra_sua': ['quán trà sữa'], 'cu/cua_hang': ['cửa hàng tiện lợi', 'siêu thị'], 'cu/kho_dong_hang': ['kho hàng', 'xưởng'], 'cu/cho_dem': ['chợ đêm'], 'cu/pho_dai': ['phố đêm đài loan', 'phố đêm'], 'cu/pho_dai_ngay': ['phố đài loan'], 'cu/san_ga': ['sân ga', 'ga tàu'] };
// VÙNG ĐỨNG của từng nền: [x trái, x phải, y bàn chân, cỡ người]. Chỉ gồm chỗ sàn trống (thảm, đường, sân), không có đồ đạc.
const DUNG = { biet_thu_trong: [660, 1760, 1080, .82], cong_biet_thu_mua: [640, 1780, 1100, .84], cua_khach_san: [730, 1690, 1110, .8], dai_dien: [690, 1730, 1120, .8], dao_quan: [560, 1860, 1120, .82], ham_xe: [640, 1780, 1080, .82], hieu_thuoc_nam: [640, 1800, 1150, .88], khue_phong: [660, 1720, 1140, .88], le_duong: [780, 1640, 1110, .78], ngu_hoa_vien: [600, 1820, 1140, .84], nha_kho_hoang: [640, 1780, 1110, .84], nha_lao_co: [640, 1780, 1100, .84], pho_co: [660, 1600, 1110, .82], phong_benh_vip: [1090, 1690, 1120, .84], phong_co_dau: [640, 1780, 1130, .86], phong_hop: [620, 1780, 1120, .84], phong_tong_tai: [620, 1800, 1120, .86], quan_ca_phe: [640, 1780, 1110, .85], san_hoang_cung: [600, 1820, 1130, .78], sanh_tiec: [720, 1700, 1110, .8],
  'cu/nha_que': [900, 1760, 1120, .84], 'cu/lang_que': [560, 1300, 1190, .8], 'cu/cho': [700, 1740, 1130, .84], 'cu/cong_truong': [520, 1800, 1130, .84], 'cu/xom_tro': [980, 1580, 1210, .92], 'cu/pho_viet': [580, 1840, 1130, .84], 'cu/san_thuong': [480, 1880, 1090, .84], 'cu/ruong_lua': [640, 1700, 1140, .8], 'cu/ngan_hang': [520, 1740, 1120, .84], 'cu/bep_nha': [540, 1760, 1130, .92], 'cu/van_phong_trong': [600, 1800, 1120, .84], 'cu/kho_hang': [650, 1770, 1120, .84],
  'cu/san_bay': [600, 1820, 1120, .84], 'cu/ky_tuc_xa': [860, 1560, 1200, .86], 'cu/phong_tro_dai': [900, 1800, 1150, .88], 'cu/phong_tro_dai_dem': [900, 1800, 1150, .88], 'cu/lop_hoc': [640, 1780, 1130, .84], 'cu/cong_dai_hoc': [620, 1800, 1140, .82], 'cu/thu_vien': [860, 1560, 1150, .82], 'cu/bep_quan': [640, 1780, 1130, .86], 'cu/quan_an_dai': [760, 1660, 1140, .86], 'cu/quan_tra_sua': [560, 1860, 1150, .86], 'cu/cua_hang': [660, 1700, 1130, .86], 'cu/kho_dong_hang': [700, 1720, 1130, .82], 'cu/cho_dem': [720, 1700, 1130, .82], 'cu/pho_dai': [640, 1780, 1140, .82], 'cu/pho_dai_ngay': [640, 1780, 1140, .82], 'cu/san_ga': [440, 1180, 1140, .82] };
const TOI = { cong_biet_thu_mua: .3, cua_khach_san: .16, ham_xe: .2, nha_kho_hoang: .24, nha_lao_co: .22, 'cu/san_thuong': .28 };
const TIENG = { cong_biet_thu_mua: 'mua', cua_khach_san: 'pho', 'cu/pho_viet': 'pho', pho_co: 'que', ngu_hoa_vien: 'que', dao_quan: 'que', 'cu/nha_que': 'que', 'cu/lang_que': 'que', 'cu/ruong_lua': 'que', 'cu/cho': 'pho', 'cu/cho_dem': 'pho', 'cu/pho_dai': 'pho', 'cu/pho_dai_ngay': 'pho', 'cu/cong_dai_hoc': 'que', 'cu/phong_tro_dai_dem': 'dem', 'cu/san_thuong': 'dem' };
const MAT = [['soc', ['sốc', 'hoảng', 'giật mình', 'sợ', 'kinh ngạc']], ['gian', ['giận', 'tức', 'quát', 'gằn', 'độc ác']], ['khoc', ['khóc', 'đau', 'nức nở']], ['vua', ['vênh', 'nhếch', 'khinh', 'kiêu', 'mỉa', 'đắc ý']], ['cuoi', ['cười', 'vui']], ['lanh', ['lạnh', 'nghiêm']], ['ngo', ['ngơ', 'khó hiểu', 'ngạc nhiên']], ['thuong', ['ái ngại', 'lo', 'buồn', 'thương']], ['yeu', ['yêu', 'xao xuyến', 'dịu dàng']], ['n', ['bình thường']]];
const S_ = Math.sin;
const CU = { // cử chỉ: hàm theo giờ t, trả về dáng tay, thân
  'ngồi': t => ({ ngoi: 1 }), 'ngồi xuống': t => ({ ngoi: 1, nghieng:.08 }), 'đứng': t => ({ ngoi: 0, nam: 0, quy: 0 }), 'đứng dậy': t => ({ ngoi:0, nam:0, quy:0, nghieng:-.05 }),
  'cầm': t => ({ tayP:[.82,1.28], tayNam:1 }), 'nắm': t => ({ tayP:[.72,1.42], tayNam:1 }),
  'nhặt': t => ({ tayP:[1.28,1.12], nghieng:.12, tayNam:1 }), 'đặt': t => ({ tayP:[1.18,.72], nghieng:.04, tayMo:1 }),
  'viết': t => ({ tayP:[.92,1.72], tayNam:1, dau:.08 }), 'gõ máy': t => ({ tayP:[.95,1.55], tayT:[.95,1.55], tayNam:1 }),
  'uống': t => ({ tayP:[.42,2.08], tayNam:1 }), 'ăn': t => ({ tayP:[.48,1.92], tayNam:1 }),
  'đọc': t => ({ tayP:[.82,1.36], tayT:[.82,1.36], tayNam:1, dau:.1 }),
  'vẫy tay': t => ({ tayP:[2.25,1.2+S_(t*9)*.2], tayMo:1 }), 'bắt tay': t => ({ tayP:[.82,1.4], tayNam:1 }), 'nắm tay': t => ({ tayP:[.86,1.35], tayNam:1 }),
  'ôm': t => ({ tayP:[.5,-1.8], tayT:[.5,-1.8], tayTruoc:1 }), 'đẩy': t => ({ tayP:[1.15,.15], tayNam:1, nghieng:-.1 }),
  'kéo': t => ({ tayP:[.72,1.85], tayNam:1, nghieng:.08 }), 'mở cửa': t => ({ tayP:[1.08,.2], tayNam:1 }),
  'đóng cửa': t => ({ tayP:[1.08,.35], tayNam:1 }), 'cúi xuống': t => ({ nghieng:.22, tayP:[1.2,1.2] }),
  'ngủ': t => ({ nam:1, dau:.08 }), 'đi bộ': t => ({ di:8 }), 'chạy': t => ({ di:15 }),
  'chỉ tay': t => ({ tayP: [tron(.3, 1.5, mem(t / .22)) + S_(t * 7) * .05, .08], nghieng: .05 }), 'che miệng': t => ({ tayP: [.75, 2.15], dau: -.04 }), 'nhìn tay': t => ({ tayP: [.75, 1.55], tayT: [.75, 1.55], dau: .07 }), 'đưa tay': t => ({ tayP: [tron(.3, 1.15, mem(t / .3)), .35] }), 'đút túi': t => ({ tayP: [.45, -1.2], tayT: [.45, -1.2] }), 'khoanh tay': t => ({ tayP: [.5, -1.8], tayT: [.5, -1.8], tayTruoc: 1 }), 'chống nạnh': t => ({ tayP: [1, -1.75], tayT: [1, -1.75] }), 'giơ tay': t => ({ tayP: [2.5 + S_(t * 8) * .12, .2], tayT: [2.5 - S_(t * 8) * .12, .2] }), 'ôm đầu': t => ({ tayP: [2.2, 1], tayT: [2.2, 1], dau: S_(t * 22) * .02 }), 'cúi chào': t => ({ nghieng: mem(t / .4) * .27, dau: .1 }), 'quỳ': t => ({ quy: mem(t / .3) }), 'nằm': t => ({ nam: 1 }), 'run': t => ({ rung: 1 }), 'nói': t => ({}) };
const NOI_NGOI = new Set(['phong_tong_tai', 'biet_thu_trong', 'phong_hop', 'phong_benh_vip', 'quan_ca_phe', 'phong_co_dau', 'khue_phong', 'sanh_tiec', 'hieu_thuoc_nam', 'cu/van_phong_trong', 'cu/ky_tuc_xa', 'cu/phong_tro_dai', 'cu/phong_tro_dai_dem', 'cu/lop_hoc', 'cu/thu_vien', 'cu/bep_nha', 'cu/bep_quan', 'cu/quan_an_dai', 'cu/quan_tra_sua', 'cu/ngan_hang', 'cu/xom_tro']);
const NGOI_DIEM = { // Tọa độ ghế/sofa có sẵn trong ảnh nền: [x, chân, tỷ lệ]. Không dùng vùng sàn đứng cho nhân vật ngồi.
  phong_tong_tai: [[150, 1090, .68], [380, 1090, .68]],
  biet_thu_trong: [[270, 1100, .68], [500, 1100, .68]],
  phong_hop: [[820, 1120, .66], [1080, 1120, .66], [1360, 1120, .66], [1620, 1120, .66]],
  phong_benh_vip: [[2070, 1120, .76]],
  phong_co_dau: [[1210, 1100, .72]],
  khue_phong: [[1210, 1100, .80]],
  quan_ca_phe: [[300, 1130, .68], [520, 1130, .68], [1460, 1130, .68], [1680, 1130, .68]]
};
const NOI_TAY = [t => ({ tayP: [.75 + S_(t * 6) * .12, .95 + S_(t * 6 + 1) * .15] }), t => ({ tayP: [.55, 1.25 + S_(t * 5) * .18], tayT: [.45, .6] }), t => ({ tayT: [.7 + S_(t * 5) * .1, .8], tayP: [.7 - S_(t * 5) * .1, .8] })];
const GIONG = { dhs_nam: 'Hải Đăng', dhs_nu: 'Trúc Ly', dhs_nam_nha: 'Hải Đăng', dhs_nu_nha: 'Trúc Ly', ban_cung_phong: 'Quốc Tuấn', tu_van_vien: 'Minh Đức', chu_quan: 'Phạm Tuyên', bo_que: 'Thanh Bình', tong_tai: 'Thiện Minh', thieu_gia: 'Hải Đăng', chang_re: 'Quốc Tuấn', tro_ly: 'Minh Đức', ve_si: 'Phạm Tuyên', quan_gia: 'Xuân Vĩnh', lao_gia: 'Thanh Bình', bac_si: 'Minh Đức', dai_ca: 'Phạm Tuyên', nu_ngheo: 'Ngọc Huyền', nu_lot_xac: 'Ngọc Huyền', co_dau: 'Ngọc Huyền', tra_xanh: 'Trúc Ly', nu_tong_tai: 'Thùy Dung', me_chong: 'Thục Đoan', bao_mau: 'Quỳnh Anh', y_ta: 'Ngọc Trân', me_que: 'Đoan Trang', be_trai: 'Quỳnh Anh', be_gai: 'Quỳnh Anh', than_y: 'Quốc Tuấn', su_phu: 'Thanh Bình', chien_than: 'Thiện Minh', sat_thu: 'Phạm Tuyên', bao_ve: 'Adam bựa', co_hang_xom: 'Mỹ Duyên', ong_hang_xom: 'Xuân Vĩnh', hoang_de: 'Phạm Tuyên', hoang_hau: 'Kim Thanh', vuong_gia: 'Thiện Minh', tieu_thu: 'Ngọc Trân', quy_phi: 'Đoan Trang', cung_nu: 'Thục Đoan', thai_giam: 'Adam bựa', tuong_quan: 'Xuân Vĩnh', thai_tu: 'Hải Đăng' };
const maVai = s => { s = bo(s); let b = null, d = 0; for (const [, L] of KHO) for (const [ma, ten] of L) { const n = bo(ten); if (n === s) return ma; const k = n.startsWith(s) || s.startsWith(n) || n.includes(s) ? s.length : 0; if (k > d) { d = k; b = ma; } } return b; };
const maNoi = s => { const h = noiKT(s, daiNoi(s)); return h || maNoiCu(s); }, daiNoi = s => { s = bo(s); let d = 0; for (const [ma, L] of Object.entries(NOI)) for (const n of [ma, ...L]) if (s.includes(n) && n.length > d) d = n.length; return d; };
const maNoiCu = s => { s = bo(s); let b = null, d = 0; for (const [ma, L] of Object.entries(NOI)) for (const n of [ma, ...L]) if (s.includes(n) && n.length > d) { d = n.length; b = ma; } return b; };
function ngoac(s) { const r = { cu: [] }; for (const p of (s || '').split(',').map(bo).filter(Boolean)) { const m = MAT.find(([, L]) => L.some(x => p.startsWith(x) || p.includes(x))); if (CU[p]) r.cu.push(p); else if (m) r.e = m[0]; else r.la = r.la ? r.la + ', ' + p : p; } return r; }

const NAM_ = ['Quốc Tuấn', 'Hải Đăng', 'Thiện Minh', 'Minh Đức', 'Xuân Vĩnh', 'Phạm Tuyên', 'Thanh Bình', 'Adam bựa', 'Adam', 'Anh Khôi', 'Minh Quân', 'Mạnh Dũng', 'Quang Sơn', 'Thái Sơn', 'Minh Triết', 'Đức Trí'], NU_ = ['Ngọc Huyền', 'Trúc Ly', 'Mai Anh', 'Quỳnh Anh', 'Ngọc Linh', 'Đoan Trang', 'Ngọc Trân', 'Thùy Dung', 'Thục Đoan', 'Mỹ Duyên', 'Kim Thanh'];
function doc(s) { // kịch bản chữ -> danh sách cảnh
  s = s.normalize('NFC').replace(/\*\*|__|`{3}\w*|`/g, '').replace(/[“”]/g, '"'); let tuVe = []; if (CO_HP) { const v = HP.docVe(s); s = v.con; tuVe = v.ten; } const bd = s.search(/^\s*BÀI ĐĂNG\s*:/im); let bai = ''; if (bd >= 0) { bai = s.slice(bd).replace(/^\s*BÀI ĐĂNG\s*:\s*/i, '').trim(); s = s.slice(0, bd); }
  const giongCua = (ten, ma) => { if (giong[ten]) return giong[ten]; const g = GIONG[ma] || GIONG[GHEP_MA[ma]] || 'Thiện Minh', da = new Set(Object.values(giong)); return giong[ten] = da.has(g) ? (AI[ma].nu ? NU_ : NAM_).find(x => !da.has(x)) || g : g; }; // mỗi vai một giọng, đổi áo vẫn giữ giọng
  const kb = { bai, kieu: /^\s*KIỂU\s*:.*(một|1)\s*người/im.test(s) ? 'ke' : 'thoai', khung: null,  ten: 'Phim', nhac: 'tram_lang', canh: [], loi: [], bao: [], tuVe, thieu: [] }; const can = (loai, ten, bao) => { ten = bo(ten).replace(/,.*$/, '').replace(/[|()"'=].*$/, '').trim(); if (!CO_HP || ten.length < 2) return kb.bao.push(bao); if (!kb.thieu.some(x => x.loai === loai && x.ten === ten)) kb.thieu.push({ loai, ten }); }; let vai = {}, giong = {}, c = null, cho = [], nguoiKe = null, giongKe = null; // cho: dòng CHỮ, XOÁY viết trước CẢNH đầu tiên, để dành cho cảnh đó
  const tim = ten => { ten = ten.trim(); if (!vai[ten]) { const m = maVai(ten) || ghepKT(ten); if (!m) { kb.bao.push(`Chưa biết vai "${ten}", tạm dùng Trợ lý`); } vai[ten] = m || 'tro_ly'; } return ten; };
  // Tự chuyển lời kể thành cú máy có trọng tâm nhân vật, cảm xúc, cử chỉ và đạo cụ.
  const phanTichKe = text => {
    const s = bo(text), spans = [], tenVai = Object.keys(vai).sort((a, b) => bo(b).length - bo(a).length);
    for (const ten of tenVai) { const q = bo(ten); let at = -1; while ((at = s.indexOf(q, at + 1)) >= 0) { const truoc = s[at - 1] || ' ', sau = s[at + q.length] || ' '; if (!/[\p{L}\p{N}]/u.test(truoc) && !/[\p{L}\p{N}]/u.test(sau) && !spans.some(z => at < z.b && at + q.length > z.a)) spans.push({ a: at, b: at + q.length, ten }); } }
    const nguoi = spans.sort((a, b) => a.a - b.a).map(z => ({ ten: z.ten, ma: vai[z.ten], cu: [] }));
    let e = null;
    if (/(giận dữ|tức giận|quát|đập mạnh|lao tới|giật lấy|siết chặt|giằng co)/.test(s)) e = 'gian';
    else if (/(chết lặng|sững người|giật mình|bàng hoàng|hoảng hốt|kinh ngạc|không thể tin|đánh rơi|bất ngờ)/.test(s)) e = 'soc';
    else if (/(bật khóc|khóc|nước mắt|rơi lệ)/.test(s)) e = 'khoc';
    else if (/(mỉm cười|bật cười|nhếch môi)/.test(s)) e = 'cuoi';
    else if (/(cười lạnh|lạnh lùng|bình thản|im lặng|không trả lời)/.test(s)) e = 'lanh';
    else if (/(buồn|thất vọng|lo lắng|sợ hãi)/.test(s)) e = 'thuong';
    else if (/(ngạc nhiên|ngơ ngác|khó hiểu)/.test(s)) e = 'ngo';
    let cu = [];
    if (/(?:ngồi|ngồi xuống|ngồi tựa|ngồi trên ghế|ngồi xuống sofa)/.test(s) && !/(?:không ngồi|chưa ngồi)/.test(s)) cu = ['ngồi'];
    else if (/(?:nằm|nằm xuống|nằm nghỉ|nằm trên giường|nằm trên sofa)/.test(s) && !/(?:không nằm|chưa nằm)/.test(s)) cu = ['nằm'];
    else if (/(?:đứng dậy|đứng lên|bật dậy)/.test(s)) cu = ['đứng'];
    else if (/che miệng/.test(s)) cu = ['che miệng'];
    else if (/ôm đầu/.test(s)) cu = ['ôm đầu'];
    else if (/(quỳ xuống|quỳ gối|khuỵu gối)/.test(s)) cu = ['quỳ'];
    else if (/(cúi đầu|cúi mặt)/.test(s)) cu = ['cúi chào'];
    else if (/(chỉ vào|chỉ tay|trỏ vào)/.test(s)) cu = ['chỉ tay'];
    else if (/(run rẩy|bàn tay run|tay run)/.test(s)) cu = ['run'];
    else if (/bắt tay/.test(s)) cu = ['bắt tay'];
    else if (/nắm tay/.test(s)) cu = ['nắm tay'];
    else if (/(ôm chầm|ôm lấy|ôm người|ôm nhau)/.test(s)) cu = ['ôm'];
    else if (/(đi bộ|bước đi|đi dạo)/.test(s)) cu = ['đi bộ'];
    else if (/(chạy|lao nhanh)/.test(s)) cu = ['chạy'];
    else if (/(vẫy tay|chào bằng tay)/.test(s)) cu = ['vẫy tay'];
    else if (/(cúi xuống|cúi người)/.test(s)) cu = ['cúi xuống'];
    else if (/(đẩy|đẩy cửa)/.test(s)) cu = ['đẩy'];
    else if (/(kéo|kéo lại gần)/.test(s)) cu = ['kéo'];
    else if (/(uống|nhấp ngụm)/.test(s)) cu = ['uống'];
    else if (/(ăn|cắn một miếng)/.test(s)) cu = ['ăn'];
    else if (/(đọc|lật xem)/.test(s)) cu = ['đọc'];
    else if (/(viết|ký tên|ký vào)/.test(s)) cu = ['viết'];
    else if (/(gõ máy|đánh máy|nhập số liệu)/.test(s)) cu = ['gõ máy'];
    else if (/(nhặt lên|cầm|lấy ra|mở|nhìn xuống|nhìn vào|rút điện thoại|đối chiếu|kiểm tra sổ|so sánh số liệu|rà soát|kiểm đếm|ghi sổ|ghi hóa đơn)/.test(s)) cu = ['nhìn tay'];
    else if (/(đưa cho|đặt(?:\s+\S+){0,4}\s+xuống|đẩy về phía|giơ lên|trao cho|giật lấy|nắm lấy|chụp ảnh|giằng co|vỗ vai|đóng dấu|đóng mộc|in hóa đơn|scan tài liệu|quét chứng từ|xếp hồ sơ|cất hồ sơ)/.test(s)) cu = ['đưa tay'];
    else if (/khoanh tay/.test(s)) cu = ['khoanh tay'];
    else if (/chống nạnh/.test(s)) cu = ['chống nạnh'];
    else if (/đút túi/.test(s)) cu = ['đút túi'];
    const doVat = ['điện thoại cũ', 'điện thoại', 'tin nhắn', 'cuộc gọi', 'phong bì', 'tập hồ sơ', 'hồ sơ', 'giấy tờ', 'biên bản', 'danh sách', 'bức ảnh', 'ảnh', 'tờ giấy', 'vali', 'USB', 'thẻ đen', 'tiền', 'ô tô', 'xe máy', 'chìa khóa', 'máy tính', 'đồng hồ', 'quyển sách', 'túi xách', 'cốc nước', 'đèn pin', 'hộp quà', 'sổ kế toán', 'con dấu', 'camera giám sát', 'hóa đơn', 'phiếu thu', 'phiếu chi', 'bảng đối chiếu', 'máy in', 'máy scan', 'máy tính cầm tay', 'tủ hồ sơ', 'thùng hồ sơ', 'két sắt', 'bút ký', 'kẹp giấy'];
    const vat = doVat.find(x => s.includes(bo(x)) && doKT(x));
    const vao = nguoi.length && /(bước vào|đi vào|tiến vào|bước tới|xuất hiện trước mặt)/.test(s);
    const ra = nguoi.length && /(bỏ chạy|chạy ra|lao ra ngoài|rời khỏi|bước ra ngoài|đi khỏi)/.test(s);
    const tat = nguoi.length > 1 && /(?:^|\s)tát(?=\s|[.,!?]|$)/u.test(s);
    const hanhDongDoi = nguoi.length > 1 && /(bắt tay|nắm tay|ôm chầm|ôm lấy|kéo vào lòng)/.test(s);
    const diChuyen = nguoi.length > 0 && /(bước tới|bước đến|đi tới|đi đến|tiến lại gần|tiến đến|chạy tới|chạy đến|băng qua|đi về phía)/.test(s);
    const camDo = nguoi.length > 0 && vat && /(cầm|nhặt|lấy|rút|giơ|đưa|trao|nắm|giật lấy|xách|ôm chặt)/.test(s);
    const datDo = nguoi.length > 0 && /(đặt(?:\s+\S+){0,4}\s+xuống|buông|thả ra|trả lại)/.test(s);
    if (nguoi.length) {
      const chuThe = nguoi[0], doiTuong = nguoi[1];
      if (e) chuThe.e = e;
      if (cu.length) chuThe.cu = cu;
      if (camDo) chuThe.cu = [...chuThe.cu.filter(x => x !== 'nhìn tay'), /nhặt/.test(s) ? 'nhặt' : 'cầm'];
      if (datDo) chuThe.cu = [...chuThe.cu.filter(x => x !== 'nhìn tay'), 'đặt'];
      if (tat && doiTuong) { chuThe.e = 'gian'; doiTuong.e = 'soc'; }
      else if (hanhDongDoi && doiTuong) { chuThe.e = chuThe.e || 'yeu'; doiTuong.e = doiTuong.e || 'yeu'; const cuDoi = /bắt tay/.test(s) ? 'bắt tay' : /nắm tay/.test(s) ? 'nắm tay' : 'ôm'; chuThe.cu = [cuDoi]; doiTuong.cu = [cuDoi]; }
    }
    return { nguoi, hinh: vat ? doKT(vat) : null, chu: vat || undefined, vao: vao ? 1 : 0, ra: ra ? 1 : 0, tat: tat ? 1 : 0, hanhDongDoi: hanhDongDoi ? 1 : 0, diChuyen: diChuyen ? 1 : 0, camDo: camDo ? 1 : 0, datDo: datDo ? 1 : 0 };
  };
  const tachCauKe = text => (text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text]).map(x => x.trim()).filter(Boolean);
  const them = o => { if (!c && ['chu', 'xoay', 'ke1'].includes(o.k)) { cho.push(o); return; } if (!c) { kb.bao.push('Có câu nằm trước dòng CẢNH'); c = { nen: 'biet_thu_trong', muc: [], vai: { ...vai }, co: {} }; kb.canh.push(c); } c.muc.push(o); };
  const noi = (o, loi) => { const h = loi.match(/\s*\|\s*HÌNH\s*:\s*([^(|]+?)\s*(?:\(([^)]*)\))?\s*$/i); if (h) { o.hinh = doKT(h[1]); o.chu = h[2]; loi = loi.slice(0, h.index).trim(); } if (o.k === 'ke') { const a = phanTichKe(loi); o.nguoi = a.nguoi; if (!o.hinh) o.hinh = a.hinh; if (!o.chu) o.chu = a.chu; o.vao = a.vao; o.ra = a.ra; o.tat = a.tat; o.hanhDongDoi = a.hanhDongDoi; o.diChuyen = a.diChuyen; o.camDo = a.camDo; o.datDo = a.datDo; } o.i = kb.loi.length; kb.loi.push({ ai: o.ai || 'ke', ke: o.k === 'ke' ? 1 : 0, giong: o.ai ? giongCua(o.ai, vai[o.ai]) : 'Minh Đức', loi: loi.replace(/\.\.\./g, ',').replace(/^\s*,/, '').trim(), hien: loi }); them(o); };
  s.split(/\r?\n/).forEach((l, n) => {
    l = l.trim().replace(/^(?:[-•–]|\d+[.)])\s+/, ''); if (!l || l.startsWith('#') || /^[-=_]{3,}$/.test(l)) return; let m;
    if (m = l.match(/^TÊN\s*:\s*(.+)/i)) kb.ten = m[1]; else if (m = l.match(/^NHẠC\s*:\s*(.+)/i)) { if (c) c.nhac = m[1].trim(); else kb.nhac = m[1].trim(); }
    else if (/^KIỂU\s*:/i.test(l)) ; else if (m = l.match(/^KHUNG\s*:\s*(.+)/i)) kb.khung = m[1].split('|').map(x => x.trim());
    else if (m = l.match(/^NGƯỜI KỂ\s*:\s*(.+)/i)) { const g = m[1].match(/giọng\s+(.+)/i); nguoiKe = g ? null : m[1].trim(); if (g) giongKe = g[1].trim(); }
    else if (kb.kieu === 'ke' && (m = l.match(/^KỂ\s*(?:\([^)]*\))?\s*:\s*([^|]+?)\s*(?:\|\s*(.+))?$/i))) {
      const h = m[2] || '', parts = tachCauKe(m[1]);
      if (m[1].split(/\s+/).length > 20) kb.bao.push(`Dòng ${n + 1}: câu kể dài quá, nên tách làm hai để đổi hình`);
      if (nguoiKe) tim(nguoiKe);
      const nguoi_ = t => t.split(/;|,(?![^(]*\))/).map(p => p.match(/^\s*([^(]+?)\s*(?:\((.+)\))?\s*$/)).filter(Boolean).map(z => { const g = ngoac(z[2]); if (g.la) kb.bao.push(`Dòng ${n + 1}: chưa hiểu "${g.la}"`); tim(z[1]); return { ten: z[1].trim(), ma: vai[z[1].trim()], e: g.e, cu: g.cu }; });
      parts.forEach((part, i) => {
        const o = { k: 'ke1', maKe: nguoiKe && vai[nguoiKe], i: kb.loi.length, ...phanTichKe(part) };
        kb.loi.push({ ai: nguoiKe || 'ke', ke: 1, giong: giongKe || (nguoiKe ? giongCua(nguoiKe, vai[nguoiKe]) : 'Minh Đức'), loi: part.replace(/\.\.\./g, ',').trim(), hien: part });
        const meta = i === parts.length - 1 ? h : ''; let z;
        if (z = meta.match(/^HÌNH\s*:\s*([^(]+?)\s*(?:\((.+)\))?$/i)) { o.hinh = doKT(z[1]); o.chu = z[2]; if (!o.hinh) { can('do', z[1], `Dòng ${n + 1}: chưa có hình "${z[1]}"`); o.hinh = 'giấy tờ'; } }
        else if (z = meta.match(/^XOÁY\s*:\s*(.+)$/i)) o.xoay = z[1];
        else if (z = meta.match(/^NỔI BẬT\s*:\s*(.+)$/i)) { o.nguoi = nguoi_(z[1]).slice(0, 1); o.tia = 1; }
        else if (z = meta.match(/^VÀO\s*:\s*(.+)$/i)) { o.nguoi = nguoi_(z[1]); o.vao = 1; }
        else if (z = meta.match(/^\*?\s*(.+?)\s+tát\s+(.+)$/i)) { o.nguoi = [...nguoi_(z[1]), ...nguoi_(z[2])]; o.tat = 1; }
        else if (meta) o.nguoi = nguoi_(meta);
        if (o.nguoi && o.nguoi.length > 3) kb.bao.push(`Dòng ${n + 1}: ${o.nguoi.length} người trong một hình, chỉ nên tối đa 3`);
        them(o);
      }); }
    else if (m = l.match(/^VAI\s*:\s*(.+)/i)) m[1].split(';').forEach(p => { const [a, b = a] = p.split('=').map(x => x.trim()); if (!a) return; const gi = b.match(/giọng\s+([^,]+)/i), mt = b.replace(/,?\s*giọng.*/i, ''), k = (/,/.test(mt) ? ghepKT(mt, a) : null) || maVai(mt) || ghepKT(mt, a); if (!k) can('nguoi', mt, `Dòng ${n + 1}: chưa có kiểu nhân vật "${b}"`); vai[a] = k || 'tro_ly'; if (gi) giong[a] = gi[1].trim(); });
    else if (m = l.match(/^CẢNH\s*:\s*(.+)/i)) { const q = maNoi(m[1]); if (!q) can('canh', m[1], `Dòng ${n + 1}: chưa có bối cảnh "${m[1]}"`); c = { nen: q || 'biet_thu_trong', muc: cho, vai: { ...vai }, co: {}, nhac: kb.nhac }; cho = []; kb.canh.push(c); }
    else if (m = l.match(/^CÓ\s*:\s*(.+)/i)) m[1].split(/;|,(?![^(]*\))/).forEach(p => { const z = p.match(/^\s*([^(]+?)\s*(?:\((.+)\))?\s*$/); if (z && c) { c.co[tim(z[1])] = ngoac(z[2]); c.vai[z[1].trim()] = vai[z[1].trim()]; } });
    else if (m = l.match(/^(VÀO|RA)\s*:\s*(.+)/i)) m[2].split(',').forEach(p => them({ k: bo(m[1]) === 'ra' ? 'ra' : 'vao', ai: tim(p) }));
    else if (m = l.match(/^KỂ\s*(?:\(([^)]+)\))?\s*:\s*(.+)/i)) { const raw = m[2], h = raw.match(/\s*\|\s*HÌNH\s*:\s*([^(|]+?)\s*(?:\(([^)]*)\))?\s*$/i), body = h ? raw.slice(0, h.index) : raw, parts = tachCauKe(body); parts.forEach((part, i) => noi({ k: 'ke', ai: m[1] ? tim(m[1]) : null }, part + (h && i === parts.length - 1 ? raw.slice(h.index) : ''))); }
    else if (kb.kieu !== 'ke' && (m = l.match(/^HÌNH\s*:\s*([^(]+?)\s*(?:\((.+)\))?$/i))) { let h = doKT(m[1]); if (!h) { can('do', m[1], `Dòng ${n + 1}: chưa có hình "${m[1]}"`); h = 'giấy tờ'; } them({ k: 'hinh', hinh: h, chu: m[2] }); }
    else if (m = l.match(/^CHỮ\s*:\s*(.+)/i)) them({ k: 'chu', s: m[1] }); else if (m = l.match(/^XOÁY\s*:\s*(.+)/i)) them({ k: 'xoay', s: m[1] }); else if (m = l.match(/^KẾT\s*:\s*(.+)/i)) them({ k: 'ket', s: m[1].split('|').map(x => x.trim()) });
    else if (m = l.match(/^\*\s*(.+?)\s+tát\s+(.+)$/i)) them({ k: 'tat', ai: tim(m[1]), bi: tim(m[2]) });
    else if (m = l.match(/^([^:(]{1,30}?)\s*(?:\(([^)]*)\))?\s*:\s*(.+)$/)) { const g = ngoac(m[2]); if (g.la) kb.bao.push(`Dòng ${n + 1}: chưa hiểu "${g.la}"`); if (m[3].split(/\s+/).length > 32) kb.bao.push(`Dòng ${n + 1}: câu dài quá, nên tách làm hai`); noi({ k: 'noi', ai: tim(m[1]), ...g }, m[3].replace(/^"|"$/g, '')); }
    else if (m = l.match(/^([^:(]{1,30}?)\s*\(([^)]*)\)$/)) them({ k: 'mat', ai: tim(m[1]), ...ngoac(m[2]) }); else kb.bao.push(`Dòng ${n + 1}: không hiểu "${l.slice(0, 40)}"`);
    if (c) for (const o of c.muc) for (const a of [o.ai, o.bi, ...(o.nguoi || []).map(z => z.ten)]) if (a && !c.vai[a]) c.vai[a] = vai[a];
  }); for (const c of kb.canh) { const d = {}; for (const [a, m] of Object.entries(c.vai)) if (c.co[a] || c.muc.some(o => o.ai === a || o.bi === a)) { if (d[m]) kb.bao.push(`${a} và ${d[m]} cùng một kiểu nhân vật nên trông giống hệt nhau`); d[m] = a; } } kb.bao = [...new Set(kb.bao)]; return kb;
}
let KB, TL, ENV = [];
function dung(kb, dai) { // danh sách cú máy với giờ
  if (kb.kieu === 'ke') return dungKe(kb, dai); KB = kb; let t = 0; const tl = { canh: [], noi: [], am: [], shots: [], cu: [], phude: [], nhac: [] }, am = (t, ten, to = 1) => tl.am.push({ t, ten, to });
  kb.canh.forEach((c, ci) => {
    const t0 = t, vao = c.muc.filter(o => o.k === 'vao').map(o => o.ai), P = {}, ten = [...new Set([...Object.keys(c.co), ...c.muc.flatMap(o => [o.ai, o.bi, ...(o.nguoi || []).map(z => z.ten)]).filter(Boolean)])];
    // chỗ đứng: người nằm ở giường, người khác cách đều quanh giữa cảnh
    const nam = ten.filter(a => c.co[a]?.cu?.includes('nằm')), dung_ = ten.filter(a => !nam.includes(a)), V = DUNG[c.nen] || DUNG_HP[c.nen] || [640, 1780, 1110, .84], cs = V[3], giua = (V[0] + V[1]) / 2, sl = dung_.length;
    let kc = 345 * cs, hai = 0; if ((sl - 1) * kc + 250 * cs > V[1] - V[0]) { hai = 1; kc = Math.min(kc * .72, (V[1] - V[0] - 250 * cs) / (sl - 1)); } // đông quá thì đứng so le hai hàng, không tràn ra ngoài vùng trống
    dung_.forEach((a, i) => { const sau = hai && i % 2; P[a] = { x: giua + (i - (sl - 1) / 2) * kc, y: V[2] - (sau ? 85 : 0), s: cs * (sau ? .92 : 1) }; }); nam.forEach(a => P[a] = { x: 450, y: 1000, s: .8, nam: 1 });
    ten.forEach(a => { const d = AI[c.vai[a]].e; P[a] = { ...P[a], ma: c.vai[a], e: c.co[a]?.e || (['khoc', 'cuoi', 'soc', 'gian', 'yeu'].includes(d) ? 'n' : d), cu: c.co[a]?.cu || [], vao: vao.includes(a) ? 1e9 : -9, ra: 1e9, tg: 0 }; if (nam.includes(a)) P[a].e = c.co[a].e || 'thuong'; });
    ten.forEach(a => { P[a].viTriDung = { x: P[a].x, y: P[a].y, s: P[a].s }; });
    // Không tự ép ngồi theo bối cảnh; chỉ ngồi khi kịch bản nêu rõ tư thế.
    ten.forEach((a,i) => { const p=P[a]; if (p.cu.includes('ngồi')) { const viTri=NGOI_DIEM[c.nen]?.[i]; if (viTri) Object.assign(p,{x:viTri[0],y:viTri[1],s:viTri[2],anGhe:1}); } });
    let truoc = null, dem = 0, moi = 1;
    const conDay = a => P[a] && P[a].vao < t && P[a].ra > t, ban = a => truoc && truoc !== a && conDay(truoc) ? truoc : ten.find(b => b !== a && conDay(b)); // người còn trong phòng để nói chuyện cùng
    const chup = nn => { const o = {}; for (const a of ten) { const p = P[a]; let nhin = nn && nn !== a ? nn : ban(a); const bx = nhin ? P[nhin].x : giua; o[a] = { ...p, lat: p.nam ? 0 : bx < p.x ? 1 : 0 }; } return o; };
    const them = (d, o) => { const khung = chup(o.ai); // Cảnh tương tác phải nhìn đúng người đang tương tác, không kế thừa hướng nhìn từ lời thoại trước
      if (o.k === 'tat' && o.ai && o.voi && P[o.ai] && P[o.voi]) { khung[o.ai].lat = P[o.voi].x < P[o.ai].x ? 1 : 0; khung[o.voi].lat = P[o.ai].x < P[o.voi].x ? 1 : 0; }
      tl.cu.push({ t0: t, t1: t + d, c, nen: c.nen, P: khung, giua, cs, sanY: V[2], moi, ...o }); moi = 0; t += d; };
    if (ci) am(t, 'vut', .8);
    c.muc.forEach((o, oi) => {
      const p = o.ai && P[o.ai], d = o.i !== undefined ? dai[o.i] : 0, sau = c.muc[oi + 1], q = c.muc.slice(0, oi).reverse().find(z => z.k === 'noi' && z.ai !== o.ai);
      if (o.k === 'noi') {
        if (o.e) p.e = o.e;
        const TU_THE = ['ngồi', 'đứng', 'nằm', 'quỳ'];
        const tuTheCu = p.cu.find(q => TU_THE.includes(q));
        const tuTheMoi = o.cu.find(q => TU_THE.includes(q));
        p.cu = o.cu.length ? [...o.cu, ...(tuTheCu && !o.cu.some(q => TU_THE.includes(q)) ? [tuTheCu] : [])] : tuTheCu ? [tuTheCu] : [];
        if (!p.nam && !p.cu.some(q => TU_THE.includes(q)) && NOI_NGOI.has(c.nen)) p.cu.unshift('ngồi');
        if (p.cu.includes('ngồi')) { const viTri = NGOI_DIEM[c.nen]?.[ten.indexOf(o.ai)]; if (viTri) Object.assign(p, { x: viTri[0], y: viTri[1], s: viTri[2], anGhe: 1 }); else p.anGhe = 0; }
        else if (p.cu.some(q => ['đứng', 'nằm', 'quỳ'].includes(q))) { if (p.viTriDung) Object.assign(p, p.viTriDung); p.anGhe = 0; }
        p.tg = t; const manh = ['soc', 'gian', 'khoc'].includes(p.e); dem++;
        const kieu = moi || (dem % 7 === 0 && sl + nam.length > 2) ? 'toan' : p.e === 'soc' || p.e === 'khoc' ? ['can', 'trung'][dem % 2] : ['doi', 'trung', 'doi'][dem % 3]; if (p.e === 'soc') am(t, 'dau', .7); else if (o.cu.includes('chỉ tay')) am(t, 'vut_nhe', 1.2);
        tl.noi.push({ i: o.i, t: t + .12 }); them(d + .3, { k: 'noi', ai: o.ai, voi: ban(o.ai), i: o.i, kieu, dem, hinh: o.hinh, chu: o.chu }); truoc = o.ai;
      } else if (o.k === 'ke') {
        const ns = (o.nguoi || []).filter(z => P[z.ten]);
        ns.forEach(z => { if (z.e) P[z.ten].e = z.e; if (z.cu?.length) P[z.ten].cu = z.cu; P[z.ten].tg = t; });
        const a = ns[0]?.ten, b = ns[1]?.ten, k = o.tat && a && b ? 'tat' : o.vao && a ? 'vao' : o.ra && a ? 'ra' : 'ke';
        if (k === 'vao') { P[a].vao = t; [0, .22, .44, .66].forEach(z => am(t + z, 'buoc', 1.3)); }
        if (k === 'ra') { P[a].ra = t; am(t, 'buoc', 1.3); }
        if (k === 'tat') { P[a].e = 'gian'; P[a].cu = []; P[b].e = 'soc'; P[b].cu = []; am(t + .1, 'vut', 1.2); am(t + .42, 'dau', 1.5); am(t + .42, 'chot', .8); }
        tl.noi.push({ i: o.i, t: t + .15 });
        let diChuyen = null;
        if (o.diChuyen && a) {
          const x0 = P[a].x, dich = b ? P[b].x + (x0 < P[b].x ? -285 : 285) : x0 + (x0 < giua ? 260 : -260);
          const x1 = kep(dich, V[0] + 90, V[1] - 90);
          diChuyen = { ai: a, x0, x1 }; P[a].x = x1;
        }
        if (o.camDo && a && o.hinh) P[a].camDo = { hinh: o.hinh, chu: o.chu };
        if (o.datDo && a) P[a].camDo = null;
        them(d + .35, { k, ai: a, voi: b, i: o.i, kieu: a ? (b ? 'doi' : 'can') : 'toan', dem: ++dem, hinh: o.hinh, chu: o.chu, diChuyen });
        if (k === 'tat') { P[b].e = 'khoc'; P[b].do_ = 1; }
      }
      else if (o.k === 'mat') { if (o.e) p.e = o.e; p.cu = o.cu; p.tg = t; am(t, 'dau', 1.1); them(1.0, { k: 'mat', ai: o.ai, kieu: 'can', dem: ++dem }); }
      else if (o.k === 'hinh') { am(t, 'bup', 1.3); tl.cu.push({ t0: t, t1: t + 1.5, c, k: 'hinh', hinh: o.hinh, chu: o.chu, nen: c.nen, dem: ++dem }); t += 1.5; }
      else if (o.k === 'vao') { p.vao = t; [0, .22, .44, .66].forEach(z => am(t + z, 'buoc', 1.4)); them(1.05, { k: 'vao', ai: o.ai, voi: ban(o.ai), kieu: 'doi', dem: ++dem }); }
      else if (o.k === 'ra') { am(t, 'buoc'); p.ra = t; them(1, { k: 'ra', ai: o.ai, voi: ban(o.ai), kieu: 'doi', dem: ++dem }); }
      else if (o.k === 'tat') { p.e = 'gian'; p.cu = []; P[o.bi].cu = []; am(t + .1, 'vut', 1.2); am(t + .42, 'dau', 1.5); am(t + .42, 'chot', .8); P[o.bi].e = 'soc'; them(1.45, { k: 'tat', ai: o.ai, voi: o.bi, kieu: 'doi', dem: ++dem }); P[o.bi].e = 'khoc'; P[o.bi].do_ = 1; truoc = o.bi; }
      else if (o.k === 'chu') { tl.chuCho = o.s; }
      else if (o.k === 'xoay') { am(t, 'vut', 1.3); am(t + .6, 'vut', 1.2); am(t + 1.2, 'vut', 1.3); am(t + 2, 'tram', 1); them(2.3, { k: 'xoay', s: o.s, ma: ten.map(a => P[a]).find(z => z.nam)?.ma || (P[truoc] || P[ten[0]] || { ma: 'tro_ly' }).ma }); }
      else if (o.k === 'ket') { am(t, 'tram', 1.2); them(2.8, { k: 'ket', s: o.s, ai: tl.cu[tl.cu.length - 1].ai, kieu: 'can', dem: ++dem }); }
      const cuoi = tl.cu[tl.cu.length - 1]; if (tl.chuCho && o.k !== 'chu') { cuoi.chu = tl.chuCho; am(cuoi.t0 + .25, 'dau', 1); tl.chuCho = null; }
    });
    tl.canh.push({ t0, t1: t, amb: TIENG[c.nen] || TIENG_HP[c.nen] || 'phong' }); tl.nhac.push({ t0, t1: t, ten: c.nhac || kb.nhac });
  });
  tl.T = t; TL = tl; chiaPhude(kb, tl, dai); return tl;
}
function chiaPhude(kb, tl, dai) {
  for (const q of tl.noi) { const L0 = kb.loi[q.i], tu = L0.hien.split(/\s+/), ve_ = []; let a = []; for (const w of tu) { a.push(w); if (/[.,!?]$/.test(w)) { ve_.push(a); a = []; } } if (a.length) ve_.push(a); for (let i = 0; i < ve_.length; i++) if (ve_[i].length < 3 && ve_[i + 1] && ve_[i + 1].length < 6) { ve_[i + 1].unshift(...ve_[i]); ve_.splice(i--, 1); } const cum = []; for (const x of ve_) { const n = Math.ceil(x.length / 7); let z = 0; for (let j = 1; j <= n; j++) { const y = Math.round(x.length * j / n); cum.push(x.slice(z, y)); z = y; } } const L = cum.reduce((z, x) => z + x.join(' ').length + 2, 0); let p = 0; for (const x of cum) { const n = x.join(' ').length + 2; tl.phude.push({ a: q.t + dai[q.i] * p / L, b: q.t + dai[q.i] * (p + n) / L, tu: x, ke: L0.ke }); p += n; } }
}
// KIỂU MỘT NGƯỜI KỂ: lời kể liền mạch, mỗi câu một hình, câu dài thì tự đổi góc giữa chừng
function dungKe(kb, dai) {
  KB = kb; let t = 0, dem = 0, cuoi = null; const tl = { canh: [], noi: [], am: [], shots: [], cu: [], phude: [], nhac: [] }, am = (t, ten, to = 1) => tl.am.push({ t, ten, to });
  kb.canh.forEach((c, ci) => { const t0 = t; cuoi = null; const dangCam = {}; if (ci) am(t, 'vut_nhe', 1.2);
    const V = DUNG[c.nen] || DUNG_HP[c.nen] || [640, 1780, 1110, .84], cs = V[3], giua = (V[0] + V[1]) / 2;
    c.muc.forEach((o, oi) => {
      if (o.k === 'ket') { am(t, 'tram', 1.2); const z = tl.cu.findLast(q => q.P) || { nen: c.nen, giua, cs, sanY: V[2], ai: 'x', P: { x: { x: giua, y: V[2], s: cs, ma: cuoi ? cuoi[0].ma : 'nu_ngheo', e: 'n', cu: [], vao: -9, ra: 1e9, tg: t } } }; tl.cu.push({ ...z, t0: t, t1: t + 2.6, k: 'ket', s: o.s, kieu: 'can', tia: 0, hinh: 0, xoay: 0 }); t += 2.6; return; }
      if (!['ke1', 'noi'].includes(o.k)) return; const d = dai[o.i] + .1; tl.noi.push({ i: o.i, t: t + .04 }); dem++;
      if (o.xoay) { am(t, 'vut', 1.2); am(t + .7, 'vut', 1.2); tl.cu.push({ t0: t, t1: t + d, k: 'xoay', s: o.xoay, ma: o.maKe || (cuoi ? cuoi[0].ma : 'nu_ngheo'), dai: d, nen: c.nen }); t += d; return; }
      const DS = o.k === 'noi' ? Object.keys(c.co).map(ten => ({ ten, ma: c.vai[ten] || 'tro_ly', e: c.co[ten]?.e, cu: c.co[ten]?.cu || [] })) : null; const N0 = o.nguoi || (DS?.length ? DS : cuoi) || [{ ten: nguoiKe || o.ai || 'x', ma: o.maKe || c.vai[nguoiKe] || 'tro_ly', cu: [] }]; const N = o.k === 'noi' ? [N0.find(p => p.ten === o.ai), ...N0.filter(p => p.ten !== o.ai)].filter(Boolean) : N0; cuoi = N;
      // Giữ nguyên tư thế được nêu trong lời kể; không tự thêm tư thế ngồi theo nền.
      const P = {}, dung_ = N.filter(p => !p.cu.includes('nằm')), nam = N.some(p => p.cu.includes('nằm')), x0 = nam ? V[0] + 160 : giua, kc = Math.min(345 * cs, (V[1] - V[0] - 250 * cs) / Math.max(1, dung_.length - 1));
      const chuThe = N[0]?.ten; if (o.camDo && o.hinh && chuThe) dangCam[chuThe] = {hinh:o.hinh,chu:o.chu}; if (o.datDo && chuThe) delete dangCam[chuThe];
      dung_.forEach((p, i) => P[p.ten] = { x: x0 + (nam ? i : i - (dung_.length - 1) / 2) * kc, y: V[2], s: cs }); N.forEach((p, i) => { const nm = p.cu.includes('nằm'), viTri = p.cu.includes('ngồi') ? NGOI_DIEM[c.nen]?.[i] : null; P[p.ten] = { ...(P[p.ten] || { x: 450, y: 1000, s: .8 }), nam: nm ? 1 : 0, ma: p.ma, e: p.e || 'n', cu: p.cu.filter(x => x !== 'nằm'), noi: o.k === 'noi' ? p.ten === o.ai : p.cu.includes('nói'), vao: o.vao ? t : -9, ra: 1e9, tg: t, anGhe: !!viTri, camDo: dangCam[p.ten] || null }; if (viTri) Object.assign(P[p.ten], { x: viTri[0], y: viTri[1], s: viTri[2] }); });
      N.forEach((p, i) => { const q = N[i ? 0 : 1]; P[p.ten].lat = q && !P[p.ten].nam ? (P[q.ten].x < P[p.ten].x ? 1 : 0) : 0; });
      if (N.every(p => p.cu.includes('cúi chào'))) N.forEach(p => P[p.ten].lat = 0); // cùng cúi về một phía
      const goc = { c, nen: c.nen, P, giua, cs, sanY: V[2], ai: o.k === 'noi' ? o.ai : N[0].ten, voi: N.find(p => p.ten !== (o.k === 'noi' ? o.ai : N[0].ten))?.ten, dem, i: o.i, hinh: o.hinh, chu: o.chu }, them = (a, b, q) => tl.cu.push({ ...goc, t0: a, t1: b, k: 'ke1', ...q }), soc = N.some(p => p.e === 'soc');
      if (soc) am(t, 'dau', .55); if (o.vao) [0, .22, .44, .66].forEach(z => am(t + z, 'buoc', 1.3));
      const rong = N.length > 1 && !nam ? (N.length > 2 ? 'toan' : 'doi') : nam && N.length > 1 ? 'toan' : 'trung';
      if (o.tia) { am(t, 'ting', .8); them(t, t + d, { tia: 1, kieu: 'trung' }); }
      else if (o.tat) { const m = Math.max(.35, d - 1.15); goc.P[N[0].ten].e = 'gian'; goc.P[N[1].ten].e = 'soc'; them(t, t + m, { kieu: 'doi' }); them(t + m, t + d + .12, { k: 'tat', kieu: 'doi' }); am(t + m + .1, 'vut', 1.2); am(t + m + .42, 'dau', 1.5); am(t + m + .42, 'chot', .8); t += .12; }
      else if (o.vao) them(t, t + d, { k: 'vao', kieu: 'trung' });
      else if (o.ra) them(t, t + d, { k: 'ra', kieu: 'trung' });
      else if (d > 2.7) { const m = d * .54, k2 = N.length > 1 ? N[dem % 2].ten : N[0].ten; them(t, t + m, { kieu: oi || dem % 2 ? rong : 'toan' }); them(t + m, t + d, { kieu: N.length > 1 ? 'trung' : 'can', ai: k2, voi: N.find(p => p.ten !== k2)?.ten }); }
      else them(t, t + d, { kieu: dem % 3 === 2 && N.length === 1 ? 'toan' : rong });
      t += d; });
    tl.canh.push({ t0, t1: t, amb: TIENG[c.nen] || TIENG_HP[c.nen] || 'phong' }); tl.nhac.push({ t0, t1: t, ten: c.nhac || kb.nhac }); });
  tl.T = t; TL = tl; chiaPhude(kb, tl, dai); return tl;
}

// ---- vẽ
const cap = s => s.kieu === 'doi' && s.voi && !s.P[s.ai].nam && !s.P[s.voi].nam && !s.P[s.ai].cu.includes('ngồi') && !s.P[s.voi].cu.includes('ngồi'); // cú đôi: hai người đứng sát lại giữa cảnh
const XX = (s, a) => { const P = s.P, x = P[a].x; if (!cap(s) || (a !== s.ai && a !== s.voi)) return x; const b = a === s.ai ? s.voi : s.ai, r = (NG ? 200 : 168) * s.cs; return s.giua + (x < P[b].x ? -r : r); };
const thay = (s, a) => ['can', 'trung'].includes(s.kieu) ? a === s.ai : cap(s) ? a === s.ai || a === s.voi : 1;
const ANH = {}; const LOP = document.createElement('canvas');
function quay(s, t) { // chọn khung: tính theo phần người chiếm trong màn hình, để luôn thấy bối cảnh
  const u = t - s.t0, k = u / (s.t1 - s.t0), P = s.P, min = Math.max(W / BW, H / BH) * 1.001; let L = Object.keys(P).filter(a => P[a].vao <= s.t1 && P[a].ra > s.t0), kieu = s.kieu;
  if (kieu === 'doi') L = [s.ai, s.voi || L.filter(a => a !== s.ai).sort((a, b) => Math.abs(P[a].x - P[s.ai].x) - Math.abs(P[b].x - P[s.ai].x))[0]].filter(Boolean); if (['trung', 'can'].includes(kieu)) L = [s.ai || L[0]].filter(Boolean);
  if (!L.length) L = Object.keys(P); const nguoiNam = L.map(a => P[a]).find(p => p && (p.nam || p.cu?.includes('nằm'))); const RG = NG || VU, x = L.map(a => { const x0 = XX(s, a); return s.diChuyen && s.diChuyen.ai === a ? tron(s.diChuyen.x0, s.diChuyen.x1, mem(k)) : x0; }), a = Math.min(...x), b = Math.max(...x), ph = P[s.ai] || P[L[0]], cs = s.cs || .84, cao = 470 * cs, le = (NG ? 310 : 335) * cs, vua = W / (b - a + le); let cx = (a + b) / 2;
  const tl = { toan: RG ? .46 : .32, doi: RG ? .56 : .42, trung: RG ? .66 : .47, can: RG ? .86 : .58 }[kieu] || .5; let z = tl * H / cao, chan = RG ? .86 : .76; if (kieu === 'toan' || kieu === 'doi') z = Math.min(z, vua);
  if (kieu === 'toan' && (b - a + le) * Math.max(z, min) > W * 1.05) cx = s.ai && !s.moi && !nguoiNam ? XX(s, s.ai) : tron(a + W / 2 / min - le / 2, b - W / 2 / min + le / 2, mem(k)); // khung dọc mà đông người: lia ngang
  z = Math.max(z, min); z *= 1 + (kieu === 'toan' ? .04 : .05) * k; if (kieu === 'trung' && NG && !s.tia) cx += (ph.lat ? -1 : 1) * 110;
  if (s.k === 'mat' || (s.k === 'noi' && ph.e === 'soc' && kieu === 'can')) z *= tron(1.12, 1, mem(u / .18));
  // Giới hạn cú cận: tránh phóng quá sát làm nhân vật bị cắt khỏi khung hình.
  if (kieu === 'can') z = Math.min(z, min * 1.7);
  let cy = (nguoiNam ? (nguoiNam.y || 1000) : cap(s) ? s.sanY : kieu === 'toan' ? Math.max(...L.map(a => P[a].y)) : ph.y) - (chan - .5) * H / z; if (kieu === 'can') cy = (nguoiNam ? (nguoiNam.y || 1000) - 260 * (nguoiNam.s || cs) : ph.y - 326 * ph.s) + (RG ? .06 : .1) * H / z; // Tư thế nằm có thể nằm trong cử chỉ cu (thoại) hoặc cờ nam (lời kể); luôn lấy đúng nhân vật nằm làm mốc camera.
  if (nguoiNam) { cx = Number.isFinite(nguoiNam.x) ? nguoiNam.x : cx; if (!RG && kieu !== 'toan') z = min * (1.12 + .05 * k); cy = Number.isFinite(nguoiNam.y) ? nguoiNam.y : 1000; }
  let rung = 0; if (s.k === 'tat' && u > .42 && u < .8) rung = 16 * (1 - (u - .42) / .38); if (s.k === 'mat' && u < .3) rung = 10 * (1 - u / .3);
  z = Math.max(z, min); const hx = W / 2 / z, hy = H / 2 / z; return { z, cx: kep(cx, hx, BW - hx) + S_(t * 91) * rung / z, cy: kep(cy, hy, BH - hy) + S_(t * 113) * rung / z };
}
function ngvai(g, s, a, t) { // một người trong cú máy
  const p = s.P[a], u = t - s.t0; if (!(s.k === 'ke' && a === s.ai) && (p.vao > t + .001 || p.ra + 1 < t) || !thay(s, a)) return; const lang = s.k !== 'ke1' && s.k !== 'vao' && (s.i === undefined || s.k === 'ke' || s.ai !== a), e = !lang || s.k === 'mat' || s.k === 'tat' || (s.k === 'ke' && s.ai === a) || (s.k === 'ra' && s.ai === a) ? p.e : p.e === 'cuoi' ? 'n' : p.e === 'soc' ? (s.k === 'ke' ? 'thuong' : t - p.tg > 5 ? 'ngo' : 'soc') : p.e, noi = (s.k === 'noi' && s.ai === a) || (s.k === 'ke1' && p.noi), m = noi ? kep((ENV[Math.floor(t * 60)] || 0) * 1.05) : 0; let d = {}, x = XX(s, a), y = cap(s) ? s.sanY : p.y, cs = cap(s) ? s.cs : p.s;
  if (noi && !p.cu.some(q => !['nói', 'ngồi', 'đứng', 'nằm'].includes(q))) d = NOI_TAY[s.dem % 3](t); for (const q of p.cu) d = { ...d, ...CU[q](t - p.tg) }; let di = 0;
  if (s.k === 'vao' && s.ai === a) { const v = mem(u / .85); x = XX(s, a) + (1 - v) * (p.lat ? 520 : -520); di = v < 1 ? 13 : 0; d = {}; } if (s.k === 'ra' && s.ai === a) { x = XX(s, a) + mem(u) * (p.x > s.giua ? 700 : -700); di = 13; }
  if (s.k === 'tat') { if (a === s.ai) d = u < .3 ? { tayP: [tron(.3, 2.3, mem(u / .3)), .5], nghieng: -.08 } : { tayP: [tron(2.3, 1.1, mem((u - .3) / .12)), tron(.5, .2, mem((u - .3) / .12))], nghieng: tron(-.08, .16, mem((u - .3) / .12)) }; else if (a === s.voi && u > .42) { const v = mem((u - .42) / .12); d = { dau: -.42 * v + .2 * mem((u - .9) / .4), nghieng: -.16 * v, tayP: [.5, 2.3 * v] }; } }
  if (s.diChuyen && s.diChuyen.ai === a) {
    const v = mem(kep(u / Math.max(.65, s.t1 - s.t0)));
    x = tron(s.diChuyen.x0, s.diChuyen.x1, v); di = u < s.t1 - s.t0 - .08 ? 13 : 0;
  }
  if (d.rung) x += S_(t * 50) * 3;
  const cam = p.camDo && DO[p.camDo.hinh] ? (g, angle) => { g.rotate(angle + .28); g.scale(.23, .23); DO[p.camDo.hinh](g, p.camDo.chu, u); } : null;
  if (p.camDo) { d.tayP = d.tayP || [.82,1.28]; d.tayNam = 1; }
  const o = { x, y, s: cs, e, m, t: t + p.x * .013, lat: p.lat, di, cam, anGhe: !!p.anGhe, ...d };
  if (p.nam || d.nam) {
    g.save(); g.translate(x,y);
    // Giường/gối nằm cùng hệ tọa độ với nhân vật; không vẽ một mảng trắng cố định che thân.
    duong(g,'M-185 -255Q-185 -275 -165 -275H265Q292 -275 292 -250V-105H-185Z','#d9e0e8',8);
    duong(g,'M-168 -252Q-168 -266 -151 -266H-62Q-48 -266 -48 -250V-208H-168Z','#fff7ed',6);
    co(g,-158,-230,-110,-242,-66,-230,5,'#c4ccd6');
    nguoi(g,p.ma,{...o,x:0,y:0,s:cs,bay:1,lat:0,xoay:-1.48,tayP:[.2,.1],tayT:[.2,.1]});
    g.restore(); return;
  }
  if (d.quy) { g.save(); g.beginPath(); g.rect(x - 400, 0, 800, y + 10); g.clip(); nguoi(g, p.ma, { ...o, y: y + 60 * cs * d.quy }); g.restore(); } else nguoi(g, p.ma, o);
  if (p.do_) { g.save(); g.globalAlpha = .55; g.translate(x + (p.lat ? 54 : -54) * cs, y - 304 * cs); g.scale(cs / 1.3, cs / 1.3); for (let i = 0; i < 4; i++) elip(g, -16 + i * 11, -14, 5, 17, '#e0485a'); elip(g, 0, 12, 21, 15, '#e0485a'); g.restore(); }
}
function vach(t, a = .7) { G.save(); G.globalAlpha = a; const R = Math.hypot(W, H); for (let i = 0; i < 46; i++) { const k = i / 46 * TAU + S_(i * 9 + Math.floor(t * 14) * 3) * .06, r = .36 + .08 * Math.abs(S_(i * 5 + Math.floor(t * 14))); G.fillStyle = i % 2 ? '#fff' : DEN; G.beginPath(); G.moveTo(W / 2 + Math.cos(k) * r * W * 1.15, H * .45 + S_(k) * r * H * 1.1); G.lineTo(W / 2 + Math.cos(k - .025) * R, H * .45 + S_(k - .025) * R); G.lineTo(W / 2 + Math.cos(k + .025) * R, H * .45 + S_(k + .025) * R); G.fill(); } G.restore(); }
function mua(t) { G.save(); G.strokeStyle = 'rgba(200,220,245,.4)'; G.lineWidth = 3; G.beginPath(); for (let i = 0; i < 110; i++) { const x = (i * 197.3) % (W + 200), y = ((i * 311.7 + t * 2300) % (H + 200)) - 100; G.moveTo(x - y * .1, y); G.lineTo(x - y * .1 - 7, y + 62); } G.stroke(); G.restore(); }
function dau(s, x, y, t, m = '#d3222f', co_ = 92, r = -.05) { if (t < 0) return; const k = tron(2.4, 1, mem(t / .16)); G.save(); G.translate(x, y); G.rotate(r); G.scale(k, k); G.globalAlpha = kep(t / .1); G.font = CHU(co_); let w = G.measureText(s).width + 70; if (w > W * .86) { co_ *= W * .86 / w; G.font = CHU(co_); w = G.measureText(s).width + 70; } G.fillStyle = '#fffdf4'; G.beginPath(); G.roundRect(-w / 2, -co_ * .78, w, co_ * 1.56, 18); G.fill(); G.lineWidth = 12; G.strokeStyle = m; G.stroke(); G.fillStyle = m; G.textAlign = 'center'; G.textBaseline = 'middle'; G.fillText(s, 0, 4); G.restore(); }
function viem(a) { const q = G.createRadialGradient(W / 2, H * .45, Math.min(W, H) * .35, W / 2, H * .45, Math.hypot(W, H) * .55); q.addColorStop(0, 'rgba(10,8,25,0)'); q.addColorStop(1, `rgba(10,8,25,${a})`); G.fillStyle = q; G.fillRect(0, 0, W, H); }
function xoay(s, t) { const u = t - s.t0; G.fillStyle = '#1a1046'; G.fillRect(0, 0, W, H); G.save(); G.translate(W / 2, H * .5); G.rotate(u * 2.4); for (let i = 26; i > 0; i--) { const r = i * i * 3.4; G.rotate(.33); G.fillStyle = ['#5b2bd6', '#ff5fa2', '#22c1ee', '#2a1878'][i % 4]; G.beginPath(); G.ellipse(0, 0, r, r * .82, 0, 0, TAU); G.fill(); } G.restore(); const z = tron(1.3, .3, kep(u / (s.dai || 2.3))) * (NG ? .8 : 1.1); nguoi(G, s.ma, { x: W / 2 + S_(u * 5) * 90, y: H * .5 + 230 * z, s: z, e: 'soc', t, bay: 1, xoay: u * 4.4, tayT: [2.3, .3], tayP: [2.3, .3], m: 1 }); const k = nay((u - .3) / .35); if (u > .3) { G.save(); G.translate(W / 2, H * (NG ? .2 : .24)); G.scale(k, k); let cx_ = 130; G.font = CHU(cx_); cx_ *= Math.min(1, W * .84 / G.measureText(s.s).width); vien(G, s.s, 0, 0, cx_, '#ffd93b', 28); G.restore(); } const het = (s.dai || 2.3) - .2; if (u > het) { G.fillStyle = `rgba(255,255,255,${kep((u - het) / .18)})`; G.fillRect(0, 0, W, H); } }
function phude(t) { const p = TL.phude.find(p => t >= p.a && t < p.b + .04); if (!p) return; const k = nay((t - p.a) / .14), co_ = NG ? 60 : VU ? 62 : 72, toi = NG ? 1500 : VU ? 1000 : 940; G.font = CHU(co_); let D = [p.tu]; if (G.measureText(p.tu.join(' ')).width > toi) { let b = 1e9; for (let i = 1; i < p.tu.length; i++) { const z = Math.max(G.measureText(p.tu.slice(0, i).join(' ')).width, G.measureText(p.tu.slice(i).join(' ')).width); if (z < b) { b = z; D = [p.tu.slice(0, i), p.tu.slice(i)]; } } } const tong = p.tu.join(' ').length, n_ = (t - p.a) / (p.b - p.a) * tong; let dem = 0; G.save(); G.translate(W / 2, NG ? 985 : VU ? H - 78 : 1580); if (VU && D.length > 1) G.translate(0, -34); G.scale(.88 + .12 * k, .88 + .12 * k); D.forEach((d, i) => { const y = (i - (D.length - 1) / 2) * co_ * 1.25; let x = -G.measureText(d.join(' ')).width / 2; for (const w of d) { const on = n_ >= dem && n_ < dem + w.length + 1; vien(G, w, x, y, co_, on ? (p.ke ? '#8fe3ff' : '#ffd93b') : '#fff', co_ * .24, DEN, 'left'); x += G.measureText(w + ' ').width; dem += w.length + 1; } }); G.restore(); }
function ve(t, ng) {
  NG = ng; VU = KB.kieu === 'ke' && !ng ? 1 : 0; W = ng ? 1920 : 1080; H = ng ? 1080 : VU ? 1240 : 1920;
  // Canvas phải đổi backing size theo tỷ lệ xuất. Nếu chỉ đổi W/H trong biến JS, phần canvas dư của lần render trước sẽ còn nguyên và chồng vào khung mới.
  const outputH = VU ? 1920 : H; if (C.width !== W || C.height !== outputH) { C.width = W; C.height = outputH; }
  try { ve_(t, ng); } finally { if (VU) { const h = 1240; H = 1920; dai(h); } }
}
const DAI_T = 290;
function dai(h) { // hai dải tên phim trên và dưới
  G.resetTransform(); G.globalAlpha = 1; G.drawImage(C, 0, 0, W, h, 0, DAI_T, W, h); const K = KB.khung || [KB.ten, ''], ve1 = (y0, y1, s, f, yc) => { const q = G.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, '#2a1018'); q.addColorStop(1, '#5e0f1c'); G.fillStyle = y0 ? '#17130f' : q; if (y0) { const q2 = G.createLinearGradient(0, y0, 0, y1); q2.addColorStop(0, '#5e0f1c'); q2.addColorStop(1, '#17130f'); G.fillStyle = q2; } G.fillRect(0, y0, W, y1 - y0); if (!s) return; const tu = s.toUpperCase().split(' '); let D = [tu.join(' ')], z = 88; G.font = CHU(z); if (G.measureText(D[0]).width > W * 1.12 && tu.length > 3) { let b = 1e9; for (let i = 1; i < tu.length; i++) { const a = [tu.slice(0, i).join(' '), tu.slice(i).join(' ')], w = Math.max(...a.map(x => G.measureText(x).width)); if (w < b) { b = w; D = a; } } } const w = Math.max(...D.map(x => G.measureText(x).width)); z = Math.min(z, z * W * .93 / w); D.forEach((x, i) => vien(G, x, W / 2, yc + (i - (D.length - 1) / 2) * z * 1.16, z, f, 16)); };
  ve1(0, DAI_T, K[0], '#ffd93b', DAI_T - 104); ve1(DAI_T + h, 1920, K[1], '#fff', DAI_T + h + 118); G.fillStyle = '#ffd93b'; G.fillRect(0, DAI_T - 6, W, 6); G.fillRect(0, DAI_T + h, W, 6);
}
function ve_(t, ng) { t = Math.max(0, Math.min(t, TL.T - .001)); const s = TL.cu.find(s => t >= s.t0 && t < s.t1) || TL.cu[TL.cu.length - 1], u = t - s.t0; G.resetTransform(); G.globalAlpha = 1; if (s.k === 'xoay') { xoay(s, t); if (KB.kieu === 'ke') phude(t); return; }
  if (s.k === 'hinh') { G.save(); const z = 1.25 * Math.max(W / BW, H / BH); G.filter = 'blur(7px) brightness(.62)'; G.drawImage(ANH[s.nen], W / 2 - BW * z / 2, H / 2 - BH * z / 2, BW * z, BH * z); G.filter = 'none'; G.translate(W / 2, H * .43); for (let i = 0; i < 14; i++) { G.rotate(TAU / 14); G.fillStyle = 'rgba(255,225,130,.13)'; G.beginPath(); G.moveTo(0, 0); G.lineTo(-90, -1400); G.lineTo(90, -1400); G.fill(); } const k = nay(u / .32) * (H / 1240) * (NG ? 1.25 : 1.35) * (1 + .03 * u); G.rotate(S_(t * 2.1) * .03); G.scale(k, k); DO[s.hinh](G, s.chu, u); G.restore(); phude(t); return; }
  const q = quay(s, t), T = g => g.setTransform(q.z, 0, 0, q.z, W / 2 - q.cx * q.z, H / 2 - q.cy * q.z); T(G); if (s.tia) { G.resetTransform(); G.fillStyle = '#b3162a'; G.fillRect(0, 0, W, H); G.save(); G.translate(W / 2, H * .5); G.rotate(t * .2); for (let i = 0; i < 16; i++) { G.rotate(TAU / 16); G.fillStyle = '#ffb52e'; G.beginPath(); G.moveTo(0, 0); G.lineTo(-170, -1800); G.lineTo(170, -1800); G.fill(); } G.restore(); T(G); } else G.drawImage(ANH[s.nen], 0, 0, BW, BH);
  const A = Object.keys(s.P).sort((a, b) => s.P[a].y - s.P[b].y || (a === s.ai) - (b === s.ai)), toi = TOI[s.nen]; if (toi) { if (LOP.width !== W || LOP.height !== H) { LOP.width = W; LOP.height = H; } const g = LOP.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.resetTransform(); g.clearRect(0, 0, W, H); T(g); A.forEach(a => ngvai(g, s, a, t)); g.resetTransform(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(16,20,48,${toi})`; g.fillRect(0, 0, W, H); G.resetTransform(); G.drawImage(LOP, 0, 0); } else A.forEach(a => ngvai(G, s, a, t));
  if (s.k === 'tat' && u > .4 && u < .75) { const p = s.P[s.voi]; T(G); G.translate(XX(s, s.voi) + (p.lat ? -85 : 85) * s.cs, s.sanY - 323 * s.cs); G.scale(s.cs / 1.3, s.cs / 1.3); G.rotate(u * 3); const z = nay((u - .4) / .15); G.scale(z, z); G.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? 52 : 120, k = i / 16 * TAU; G.lineTo(Math.cos(k) * r, S_(k) * r); } G.closePath(); G.fillStyle = '#ffd93b'; G.fill(); G.lineWidth = 9; G.strokeStyle = DEN; G.stroke(); }
  if (s.hinh && DO[s.hinh] && !Object.values(s.P).some(p => p.camDo && p.camDo.hinh === s.hinh)) { G.resetTransform(); G.save(); const w = Math.min(280, W * .26), h = w * 1.08, x = W - w / 2 - Math.min(30, W * .03), y = H * .72; G.globalAlpha = .94; G.fillStyle = 'rgba(255,253,246,.94)'; G.strokeStyle = 'rgba(35,31,42,.72)'; G.lineWidth = 7; G.shadowColor = 'rgba(0,0,0,.28)'; G.shadowBlur = 22; G.beginPath(); G.roundRect(x - w / 2, y - h / 2, w, h, 24); G.fill(); G.shadowBlur = 0; G.stroke(); G.save(); G.translate(x, y - 8); G.scale(w / 560, w / 560); DO[s.hinh](G, s.chu, u); G.restore(); G.restore(); }
  G.resetTransform(); if (s.nen === 'cong_biet_thu_mua') mua(t); if (s.k === 'ke') viem(.62); if (s.k === 'mat' || (s.k === 'tat' && u > .42 && u < 1) || (s.k === 'noi' && s.kieu !== 'toan' && ['soc', 'gian'].includes(s.P[s.ai].e) && u < .55)) vach(t, .6);
  if (s.moi && u < .22) { G.fillStyle = `rgba(255,255,255,${1 - u / .22})`; G.fillRect(0, 0, W, H); } if (s.chu) dau(s.chu, W / 2, NG ? 150 : 430, u - .25, '#d3222f', NG ? 84 : 100);
  if (s.k === 'ket') {
    const c = kep((u - .25) / .35);
    G.fillStyle = `rgba(12,10,26,${c * .76})`; G.fillRect(0, 0, W, H);
    G.save(); G.globalAlpha = c;
    const z = NG ? 68 : 64, maxW = W * .88, lines = [];
    G.font = CHU(z);
    for (const text of s.s) {
      let line = '';
      for (const word of text.split(/\s+/)) {
        const test = line ? line + ' ' + word : word;
        if (line && G.measureText(test).width > maxW) { lines.push(line); line = word; }
        else line = test;
      }
      if (line) lines.push(line);
    }
    const lineH = z * 1.34, startY = H * .45 - (lines.length - 1) * lineH / 2;
    lines.forEach((line, i) => {
      let size = z; G.font = CHU(size);
      const width = G.measureText(line).width;
      if (width > maxW) size *= maxW / width;
      vien(G, line, W / 2, startY + i * lineH, size, i === 0 ? '#ffd93b' : '#fff', size * .22);
    });
    G.restore();
  }
  if (KB.ten.trim() && !VU) { G.save(); const z = NG ? 30 : 38; G.font = CHU(z); const w = G.measureText(KB.ten).width + 56, x = NG ? 40 + w / 2 : W / 2, y = NG ? 62 : 200; G.fillStyle = 'rgba(18,14,12,.78)'; G.beginPath(); G.roundRect(x - w / 2, y - z, w, z * 2, z); G.fill(); vien(G, KB.ten, x, y + 2, z, "#ffd93b", .1); G.restore(); } phude(t);
}
let DUONG = n => n.startsWith('cu/') ? `../ke_chuyen/nen/${n.slice(3)}.jpg` : `nen/${n}.jpg`;
function bia(ng) { const s = TL.cu.find(s => s.k === 'tat') || TL.cu.find(s => s.k === 'mat') || TL.cu.find(s => s.k === 'noi' && s.P[s.ai].e === 'soc' && s.t0 > 3) || TL.cu.find(s => s.P) || TL.cu[0], pd = TL.phude, ten = KB.ten; TL.phude = []; KB.ten = ' '; ve(s.t0 + Math.min(.62, (s.t1 - s.t0) * .5), ng); TL.phude = pd; KB.ten = ten; if (KB.kieu === 'ke' && !ng) return; const q = G.createLinearGradient(0, H * .55, 0, H); q.addColorStop(0, 'rgba(10,8,20,0)'); q.addColorStop(1, 'rgba(10,8,20,.9)'); G.fillStyle = q; G.fillRect(0, 0, W, H); const co_ = ng ? 130 : 124; G.font = CHU(co_); const tu = ten.toUpperCase().split(' '), D = []; for (const w of tu) { const d = D[D.length - 1]; if (d && G.measureText([...d, w].join(' ')).width < W * .88) d.push(w); else D.push([w]); } D.forEach((d, i) => vien(G, d.join(' '), W / 2, H * (ng ? .9 : .84) - (D.length - 1 - i) * co_ * 1.15, co_, i % 2 ? '#fff' : '#ffd93b', 30)); }
async function nap(kb) { await document.fonts.load('900 40px T', 'Ắ'); for (const n of new Set(kb.canh.map(c => c.nen))) { const i = new Image(); if (ANH[n]) continue; if (n.startsWith('hp/')) { ANH[n] = anhNoi(n, BW, BH); continue; } i.src = DUONG(n); await i.decode(); ANH[n] = i; } if (CO_HP) for (const c of kb.canh) for (const o of c.muc) if (o.hinh && o.hinh.startsWith('hp:')) DO[o.hinh].tai(); }
