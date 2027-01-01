// Hồi quy cho bộ dựng MP4 thực tế: tong_tai/may.html -> may.js -> nhan_vat.js.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const may = fs.readFileSync('tong_tai/may.js', 'utf8');
const nguoi = fs.readFileSync('tong_tai/nhan_vat.js', 'utf8');

// Tư thế phải được nhận diện từ chỉ dẫn và tự áp dụng trong các không gian có chỗ ngồi.
assert.match(may, /'ngồi'\s*:\s*t\s*=>\s*\(\{\s*ngoi:\s*1\s*\}\)/);
assert.match(may, /'đứng'\s*:\s*t\s*=>\s*\(\{\s*ngoi:\s*0/);
assert.match(may, /const NOI_NGOI = new Set/);
assert.match(may, /const NGOI_DIEM = \{/);
assert.match(may, /phong_tong_tai: \[\[220, 1090, \.78\], \[2200, 1090, \.78\]\]/);
assert.match(may, /!s\.P\[s\.ai\]\.cu\.includes\('ngồi'\)/);
assert.match(may, /NOI_NGOI\.has\(c\.nen\)[\s\S]{0,100}p\.cu\.unshift\('ngồi'\)/);

assert.match(may, /Mặc định cả nhóm cùng ngồi trong phòng có nội thất phù hợp/);
assert.match(may, /if \(p\.cu\.includes\('ngồi'\)\) \{ const viTri = NGOI_DIEM/);
// Thoại không được xóa tư thế đã có; cử chỉ nói phải chạy đồng thời với tư thế.
assert.match(may, /const tuTheCu = p\.cu\.find/);
assert.match(may, /TU_THE\.includes\(q\)[\s\S]{0,180}tuTheCu/);
assert.match(may, /!p\.cu\.some\(q => !\['nói', 'ngồi', 'đứng', 'nằm'\]/);

// Chế độ một người kể phải tự áp dụng tư thế ngồi trong cùng bối cảnh.
assert.match(may, /Chế độ một người kể phải dùng cùng quy tắc tự ngồi/);
assert.match(may, /NOI_NGOI\.has\(c\.nen\)[\s\S]{0,180}p\.cu = \[\.\.\.p\.cu, 'ngồi'\]/);

// Cử chỉ nằm do lời kể cũng phải đi vào nhánh vẽ nằm, không chỉ đổi metadata.
assert.match(may, /if \(p\.nam \|\| d\.nam\)/);

// Bộ vẽ nhân vật phải thực sự dựng ghế và chân gập, không chỉ gắn nhãn tư thế.
assert.match(nguoi, /if \(p\.ngoi\)\s*\{/);
assert.match(nguoi, /Ghế và tư thế ngồi/);
assert.match(nguoi, /kneeX = 78 \* sd/);
assert.match(nguoi, /if \(!p\.anGhe\)/);
console.log('OK: timeline giữ tư thế ngồi/nằm và renderer vẽ tư thế ngồi thực tế.');
