# Xưởng video: dán kịch bản, ra video

Phần mềm chạy trên trình duyệt, biến **một kịch bản chữ** thành **video hoàn chỉnh**: có hình, nhân vật diễn, giọng đọc tiếng Việt, phụ đề, nhạc nền và ảnh bìa. Dùng được trên điện thoại và máy tính.

Trang này dành cho người muốn **tự dựng một bản cho mình**, hoặc muốn **hiểu cách làm ra một phần mềm như vậy**.

![Bốn ảnh bìa do phần mềm tự làm từ kịch bản chữ](docs/anh/phim_anime.jpg)

**Đi nhanh tới:** [Làm được gì](#làm-được-gì) · [Chạy như thế nào](#phần-mềm-chạy-như-thế-nào) · [Tự cài một bản](#tự-cài-một-bản-cho-mình) · [Cách dùng](#cách-dùng) · [Thử trên máy tính](#thử-trên-máy-tính-không-cần-cài-web) · [Sửa và thêm](#sửa-và-thêm-nhân-vật-cảnh-cử-chỉ) · [Tự làm phần mềm tương tự](#tự-làm-một-phần-mềm-tương-tự) · [Lỗi hay gặp](#lỗi-hay-gặp)

## Làm được gì

| Mục trên trang | Loại video | Máy dựng |
|---|---|---|
| **Anime** | Phim vẽ kiểu anime: một người kể, nhiều vai nói chuyện, truyện cổ tích. Cảnh và nhân vật vẽ hoàn toàn bằng code | `anime/` |
| **Kịch tính** | Phim ngắn nhiều tập kiểu tổng tài, trọng sinh | `tong_tai/` |
| **Kể chuyện** | Phim người que, phim nền tranh | `ke_chuyen/` |
| **Vẽ tay** | Bàn tay vẽ từng nét lên bảng, hợp video kiến thức | `engine/` |
| **Phim hay** | Phim hoạt hình 2D nền tranh | kho riêng [Phim-hay](https://github.com/kenhgt247/Phim-hay) |

![Trang Anime trên máy tính: ba bước nằm cạnh nhau](docs/anh/trang_web.jpg)

## Phần mềm chạy như thế nào

```mermaid
flowchart LR
  A[Bạn dán kịch bản<br>trên trang web] --> B[Cloudflare Worker<br>giữ mật khẩu, nhận lệnh]
  B --> C[GitHub Actions<br>máy dựng]
  C --> D[VieNeu-TTS đọc lời<br>Whisper nghe lại]
  D --> E[Trình duyệt ẩn<br>vẽ từng khung hình]
  E --> F[ffmpeg ghép<br>hình và tiếng]
  F --> G[GitHub Releases<br>cất video]
  G --> A
```

Không cần thuê máy chủ. Ba dịch vụ chia nhau việc:

- **Cloudflare Workers** chạy trang web. Trang không tự dựng phim, chỉ nhận kịch bản rồi gọi máy dựng.
- **GitHub Actions** là máy dựng: mỗi lần bấm "Dựng phim", GitHub mở một máy tạm, làm xong thì tắt.
- **GitHub Releases** là nơi cất video. Trang web lấy video từ đó cho bạn xem và tải.

## Tự cài một bản cho mình

Mất khoảng 30 phút. Không cần cài gì lên máy tính, mọi thao tác làm trên trình duyệt.

**Cần có:** một tài khoản [GitHub](https://github.com/signup) và một tài khoản [Cloudflare](https://dash.cloudflare.com/sign-up). Gói miễn phí của cả hai là đủ để bắt đầu.

> [!WARNING]
> Kho nên để **công khai (Public)**, vì GitHub cho kho công khai dùng máy dựng miễn phí. Đổi lại, **ai cũng xem được mã, kịch bản và video** trong kho. Đừng đưa vào thông tin riêng tư, giọng nói của người khác, hay mật khẩu.

### Bước 1. Chép kho về tài khoản của bạn

1. Bấm **Fork** ở góc trên trang này, rồi **Create fork**.
2. Mở kho vừa chép, vào tab **Actions**, bấm nút xanh đồng ý cho chạy.

### Bước 2. Sửa hai chỗ đang ghi tài khoản cũ

Mở từng tệp trên GitHub, bấm hình cây bút để sửa, xong bấm **Commit changes**.

| Tệp | Dòng cần sửa | Sửa thành |
|---|---|---|
| `web/wrangler.toml` | `REPO = "kenhgt247/video"` | `REPO = "tên-bạn/tên-kho"` |
| `.github/workflows/deploy-web.yml` | `CLOUDFLARE_ACCOUNT_ID: ...` | Mã tài khoản Cloudflare của bạn |

Mã tài khoản (Account ID) nằm trong trang quản lý Cloudflare, mục **Workers & Pages**. Mở mục này ít nhất một lần để Cloudflare tạo cho bạn địa chỉ `workers.dev`. Trong `web/wrangler.toml` bạn cũng có thể đổi `name`, tên này sẽ thành địa chỉ trang web.

Lưu xong, tab Actions có thể báo đỏ ở **Dang trang web**. Không sao, vì chưa có chìa khóa. Làm tiếp hai bước dưới là hết.

### Bước 3. Lấy hai chìa khóa

1. **Của GitHub:** ảnh đại diện → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**. Chọn **chỉ kho vừa chép**, cho hai quyền **Actions** và **Contents** ở mức **Read and write**.
2. **Của Cloudflare:** **My Profile** → **API Tokens** → **Create Token** → mẫu **Edit Cloudflare Workers**.

Chìa khóa chỉ hiện một lần, hãy chép ngay. Chìa khóa GitHub có hạn dùng, hết hạn thì tạo cái mới và thay vào Bước 4.

### Bước 4. Cất chìa khóa vào kho

Trong kho của bạn: **Settings** → **Secrets and variables** → **Actions** → **New repository secret**. Thêm từng cái:

| Tên | Giá trị | Bắt buộc |
|---|---|---|
| `GH_PAT` | Chìa khóa GitHub | Có |
| `CF_API_TOKEN` | Chìa khóa Cloudflare | Có |
| `APP_PASSWORD` | Mật khẩu vào trang web, bạn tự đặt, nên dài và khó đoán | Có |
| `CLAUDE_KEY` | Khóa Claude API, cho nút "Claude viết kịch bản" ở trang Vẽ tay. Tính tiền theo lượt | Không |
| `SUPADATA_KEY` | Khóa [Supadata](https://supadata.ai), để lấy lời từ link video | Không |

Không viết chìa khóa vào bất kỳ tệp nào trong kho.

### Bước 5. Đăng trang web

Tab **Actions** → **Dang trang web** → **Run workflow**. Khi có dấu tích xanh, bấm vào lần chạy đó, mở mục **Dang web** để thấy địa chỉ, dạng `https://hdvetay.<tên-của-bạn>.workers.dev`.

Mở địa chỉ, nhập mật khẩu là dùng được. Từ đó, mỗi lần bạn sửa thư mục `web/` ở nhánh `main`, trang tự cập nhật.

### Bước 6. Thay thương hiệu

Bản này đang mang tên Du Học Hải Dương và Bùi Văn Bắc. Trước khi đăng video của bạn, hãy thay:

- **Logo:** `engine/assets/logo.png`
- **Bàn tay cầm bút có chữ:** `engine/assets/hand.png` và `hand_to.png`
- **Số điện thoại mặc định:** dòng `DEFAULT_PHONE` trong `engine/lam_video.py`, và các chỗ có `Hotline/Zalo` trong `web/src/page.html`
- **Tên kênh:** dòng `PH_BRAND` trong `web/src/worker.js`; tìm chữ `Bùi Văn Bắc` trong `web/src/ke_chuyen.html` và `ke_chuyen/may_dien.js`

## Cách dùng

1. **Lấy câu lệnh.** Chọn loại phim, bấm chép câu lệnh, dán vào ChatGPT, Gemini hoặc Claude. AI viết ra kịch bản đúng dạng phần mềm đọc được.
2. **Dán kịch bản.** Phần mềm báo ngay chỗ nào nó chưa vẽ được.
3. **Xem thử rồi dựng.** Phim ngắn thường mất khoảng 3 đến 8 phút. Tắt trang máy vẫn chạy tiếp.

Kịch bản trông như thế này:

```text
TÊN: Bát mì của mẹ
VAI: Nam = du học sinh nam; Mẹ = mẹ quê

CẢNH: phòng trọ, đêm + trong nhà ở quê | Nam, Mẹ
[Nam: gọi điện, cười]
Mẹ (ấm áp): Con ăn cơm chưa?
Nam (cười): Con ăn rồi. Có cả canh cá mẹ ạ.
KỂ: Mẹ im một lúc.

KẾT: Đi xa mấy năm, | mẹ vẫn hỏi một câu.
```

Trang **Anime** còn nhận cả truyện viết thường, không cần định dạng: máy tự chọn cảnh và cử chỉ.

Kịch bản mẫu nằm ở `anime/mau/`, `tong_tai/phim/`, `ke_chuyen/MAU_*.txt` và `KICH_BAN_MAU.txt`. Cách viết kỹ hơn cho trang Vẽ tay và Kể chuyện: [docs/CHI_TIET_KICH_BAN.md](docs/CHI_TIET_KICH_BAN.md).

## Thử trên máy tính, không cần cài web

Dành cho người muốn sửa máy dựng. Cần Python 3.12, `ffmpeg` và Google Chrome.

```bash
git clone https://github.com/kenhgt247/video.git
cd video
pip install -r requirements.txt -r ke_chuyen/requirements.txt
playwright install chromium

# Dựng thử một phim anime. FAKE_TTS=1: dùng tiếng bíp thay giọng đọc cho nhanh
FAKE_TTS=1 python anime/lam_phim.py anime/mau/co_tich.txt ra_thu
```

Trên Windows, chạy trong WSL hoặc Git Bash. Video nằm trong thư mục `ra_thu`. Máy không có card đồ họa vẽ chậm: phim 1 phút có thể mất từ nửa tiếng trở lên.

Muốn có giọng đọc thật thì cài thêm VieNeu rồi bỏ `FAKE_TTS=1`:

```bash
pip install vieneu==3.8.7 tokenizers==0.22.2 huggingface-hub==1.33.0 --extra-index-url https://download.pytorch.org/whl/cpu
```

Các máy dựng khác nhận một tệp `job.json` có dạng `{"id": "thu", "script": "nội dung kịch bản"}`:

```bash
python tong_tai/lam_phim.py job.json ra_thu       # Kịch tính
python ke_chuyen/dung_phim.py job.json ra_thu     # Kể chuyện
python engine/lam_video.py job.json ra_thu        # Vẽ tay
```

## Các thư mục

```text
web/                  trang web
  src/worker.js         máy chủ nhỏ: mật khẩu, gọi máy dựng, trả video
  src/*.html            mỗi loại phim một trang; chung.html là menu dùng chung
.github/workflows/    lệnh cho máy dựng của GitHub, mỗi loại phim một tệp
anime/                phim anime
  vai.js                nhân vật          kho.js, canh_*.js     các cảnh
  cam_tay.js            đồ cầm tay, kính  ve_them.js            đọc bản vẽ VẼ ĐỒ, VẼ CẢNH
  khuon.js              nội thất dựng sẵn canh_khuon.js         cảnh ghép từ vài dòng chữ
  cam_tay2.js           thêm đồ, khuôn đồ lạ
  ghep_vai.js           ghép người từ lời tả, mũ, nghề
  hinh_chung.js         kho hình gộp cho các phần mềm khác (máy tự sinh, đừng sửa tay)
  gop_hinh.py           chạy lại tệp này sau khi sửa đồ vật, bối cảnh
  may_ve.js             bảng "Máy đã vẽ thêm" của Kể chuyện, Kịch tính
  net_but.js            đổi hình 3D thành nét bút cho Vẽ tay
  o_thieu.js            Vẽ tay: tìm hình cho ô còn thiếu
  dien_vien.js          cử chỉ, nét mặt   may.js                đọc kịch bản, chọn góc máy
  nguoi3d.js            vẽ người          lam_phim.py           lồng tiếng, xuất video
tong_tai/             phim kịch tính
ke_chuyen/            phim người que; dung_phim.py có phần giọng đọc dùng chung
engine/               video vẽ tay, kho hình, nhạc, từ điển phát âm (phat_am.json)
```

## Sửa và thêm nhân vật, cảnh, cử chỉ

Mọi thứ trong phim anime là chữ và số trong code, không phải tệp ảnh.

**Thêm nhân vật:** thêm một dòng cạnh các dòng `V(...)` có sẵn trong `anime/vai.js`:

```js
V('tai_xe', 'Tài xế', ['tài xế', 'bác tài'], {
  toc: 5, ao: m('#4c9a6a'), aoK: 'so_mi', quan: m('#8a7a5a'), giong: 'Quốc Tuấn'
});
```

Lần lượt là mã, tên hiện ra, các cách gọi trong kịch bản, rồi kiểu tóc, màu áo, kiểu áo, màu quần và giọng đọc.

**Thêm cử chỉ:** thêm một dòng vào `CUCHI` trong `anime/dien_vien.js`, ghi vị trí hai bàn tay và độ nghiêng của thân, đầu.

**Hành động người que trong phim kể chuyện:** khai báo từ khóa trong `HANH` và tư thế tương ứng trong `HD` tại `ke_chuyen/may_dien.js`. Máy hiện hỗ trợ ngồi ghế, ngồi tựa lưng, ngồi gục, nằm nghỉ/nằm trên sofa, nằm đọc sách, nằm dùng điện thoại, ngủ trên giường, đứng dậy, cúi nhặt đồ và nhiều hoạt động đời thường khác. Viết hành động trong ngoặc vuông ngay trước lời thoại/lời kể, ví dụ `[Nam: ngồi tựa lưng]` hoặc `[Nam: nằm đọc sách]`; chuyển động được giữ trong cảnh và chuyển tư thế mượt khi sang hành động kế tiếp.

**Vẽ thử:** điện thoại và máy Mac tự vẽ ngay trên trang. Máy tính Windows, Linux thì máy chủ vẽ giúp (`.github/workflows/xem-thu.yml`), vì bộ vẽ 3D làm đơ máy yếu.

**Không cần thêm bằng tay:** đồ vật hay bối cảnh kịch bản nhắc tới mà kho chưa có, trang Anime nhờ Workers AI (phần miễn phí của Cloudflare) chọn món và màu từ khuôn dựng sẵn rồi nối vào cuối kịch bản. Cách viết khối: xem `docs/CHI_TIET_KICH_BAN.md`.

**Thêm cảnh:** chép một cảnh gần giống trong `anime/canh_duhoc.js` rồi sửa đồ đạc và màu. Nhớ thêm tên gọi của cảnh vào `NOI_` trong `anime/may.js`.

**Sửa từ đọc sai:** thêm từ và cách đọc vào `engine/phat_am.json`, hoặc dùng mục "Từ điển đọc" ở trang Vẽ tay.

## Tự làm một phần mềm tương tự

Không biết lập trình vẫn làm được nếu có một trợ lý AI viết code cùng. Quan trọng là làm đúng thứ tự, mỗi bước ra một thứ xem được.

1. **Một cảnh, một nhân vật, 10 giây.** Chưa cần giọng, chưa cần web. Hình chưa đẹp thì chưa đi tiếp.
2. **Quy ước viết kịch bản.** Chốt vài lệnh đơn giản như `CẢNH:`, `Tên (nét mặt): lời nói`. Người đọc hiểu, máy cũng đọc được.
3. **Máy đọc kịch bản.** Biến chữ thành danh sách: giây nào, ai, ở đâu, làm gì, góc máy nào. Gặp từ lạ thì báo lỗi rõ ràng, đừng im lặng bỏ qua.
4. **Giọng đọc.** Cho máy đọc trước, đo độ dài từng câu, rồi mới xếp giờ cho hình. Làm ngược lại thì miệng và phụ đề sẽ lệch.
5. **Xuất video.** Mở trình duyệt ẩn, vẽ từng khung hình, chuyển cho `ffmpeg` ghép với tiếng.
6. **Đưa lên máy dựng.** Chia phim thành nhiều khúc cho nhiều máy vẽ cùng lúc rồi ghép lại.
7. **Trang web.** Làm sau cùng, chỉ gồm ba việc: lấy câu lệnh, dán kịch bản, dựng phim.

**Kinh nghiệm rút ra khi làm kho này:**

- **Bản xem thử và bản dựng thật dùng chung một mã vẽ.** Nhờ vậy xem sao ra vậy.
- **Câu lệnh gửi cho AI lấy danh sách cảnh, nhân vật từ chính phần mềm.** Thêm một cảnh mới thì câu lệnh tự có cảnh đó.
- **Cho máy nghe lại giọng đọc.** Mỗi câu đọc vài lượt, Whisper chép lại, giữ lượt giống kịch bản nhất.
- **Máy của GitHub không có card đồ họa.** Cài Mesa giúp vẽ 3D nhanh hơn từ 20 đến 50 lần so với bộ vẽ mặc định của Chrome.
- **Khúc nào hỏng thì tự vẽ lại khúc đó,** đừng bắt làm lại cả phim.
- **Luôn mở video thật ra xem.** Có lần máy báo thành công nhưng mấy giây đầu mất cả căn phòng.

Câu mở đầu bạn có thể gửi cho AI:

```text
Tôi muốn làm phần mềm biến kịch bản chữ thành video hoạt hình khung dọc 1080x1920.
Tôi không biết lập trình. Hãy làm từng bước nhỏ, mỗi bước cho tôi xem được hình hoặc video.
Bước đầu: vẽ bằng code một căn phòng và một nhân vật, nhân vật vẫy tay trong 10 giây.
Hãy tham khảo cách chia thư mục của kho https://github.com/kenhgt247/video, thư mục anime.
```

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| "GitHub không nhận lệnh dựng (401)" hoặc "(403)" | Chìa khóa `GH_PAT` hết hạn hoặc thiếu quyền Actions, Contents. Tạo lại, thay vào Secrets, rồi chạy lại **Dang trang web** |
| "GitHub không nhận lệnh dựng (404)" | Dòng `REPO` trong `web/wrangler.toml` chưa đúng, hoặc chìa khóa chưa được chọn kho này |
| Bước đăng web báo lỗi Cloudflare | Kiểm tra `CLOUDFLARE_ACCOUNT_ID` và `CF_API_TOKEN` |
| Chờ mãi không thấy dựng | Vào tab **Actions** xem đã bật chưa. Kho riêng tư có thể đã hết số phút miễn phí |
| Lần dựng đầu rất lâu | Bình thường: máy phải tải thư viện và mô hình giọng đọc, các lần sau nhanh hơn |
| Đọc sai một từ | Thêm từ đó vào `engine/phat_am.json` |
| Kịch bản báo "chưa có cảnh" | Dùng cảnh trong danh sách trên trang, hoặc tự thêm cảnh mới |

## Xây trên những công cụ này

[VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS) (giọng đọc tiếng Việt) · [faster-whisper](https://github.com/SYSTRAN/faster-whisper) (kiểm tra giọng) · [Playwright](https://playwright.dev) · [FFmpeg](https://ffmpeg.org) · [Mesa](https://mesa3d.org) · [Cloudflare Workers](https://workers.cloudflare.com) · [GitHub Actions](https://github.com/features/actions)

## Quyền sử dụng

Bạn có thể chép kho về để học và dùng thử cho riêng mình. Kho chưa gắn giấy phép mã nguồn mở, nên nếu muốn dùng mã hoặc hình để kinh doanh hay phát hành lại, hãy mở một **Issue** để hỏi trước.

Khi đăng video của bạn, hãy thay tên và logo Du Học Hải Dương, Bùi Văn Bắc bằng của bạn (xem Bước 6).
