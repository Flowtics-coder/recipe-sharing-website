# Phần A: Xác thực và quản lý người dùng

Đề tài nhóm: **Góc Bếp – website chia sẻ công thức nấu ăn**

|                 |                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------ |
| Người thực hiện | Phạm Đức Đỗ (GitHub: `phamducdo-xinchao`)                                                  |
| Nhánh Git       | `feature/auth-user`                                                                        |
| Repo nhóm       | https://github.com/Flowtics-coder/recipe-sharing-website                                   |
| Công nghệ       | React (Vite), React Router, Axios · Node.js, Express 5 · MongoDB, Mongoose · JWT, bcryptjs |

Tài liệu này mô tả riêng phần A. README chung của nhóm (tên đề tài, cách chạy cả dự án, phân công đầy đủ) nằm ở `README.md` ở thư mục gốc.

---

## 1. Phạm vi phần A

Phần A gồm trọn một chức năng từ giao diện đến API và cơ sở dữ liệu: **đăng ký, đăng nhập, phân quyền và quản lý người dùng**. Phần này là nền cho cả nhóm, vì mọi chức năng khác (đăng công thức, bình luận, bộ sưu tập) đều cần biết "ai đang đăng nhập".

| Tầng               | Nội dung                                                                                                    |
| ------------------ | ----------------------------------------------------------------------------------------------------------- |
| Giao diện          | Trang Đăng nhập, Đăng ký, Trang cá nhân, Trang quản lý người dùng (admin), Navbar, Trang chủ tạm, Trang 404 |
| API                | `/api/auth/*` và `/api/users/*`                                                                             |
| CSDL               | Collection `users` (model `User`)                                                                           |
| Bảo mật (nâng cao) | JWT, bcrypt, phân quyền `user` / `admin`                                                                    |

### CRUD người dùng (đủ thêm, xem, sửa, xóa)

| Thao tác  | Ai làm                                   | API                                               | Giao diện                            |
| --------- | ---------------------------------------- | ------------------------------------------------- | ------------------------------------ |
| Thêm      | Khách tự đăng ký                         | `POST /api/auth/register`                         | Trang Đăng ký                        |
| Thêm      | Admin tạo tài khoản                      | `POST /api/users`                                 | Form thêm ở trang quản lý người dùng |
| Xem       | Người dùng xem hồ sơ của mình            | `GET /api/auth/me`                                | Trang cá nhân                        |
| Xem       | Admin xem danh sách                      | `GET /api/users`                                  | Bảng người dùng                      |
| Sửa       | Người dùng sửa tên, đổi mật khẩu         | `PUT /api/users/me`, `PUT /api/users/me/password` | Trang cá nhân                        |
| Sửa       | Admin sửa tên, vai trò, đặt lại mật khẩu | `PUT /api/users/:id`                              | Sửa trực tiếp trên dòng của bảng     |
| Xóa       | Admin xóa người dùng                     | `DELETE /api/users/:id`                           | Nút Xóa kèm hộp xác nhận             |
| Đăng nhập | Mọi người                                | `POST /api/auth/login`                            | Trang Đăng nhập                      |

---

## 2. Đối chiếu với yêu cầu của thầy

| Yêu cầu                                               | Nơi thực hiện                                                                                                                                                                                                        |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Frontend React, Vite, React Router, responsive        | `frontend/src/App.jsx` (định tuyến), `frontend/src/pages/` (Home, Login, Register, Profile, AdminUsers, NotFound), CSS responsive trong `index.css` (`@media (max-width: 760px)`) và menu thu gọn trong `Navbar.jsx` |
| Context cho đăng nhập                                 | `frontend/src/context/AuthContext.jsx`; chặn trang bằng `components/ProtectedRoute.jsx`                                                                                                                              |
| REST API đúng method và mã trạng thái, middleware lỗi | `backend/routes/authRoutes.js`, `userRoutes.js`; lỗi đi qua `errorHandler` của nhóm (`middleware/errorMiddleware.js`)                                                                                                |
| MongoDB, Mongoose                                     | `backend/models/User.js`; các model của nhóm tham chiếu đến `User` bằng `ref`                                                                                                                                        |
| Git và README                                         | Nhánh riêng `feature/auth-user`, commit theo từng việc, `.env` không đưa lên Git (chỉ có `.env.example`)                                                                                                             |
| Nâng cao: JWT, bcrypt, phân quyền                     | JWT: `controllers/authController.js` và `middleware/authMiddleware.js`. bcrypt: `models/User.js`. Phân quyền: `requireRole` trong `authMiddleware.js`                                                                |
| Nâng cao: deploy                                      | Chưa làm (xem mục 10)                                                                                                                                                                                                |

---

## 3. Cấu trúc file của phần A

```
backend/
├── controllers/
│   ├── authController.js     # register, login, me
│   └── userController.js     # hồ sơ cá nhân + admin quản lý user
├── middleware/
│   └── authMiddleware.js     # protect (đăng nhập), requireRole (phân quyền)
├── models/
│   └── User.js               # schema, băm mật khẩu bcrypt
├── routes/
│   ├── authRoutes.js         # /api/auth
│   └── userRoutes.js         # /api/users
├── utils/
│   └── asyncHandler.js       # chuyển lỗi của hàm async sang errorHandler
├── seedUsers.js              # tạo tài khoản mẫu
└── .env.example

frontend/src/
├── api.js                    # gọi API bằng axios, tự gắn token
├── context/
│   ├── AuthContext.jsx       # trạng thái đăng nhập toàn ứng dụng
│   └── UIContext.jsx         # thông báo (toast) và hộp xác nhận
├── components/
│   ├── ProtectedRoute.jsx    # chặn trang theo đăng nhập và vai trò
│   ├── Navbar.jsx, AdminLayout.jsx, AuthLayout.jsx
│   └── Avatar.jsx, PasswordInput.jsx
├── pages/
│   ├── Login.jsx, Register.jsx, Profile.jsx
│   ├── AdminUsers.jsx, Home.jsx, NotFound.jsx
├── App.jsx, main.jsx, index.css, useTitle.js
└── .env.example
```

Các file chung của nhóm chỉ được chỉnh ở mức tối thiểu: `backend/server.js` (bỏ dấu `//` ở 2 dòng route của phần A, đúng chỗ trưởng nhóm đã chừa), `backend/models/User.js` (giữ nguyên các trường `name`, `email`, `password`, `role`, `avatar`, chỉ thêm bcrypt), `frontend/src/App.jsx`, `main.jsx`, `index.css`.

---

## 4. Hướng dẫn chạy

Yêu cầu: Node.js và một MongoDB (MongoDB Atlas của nhóm hoặc MongoDB cài trên máy).

### Backend

```bash
cd backend
npm install
copy .env.example .env      # Windows. Trên macOS/Linux dùng: cp .env.example .env
```

Mở `backend/.env` và điền:

```
PORT=5000
MONGO_URI=<chuỗi kết nối MongoDB>
JWT_SECRET=<chuỗi bí mật dài, tự đặt>
JWT_EXPIRES_IN=7d
```

Nếu dùng MongoDB trên máy: `MONGO_URI=mongodb://127.0.0.1:27017/recipe_db`.

```bash
npm run seed:users          # tạo tài khoản mẫu (chỉ tạo tài khoản chưa có, không xóa dữ liệu)
npm run dev                 # chạy server tại http://localhost:5000
```

Server phải in ra `Ket noi MongoDB thanh cong!` và `Server dang chay tai cong 5000`.

### Frontend (mở terminal thứ hai)

```bash
cd frontend
npm install
npm run dev                 # mở http://localhost:5173
```

Khi chạy local, `frontend/.env` không cần tạo (mặc định gọi `http://localhost:5000/api`). Khi deploy thì đặt `VITE_API_URL` thành địa chỉ API thật.

### Tài khoản mẫu (chỉ dùng khi phát triển)

| Email               | Mật khẩu   | Vai trò |
| ------------------- | ---------- | ------- |
| `admin@example.com` | `admin123` | admin   |
| `lan@example.com`   | `123456`   | user    |

> File `.env` chứa chuỗi kết nối và khóa bí mật, **không được commit**. Repo chỉ có `.env.example`.

---

## 5. Tài liệu API

Mọi lỗi trả về dạng JSON `{ "message": "..." }`. Các route cần đăng nhập đọc token ở header `Authorization: Bearer <token>`.

### `/api/auth`

| Method | Đường dẫn            | Quyền        | Mô tả                               | Mã trả về     |
| ------ | -------------------- | ------------ | ----------------------------------- | ------------- |
| POST   | `/api/auth/register` | Công khai    | Đăng ký, trả về `token` và `user`   | 201, 400, 409 |
| POST   | `/api/auth/login`    | Công khai    | Đăng nhập, trả về `token` và `user` | 200, 400, 401 |
| GET    | `/api/auth/me`       | Đã đăng nhập | Thông tin người đang đăng nhập      | 200, 401      |

### `/api/users`

Mọi route dưới đây đều qua `protect` (cần đăng nhập).

| Method | Đường dẫn                | Quyền        | Mô tả                                           | Mã trả về               |
| ------ | ------------------------ | ------------ | ----------------------------------------------- | ----------------------- |
| PUT    | `/api/users/me`          | Đã đăng nhập | Sửa tên hiển thị                                | 200, 400, 401           |
| PUT    | `/api/users/me/password` | Đã đăng nhập | Đổi mật khẩu (phải nhập đúng mật khẩu hiện tại) | 200, 400, 401           |
| GET    | `/api/users`             | Admin        | Danh sách người dùng, mới nhất trước            | 200, 401, 403           |
| POST   | `/api/users`             | Admin        | Tạo người dùng, chọn được vai trò               | 201, 400, 401, 403, 409 |
| PUT    | `/api/users/:id`         | Admin        | Sửa tên, vai trò, đặt lại mật khẩu              | 200, 400, 401, 403, 404 |
| DELETE | `/api/users/:id`         | Admin        | Xóa người dùng                                  | 200, 400, 401, 403, 404 |

### Ý nghĩa các mã trạng thái đã dùng

| Mã  | Dùng khi                                                                                                       |
| --- | -------------------------------------------------------------------------------------------------------------- |
| 200 | Thành công (đọc, sửa, xóa, đăng nhập)                                                                          |
| 201 | Tạo mới thành công (đăng ký, admin thêm user)                                                                  |
| 400 | Dữ liệu sai hoặc thiếu (thiếu trường, email sai định dạng, mật khẩu dưới 6 ký tự, ID sai dạng, tự xóa mình...) |
| 401 | Chưa đăng nhập, token sai hoặc hết hạn, sai email hoặc mật khẩu                                                |
| 403 | Đã đăng nhập nhưng không đủ quyền (user thường gọi API của admin)                                              |
| 404 | Không tìm thấy người dùng                                                                                      |
| 409 | Email đã được đăng ký                                                                                          |

### Ví dụ

```http
POST /api/auth/login
Content-Type: application/json

{ "email": "admin@example.com", "password": "admin123" }
```

Phản hồi `200`:

```json
{
  "token": "<JWT>",
  "user": { "id": "...", "name": "Quản trị viên", "email": "admin@example.com", "role": "admin", "avatar": "" }
}
```

Phản hồi khi sai mật khẩu, `401`: `{ "message": "Email hoặc mật khẩu không đúng" }`.

---

## 6. Mô hình dữ liệu

Collection `users`:

| Trường                   | Kiểu   | Ràng buộc                                                                               |
| ------------------------ | ------ | --------------------------------------------------------------------------------------- |
| `name`                   | String | bắt buộc, cắt khoảng trắng, tối đa 50 ký tự                                             |
| `email`                  | String | bắt buộc, **duy nhất**, tự chuyển chữ thường                                            |
| `password`               | String | bắt buộc, lưu dạng **băm bcrypt**, `select: false` (mặc định không trả ra khi truy vấn) |
| `role`                   | String | `user` hoặc `admin`, mặc định `user`                                                    |
| `avatar`                 | String | mặc định rỗng (trường do trưởng nhóm tạo sẵn)                                           |
| `createdAt`, `updatedAt` | Date   | tự động (`timestamps`)                                                                  |

Quan hệ: `Recipe.author`, `Recipe.likes`, `Comment.user`, `Collection.user` đều tham chiếu đến `User` bằng `ObjectId` và `ref: 'User'`.

---

## 7. Cách hoạt động

### 7.1. Luồng đăng nhập, từ form đến JWT

1. Người dùng nhập email và mật khẩu ở `Login.jsx`, bấm Đăng nhập.
2. `Login.jsx` gọi `login()` trong `AuthContext`, hàm này gọi `api.post('/auth/login', ...)`.
3. Server nhận ở `authController.login`: kiểm tra dữ liệu, tìm user theo email (kèm mật khẩu băm bằng `.select('+password')`), rồi so sánh bằng `bcrypt.compare`.
4. Nếu đúng, server tạo JWT chứa `id` của user, ký bằng `JWT_SECRET`, hạn mặc định 7 ngày. Server trả về `token` và thông tin user (không có mật khẩu).
5. `AuthContext.saveSession` lưu token vào `localStorage` và lưu user vào state. Toàn bộ ứng dụng đọc được người đăng nhập qua `useAuth()`.
6. Từ lúc này, `api.js` tự gắn `Authorization: Bearer <token>` vào mọi request.
7. Khi mở lại trang, `AuthContext` thấy còn token thì gọi `GET /api/auth/me` để biết đó là ai. Nếu server trả 401 thì xóa token.

### 7.2. Vì sao dùng bcrypt

Mật khẩu không bao giờ lưu dạng chữ thường. `User.js` có hook `pre('save')` tự băm mật khẩu (bcrypt, 10 vòng) mỗi khi mật khẩu được tạo hoặc đổi. Bcrypt băm một chiều và có "salt" ngẫu nhiên, nên hai người dùng cùng mật khẩu vẫn có hai chuỗi băm khác nhau, và dù lộ database cũng không đọc được mật khẩu gốc. Khi đăng nhập, server không giải mã mà băm lại mật khẩu nhập vào rồi so sánh (`comparePassword`).

### 7.3. `protect` và `requireRole` khác nhau thế nào

- **`protect`** trả lời câu hỏi "bạn là ai?" (xác thực). Nó đọc token ở header, kiểm tra chữ ký và hạn bằng `jwt.verify`, rồi tìm user trong database và gắn vào `req.user`. Thiếu hoặc sai token thì trả **401**. Vì `protect` tìm user trong database, tài khoản đã bị xóa sẽ mất quyền truy cập ngay cả khi token chưa hết hạn.
- **`requireRole('admin')`** trả lời câu hỏi "bạn có được phép không?" (phân quyền). Nó chỉ chạy sau `protect`, đọc `req.user.role`, nếu không đủ quyền thì trả **403**.

Ví dụ: `router.delete('/:id', protect, requireRole('admin'), ctrl.deleteUser)`.

### 7.4. Các quyết định thiết kế về bảo mật

- Khi đăng ký, server **không nhận `role` từ client**, người đăng ký luôn là `user`. Chỉ admin mới tạo hoặc đổi được vai trò, nếu không ai cũng tự đăng ký làm admin được.
- Sai email hay sai mật khẩu đều trả cùng một thông báo, để không lộ email nào đã đăng ký.
- Mật khẩu không bao giờ nằm trong phản hồi (hàm `publicUser` chỉ trả `id`, `name`, `email`, `role`, `avatar`).
- Admin không thể tự xóa tài khoản của mình hoặc tự đổi vai trò của mình, tránh hệ thống không còn admin.
- Kiểm tra dữ liệu ở cả hai phía: form ở frontend (ví dụ `minLength`, `type="email"`) và server (tên tối đa 50 ký tự, email đúng định dạng, mật khẩu từ 6 ký tự, ID đúng dạng `ObjectId`). Frontend chỉ để thân thiện với người dùng, server mới là nơi quyết định.
- `ProtectedRoute` ở frontend chỉ ẩn trang cho đúng trải nghiệm. **Bảo vệ thật nằm ở server**: dù ai đó gõ thẳng `/admin`, API admin vẫn trả 403 nếu không phải admin.

### 7.5. Frontend

- **`AuthContext`** (Context cho đăng nhập): giữ `user`, `loading` và các hàm `login`, `register`, `logout`, `updateUser`.
- **`ProtectedRoute`**: chưa đăng nhập thì chuyển về `/login` (nhớ trang đang muốn vào để quay lại sau khi đăng nhập); đăng nhập nhưng sai vai trò thì chuyển về trang chủ.
- **`api.js`**: một nơi duy nhất gọi API, tự gắn token và đổi lỗi của server thành thông báo tiếng Việt dễ đọc. Cả nhóm dùng chung.
- **`UIContext`**: thông báo nhỏ (toast) và hộp xác nhận khi xóa, thay cho `window.confirm`.
- **`AdminLayout`** dùng route lồng nhau (`<Outlet />`). Khu vực `/admin` được bọc `ProtectedRoute roles={['admin']}`, các trang quản trị khác chỉ cần thêm một `NavLink` và một `Route` con.

### 7.6. Các trang của phần A

| Đường dẫn      | Trang                                             | Ai vào được  |
| -------------- | ------------------------------------------------- | ------------ |
| `/`            | Trang chủ (tạm, thành viên làm công thức sẽ thay) | Mọi người    |
| `/login`       | Đăng nhập                                         | Mọi người    |
| `/register`    | Đăng ký                                           | Mọi người    |
| `/profile`     | Trang cá nhân: sửa tên, đổi mật khẩu              | Đã đăng nhập |
| `/admin/users` | Quản lý người dùng                                | Chỉ admin    |
| `*`            | Trang 404                                         | Mọi người    |

---

## 8. Cách các phần khác của nhóm dùng lại Auth

```js
// backend: bắt buộc đăng nhập, người dùng hiện tại nằm ở req.user
const { protect, requireRole } = require("../middleware/authMiddleware");
router.post("/", protect, ctrl.create);
router.delete("/:id", protect, requireRole("admin"), ctrl.remove);

// báo lỗi trong controller theo mẫu của nhóm (errorHandler đọc mã từ res.statusCode)
res.status(400);
throw new Error("Nội dung lỗi");
```

```js
// frontend
import { api } from "../api"; // api.get / post / put / del, tự gắn token
import { useAuth } from "../context/AuthContext.jsx"; // const { user } = useAuth();
import { useToast, useConfirm } from "../context/UIContext.jsx";
```

---

## 9. Kiểm thử

Danh sách các luồng cần chạy với MongoDB thật. Đánh dấu `[x]` khi đã thử và thấy đúng.

- [ ] Đăng ký tài khoản mới, đăng ký xong được đăng nhập luôn và thấy tên ở góc phải
- [ ] Đăng ký trùng email, nhận thông báo lỗi (409)
- [ ] Đăng nhập đúng, đăng nhập sai mật khẩu (401)
- [ ] Tải lại trang (F5) vẫn còn đăng nhập
- [ ] Đăng xuất
- [ ] Sửa tên ở trang cá nhân; đổi mật khẩu (đúng và sai mật khẩu hiện tại), rồi đăng nhập lại bằng mật khẩu mới
- [ ] Admin thêm, sửa (tên, vai trò, mật khẩu) và xóa người dùng
- [ ] Admin không tự xóa và không tự đổi vai trò của mình
- [ ] Tài khoản thường gõ `/admin` bị chuyển về trang chủ
- [ ] Tài khoản thường gọi `GET /api/users` bị trả 403
- [ ] Không gửi token thì gọi `GET /api/auth/me` bị trả 401
- [ ] Giao diện không vỡ khi thu nhỏ cửa sổ trình duyệt (form đăng nhập, đăng ký, bảng quản lý user, menu trên điện thoại)

Cách kiểm tra từng yêu cầu bằng trình duyệt: mở tab **Network** của DevTools khi thao tác để xem phương thức, đường dẫn và mã trạng thái của từng request.

---

## 10. Hạn chế và hướng phát triển

- **Xóa người dùng chưa xóa dữ liệu liên quan.** Hiện `deleteUser` chỉ xóa bản ghi `User`. Sau khi cả nhóm ghép code, cần xóa thêm công thức, bình luận và bộ sưu tập của người đó để không còn dữ liệu mồ côi. Chỗ cần bổ sung đã đánh dấu bằng chú thích trong `userController.js`.
- **Token lưu trong `localStorage`.** Cách này đơn giản và phổ biến cho bài tập, nhưng có thể bị đọc nếu trang dính lỗ hổng XSS. Hướng an toàn hơn là cookie `httpOnly`.
- Chưa có chức năng quên mật khẩu, đăng nhập bằng bên thứ ba và tải ảnh đại diện, vì không nằm trong yêu cầu của thầy.
- Chưa deploy. Code đã chuẩn bị sẵn: frontend đọc `VITE_API_URL`, backend đọc `PORT`, `MONGO_URI` và `JWT_SECRET` từ biến môi trường.

---

## 11. Lịch sử Git của phần A

Nhánh `feature/auth-user`, các commit chia theo từng việc:

| Commit                                                          | Nội dung                                                                              |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Thêm API đăng ký, đăng nhập, JWT và phân quyền                  | `models/User.js`, `middleware/authMiddleware.js`, `controllers/`, `routes/`, `utils/` |
| Gắn route auth, thêm bcrypt, jsonwebtoken và seed tài khoản mẫu | `server.js`, `package.json`, `.env.example`, `seedUsers.js`                           |
| Thêm trang đăng nhập, đăng ký, hồ sơ và quản lý người dùng      | toàn bộ `frontend/src` của phần A                                                     |

> Bảng này ghi theo kế hoạch commit; cần sửa lại cho khớp với lịch sử thật (`git log --oneline`) sau khi đã push.

---

## 12. Thành viên nhóm

| Thành viên  | Phần phụ trách                              |
| ----------- | ------------------------------------------- |
| Phạm Đức Đỗ | A: Xác thực và quản lý người dùng           |
| Phong       | Công thức (Recipe)                          |
| Dũng        | Bình luận và thích (Comment, Like)          |
| Quân        | Tìm kiếm và bộ sưu tập (Search, Collection) |

Phân công chi tiết của cả nhóm xem ở `README.md` chung.
