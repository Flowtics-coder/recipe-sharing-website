\# README - PHẦN D: TÌM KIẾM VÀ BỘ SƯU TẬP



\*\*Thành viên phụ trách:\*\* Quân  

\*\*Tên dự án:\*\* Góc Bếp - Website chia sẻ công thức nấu ăn  

\*\*Phạm vi phụ trách:\*\* Chức năng tìm kiếm công thức và quản lý bộ sưu tập món ăn.



\---



\## 1. Phạm vi phần D



Phần D phụ trách hai chức năng chính:



\- \*\*Tìm kiếm công thức:\*\* Cho phép người dùng tìm kiếm món ăn theo từ khóa, lọc theo danh mục và sắp xếp kết quả.

\- \*\*Bộ sưu tập:\*\* Cho phép người dùng tạo và quản lý các bộ sưu tập cá nhân, thêm hoặc xóa công thức khỏi bộ sưu tập.



\## 2. Đối chiếu với yêu cầu của dự án



| Chức năng | Nội dung thực hiện |

|---|---|

| Tìm kiếm công thức | Tìm kiếm theo tên món ăn và nguyên liệu |

| Lọc danh mục | Lọc công thức theo danh mục |

| Sắp xếp | Sắp xếp theo thời gian đăng mới nhất hoặc cũ nhất |

| Tạo bộ sưu tập | Tạo bộ sưu tập cá nhân |

| Xem bộ sưu tập | Hiển thị danh sách bộ sưu tập của người dùng |

| Cập nhật bộ sưu tập | Chỉnh sửa thông tin bộ sưu tập |

| Xóa bộ sưu tập | Xóa bộ sưu tập |

| Lưu công thức | Thêm hoặc xóa công thức khỏi bộ sưu tập |



\## 3. Cấu trúc các file liên quan



\### Backend



\- `backend/controllers/searchController.js`: Xử lý logic tìm kiếm công thức.

\- `backend/collectionController.js`: Xử lý các thao tác với bộ sưu tập.

\- `backend/models/Collection.js`: Định nghĩa mô hình dữ liệu bộ sưu tập.

\- `backend/routes/searchRoutes.js`: Khai báo API tìm kiếm.

\- `backend/routes/collectionRoutes.js`: Khai báo API bộ sưu tập.

\- `backend/server.js`: Đăng ký các đường dẫn API của hệ thống.



\### Frontend



\- `frontend/src/api/collectionApi.js`: Gửi yêu cầu API liên quan đến tìm kiếm và bộ sưu tập.

\- `frontend/src/store/collectionStore.js`: Quản lý trạng thái dữ liệu bộ sưu tập bằng Zustand.

\- `frontend/src/pages/Home.jsx`: Giao diện trang chủ, nơi hiển thị và tìm kiếm công thức.

\- `frontend/src/pages/Collections.jsx`: Giao diện quản lý bộ sưu tập.

\- `frontend/src/components/SaveToCollectionButton.jsx`: Thành phần hỗ trợ lưu công thức vào bộ sưu tập.

\- `frontend/src/pages/RecipeDetail.jsx`: Giao diện chi tiết công thức, có tích hợp chức năng lưu công thức.



\## 4. Hướng dẫn chạy và sử dụng



Phần D sử dụng chung môi trường chạy của toàn bộ dự án.



Sau khi cài đặt các thư viện cần thiết và khởi động Backend, Frontend:



\- Truy cập trang chủ để xem và tìm kiếm công thức.

\- Nhập từ khóa để tìm món ăn theo tên hoặc nguyên liệu.

\- Có thể kết hợp lọc danh mục và sắp xếp kết quả.

\- Đăng nhập để sử dụng chức năng bộ sưu tập.

\- Truy cập trang bộ sưu tập để tạo, xem, chỉnh sửa hoặc xóa bộ sưu tập.

\- Tại giao diện công thức, sử dụng chức năng lưu để thêm hoặc xóa công thức khỏi bộ sưu tập.



\## 5. Tài liệu API



\### 5.1. API tìm kiếm công thức



\*\*Endpoint:\*\* `GET /api/search`



\*\*Các tham số truy vấn:\*\*



| Tham số | Ý nghĩa |

|---|---|

| `keyword` | Từ khóa tìm kiếm theo tên món ăn hoặc nguyên liệu |

| `category` | Danh mục công thức cần lọc |

| `sort` | Thứ tự sắp xếp: `newest` hoặc `oldest` |



API tìm kiếm cho phép người dùng tìm công thức theo từ khóa, lọc theo danh mục và sắp xếp theo thời gian tạo.



\### 5.2. API quản lý bộ sưu tập



Các API bộ sưu tập được bảo vệ bằng middleware xác thực người dùng.



| Phương thức | Endpoint | Chức năng |

|---|---|---|

| `POST` | `/api/collections` | Tạo bộ sưu tập mới |

| `GET` | `/api/collections` | Lấy danh sách bộ sưu tập của người dùng |

| `GET` | `/api/collections/:id` | Lấy thông tin một bộ sưu tập |

| `PUT` | `/api/collections/:id` | Cập nhật bộ sưu tập |

| `DELETE` | `/api/collections/:id` | Xóa bộ sưu tập |

| `POST` | `/api/collections/:id/recipes` | Thêm hoặc xóa công thức trong bộ sưu tập |



\## 6. Mô hình dữ liệu



Bộ sưu tập sử dụng model `Collection`, được xây dựng trên MongoDB thông qua Mongoose.



Các thông tin chính:



\- `user`: Tham chiếu đến người dùng sở hữu bộ sưu tập.

\- `recipes`: Danh sách các công thức được lưu trong bộ sưu tập.

\- `createdAt`, `updatedAt`: Thời gian tạo và cập nhật dữ liệu được quản lý thông qua timestamps.



Dữ liệu bộ sưu tập được liên kết với tài khoản người dùng và các công thức trong hệ thống.



\## 7. Cách hoạt động của chức năng



\### 7.1. Tìm kiếm công thức



1\. Người dùng nhập từ khóa tìm kiếm.

2\. Frontend gửi yêu cầu GET đến `/api/search`.

3\. Backend tiếp nhận các tham số `keyword`, `category`, `sort`.

4\. Hệ thống tìm kiếm trong trường tên công thức và nguyên liệu.

5\. Kết quả được lọc theo danh mục nếu có yêu cầu.

6\. Danh sách kết quả được sắp xếp theo thời gian tạo.

7\. Backend trả kết quả về Frontend để hiển thị.



\### 7.2. Quản lý bộ sưu tập



1\. Người dùng đăng nhập vào hệ thống.

2\. Frontend gửi token xác thực trong yêu cầu API.

3\. Backend xác thực người dùng thông qua middleware.

4\. Người dùng có thể tạo, xem, chỉnh sửa hoặc xóa bộ sưu tập.

5\. Khi lưu công thức, hệ thống kiểm tra công thức đã tồn tại trong bộ sưu tập hay chưa.

6\. Nếu đã tồn tại, công thức sẽ được xóa khỏi bộ sưu tập; nếu chưa tồn tại, công thức sẽ được thêm vào.

7\. Dữ liệu được cập nhật và trả về Frontend.



\## 8. Khả năng kết hợp với các phần khác



Phần D có sự liên kết với các chức năng khác của dự án:



\- \*\*Phần A - Authentication/User:\*\* Sử dụng thông tin xác thực và token người dùng để bảo vệ chức năng bộ sưu tập.

\- \*\*Phần B - Recipe:\*\* Sử dụng dữ liệu công thức để tìm kiếm và lưu vào bộ sưu tập.

\- \*\*Phần C - Interaction/Feedback:\*\* Cùng hoạt động trên dữ liệu công thức và giao diện chi tiết công thức.



Việc phân chia chức năng thành các phần giúp các thành viên phát triển độc lập nhưng vẫn có thể tích hợp vào hệ thống chung.



\## 9. Kiểm thử chức năng



Các trường hợp cần kiểm tra:



| STT | Trường hợp kiểm thử | Kết quả mong đợi |

|---|---|---|

| 1 | Tìm kiếm theo tên món ăn | Trả về công thức phù hợp |

| 2 | Tìm kiếm theo nguyên liệu | Trả về công thức có nguyên liệu tương ứng |

| 3 | Lọc theo danh mục | Hiển thị công thức thuộc danh mục được chọn |

| 4 | Sắp xếp mới nhất | Công thức mới được hiển thị trước |

| 5 | Sắp xếp cũ nhất | Công thức cũ được hiển thị trước |

| 6 | Tạo bộ sưu tập | Tạo thành công bộ sưu tập |

| 7 | Xem bộ sưu tập | Hiển thị bộ sưu tập của tài khoản |

| 8 | Chỉnh sửa bộ sưu tập | Cập nhật thông tin thành công |

| 9 | Xóa bộ sưu tập | Bộ sưu tập được xóa |

| 10 | Thêm công thức vào bộ sưu tập | Công thức được lưu |

| 11 | Xóa công thức khỏi bộ sưu tập | Công thức bị loại khỏi bộ sưu tập |

| 12 | Truy cập API bộ sưu tập khi chưa xác thực | Bị từ chối truy cập |



\## 10. Hạn chế và hướng phát triển



Một số hướng có thể cải thiện trong tương lai:



\- Bổ sung phân trang khi số lượng công thức lớn.

\- Tối ưu tốc độ tìm kiếm khi cơ sở dữ liệu tăng lên.

\- Bổ sung thêm tiêu chí lọc và sắp xếp.

\- Cải thiện trải nghiệm quản lý bộ sưu tập.

\- Bổ sung kiểm thử tự động cho các API.



\## 11. Lịch sử phát triển



Phần D được phát triển trên nhánh:



`feature/search-collection-be`



Các thay đổi được quản lý bằng Git và tích hợp với nhánh chính của dự án thông qua GitHub.



\## 12. Thành viên nhóm



| Thành viên | Phần phụ trách |

|---|---|

| Phạm Đức Đỗ | A - Authentication \& User Management |

| Phong | B - Core Recipe |

| Dũng | C - Interaction \& Feedback |

| Quân | D - Search \& Collection |



\---



\*\*Kết luận:\*\* Phần D cung cấp chức năng tìm kiếm công thức và quản lý bộ sưu tập cá nhân, giúp người dùng dễ dàng tìm thấy, lưu trữ và quản lý những công thức nấu ăn yêu thích trong website Góc Bếp.

