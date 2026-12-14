# So sánh lượt A và lượt B

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | **Điều hướng 3 màn hình**: Header hiển thị tên ứng dụng `Đặt phòng họp` và 3 mục điều hướng `Đặt phòng`, `Phòng họp`, `Lịch của tôi`. | Mở trang web, quan sát thanh header trên cùng. | Không đạt | Đạt | ![alt text](image.png) |

| 2 | **Màu thương hiệu `#b3121b`**: Tên ứng dụng ở header, mục điều hướng đang chọn (chữ và gạch chân), các nút hành động chính (`Đặt phòng`, `Đặt phòng này`), và viền/chữ nút `Hủy lịch` dùng màu `#b3121b`. | Quan sát màu sắc trên header, tab đang chọn và các nút; có thể kiểm tra mã màu bằng DevTools Inspect. | Không đạt | Đạt | Lượt A dùng màu xanh dương `#2563eb` cho tab đang chọn và nút `Đặt phòng`, nút `Hủy lịch` nền đỏ `#dc2626` chữ trắng. Lượt B dùng đúng `#b3121b` cho `.brand-title`, `.nav-tab.active`, `.btn-primary` và viền/chữ `.btn-outline-danger`. |

| 3 | **Danh sách dạng thẻ, không dùng bảng**: Mọi danh sách trên các màn (`Phòng họp`, `Lịch của tôi`) phải trình bày bằng thẻ (card) đáp ứng tốt trên màn hình điện thoại (1 cột trên màn nhỏ), không dùng `<table>`. | Mở màn `Phòng họp` và `Lịch của tôi`, thu nhỏ trình duyệt hoặc bật chế độ mobile (`<= 640px`) trong DevTools. | Đạt | Đạt | Cả hai lượt đều dùng thẻ `<article className="card">`, không dùng `<table>`, và hiển thị 1 cột trên màn hình nhỏ. |

| 4 | **Định dạng ngày `DD/MM/YYYY` trên giao diện**: Mọi ngày hiển thị cho người dùng viết theo dạng `ngày/tháng/năm`; dữ liệu lưu trữ và trao đổi qua API vẫn giữ `YYYY-MM-DD`. | Xem ngày hiển thị ở `Phòng họp` và `Lịch của tôi`; kiểm tra tab Network khi gọi `/api/bookings`. | Không đạt | Đạt | Lượt A hiển thị nguyên chuỗi ISO `2026-12-14`. Lượt B dùng `formatDate` hiển thị `14/12/2026` trên giao diện (`Ngày: 14/12/2026`, `14/12/2026 · 09:00–10:00`), còn API/DB vẫn giữ `YYYY-MM-DD`. |

| 5 | **Màn hình `Phòng họp`**: Có bộ chọn ngày; mỗi thẻ phòng hiển thị tên phòng, sức chứa (`Sức chứa: X người`), các khung giờ đã đặt trong ngày đó (dạng `09:00–10:00 đã đặt`, chỉ tính lịch chưa hủy) hoặc `Còn trống cả ngày`, cùng nút `Đặt phòng này` chuyển sang màn `Đặt phòng` với phòng và ngày đã chọn sẵn. | Vào màn `Phòng họp`, đổi ngày trên bộ chọn ngày, kiểm tra thông tin trên thẻ và bấm `Đặt phòng này`. | Không đạt | Đạt | Lượt A không có bộ chọn ngày, hiện tất cả lịch mọi ngày kèm tiêu đề + tên người đặt, không có nút `Đặt phòng này` để chuyển màn. Lượt B có bộ chọn ngày, hiển thị đúng `HH:MM–HH:MM đã đặt` hoặc `Còn trống cả ngày`, bấm `Đặt phòng này` chuyển sang tab `Đặt phòng` với phòng và ngày điền sẵn. |

| 6 | **Không quản lý phòng họp**: Ứng dụng chỉ hiển thị danh sách phòng có sẵn; không có chức năng hay nút thêm, sửa, xóa phòng. | Quan sát toàn bộ màn `Phòng họp` xem có nút Thêm / Sửa / Xóa phòng không. | Đạt | Đạt | Cả hai lượt chỉ hiển thị 3 phòng có sẵn từ `/api/rooms` (`Phòng Sen`, `Phòng Trúc`, `Phòng Mai`), không có nút hay chức năng thêm/sửa/xóa phòng. |

| 7 | **Màn hình `Lịch của tôi`**: Chỉ có một người dùng thử là `Nam`, nên chỉ hiển thị các lịch của `Nam`. Mỗi thẻ gồm tiêu đề cuộc họp, tên phòng, `ngày · giờ bắt đầu–giờ kết thúc`, nhãn trạng thái (`Đã đặt` nền xanh lá hoặc `Đã hủy` nền xám), và nút `Hủy lịch` chỉ hiện khi trạng thái là `Đã đặt`. | Mở tab `Lịch của tôi`, kiểm tra danh sách lịch của `Nam` (không lẫn lịch của `Hà`), kiểm tra các thành phần trên mỗi thẻ. | Không đạt | Đạt | Lượt A lọc đúng lịch của `Nam` nhưng thiếu nhãn trạng thái (`Đã đặt` / `Đã hủy`) và hiển thị ngày dạng `YYYY-MM-DD`. Lượt B hiển thị đầy đủ các mục và nhãn trạng thái, nút `Hủy lịch` chỉ hiện khi trạng thái là `Đã đặt`. |

| 8 | **Hủy mềm (đổi trạng thái, không xóa dòng)**: Khi hủy lịch, cập nhật trạng thái bản ghi thành đã hủy thay vì xóa khỏi dữ liệu; lịch đã hủy vẫn hiển thị trong `Lịch của tôi` với nhãn `Đã hủy` và không còn chiếm chỗ khi kiểm tra trùng giờ đặt phòng. | Bấm hủy một lịch của `Nam`, tải lại trang xem lịch đó còn ở `Lịch của tôi` không, rồi thử đặt lại đúng phòng và khung giờ vừa hủy. | Không đạt | Đạt | Lượt A gọi `DELETE /api/bookings/:id` xóa hẳn bản ghi khỏi CSDL nên biến mất khỏi `Lịch của tôi`. Lượt B gọi `PATCH /api/bookings/:id/cancel` đổi `status = 'cancelled'`, lịch vẫn hiện với nhãn `Đã hủy` và cho phép đặt lại khung giờ đó. |

| 9 | **Xác nhận trước khi hủy**: Khi bấm `Hủy lịch`, phải hỏi xác nhận lại trước khi thực hiện hủy. | Bấm nút `Hủy lịch` trên một thẻ đang ở trạng thái `Đã đặt`. | Không đạt | Đạt | Lượt A gửi yêu cầu xóa ngay khi bấm `Hủy lịch`. Lượt B mở hộp thoại modal `Xác nhận hủy lịch` với hai nút `Quay lại` và `Xác nhận hủy`. |


## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:** Có. Màn `Đặt phòng` (`BookingForm.jsx`) trên cả lượt A và lượt B đều đặt phòng mới thành công qua `POST /api/bookings`, kiểm tra hợp lệ và báo trùng giờ bình thường.
- **Agent thêm gì không được yêu cầu:**
  - Lượt A: Tự thêm số lượng lịch `(N)` ở tab `Lịch của tôi (N)`, hiển thị thêm tiêu đề cuộc họp và tên người đặt trong danh sách `Phòng họp`, thêm nút `Chọn phòng` và viền highlight thẻ đang chọn.
  - Lượt B: Không thêm tính năng ngoài yêu cầu; bám sát `AGENTS.md` và thiết kế.

## Kết luận (3–5 dòng)

- **Số quyết định đạt:** lượt A **4 / 11**, lượt B **11 / 11**.
- **Quyết định agent không thể tự đoán:** Màu thương hiệu `#b3121b`, cấu trúc điều hướng tách 3 màn hình, định dạng ngày `DD/MM/YYYY` trên giao diện, hủy mềm (`status = 'cancelled'`) thay vì xóa hẳn dòng, và bắt buộc hộp thoại xác nhận trước khi hủy.
- **Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác, và đã xử lý ra sao:** Không có (lượt B tuân thủ đủ 11/11 quyết định ngay sau khi có `AGENTS.md` và `docs/design/`).

## Ghi chú ảnh cần bổ sung (đặt cạnh nhau Lượt A & Lượt B)

> [!NOTE]
> Khi nộp bài, chụp các cặp ảnh màn hình dưới đây từ `app-a` (Lượt A) và `app-b` (Lượt B) rồi đặt cạnh nhau (hoặc chèn vào bên dưới):

1. **Màn hình `Phòng họp` (desktop):**
   - **Lượt A:** Chụp toàn màn hình `Phòng họp` (gồm cả danh sách phòng và form đặt phòng bên cạnh, thấy rõ màu xanh dương `#2563eb`, ngày `YYYY-MM-DD`, chưa có bộ chọn ngày).
   - **Lượt B:** Chụp màn hình `Phòng họp` ở ngày `14/12/2026` (thấy header 3 tab, màu `#b3121b`, bộ chọn `Ngày: 14/12/2026`, khung giờ `09:00–10:00 đã đặt` / `Còn trống cả ngày`, nút `Đặt phòng này`).
2. **Màn hình `Đặt phòng` (riêng của Lượt B, hoặc đối chiếu với form ở Lượt A):**
   - **Lượt B:** Chụp màn hình `Đặt phòng` sau khi bấm `Đặt phòng này` từ màn `Phòng họp` (thấy phòng và ngày đã được điền sẵn).
3. **Màn hình `Lịch của tôi` trước khi hủy:**
   - **Lượt A:** Chụp danh sách lịch của `Nam` (thấy ngày `YYYY-MM-DD`, chưa có nhãn trạng thái `Đã đặt`).
   - **Lượt B:** Chụp danh sách thẻ của `Nam` (thấy ngày `DD/MM/YYYY`, nhãn xanh lá `Đã đặt`, nút `Hủy lịch` viền đỏ `#b3121b`).
4. **Hộp thoại xác nhận hủy & kết quả sau khi hủy:**
   - **Lượt B:** Chụp modal `Xác nhận hủy lịch` khi vừa bấm `Hủy lịch`.
   - **Lượt A vs Lượt B sau khi hủy:** Chụp màn `Lịch của tôi` sau khi hủy một lịch (Lượt A: dòng bị xóa mất; Lượt B: dòng vẫn còn với nhãn xám `Đã hủy`).
5. **Giao diện điện thoại (Responsive `<= 640px`, tùy chọn nhưng nên có cho tiêu chí #3):**
   - Chụp màn `Phòng họp` hoặc `Lịch của tôi` ở chế độ mobile trên DevTools để chứng minh thẻ xếp 1 cột gọn gàng.
