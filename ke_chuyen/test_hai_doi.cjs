// Chạy với node ke_chuyen/test_hai_doi.cjs từ thư mục gốc.
const assert = require('node:assert/strict');
const fs = require('node:fs');
global.window = global;
require('./may_dien.js');
for (const h of ['nam', 'namdt', 'namdoc', 'ngoitua', 'nhat']) assert.equal(typeof KC.HD[h], 'function', `Thiếu tư thế/hành động ${h}`);
const web = fs.readFileSync('web/src/ke_chuyen.html', 'utf8');
const src = web.split('const MAU_DOI = `')[1].split('`;')[0];
const kb = KC.parse(src);
assert.deepEqual(kb.bao, []);
assert.equal(kb.canh.length, 3);
assert.ok(kb.canh.every(c=>c.doi && c.co.join() === 'Nam,Tuấn'));
const loi = KC.loiCua(kb);
assert.equal(loi.length,11);
assert.ok(loi.every(q=>!q.loi.includes(':')));
for (const lengths of [undefined,loi.map((_,i)=>1+i*.13)]) {
  const tl = KC.build(KC.parse(src),lengths);
  const ds = tl.shots.map(s=>s.hai);
  assert.deepEqual(ds.slice(6,9).map(d=>d.zoom),[0,1,-1]);
  assert.equal(ds[3].sau[0].tien,8000000);
  assert.equal(ds[4].sau[0].tien,0);
  assert.equal(ds[2].sau[1].no,80000000);
  assert.equal(ds[9].tong,'Sau 4 năm · Giả định');
  assert.deepEqual(ds[9].sau.map(a=>[a.tien,a.no,a.hoc]),[[0,200000000,100],[10000000,0,null]]);
}
for (const invalid of ['NỢ TRÁI: -200000001','HỌC TRÁI: 130%','TIỀN TRÁI: 5 triệu']) {
  assert.ok(KC.parse(src.replace('HỌC TRÁI: 50%',invalid)).bao.length);
}
const cu = KC.parse(fs.readFileSync('ke_chuyen/MAU_CA_XOM.txt','utf8'));
assert.ok(KC.build(cu).shots.every(s=>!s.hai));
// Kiểm tra chỉ dẫn diễn xuất được giữ thành tư thế trong toàn bộ lời thoại.
const poseSrc = `TÊN: Thử tư thế
KIỂU: phim
CẢNH: phòng khách | Nam, Tuấn
[Tuấn: ngồi tựa lưng]
Tuấn: Cậu về muộn thế?
Nam: Tớ vừa tan làm.
CẢNH: phòng ngủ | Nam
[Nam: nằm nghỉ]
KỂ: Nam nằm xuống giường, không muốn nói thêm.
`;
KC.dat({ che: 'phim' }); // Bật đúng chế độ dựng phim như giao diện thực tế.
const poseKb = KC.parse(poseSrc);
assert.deepEqual(poseKb.bao, []);
const poseTl = KC.build(poseKb);
const canhKhach = poseTl.canh[0], tuan = canhKhach.A.find(a => a.ten === 'Tuấn');
assert.ok(tuan.ev.some(e => e.hanh === 'ngoitua'), 'Chỉ dẫn ngồi tựa lưng phải vào timeline');
const namKhach = canhKhach.A.find(a => a.ten === 'Nam');
assert.ok(namKhach.ev.some(e => e.hanh === 'ngoi_noi'), 'Thoại trong phòng khách phải dùng tư thế ngồi kèm cử chỉ nói');
assert.equal(typeof KC.HD.ngoi_noi, 'function', 'Thiếu dáng ngồi thoại');
assert.equal(tuan.ev[tuan.ev.length - 1].hanh, 'ngoitua', 'Nhân vật đã ngồi phải giữ nguyên tư thế khi thoại tiếp');
assert.ok(!tuan.ev.some(e => e.hanh === 'noi'), 'Thoại không được ghi đè tư thế ngồi thành đứng');
const standSrc = `TÊN: Đứng thoại
KIỂU: phim
CẢNH: sân bay | Nam
[ Nam: đứng ]
Nam: Tôi sẽ đi ngay.
`;
const standTl = KC.build(KC.parse(standSrc));
assert.ok(standTl.canh[0].A[0].ev.some(e => e.hanh === 'dung'), 'Chỉ dẫn đứng rõ ràng phải được giữ');
const canhNgu = poseTl.canh[1], nam = canhNgu.A.find(a => a.ten === 'Nam');
assert.ok(nam.ev.some(e => e.hanh === 'nam' || e.hanh === 'ngu'), 'Chỉ dẫn nằm phải vào timeline');
console.log('Hai cuộc đời OK');
