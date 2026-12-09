# Góc Bếp – Website Chia Sẻ Công Thức Nấu Ăn

Dự án Bài tập lớn cuối kỳ môn **Lập trình Web** — Xây dựng ứng dụng web Fullstack cho phép người dùng khám phá, tìm kiếm, chia sẻ công thức nấu ăn, tương tác (thích, bình luận đánh giá sao) và lưu trữ món ăn vào bộ sưu tập cá nhân.

- **Repository:** https://github.com/Flowtics-coder/recipe-sharing-website
- **Công nghệ sử dụng:**
  - **Frontend:** React 19 (Vite), React Router, Context API, Zustand, Axios, CSS Responsive
  - **Backend:** Node.js, Express, JWT (`jsonwebtoken`), `bcryptjs`, `cors`, `dotenv`
  - **Cơ sở dữ liệu:** MongoDB Atlas, Mongoose ODM

## Demo trực tuyến
- **Website (Frontend - Vercel):** https://recipe-sharing-website-chi.vercel.app
- **Backend API (Render):** https://recipe-sharing-website-xnaf.onrender.com

> *Lưu ý khi truy cập lần đầu: Backend sử dụng gói miễn phí của Render nên server sẽ tự tạm nghỉ sau 15 phút không có truy cập; lần mở đầu tiên có thể mất khoảng 30–50 giây để khởi động lại.*

---

## Mục lục

1. [Phân công công việc nhóm](#1-phân-công-công-việc-nhóm)
2. [Kiến trúc hệ thống & Cấu trúc thư mục](#2-kiến-trúc-hệ-thống--cấu-trúc-thư-mục)
3. [Hướng dẫn cài đặt và chạy dự án](#3-hướng-dẫn-cài-đặt-và-chạy-dự-án)
4. [Mô hình dữ liệu (MongoDB / Mongoose)](#4-mô-hình-dữ-liệu-mongodb--mongoose)
5. [Chi tiết Module A: Xác thực và Quản lý người dùng](#5-chi-tiết-module-a-xác-thực-và-quản-lý-người-dùng)
6. [Chi tiết Module B: Quản lý Công thức nấu ăn](#6-chi-tiết-module-b-quản-lý-công-thức-nấu-ăn)
7. [Chi tiết Module C: Bình luận, Đánh giá và Lượt thích](#7-chi-tiết-module-c-bình-luận-đánh-giá-và-lượt-thích)
8. [Chi tiết Module D: Tìm kiếm và Bộ sưu tập](#8-chi-tiết-module-d-tìm-kiếm-và-bộ-sưu-tập)
9. [Hạn chế và Hướng phát triển](#9-hạn-chế-và-hướng-phát-triển)

---

## 1. Phân công công việc nhóm

Dự án được chia theo mô hình **4 Module dọc (Vertical Slice)** — mỗi thành viên phụ trách trọn vẹn một phân hệ từ Giao diện (Frontend) → REST API (Backend) → Cơ sở dữ liệu (Database) và đảm bảo đầy đủ các thao tác CRUD.

| Module | Thành viên | GitHub | Nhánh Git | Phạm vi phụ trách chính (CRUD & Chức năng) |
| :--- | :--- | :--- | :--- | :--- |
| **A** | **Phạm Đức Đỗ** | `phamducdo-xinchao` | `feature/auth-user` | Đăng ký, đăng nhập (JWT, bcrypt), phân quyền `user`/`admin`, quản lý hồ sơ cá nhân & CRUD người dùng (Admin). |
| **B** | **Đàm Đức Phong** | `Flowtics-coder` | `feature/recipe` | Khởi tạo hạ tầng chung (`server.js`, `errorMiddleware.js`, 4 Models), CRUD công thức nấu ăn, trang quản trị công thức & dữ liệu mẫu. |
| **C** | **Nguyễn Trí Dũng** | `ntridung1234-afk` | `feature/auth-comment` | CRUD bình luận & đánh giá sao (1–5 sao), tự động tính điểm trung bình món ăn và chức năng Thích/Bỏ thích (Like/Unlike). |
| **D** | **Vũ Văn Quân** | `quanlovezata3110-afk` | `feature/search-collection`<br>`feature/search-collection-be` | Tìm kiếm công thức theo từ khóa (tên món, nguyên liệu), lọc danh mục, sắp xếp và CRUD Bộ sưu tập cá nhân (sử dụng Zustand). |

---

## 2. Kiến trúc hệ thống & Cấu trúc thư mục

```text
recipe-sharing-website/
├── backend/
│   ├── controllers/
│   │   ├── authController.js         # (A) Đăng ký, đăng nhập, lấy thông tin phiên
│   │   ├── userController.js         # (A) Cập nhật hồ sơ & Admin quản lý người dùng
│   │   ├── recipeController.js       # (B) CRUD công thức nấu ăn & dọn dữ liệu liên quan
│   │   ├── interactionController.js  # (C) CRUD bình luận, tính điểm sao & toggle like
│   │   └── searchController.js       # (D) Tìm kiếm, lọc danh mục & sắp xếp công thức
│   ├── collectionController.js       # (D) CRUD bộ sưu tập & thêm/gỡ món ăn
│   ├── middleware/
│   │   ├── authMiddleware.js         # (A) protect (xác thực JWT), requireRole (phân quyền)
│   │   └── errorMiddleware.js        # (B) Middleware xử lý lỗi tập trung cho toàn dự án
│   ├── models/
│   │   ├── User.js                   # Schema người dùng (băm mật khẩu bcrypt)
│   │   ├── Recipe.js                 # Schema công thức nấu ăn
│   │   ├── Comment.js                # Schema bình luận & đánh giá sao
│   │   └── Collection.js             # Schema bộ sưu tập cá nhân
│   ├── routes/
│   │   ├── authRoutes.js             # /api/auth
│   │   ├── userRoutes.js             # /api/users
│   │   ├── recipeRoutes.js           # /api/recipes
│   │   ├── interactionRoutes.js      # /api/recipes/:recipeId/comments, /like & /api/comments/:id
│   │   ├── searchRoutes.js           # /api/search
│   │   └── collectionRoutes.js       # /api/collections
│   ├── utils/
│   │   └── asyncHandler.js           # Bắt lỗi bất đồng bộ chuyển về errorHandler
│   ├── seedUsers.js                  # (A) Script tạo tài khoản mẫu (admin & user)
│   ├── seedRecipes.js                # (B) Script nạp 8 công thức món ăn Việt Nam kèm ảnh thật
│   ├── server.js                     # Khởi tạo Express, kết nối MongoDB & gắn các route
│   └── .env.example                  # Mẫu cấu hình biến môi trường (không đưa .env thật lên Git)
│
└── frontend/
    └── src/
        ├── api/
        │   ├── recipeApi.js          # (B) Gọi API CRUD công thức & kiểm tra URL ảnh
        │   └── collectionApi.js      # (D) Gọi API tìm kiếm và bộ sưu tập
        ├── api.js                    # (A) Axios instance dùng chung, tự động đính kèm token
        ├── context/
        │   ├── AuthContext.jsx       # (A) Context quản lý trạng thái đăng nhập toàn cục
        │   └── UIContext.jsx         # (A) Thông báo Toast và hộp thoại xác nhận Confirm
        ├── store/
        │   └── collectionStore.js    # (D) Zustand store quản lý trạng thái bộ sưu tập
        ├── components/
        │   ├── Navbar.jsx, AuthLayout.jsx, AdminLayout.jsx, ProtectedRoute.jsx, Avatar.jsx, PasswordInput.jsx
        │   ├── LikeButton.jsx, CommentSection.jsx
        │   └── SaveToCollectionButton.jsx
        ├── pages/
        │   ├── Login.jsx, Register.jsx, Profile.jsx, AdminUsers.jsx, NotFound.jsx
        │   ├── CreateRecipe.jsx, EditRecipe.jsx, RecipeDetail.jsx, RecipeList.jsx, AdminRecipes.jsx
        │   └── Home.jsx, Collections.jsx
        └── App.jsx, main.jsx, index.css
```

---

## 3. Hướng dẫn cài đặt và chạy dự án

### Yêu cầu môi trường
- **Node.js** (v18 trở lên)
- **MongoDB** (MongoDB Atlas hoặc MongoDB cài đặt cục bộ)

### Bước 1: Khởi chạy Backend

```bash
cd backend
npm install
copy .env.example .env      # Trên Windows (macOS/Linux dùng: cp .env.example .env)
```

Mở tệp `backend/.env` và cấu hình các biến môi trường:

```env
PORT=5000
MONGO_URI=<chuỗi_kết_nối_MongoDB_của_bạn>
JWT_SECRET=<chuỗi_bí_mật_tự_đặt>
JWT_EXPIRES_IN=7d
```

> **Lưu ý bảo mật:** Tệp `.env` đã được khai báo trong `.gitignore` và tuyệt đối không đẩy lên GitHub.

Nạp dữ liệu mẫu (tùy chọn khi chạy lần đầu trên database trống) và khởi động server:

```bash
npm run seed:users          # Tạo tài khoản mẫu (admin và user thường)
node seedRecipes.js --reset # Nạp 8 công thức món ăn Việt Nam kèm ảnh thật
npm run dev                 # Chạy Backend tại http://localhost:5000
```

Khi kết nối thành công, terminal sẽ hiển thị: `Ket noi MongoDB thanh cong!` và `Server dang chay tai cong 5000`.

### Bước 2: Khởi chạy Frontend (mở terminal thứ hai)

```bash
cd frontend
npm install
npm run dev                 # Chạy Frontend tại http://localhost:5173
```

Mặc định Frontend kết nối tới `http://localhost:5000/api` (có thể cấu hình qua biến `VITE_API_URL` trong `frontend/.env` khi deploy).

### Triển khai (Production)
- **Backend (Render):** Root Directory `backend`, Build Command `npm install`, Start Command `npm start`, cấu hình các biến môi trường `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`.
- **Frontend (Vercel):** Root Directory `frontend`, cấu hình file `frontend/vercel.json` để hỗ trợ điều hướng SPA và thêm biến môi trường `VITE_API_URL=https://recipe-sharing-website-xnaf.onrender.com/api`.
### Tài khoản mẫu dùng để kiểm thử

| Email | Mật khẩu | Vai trò | Quyền hạn kiểm thử |
| :--- | :--- | :--- | :--- |
| `admin@example.com` | `admin123` | `admin` | Truy cập trang quản trị `/admin/users`, `/admin/recipes`, xóa mọi công thức & bình luận |
| `lan@example.com` | `123456` | `user` | Đăng/sửa/xóa công thức của mình, thích, bình luận đánh giá sao, tạo bộ sưu tập |

---

## 4. Mô hình dữ liệu (MongoDB / Mongoose)

Hệ thống gồm **4 Collections** có quan hệ tham chiếu lẫn nhau thông qua `ObjectId`:

1. **`users` (`User`):** `name`, `email` (unique), `password` (băm `bcrypt`), `role` (`user` | `admin`), `avatar`, `timestamps`.
2. **`recipes` (`Recipe`):** `title`, `description`, `image`, `cookingTime`, `category`, `ingredients` (`[String]`), `steps` (`[String]`), `author` (`ref: 'User'`), `likes` (`[ref: 'User']`), `numReviews`, `averageRating`, `timestamps`.
3. **`comments` (`Comment`):** `content`, `rating` (`Number`, 1–5), `user` (`ref: 'User'`), `recipe` (`ref: 'Recipe'`), `timestamps`.
4. **`collections` (`Collection`):** `name`, `description`, `user` (`ref: 'User'`), `recipes` (`[ref: 'Recipe']`), `timestamps`.

---

## 5. Chi tiết Module A: Xác thực và Quản lý người dùng

**Người thực hiện:** Phạm Đức Đỗ (`phamducdo-xinchao`) · **Nhánh:** `feature/auth-user`

### 5.1. Chức năng & CRUD người dùng

| Thao tác | Đối tượng | API Endpoint | Giao diện |
| :--- | :--- | :--- | :--- |
| Đăng ký / Thêm | Khách | `POST /api/auth/register` | Trang Đăng ký (`/register`) |
| Đăng nhập | Mọi người | `POST /api/auth/login` | Trang Đăng nhập (`/login`) |
| Xem hồ sơ | Đã đăng nhập | `GET /api/auth/me` | Trang cá nhân (`/profile`) |
| Sửa hồ sơ / Đổi mật khẩu | Đã đăng nhập | `PUT /api/users/me`, `PUT /api/users/me/password` | Trang cá nhân (`/profile`) |
| Xem danh sách | Admin | `GET /api/users` | Quản lý người dùng (`/admin/users`) |
| Thêm người dùng | Admin | `POST /api/users` | Form thêm nhanh ở `/admin/users` |
| Sửa thông tin / Vai trò | Admin | `PUT /api/users/:id` | Sửa trực tiếp trên bảng `/admin/users` |
| Xóa người dùng | Admin | `DELETE /api/users/:id` | Nút Xóa kèm hộp thoại xác nhận |

### 5.2. Cơ chế hoạt động & Bảo mật
- **Băm mật khẩu một chiều:** Sử dụng hook `pre('save')` trong `User.js` với `bcryptjs` (10 salt rounds). Trường `password` đặt `select: false` để không bao giờ lộ ra trong các truy vấn thông thường.
- **Xác thực & Phân quyền:** Middleware `protect` giải mã JWT từ header `Authorization: Bearer <token>`, truy vấn database kiểm tra người dùng còn tồn tại rồi gắn vào `req.user` (lỗi trả `401`). Middleware `requireRole('admin')` kiểm tra vai trò quản trị (lỗi trả `403`).
- **Quy tắc an toàn:** Khách tự đăng ký luôn mặc định là `user`; Admin không thể tự xóa hoặc tự hạ quyền của chính mình.
- **Tích hợp toàn cục:** `AuthContext.jsx` lưu phiên đăng nhập và cung cấp hook `useAuth()`; `ProtectedRoute.jsx` bảo vệ các trang yêu cầu đăng nhập hoặc quyền Admin; `api.js` tự động đính kèm token vào mọi request.

### 5.3. Lịch sử Git tiêu biểu (Phần A)
- Thêm API đăng ký, đăng nhập, JWT và phân quyền (`User.js`, `authMiddleware.js`, `authController.js`, `userController.js`)
- Gắn route auth, thêm `bcryptjs`, `jsonwebtoken` và script `seedUsers.js`
- Xây dựng giao diện Đăng nhập, Đăng ký, Hồ sơ cá nhân, Quản lý người dùng (`AdminUsers.jsx`) và `AuthContext`

---

## 6. Chi tiết Module B: Quản lý Công thức nấu ăn

**Người thực hiện:** Đàm Đức Phong (`Flowtics-coder`) · **Nhánh:** `feature/recipe`

### 6.1. Chức năng & CRUD công thức

| Thao tác | Đối tượng | API Endpoint | Giao diện |
| :--- | :--- | :--- | :--- |
| Xem danh sách | Công khai | `GET /api/recipes` | Trang chủ (`/`) & Danh sách (`/recipes`) |
| Xem chi tiết | Công khai | `GET /api/recipes/:id` | Trang Chi tiết công thức (`/recipes/:id`) |
| Đăng công thức | Đã đăng nhập | `POST /api/recipes` | Trang Đăng công thức (`/recipes/create`) |
| Chỉnh sửa | Chỉ tác giả chính chủ | `PUT /api/recipes/:id` | Trang Sửa công thức (`/recipes/edit/:id`) |
| Xóa công thức | Tác giả hoặc Admin | `DELETE /api/recipes/:id` | Nút Xóa ở Chi tiết & bảng `/admin/recipes` |

### 6.2. Cơ chế hoạt động
- **Form nhập liệu động (Dynamic Inputs):** Trang `CreateRecipe.jsx` và `EditRecipe.jsx` cho phép người dùng thêm/xóa linh hoạt từng dòng nguyên liệu (`ingredients`) và từng bước chế biến (`steps`), tự động làm sạch các dòng trống trước khi gửi lên server.
- **Phân quyền nghiệp vụ & Cascade Delete:**
  - Chỉ tác giả chính chủ (`recipe.author === req.user._id`) mới có quyền chỉnh sửa bài viết.
  - Tác giả chính chủ hoặc `admin` đều có quyền xóa công thức. Khi xóa, controller tự động dọn sạch các bình luận liên quan (`Comment.deleteMany`) và gỡ ID công thức khỏi tất cả bộ sưu tập (`Collection.updateMany` với `$pull`).
- **Điểm ghép trung tâm (`RecipeDetail.jsx`):** Hiển thị đầy đủ thông tin món ăn, kiểm tra link ảnh hợp lệ (`isValidImageUrl`), ẩn/hiện nút Sửa/Xóa theo vai trò và nhúng trực tiếp các component của Module C (`LikeButton`, `CommentSection`) và Module D (`SaveToCollectionButton`).

### 6.3. Lịch sử Git tiêu biểu (Phần B)
- `chore: khoi tao khung du an frontend va backend`
- `chore: dung khung server.js, errorMiddleware va 4 models chuan`
- `feat(recipe): them API CRUD cong thuc nau an`
- `feat(recipe): tao giao dien dang, sua va xem chi tiet cong thuc`
- `feat(recipe): phan quyen xoa cho admin, trang AdminRecipes va seed`

---

## 7. Chi tiết Module C: Bình luận, Đánh giá và Lượt thích

**Người thực hiện:** Nguyễn Trí Dũng (`ntridung1234-afk`) · **Nhánh:** `feature/auth-comment`

### 7.1. Chức năng & CRUD tương tác

| Thao tác | Đối tượng | API Endpoint | Giao diện |
| :--- | :--- | :--- | :--- |
| Xem bình luận | Công khai | `GET /api/recipes/:recipeId/comments` | Danh sách bình luận ở trang Chi tiết |
| Thêm bình luận & sao | Đã đăng nhập | `POST /api/recipes/:recipeId/comments` | Form chọn 1–5 sao & nhập nội dung |
| Sửa bình luận | Chính chủ bình luận | `PUT /api/comments/:id` | Nút "Sửa" trực tiếp trên bình luận của mình |
| Xóa bình luận | Chính chủ hoặc Admin | `DELETE /api/comments/:id` | Nút "Xóa" kèm xác nhận |
| Thích / Bỏ thích | Đã đăng nhập | `POST /api/recipes/:recipeId/like` | Component `LikeButton` hiển thị số tim |

### 7.2. Cơ chế hoạt động
- **Tự động tính điểm đánh giá trung bình (`updateRecipeRating`):** Mỗi khi có thao tác thêm, sửa hoặc xóa bình luận, server tự động truy vấn lại toàn bộ bình luận của công thức đó, tính lại tổng số đánh giá (`numReviews`) và điểm trung bình làm tròn 1 chữ số thập phân (`averageRating`) rồi cập nhật vào bản ghi `Recipe`.
- **Toggle Like:** Endpoint `POST /api/recipes/:recipeId/like` kiểm tra `req.user._id` trong mảng `recipe.likes` để tự động thêm (Like) hoặc gỡ bỏ (Unlike) và trả về trạng thái mới nhất cho giao diện.

### 7.3. Lịch sử Git tiêu biểu (Phần C)
- `Merge pull request #3 from Flowtics-coder/feature/auth-comment` — Tích hợp API và giao diện `CommentSection`, `LikeButton`
- `854f387` — `fix(interaction): sua trang thai Like va dong bo CommentSection voi Auth`
- `017fba9` — `Merge pull request #5 from Flowtics-coder/feature/auth-comment`

---

## 8. Chi tiết Module D: Tìm kiếm và Bộ sưu tập

**Người thực hiện:** Vũ Văn Quân (`quanlovezata3110-afk`) · **Nhánh:** `feature/search-collection`, `feature/search-collection-be`

### 8.1. Chức năng & CRUD Bộ sưu tập

| Thao tác | Đối tượng | API Endpoint | Giao diện |
| :--- | :--- | :--- | :--- |
| Tìm kiếm & Lọc | Công khai | `GET /api/search?keyword=&category=&sort=` | Thanh tìm kiếm & bộ lọc tại Trang chủ (`/`) |
| Xem bộ sưu tập | Đã đăng nhập | `GET /api/collections` & `GET /api/collections/:id` | Trang Bộ sưu tập (`/collections`) |
| Tạo bộ sưu tập | Đã đăng nhập | `POST /api/collections` | Form tạo bộ sưu tập tại `/collections` |
| Cập nhật bộ sưu tập | Chủ bộ sưu tập | `PUT /api/collections/:id` | Sửa tên/mô tả bộ sưu tập |
| Xóa bộ sưu tập | Chủ bộ sưu tập | `DELETE /api/collections/:id` | Nút Xóa bộ sưu tập |
| Lưu / Gỡ công thức | Chủ bộ sưu tập | `POST /api/collections/:id/recipes` | Nút `SaveToCollectionButton` ở trang Chi tiết |

### 8.2. Cơ chế hoạt động
- **Tìm kiếm kết hợp đa điều kiện:** Backend sử dụng biểu thức chính quy không phân biệt hoa/thường (`new RegExp(keyword, 'i')`) với toán tử `$or` để tìm đồng thời theo **tên món ăn** (`title`) và **nguyên liệu** (`ingredients`), kết hợp lọc theo danh mục (`category`) và sắp xếp theo thời gian đăng (`newest` / `oldest`).
- **Quản lý trạng thái bằng Zustand (`collectionStore.js`):** Dữ liệu danh sách bộ sưu tập được lưu trữ tập trung trong Zustand store, giúp đồng bộ trạng thái ngay lập tức giữa nút **Lưu vào bộ sưu tập** trên trang Chi tiết món ăn và trang quản lý **Bộ sưu tập của tôi** (`/collections`).
- **Cô lập dữ liệu cá nhân:** Mọi thao tác trên `Collection` đều ràng buộc điều kiện `user === req.user._id`, đảm bảo mỗi tài khoản chỉ quản lý được bộ sưu tập của riêng mình.

---

## 9. Hạn chế và Hướng phát triển

- **Tải ảnh trực tiếp (Upload File):** Hiện hệ thống nhận đường dẫn ảnh URL từ Internet. Hướng phát triển tiếp theo là tích hợp `multer` và dịch vụ lưu trữ đám mây (Cloudinary) để người dùng tải ảnh trực tiếp từ thiết bị.
- **Phân trang (Pagination):** Bổ sung phân trang phía Backend (`page`, `limit`) cho danh sách công thức và danh sách bình luận khi lượng dữ liệu lớn.
- **Quản lý xóa dây chuyền tài khoản:** Khi Admin xóa một tài khoản người dùng, mở rộng xóa dây chuyền các công thức, bình luận và bộ sưu tập thuộc về tài khoản đó.
- **Triển khai thực tế (Deploy):** Cấu hình biến môi trường `VITE_API_URL` và `MONGO_URI` để triển khai Backend lên Render và Frontend lên Vercel.
