# AGENTS.md

Quyết định thiết kế và hành vi cần tuân thủ khi phát triển ứng dụng `app-b` (ngoài những gì code hiện có đã thể hiện rõ):

1. **Điều hướng 3 màn hình**: Header hiển thị tên ứng dụng `Đặt phòng họp` và 3 mục điều hướng `Đặt phòng`, `Phòng họp`, `Lịch của tôi`.
2. **Màu thương hiệu `#b3121b`**: Tên ứng dụng ở header, mục điều hướng đang chọn (chữ và gạch chân), các nút hành động chính (`Đặt phòng`, `Đặt phòng này`), và viền/chữ nút `Hủy lịch` dùng màu `#b3121b`.
3. **Danh sách dạng thẻ, không dùng bảng**: Mọi danh sách trên các màn (`Phòng họp`, `Lịch của tôi`) phải trình bày bằng thẻ (card) đáp ứng tốt trên màn hình điện thoại (1 cột trên màn nhỏ), không dùng `<table>`.
4. **Định dạng ngày `DD/MM/YYYY` trên giao diện**: Mọi ngày hiển thị cho người dùng (như `Ngày: 14/12/2026` ở `Phòng họp`, `14/12/2026 · 09:00–10:00` ở `Lịch của tôi`) viết theo dạng `ngày/tháng/năm`; dữ liệu lưu trữ và trao đổi qua API vẫn giữ `YYYY-MM-DD`.
5. **Màn hình `Phòng họp`**: Có bộ chọn ngày; mỗi thẻ phòng hiển thị tên phòng, sức chứa (`Sức chứa: X người`), các khung giờ đã đặt trong ngày đó (dạng `09:00–10:00 đã đặt`, chỉ tính lịch chưa hủy) hoặc `Còn trống cả ngày`, cùng nút `Đặt phòng này` chuyển sang màn `Đặt phòng` với phòng và ngày đã chọn sẵn.
6. **Không quản lý phòng họp**: Ứng dụng chỉ hiển thị danh sách phòng có sẵn; không có chức năng hay nút thêm, sửa, xóa phòng.
7. **Màn hình `Lịch của tôi`**: Chỉ có một người dùng thử là `Nam` (chưa làm đăng nhập), nên chỉ hiển thị các lịch của `Nam`. Mỗi thẻ gồm tiêu đề cuộc họp, tên phòng, `ngày · giờ bắt đầu–giờ kết thúc`, nhãn trạng thái (`Đã đặt` nền xanh lá hoặc `Đã hủy` nền xám), và nút `Hủy lịch` chỉ hiện khi trạng thái là `Đã đặt`.
8. **Hủy mềm (đổi trạng thái, không xóa dòng)**: Khi hủy lịch, cập nhật trạng thái bản ghi thành đã hủy thay vì xóa khỏi dữ liệu; lịch đã hủy vẫn hiển thị trong `Lịch của tôi` với nhãn `Đã hủy` và không còn chiếm chỗ khi kiểm tra trùng giờ đặt phòng.
9. **Xác nhận trước khi hủy**: Khi bấm `Hủy lịch`, phải hỏi xác nhận lại trước khi thực hiện hủy.
10. **Ngôn ngữ tiếng Việt**: Toàn bộ giao diện, nhãn trạng thái, hộp thoại xác nhận và thông báo cho người dùng phải bằng tiếng Việt.
11. **Không chép dữ liệu giả từ mockup**: Chỉ dùng dữ liệu thật từ API/CSDL, không chép tên, ảnh hay dữ liệu minh họa trong ảnh thiết kế (như `Ôn tập sprint`) vào ứng dụng.
