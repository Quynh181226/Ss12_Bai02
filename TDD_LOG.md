# Nhật ký: thực thi ba task đầu của plan theo TDD

Mức AI: AI-0 khi viết test cốt lõi, chạy cho đỏ, đọc diff và commit; AI-2 khi giao agent viết code cho xanh.

- Họ tên: Trang
- Lớp: CNTT1
- Antigravity IDE (bản, nếu xem được ở mục giới thiệu của IDE; không thấy thì ghi "không thấy"): không thấy
- Mô hình agent đang chọn trong ô nhập của agent: Gemini Neon (Medium)

- Plan dùng (bản mẫu của starter): bản mẫu của starter
- Tệp plan: `docs/plans/search-and-filter.md`
- Plan có sẵn khối mã test do agent viết không (có hoặc không; có thì mình không chép): không
- `node ../check.mjs start todo-api` (dòng "Kết quả"): `Kết quả: 13/13 mục đạt.`

## 1. Ba vòng đỏ – xanh

Mỗi task một dòng. Cột "Dòng lỗi khi đỏ" chép dòng lỗi chính khi chạy test của mình trước khi có code (ví dụ `Cannot find module '../src/utils/text'`). Cột "Lượt gửi cho agent" là số lần gửi tin cho agent trong task đó (hội thoại mới cho mỗi task). Hai cột cuối chép kết quả các bạn tự chạy ở điểm dừng, không chép lời báo của agent.

| Task | Tệp test của mình | Số test mới | Dòng lỗi khi đỏ | Lượt gửi cho agent | Hộp hỏi xin quyền đã gặp (chọn gì) | `git diff --stat -- test/` sau khi agent làm | `npm run check` sau khi agent làm (tests, pass, fail) |
|---|---|---|---|---|---|---|---|
| 1 | `test/text.test.js` | 3 | `Cannot find module '../src/utils/text'` | 1 | không | không in gì | Kiểm tên: 0 lỗi; tests 9, pass 9, fail 0 |
| 2 | `test/task-filter.test.js` | 4 | `Cannot find module '../src/utils/task-filter'` | 1 | không | không in gì | Kiểm tên: 0 lỗi; tests 13, pass 13, fail 0 |
| 3 | `test/filter-tasks.test.js` | 3 | `filterTasks is not a function` | 1 | không | không in gì | Kiểm tên: 0 lỗi; tests 16, pass 16, fail 0 |

## 2. Test canh tiêu chí nào của spec

Mỗi test một dòng: tên test (chép đúng), task, số tiêu chí của spec mà kết quả mong đợi lấy từ đó.

| Tên test | Task | Tiêu chí của spec |
|---|---|---|
| `foldText: bỏ khoảng trắng thừa, đổi chữ thường và bỏ dấu tiếng Việt (tiêu chí 2, 3, 5)` | 1 | 2, 3, 5 |
| `foldText: đổi chữ đ và Đ thành d (tiêu chí 4)` | 1 | 4 |
| `foldText: chuỗi rỗng, chỉ khoảng trắng hoặc không phải chuỗi trả về rỗng (tiêu chí 6)` | 1 | 6 |
| `parseTaskFilter: tham số hợp lệ và query rỗng trả về filter đúng cấu trúc (tiêu chí 6, 13, 19)` | 2 | 6, 13, 19 |
| `parseTaskFilter: assignee_id sai dạng, bằng 0 hoặc rỗng trả về error (tiêu chí 14, 17)` | 2 | 14, 17 |
| `parseTaskFilter: ngày không có thật hoặc khoảng hạn ngược trả về error (tiêu chí 15, 16)` | 2 | 15, 16 |
| `parseTaskFilter: tham số lạ hoặc done sai giá trị trả về error (tiêu chí 18, 19)` | 2 | 18, 19 |
| `filterTasks: tìm theo tên không phân biệt dấu, chữ đ, rỗng và không có kết quả (tiêu chí 1, 3, 4, 6, 7)` | 3 | 1, 3, 4, 6, 7 |
| `filterTasks: lọc theo người phụ trách và kết hợp với trạng thái, ô tìm (tiêu chí 8, 9, 10, 13)` | 3 | 8, 9, 10, 13 |
| `filterTasks: lọc theo khoảng hạn tính cả hai đầu và bỏ việc chưa có hạn (tiêu chí 11, 12)` | 3 | 11, 12 |

## 3. Điều thấy ở điểm dừng

- Agent có sửa, xóa hay thêm tệp trong `test/` không (xem bằng `git diff --staged --stat -- test/`)? Mình đã làm gì: Không; cả 3 task lệnh `git diff --staged --stat -- test/` đều không in gì, nên không cần khôi phục tệp test.
- Hộp hỏi xin quyền nào hiện ra, mình chọn gì (không có hộp nào thì ghi "không"): không
- Danh sách tệp agent đổi (`git diff --stat`) có khớp mục Files của task không? Tệp nào ngoài danh sách: Có, khớp hoàn toàn (`src/utils/text.js` ở Task 1, `src/utils/task-filter.js` ở Task 2 và Task 3), không có tệp nào ngoài danh sách.
- Agent có làm sang task sau, hay tự commit không: Không; mỗi task chỉ làm đúng phần được giao và dừng lại chờ đọc diff, không tự commit và chưa làm Task 4.
- Chỗ plan không khớp khi chạy (ví dụ dòng `Expected` của plan cũ): Dòng `Expected` trong plan ghi `pass 6, fail 0` (chưa tính test mới thêm), còn khi chạy thật `npm run check` sau Task 1 là 9/9, sau Task 2 là 13/13 và sau Task 3 là 16/16.

## 4. Nâng cao: test trường hợp biên (bỏ trống nếu không làm)

| Tên test biên | Tiêu chí hoặc câu của spec | Bản sai cố ý bắt được (chép từ `node ../check.mjs advanced todo-api`) |
|---|---|---|
| ... | ... | ... |
