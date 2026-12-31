# Nhạc nền cho chế độ Tổng tài

## Cách dùng trong kịch bản

Có thể đặt `NHẠC:` ở đầu kịch bản để chọn nhạc mặc định cho toàn phim, hoặc đặt ngay sau `CẢNH:` để đổi nhạc cho riêng cảnh đó.

Ví dụ:

```text
NHẠC: tram_lang

CẢNH: Phòng họp
NHẠC: nhe_nhang
...

CẢNH: Nhà kho hoang
NHẠC: tram_lang
...

CẢNH: Hầm xe
NHẠC: tat
...
```

- Mã nhạc phải trùng tên tệp trong thư mục này, không ghi phần mở rộng.
- `tat` tắt nhạc nền ở cảnh đó.
- Nếu cảnh không có `NHẠC:`, máy dùng nhạc mặc định ở đầu kịch bản.
- Nhạc được lặp đủ thời lượng cảnh; khi đổi cảnh, hai bản nhạc chuyển chồng và fade trong khoảng 1 giây.
- Âm lượng nhạc vẫn chịu thiết lập `nhac_vol` của job.

## Nhạc hiện có trong repo

| Mã | Tệp | Gợi ý sử dụng |
|---|---|---|
| `tram_lang` | `tram_lang.m4a` | Bí mật, điều tra, tâm lý nặng |
| `nhe_nhang` | `nhe_nhang.m4a` | Đối thoại, chuyển cảnh, hồi tưởng |
| `tuoi_sang` | `tuoi_sang.m4a` | Không nên dùng cho series hình sự/kịch tính |

## Nguồn nhạc miễn phí có thể bổ sung

Các trang dưới đây liệt kê nhạc tải miễn phí theo Mixkit License. Trước khi phát hành video thương mại, cần tải trực tiếp từ trang chính thức và lưu lại bản điều khoản/giấy phép tại thời điểm tải.

- [Fright Night – Michael Ramir C.](https://mixkit.co/free-stock-music/mood/tension/) — piano, percussion, cinematic thriller; hợp cảnh điều tra và bí mật.
- [Echoes – Andrew Ev](https://mixkit.co/free-stock-music/mood/tension/) — drone/synth bí ẩn; hợp cảnh theo dõi, rình rập.
- [Epical Drums 01 – Grigoriy Nuzhny](https://mixkit.co/free-stock-music/mood/tension/) — percussion trailer; hợp cảnh truy đuổi và dồn dập.
- [Epical Drums 05 – Grigoriy Nuzhny](https://mixkit.co/free-stock-music/mood/tension/) — brass/drums; hợp cao trào và đối chất.
- [Vertigo – Eugenio Mininni](https://mixkit.co/free-stock-music/mood/tension/) — bass/electric guitar; hợp điều tra và âm mưu.
- [Greed – Arulo](https://mixkit.co/free-stock-music/mood/tension/) — bass/drums; hợp cảnh tham vọng, tiền bạc và tội phạm.

**Lưu ý:** Các bản Mixkit ở trên mới là danh sách nguồn đề xuất, chưa được tải vào repo. Chỉ thêm tệp âm thanh sau khi tải từ trang chính thức, kiểm tra định dạng và xác nhận giấy phép; đặt tên tệp theo mã không dấu, ví dụ `fright_night.mp3`, rồi dùng `NHẠC: fright_night`.
