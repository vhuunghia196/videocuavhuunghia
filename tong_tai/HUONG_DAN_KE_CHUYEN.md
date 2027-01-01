# Hướng dẫn viết lời kể có phân cảnh hành động

Máy dựng tự phân tích nội dung sau `KỂ:` để chọn nhân vật, nét mặt, cử chỉ, đạo cụ và một số chuyển động có sẵn. Không cần viết một đoạn văn dài mô tả toàn bộ hành động trong cùng một cú máy.

## Cách viết khuyến nghị

- Mỗi dòng `KỂ:` nên chứa một nhịp hình hoặc một hành động chính.
- Khi có nhiều hành động nối tiếp, tách thành nhiều câu hoặc nhiều dòng `KỂ:`.
- Gọi đúng tên nhân vật trong `VAI:` để máy dựng lấy đúng nhân vật làm trọng tâm.
- Nhắc tên đồ vật cụ thể trong câu kể để máy dựng thử chèn hình đồ vật tương ứng.
- Cả `KỂ:` trong chế độ thoại thông thường và chế độ `KIỂU: một người kể` đều phân tích lời kể để kích hoạt hành động; các cụm `bước vào`, `bỏ chạy`, `tát` có thể kích hoạt chuyển động đã được hỗ trợ.
- Các cụm `bước tới`, `bước đến`, `đi tới`, `đi đến`, `tiến lại gần`, `chạy tới`, `chạy đến`, `băng qua` hoặc `đi về phía` có thể khiến nhân vật di chuyển trong không gian cảnh; khi câu kể nhắc hai nhân vật, nhân vật chủ thể sẽ tiến về phía người còn lại.
- Khi lời kể mô tả nhân vật `cầm`, `nhặt`, `lấy`, `rút`, `giơ`, `đưa`, `trao`, `nắm` hoặc `xách` một đạo cụ nhận diện được, đạo cụ có thể được gắn vào bàn tay nhân vật thay vì chỉ xuất hiện như hình minh họa bên cạnh.
- Cụm `đặt xuống`, `buông`, `thả ra` hoặc `trả lại` kết thúc trạng thái cầm đạo cụ.
- Các cụm `quỳ xuống`, `quỳ gối`, `khuỵu gối`, `cúi đầu`, `che miệng`, `ôm đầu`, `run rẩy`, `chỉ tay`, `đưa cho`, `giật lấy`, `bắt tay`, `nắm tay` và `ôm lấy` được ánh xạ sang cử chỉ/nét mặt hiện có; với tương tác hai người, máy ưu tiên dựng cả hai nhân vật trong cùng cú máy.
- Các cụm `ngồi`, `ngồi xuống`, `ngồi trên ghế`, `ngồi tựa lưng`, `nằm`, `nằm nghỉ`, `nằm trên giường`, `đứng dậy` được nhận diện thành tư thế cơ thể. Tư thế ngồi có ghế và chân gập được vẽ trực tiếp; tư thế nằm dùng hoạt cảnh giường.
- Trong các bối cảnh có chỗ ngồi, nhân vật tự chuyển sang ngồi khi thoại hoặc lời kể nếu kịch bản không chỉ định tư thế khác. Cơ chế tự ngồi phải hoạt động ở cả chế độ thoại và `KIỂU: một người kể`; tư thế ngồi/nằm/quỳ/đứng được giữ theo chỉ dẫn, cử chỉ tay khi nói vẫn hoạt động đồng thời. Với các nền đã được kiểm tra (phòng tổng tài, biệt thự, phòng họp, phòng bệnh VIP, phòng cô dâu, khuê phòng và quán cà phê), bộ dựng đặt nhân vật vào tọa độ ghế/sofa/giường có sẵn trong ảnh và không vẽ trùng thêm ghế. Với nền chưa có tọa độ nội thất đã xác nhận, nhân vật dùng ghế bổ sung do bộ vẽ tạo ra; không được mặc định rằng đổi dáng nhân vật là đã tạo được tương tác với nội thất.
- Dùng `HÌNH:` riêng khi cần chắc chắn một đạo cụ phải xuất hiện; đạo cụ nhận diện tự động chỉ là hỗ trợ.

## Ví dụ

```text
KỂ: Lan bước vào phòng, trên tay cầm chiếc phong bì cũ.
KỂ: Lan đặt phong bì xuống bàn rồi chậm rãi mở ra.
KỂ: Lan phát hiện bên trong là bức ảnh mẹ cô đứng cạnh Phong.
KỂ: Lan sững người, bàn tay run rẩy.
KỂ: Minh bất ngờ lao tới, giật lấy bức ảnh khỏi tay Lan.
KỂ: Lan tát Minh. Anh ta lùi lại, ôm mặt.
KỂ: Minh bỏ chạy khỏi căn phòng.
```

## Máy dựng tự xử lý những gì?

- Tách câu kể theo dấu câu thành các đoạn thoại thuyết minh riêng, mỗi đoạn có cú máy riêng ở cả chế độ thoại và một người kể.
- Nhận diện tên nhân vật được khai báo trong `VAI:`, ưu tiên cận cảnh nhân vật được nhắc đến; nếu có hai nhân vật thì ưu tiên cú máy đôi.
- Nhận diện một số từ khóa cảm xúc và cử chỉ, sau đó ánh xạ về đúng bộ nét mặt/cử chỉ có sẵn.
- Nhận diện một số đạo cụ có trong kho và hiển thị chúng như hình minh họa trong cú máy; với câu kể có động từ cầm/nắm phù hợp, có thể gắn đạo cụ vào tay nhân vật.
- Nội dung di chuyển được dựng bằng hoạt ảnh bước chân và nội suy vị trí trong vùng đứng của bối cảnh; camera tự lia theo nhân vật trong cú máy di chuyển. Máy chưa tự tìm đường vòng qua bàn ghế hay vật cản.
- Kho đạo cụ có thêm `sổ kế toán`, `con dấu` và `camera giám sát`; các cách gọi như `sổ cái`, `dấu đỏ`, `mộc công ty`, `camera an ninh` cũng được nhận diện.
- Với một số động từ đã hỗ trợ, máy dựng có thể dùng chuyển động bước vào, rời khỏi khung hình hoặc động tác tát.
- Khi lời kể nhắc rõ tên hai nhân vật và hành động giữa họ (ví dụ `Lan bắt tay Minh` hoặc `Lan tát Minh`), máy có thể xác định chủ thể/đối tượng, điều chỉnh nét mặt và hướng nhìn tương ứng.

## Giới hạn cần biết

Máy dựng hiện dùng nhân vật hoạt hình 2D vẽ bằng Canvas, không phải model 3D có xương khớp. Chuyển động đi bộ và cầm đạo cụ là hoạt ảnh 2D được mô phỏng; chưa có va chạm vật lý, bàn tay nắm khớp chính xác, mở khóa, mở ngăn kéo, giằng co phức tạp, lái xe hay chạy đuổi. Với những đoạn đó, hãy chia thành nhiều nhịp kể ngắn, nhắc rõ nhân vật và đạo cụ trong từng câu. Không nên viết một câu kể dài rồi kỳ vọng máy tự dựng thành một chuỗi hành động điện ảnh hoàn chỉnh.


## Bộ bối cảnh và đạo cụ văn phòng kế toán

- `phòng kế toán`, `văn phòng kế toán`, `phòng tài chính`, `phòng kiểm toán`, `phòng chứng từ` dùng nền văn phòng có sẵn trong kho; `phòng lưu trữ`, `kho hồ sơ`, `kho chứng từ` dùng nền kho hàng.
- Đạo cụ kế toán mới: `máy in`, `máy scan`, `máy tính cầm tay`, `tủ hồ sơ`, `thùng hồ sơ`, `hóa đơn`, `phiếu thu`, `phiếu chi`, `bảng đối chiếu`, `két sắt`, `bút ký`, `kẹp giấy`.
- Lời kể có các hành động `đối chiếu`, `kiểm tra sổ`, `so sánh số liệu`, `rà soát`, `kiểm đếm`, `ghi sổ`, `ký tên`, `nhập số liệu` sẽ ưu tiên dáng `nhìn tay`; các hành động `đóng dấu`, `in hóa đơn`, `scan tài liệu`, `xếp hồ sơ`, `cất hồ sơ` sẽ ưu tiên dáng `đưa tay`. Đây là hoạt cảnh minh họa bằng cử chỉ hiện có, không mô phỏng chính xác thao tác ngón tay.
- Có thể gọi đạo cụ bằng `HÌNH: hóa đơn`, `HÌNH: phiếu thu`, `HÌNH: máy in`, `HÌNH: tủ hồ sơ`...; tên đồ vật trong `HÌNH:` phải khớp kho đạo cụ.
