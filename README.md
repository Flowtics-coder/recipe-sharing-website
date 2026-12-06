# recipe-sharing-website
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

# Phần B: Quản lý công thức nấu ăn (Core Recipe)

Đề tài nhóm: **Góc Bếp – website chia sẻ công thức nấu ăn**

|  |  | 
| ----- | ----- | 
| Người thực hiện | Đàm Đức Phong (GitHub: `Flowtics-coder`) | 
| Nhánh Git | `feature/recipe` (và khởi tạo hạ tầng dự án chung trên `main`) | 
| Repo nhóm | https://github.com/Flowtics-coder/recipe-sharing-website | 
| Công nghệ | React (Vite), React Router, Axios · Node.js, Express · MongoDB, Mongoose | 

Tài liệu này mô tả riêng phần B. README chung của nhóm (tên đề tài, cách chạy cả dự án, phân công đầy đủ) nằm ở `README.md` ở thư mục gốc.

## 1. Phạm vi phần B

Phần B là lõi nội dung của website, gồm trọn một chức năng xuyên suốt từ giao diện đến REST API và cơ sở dữ liệu: **tạo, xem, chỉnh sửa, xóa công thức nấu ăn và quản trị công thức**. Ngoài ra, thành viên phần B cũng đảm nhận khởi tạo hạ tầng chung (kho GitHub, khung Frontend/Backend, kết nối MongoDB Atlas, `server.js`, `errorMiddleware.js` và 4 Mongoose Models chuẩn) để cả nhóm làm việc song song không xung đột.

| Tầng | Nội dung | 
| ----- | ----- | 
| Giao diện | Trang Đăng công thức, Sửa công thức, Chi tiết công thức, Danh sách công thức, Quản lý công thức (admin) | 
| API | `/api/recipes/*` | 
| CSDL | Collection `recipes` (model `Recipe`), liên kết với `User`, `Comment`, `Collection` | 
| Phân quyền & Dữ liệu | Chỉ tác giả được sửa bài; tác giả hoặc `admin` được xóa bài (tự động dọn bình luận và gỡ khỏi bộ sưu tập) | 

### CRUD công thức nấu ăn (đủ thêm, xem, sửa, xóa)

| Thao tác | Ai làm | API | Giao diện | 
| ----- | ----- | ----- | ----- | 
| Thêm | Người dùng đã đăng nhập | `POST /api/recipes` | Trang Đăng công thức (`/recipes/create`) | 
| Xem | Mọi người (công khai) | `GET /api/recipes` | Trang chủ / Trang danh sách công thức (`/recipes`) | 
| Xem | Mọi người (công khai) | `GET /api/recipes/:id` | Trang Chi tiết công thức (`/recipes/:id`) | 
| Sửa | Chỉ tác giả chính chủ | `PUT /api/recipes/:id` | Trang Chỉnh sửa công thức (`/recipes/edit/:id`) | 
| Xóa | Tác giả chính chủ hoặc Admin | `DELETE /api/recipes/:id` | Nút Xóa ở trang Chi tiết & bảng `/admin/recipes` | 

## 2. Đối chiếu với yêu cầu của thầy

| Yêu cầu | Nơi thực hiện | 
| ----- | ----- | 
| Frontend React, Vite, React Router, responsive | `frontend/src/pages/` (`CreateRecipe`, `EditRecipe`, `RecipeDetail`, `RecipeList`, `AdminRecipes`) và `Recipe.css` hỗ trợ responsive trên điện thoại/máy tính bảng | 
| Kết nối Context đăng nhập | Dùng `useAuth()` từ `AuthContext.jsx` và `ProtectedRoute` để bảo vệ trang đăng/sửa bài, ẩn/hiện nút Sửa/Xóa đúng vai trò | 
| REST API đúng method và mã trạng thái, middleware lỗi | `backend/routes/recipeRoutes.js`, `backend/controllers/recipeController.js`; toàn bộ lỗi đẩy qua `errorHandler` chung (`backend/middleware/errorMiddleware.js`) | 
| MongoDB, Mongoose | `backend/models/Recipe.js` có quan hệ `ref: 'User'` (`author`, `likes`), được `Comment` và `Collection` tham chiếu tới | 
| Git và README | Làm việc trên nhánh `feature/recipe`, commit theo từng đầu việc, không đẩy `.env` lên GitHub (chỉ có `.env.example`) | 
| Nâng cao: Phân quyền nghiệp vụ | Chặn thao tác ở cả Frontend lẫn Backend bằng middleware `protect`, kiểm tra quyền chính chủ (`isAuthor`) và quản trị viên (`isAdmin`) | 
| Nâng cao: Dữ liệu mẫu & Deploy | Đã có script `seedRecipes.js` nạp 8 món ăn Việt Nam kèm ảnh thật; phần deploy dự kiến dùng Render + Vercel (xem mục 10) | 

## 3. Cấu trúc file của phần B

```
backend/
├── controllers/
│   └── recipeController.js   # getRecipes, getRecipeById, createRecipe, updateRecipe, deleteRecipe
├── middleware/
│   └── errorMiddleware.js    # errorHandler dùng chung cho toàn bộ dự án
├── models/
│   ├── Recipe.js             # schema công thức nấu ăn (phụ trách chính)
│   ├── User.js               # khung model ban đầu cho nhóm
│   ├── Comment.js            # khung model ban đầu cho nhóm
│   └── Collection.js         # khung model ban đầu cho nhóm
├── routes/
│   └── recipeRoutes.js       # /api/recipes
├── seedRecipes.js            # script nạp 8 công thức món ăn Việt Nam kèm ảnh thật
├── server.js                 # khởi tạo Express, kết nối MongoDB, chia sẵn 4 khu vực gắn route
└── .env.example

frontend/src/
├── api/
│   └── recipeApi.js          # các hàm gọi API CRUD công thức, lấy token và kiểm tra URL ảnh
├── pages/
│   ├── CreateRecipe.jsx      # form đăng công thức (dynamic list nguyên liệu & các bước)
│   ├── EditRecipe.jsx        # form chỉnh sửa công thức đã đăng
│   ├── RecipeDetail.jsx      # chi tiết món ăn, phân quyền Sửa/Xóa, nhúng Module C và D
│   ├── RecipeList.jsx        # lưới hiển thị danh sách công thức
│   ├── AdminRecipes.jsx      # bảng quản lý & xóa công thức dành cho Admin
│   └── Recipe.css            # style giao diện responsive cho các trang công thức

```

Các file chung được cập nhật có kiểm soát: `backend/server.js` (mở route `/api/recipes`), `frontend/src/App.jsx` (khai báo route `/recipes/create`, `/recipes/edit/:id`, `/recipes/:id`, `/admin/recipes`) và `frontend/src/components/AdminLayout.jsx` (thêm tab `Quản lý công thức`).

## 4. Hướng dẫn chạy

Yêu cầu: Node.js và MongoDB (MongoDB Atlas dùng chung của nhóm hoặc MongoDB cài trên máy).

### Backend

```
cd backend
npm install
copy .env.example .env      # Windows. Trên macOS/Linux dùng: cp .env.example .env

```

Mở `backend/.env` và điền đầy đủ biến môi trường:

```
PORT=5000
MONGO_URI=<chuỗi kết nối MongoDB>
JWT_SECRET=<chuỗi bí mật dùng chung với phần A>
JWT_EXPIRES_IN=7d

```

Chạy server Backend:

```
npm run dev                 # chạy server tại http://localhost:5000

```

### Nạp dữ liệu mẫu công thức (Tùy chọn khi chạy lần đầu)

Đảm bảo trong collection `users` đã có ít nhất 1 tài khoản (nên chạy `npm run seed:users` trước), sau đó chạy tại thư mục `backend`:

```
node seedRecipes.js           # nạp thêm 8 công thức thật có ảnh
node seedRecipes.js --reset   # xóa sạch công thức test cũ rồi nạp mới 8 món thật

```

> Lưu ý: Không cần chạy `--reset` nếu nhóm đang dùng chung MongoDB Atlas đã có sẵn dữ liệu.

### Frontend (mở terminal thứ hai)

```
cd frontend
npm install
npm run dev                 # mở http://localhost:5173

```

## 5. Tài liệu API

Mọi lỗi trả về dạng JSON `{ "message": "..." }`. Các route cần đăng nhập gửi token ở header `Authorization: Bearer <token>`.

### `/api/recipes`

| Method | Đường dẫn | Quyền | Mô tả | Mã trả về | 
| ----- | ----- | ----- | ----- | ----- | 
| GET | `/api/recipes` | Công khai | Lấy danh sách công thức (hỗ trợ `?search=`, `?category=`, `?sort=`) | 200 | 
| GET | `/api/recipes/:id` | Công khai | Lấy chi tiết 1 công thức kèm thông tin `author` | 200, 404 | 
| POST | `/api/recipes` | Đã đăng nhập (`protect`) | Tạo công thức mới, tự động gắn `author` từ `req.user` | 201, 400, 401 | 
| PUT | `/api/recipes/:id` | Tác giả chính chủ | Cập nhật thông tin công thức | 200, 401, 403, 404 | 
| DELETE | `/api/recipes/:id` | Tác giả hoặc `admin` | Xóa công thức, đồng thời dọn `Comment` và gỡ khỏi `Collection` | 200, 401, 403, 404 | 

### Ý nghĩa các mã trạng thái đã dùng

| Mã | Dùng khi | 
| ----- | ----- | 
| 200 | Thành công (lấy danh sách, xem chi tiết, cập nhật, xóa) | 
| 201 | Tạo công thức mới thành công | 
| 400 | Thiếu dữ liệu bắt buộc (thiếu tên món, mô tả, mảng nguyên liệu hoặc các bước rỗng) | 
| 401 | Chưa đăng nhập hoặc token không hợp lệ | 
| 403 | Không đủ quyền (sửa bài của người khác, hoặc tài khoản thường xóa bài của người khác) | 
| 404 | ID công thức sai định dạng `ObjectId` hoặc không tìm thấy công thức | 

### Ví dụ

```
POST /api/recipes
Authorization: Bearer <JWT>
Content-Type: application/json

{
  "title": "Trứng chiên nước mắm tỏi ớt",
  "description": "Món mặn đưa cơm hoàn thành trong 10 phút.",
  "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Pan-fried_egg.jpg?width=800",
  "cookingTime": 10,
  "category": "Món phụ",
  "ingredients": ["4 quả trứng gà", "2 thìa canh nước mắm ngon", "Tỏi băm, ớt băm"],
  "steps": ["Pha nước sốt mắm đường tỏi ớt.", "Chiên trứng vàng giòn rồi rưới sốt rim 2 phút."]
}

```

Phản hồi `201`: Trả về object công thức vừa tạo kèm thông tin `author` đã `populate` (`name`, `email`, `avatar`).

Phản hồi khi tài khoản thường cố xóa bài của người khác, `403`: `{ "message": "Bạn không có quyền xóa công thức của người khác" }`.

## 6. Mô hình dữ liệu

Collection `recipes` (`backend/models/Recipe.js`):

| Trường | Kiểu | Ràng buộc | 
| ----- | ----- | ----- | 
| `title` | String | bắt buộc | 
| `description` | String | bắt buộc | 
| `image` | String | mặc định `""` (lưu URL ảnh `http://` hoặc `https://`) | 
| `cookingTime` | Number | mặc định `30` (đơn vị: phút) | 
| `category` | String | mặc định `"Món chính"` (`Món chính`, `Món phụ`, `Món chay`, `Tráng miệng`, `Đồ uống`) | 
| `ingredients` | `[String]` | bắt buộc, ít nhất 1 phần tử | 
| `steps` | `[String]` | bắt buộc, ít nhất 1 phần tử | 
| `author` | `ObjectId` | bắt buộc, `ref: 'User'` | 
| `likes` | `[ObjectId]` | mảng `ref: 'User'` (Module C sử dụng cho chức năng Like/Unlike) | 
| `createdAt`, `updatedAt` | Date | tự động (`timestamps`) | 

Quan hệ:

* `Recipe.author` và `Recipe.likes` tham chiếu sang `User`.

* `Comment.recipe` (Module C) và `Collection.recipes` (Module D) tham chiếu sang `Recipe`.

## 7. Cách hoạt động

### 7.1. Form động cho nguyên liệu và các bước chế biến

Ở `CreateRecipe.jsx` và `EditRecipe.jsx`, danh sách nguyên liệu (`ingredients`) và các bước làm (`steps`) được quản lý bằng mảng state trong React. Người dùng có thể bấm **+ Thêm nguyên liệu** / **+ Thêm bước** để thêm dòng mới hoặc bấm nút xóa từng dòng. Trước khi gửi lên server, dữ liệu được lọc bỏ các dòng trống (`trim().filter(Boolean)`) ở cả Frontend lẫn Backend.

### 7.2. Phân quyền Chỉnh sửa và Xóa công thức

* **Tạo bài (`POST /api/recipes`):** Qua middleware `protect`; server tự lấy `author` từ `req.user._id` (không tin tưởng `author` gửi từ client).

* **Chỉnh sửa (`PUT /api/recipes/:id`):** Chỉ cho phép khi `recipe.author === req.user._id`. Ngay cả Admin cũng không sửa nội dung bài của tác giả khác, tránh làm sai lệch công thức gốc.

* **Xóa bài (`DELETE /api/recipes/:id`):** Cho phép khi là tác giả (`isAuthor`) **hoặc** là quản trị viên (`req.user.role === 'admin'`).

* **Dọn dữ liệu liên quan (Cascade Delete):** Trước khi xóa bản ghi `Recipe`, controller tự động chạy `Comment.deleteMany({ recipe: recipe._id })` và `Collection.updateMany({ recipes: recipe._id }, { $pull: { recipes: recipe._id } })` để không để lại bình luận mồ côi hay ID hỏng trong bộ sưu tập.

### 7.3. Xử lý ảnh món ăn an toàn

Hàm `isValidImageUrl` trong `recipeApi.js` chỉ chấp nhận đường dẫn bắt đầu bằng `http://` hoặc `https://`. Khi ảnh bị lỗi tải (`onError`), giao diện tự ẩn ảnh hỏng hoặc hiển thị placeholder mặc định để không vỡ bố cục trang.

### 7.4. Tích hợp với các Module khác trên trang Chi tiết

Trang `RecipeDetail.jsx` là điểm ghép chính của toàn hệ thống:

* Nhận thông tin người đăng nhập từ `AuthContext` (Module A) để hiển thị nút Sửa/Xóa đúng quyền.

* Nhúng `<SaveToCollectionButton recipeId={recipe._id} />` (Module D) khi người dùng đã đăng nhập.

* Nhúng `<LikeButton />` và `<CommentSection />` (Module C) ở phần cuối trang chi tiết.

### 7.5. Các trang của phần B

| Đường dẫn | Trang | Ai vào được | 
| ----- | ----- | ----- | 
| `/recipes` | Danh sách công thức | Mọi người | 
| `/recipes/:id` | Chi tiết công thức | Mọi người | 
| `/recipes/create` | Đăng công thức mới | Đã đăng nhập | 
| `/recipes/edit/:id` | Chỉnh sửa công thức | Tác giả chính chủ | 
| `/admin/recipes` | Quản lý công thức | Chỉ admin | 

## 8. Cách các phần khác của nhóm dùng lại phần B

```
// Backend: các module C (Like/Comment) và D (Search/Collection) dùng chung model Recipe
const Recipe = require('../models/Recipe');

```

```
// Frontend: gọi API công thức hoặc kiểm tra URL ảnh dùng chung
import { fetchRecipes, fetchRecipeById, isValidImageUrl } from '../api/recipeApi';

```

## 9. Kiểm thử

Danh sách các luồng kiểm thử với MongoDB thật:

* \[x\] Đăng công thức mới với nhiều nguyên liệu, nhiều bước và link ảnh hợp lệ (`201`)

* \[x\] Bỏ trống tên món, mô tả hoặc không nhập nguyên liệu/bước -> báo lỗi `400`

* \[x\] Chưa đăng nhập gọi `POST /api/recipes` hoặc vào `/recipes/create` -> bị chặn (`401` / chuyển về `/login`)

* \[x\] Xem danh sách và chi tiết công thức hiển thị đủ ảnh, thời gian nấu, danh mục, tác giả, nguyên liệu, các bước

* \[x\] Tác giả chính chủ thấy cả 2 nút **Chỉnh sửa** và **Xóa công thức**; sửa thành công (`200`)

* \[x\] Tài khoản thường khác không thấy nút Sửa/Xóa; gọi API `PUT`/`DELETE` trực tiếp bị trả `403`

* \[x\] Tài khoản `admin` thấy nút **Xóa công thức** ở mọi bài và quản lý/xóa được tại `/admin/recipes` (`200`)

* \[x\] Xóa công thức xong kiểm tra MongoDB thấy các bình luận liên quan đã được dọn sạch

* \[x\] Chạy `node seedRecipes.js --reset` nạp đủ 8 món ăn Việt Nam kèm hình ảnh hiển thị tốt

* \[x\] Kiểm tra giao diện responsive trên màn hình nhỏ không bị tràn khung

## 10. Hạn chế và hướng phát triển

* **Chưa hỗ trợ tải ảnh trực tiếp từ máy tính (Upload file):** Hiện tại người dùng dán URL ảnh từ Internet. Hướng phát triển tiếp theo là tích hợp `multer` + Cloudinary để tải ảnh trực tiếp.

* **Chưa phân trang (Pagination) phía Backend:** Danh sách công thức đang trả về toàn bộ kết quả. Khi dữ liệu lớn cần bổ sung `page` và `limit` ở `GET /api/recipes`.

* **Chưa deploy lên Internet:** Đã chuẩn bị sẵn hướng chuyển `API_BASE_URL` sang biến môi trường `VITE_API_URL` để triển khai Backend lên Render và Frontend lên Vercel.

## 11. Lịch sử Git của phần B

Khởi tạo khung chung trên `main` và phát triển chức năng trên nhánh `feature/recipe`:

| Commit | Nội dung | 
| ----- | ----- | 
| `chore: khoi tao khung du an frontend va backend` | Khởi tạo cấu trúc `backend/`, `frontend/`, `.gitignore`, `.env.example` | 
| `chore: dung khung server.js, errorMiddleware va 4 models chuan` | `server.js`, `errorMiddleware.js`, `User.js`, `Recipe.js`, `Comment.js`, `Collection.js` | 
| `feat(recipe): them API CRUD cong thuc nau an` | `controllers/recipeController.js`, `routes/recipeRoutes.js` | 
| `feat(recipe): tao giao dien dang, sua va xem chi tiet cong thuc` | `recipeApi.js`, `CreateRecipe.jsx`, `EditRecipe.jsx`, `RecipeDetail.jsx`, `Recipe.css` | 
| `feat(recipe): phan quyen xoa cho admin, trang AdminRecipes va seed` | Phân quyền `isAuthor`/`isAdmin`, `AdminRecipes.jsx`, `seedRecipes.js` | 

> Lưu ý: Có thể chạy `git log --oneline --author="Phong"` để đối chiếu lại chính xác từng mã commit khi tổng hợp vào `README.md` chung.

## 12. Thành viên nhóm

| Thành viên | Phần phụ trách | 
| ----- | ----- | 
| Phạm Đức Đỗ | A: Xác thực và quản lý người dùng | 
| Đàm Đức Phong | B: Quản lý công thức nấu ăn (Recipe) | 
| Nguyễn Trí Dũng | C: Bình luận và thích (Comment, Like) | 
| Vũ Văn Quân | D: Tìm kiếm và bộ sưu tập (Search, Collection) | 

Phân công chi tiết của cả nhóm xem ở `README.md` chung.

# Phần C: Bình luận, Đánh giá và Lượt thích (Comment & Like)

Đề tài nhóm: **Góc Bếp – website chia sẻ công thức nấu ăn**

|  |  | 
| ----- | ----- | 
| Người thực hiện | Nguyễn Trí Dũng (GitHub: `ntridung1234-afk`) | 
| Nhánh Git | `feature/auth-comment` | 
| Repo nhóm | https://github.com/Flowtics-coder/recipe-sharing-website | 
| Công nghệ | React (Vite), Axios, Context API · Node.js, Express · MongoDB, Mongoose | 

Tài liệu này mô tả riêng phần C. README chung của nhóm (tên đề tài, cách chạy cả dự án, phân công đầy đủ) nằm ở `README.md` ở thư mục gốc.

## 1. Phạm vi phần C

Phần C phụ trách các tính năng tương tác xã hội trên từng công thức nấu ăn, xuyên suốt từ giao diện người dùng đến REST API và cơ sở dữ liệu: **thích/bỏ thích công thức (Like/Unlike), bình luận và đánh giá sao (1–5 sao), chỉnh sửa và xóa bình luận, cũng như tự động cập nhật điểm đánh giá trung bình cho món ăn**.

| Tầng | Nội dung | 
| ----- | ----- | 
| Giao diện | Component `LikeButton` (nút thả tim/bỏ thích) và `CommentSection` (form viết đánh giá, danh sách bình luận, sửa/xóa trực tiếp) nhúng trong trang Chi tiết công thức | 
| API | `/api/recipes/:recipeId/comments`, `/api/recipes/:recipeId/like`, `/api/comments/:id` | 
| CSDL | Sử dụng lại model `Comment` (collection `comments`) và model `Recipe` (cập nhật `likes`, `averageRating`, `numReviews`) do phần B khởi tạo sẵn | 
| Phân quyền & Dữ liệu | Mọi người xem được bình luận; người đăng nhập mới được thích và bình luận; chỉ chính chủ được sửa bình luận; chính chủ hoặc `admin` được xóa bình luận | 

### CRUD Bình luận & Tương tác

| Thao tác | Ai làm | API | Giao diện | 
| ----- | ----- | ----- | ----- | 
| Thêm | Người dùng đã đăng nhập | `POST /api/recipes/:recipeId/comments` | Form nhập đánh giá sao & nội dung ở trang Chi tiết | 
| Xem | Mọi người (công khai) | `GET /api/recipes/:recipeId/comments` | Danh sách bình luận sắp xếp mới nhất lên đầu | 
| Sửa | Chỉ tác giả bình luận | `PUT /api/comments/:id` | Nút "Sửa" trực tiếp trên thẻ bình luận của mình | 
| Xóa | Tác giả bình luận hoặc Admin | `DELETE /api/comments/:id` | Nút "Xóa" kèm hộp thoại xác nhận trên thẻ bình luận | 
| Thích / Bỏ thích | Người dùng đã đăng nhập | `POST /api/recipes/:recipeId/like` | Nút `LikeButton` hiển thị trạng thái tim và tổng lượt thích | 

## 2. Đối chiếu với yêu cầu của thầy

| Yêu cầu | Nơi thực hiện | 
| ----- | ----- | 
| Frontend React, Vite, responsive | `frontend/src/components/CommentSection.jsx` và `LikeButton.jsx` sử dụng biến CSS chung của dự án (`--herb-dark`, `--line`, `--muted`), hiển thị linh hoạt trên mọi kích thước màn hình | 
| Kết nối Context đăng nhập | Sử dụng `useAuth()` từ `AuthContext.jsx` để kiểm tra trạng thái đăng nhập, ẩn/hiện form bình luận và xác định quyền Sửa/Xóa (`isOwner`, `isAdmin`) | 
| REST API đúng method & mã trạng thái | `backend/routes/interactionRoutes.js` và `backend/controllers/interactionController.js` xử lý chuẩn các mã `200`, `201`, `403`, `404` và đẩy lỗi bất đồng bộ qua `next(error)` tới `errorHandler` chung | 
| MongoDB, Mongoose | Truy vấn trên model `Comment` (có sẵn) và cập nhật dữ liệu tổng hợp (`numReviews`, `averageRating`, `likes`) trên model `Recipe` | 
| Git và README | Phát triển trên nhánh `feature/auth-comment`, tạo Pull Request (`#3`, `#5`) gộp vào nhánh chính và cập nhật tài liệu phần C | 
| Nâng cao: Phân quyền nghiệp vụ | Chặn thao tác ở cả Frontend lẫn Backend bằng middleware `protect`, kiểm tra quyền sở hữu bình luận (`comment.user === req.user._id`) và vai trò `admin` | 

## 3. Cấu trúc file của phần C

```
backend/
├── controllers/
│   └── interactionController.js  # getCommentsByRecipe, createComment, updateComment, deleteComment, toggleLikeRecipe
└── routes/
    └── interactionRoutes.js      # định tuyến /api/recipes/:recipeId/... và /api/comments/:id

frontend/src/
└── components/
    ├── CommentSection.jsx        # khu vực hiển thị, thêm, sửa, xóa bình luận & đánh giá sao
    └── LikeButton.jsx            # nút thích / bỏ thích công thức và đếm số lượt thích
```

Các file chung được sử dụng lại và cập nhật có kiểm soát:

* `backend/models/Comment.js` & `backend/models/Recipe.js`: sử dụng trực tiếp 2 model có sẵn do phần B khởi tạo khung hạ tầng.
* `backend/server.js`: gắn router `interactionRoutes` vào tiền tố `/api`.
* `frontend/src/pages/RecipeDetail.jsx`: nhúng `<LikeButton />` và `<CommentSection />` vào giao diện chi tiết món ăn.

## 4. Hướng dẫn chạy

Phần C chạy chung trên hạ tầng Backend và Frontend của nhóm (yêu cầu Node.js và MongoDB).

### Backend

```bash
cd backend
npm install
copy .env.example .env      # Windows. Trên macOS/Linux dùng: cp .env.example .env
```

Đảm bảo `backend/.env` đã cấu hình các biến môi trường chung:

```
PORT=5000
MONGO_URI=<chuỗi kết nối MongoDB của nhóm>
JWT_SECRET=<chuỗi bí mật dùng chung với phần A>
JWT_EXPIRES_IN=7d
```

Chạy server Backend:

```bash
npm run dev                 # chạy server tại http://localhost:5000
```

### Frontend (mở terminal thứ hai)

```bash
cd frontend
npm install
npm run dev                 # mở http://localhost:5173
```

## 5. Tài liệu API

Mọi lỗi trả về dạng JSON `{ "success": false, "message": "..." }` (hoặc qua `errorHandler`). Các route yêu cầu đăng nhập gửi token ở header `Authorization: Bearer <token>`.

### API Bình luận & Tương tác

| Method | Đường dẫn | Quyền | Mô tả | Mã trả về | 
| ----- | ----- | ----- | ----- | ----- | 
| `GET` | `/api/recipes/:recipeId/comments` | Công khai | Lấy danh sách bình luận của công thức (mới nhất lên đầu), kèm `name`, `avatar`, `email` của người viết | `200` | 
| `POST` | `/api/recipes/:recipeId/comments` | Đã đăng nhập (`protect`) | Tạo bình luận & đánh giá mới, tự động tính lại điểm trung bình của công thức | `201`, `401`, `404` | 
| `PUT` | `/api/comments/:id` | Chính chủ bình luận | Cập nhật nội dung hoặc số sao bình luận, tự động tính lại điểm trung bình | `200`, `401`, `403`, `404` | 
| `DELETE` | `/api/comments/:id` | Chính chủ hoặc `admin` | Xóa bình luận và tự động cập nhật lại điểm trung bình của công thức | `200`, `401`, `403`, `404` | 
| `POST` | `/api/recipes/:recipeId/like` | Đã đăng nhập (`protect`) | Bật/tắt trạng thái thích (Like/Unlike) công thức cho người dùng hiện tại | `200`, `401`, `404` | 

### Ý nghĩa các mã trạng thái đã dùng

| Mã | Dùng khi | 
| ----- | ----- | 
| `200` | Thành công (lấy danh sách bình luận, cập nhật bình luận, xóa bình luận, toggle like) | 
| `201` | Tạo bình luận mới thành công | 
| `401` | Chưa đăng nhập hoặc token không hợp lệ (từ middleware `protect`) | 
| `403` | Không đủ quyền (tài khoản khác cố tình sửa/xóa bình luận không phải của mình) | 
| `404` | Không tìm thấy công thức (`recipeId`) hoặc không tìm thấy bình luận (`id`) | 

### Ví dụ Request / Response

**1. Tạo bình luận mới:**

```http
POST /api/recipes/665a1b2c3d4e5f6a7b8c9d0e/comments
Authorization: Bearer <JWT>
Content-Type: application/json

{
  "content": "Công thức rất dễ làm, nước sốt đậm đà vừa miệng!",
  "rating": 5
}
```

Phản hồi `201`: Trả về `{ "success": true, "data": { "_id": "...", "content": "...", "rating": 5, "user": { "name": "...", "email": "..." }, "createdAt": "..." } }`.

**2. Thích / Bỏ thích công thức:**

```http
POST /api/recipes/665a1b2c3d4e5f6a7b8c9d0e/like
Authorization: Bearer <JWT>
```

Phản hồi `200`:

```json
{
  "success": true,
  "isLiked": true,
  "likesCount": 4,
  "likes": ["665a...111", "665a...222", "665a...333", "665a...444"]
}
```

## 6. Mô hình dữ liệu sử dụng

Phần C không tạo model mới mà sử dụng trực tiếp các model có sẵn trong `backend/models/`:

### Collection `comments` (`backend/models/Comment.js` — do phần B tạo khung)

| Trường | Kiểu | Ràng buộc | 
| ----- | ----- | ----- | 
| `content` | `String` | Bắt buộc (`required: true`) — nội dung bình luận | 
| `user` | `ObjectId` | Bắt buộc, `ref: 'User'` — người viết bình luận | 
| `recipe` | `ObjectId` | Bắt buộc, `ref: 'Recipe'` — công thức được bình luận | 
| `createdAt`, `updatedAt` | `Date` | Tự động (`timestamps: true`) | 

### Trường dữ liệu cập nhật trên `recipes` (`backend/models/Recipe.js`)

* `likes`: `[ObjectId]` (`ref: 'User'`) — lưu danh sách ID những người dùng đã bấm thích công thức.
* `numReviews`: `Number` — tổng số lượt bình luận/đánh giá hiện có của công thức.
* `averageRating`: `Number` — điểm đánh giá trung bình (làm tròn 1 chữ số thập phân).

## 7. Cách hoạt động

### 7.1. Cơ chế tự động tính điểm đánh giá trung bình (`updateRecipeRating`)

Mỗi khi có hành động **thêm (`createComment`)**, **sửa (`updateComment`)** hoặc **xóa (`deleteComment`)** bình luận, controller tự động gọi hàm phụ `updateRecipeRating(recipeId)`:

1. Truy vấn toàn bộ bình luận thuộc về `recipeId` đó.
2. Tính tổng số lượng (`numReviews`) và điểm trung bình cộng của trường `rating` (nếu chưa có bình luận nào thì trả về `0`).
3. Làm tròn 1 chữ số thập phân (`Number(averageRating.toFixed(1))`) và cập nhật trực tiếp vào bản ghi `Recipe` tương ứng.

### 7.2. Cơ chế Toggle Like (`toggleLikeRecipe`)

* Sử dụng một endpoint duy nhất `POST /api/recipes/:recipeId/like`.
* Server kiểm tra xem `req.user._id` đã tồn tại trong mảng `recipe.likes` hay chưa:
  * **Nếu đã có:** Lọc bỏ ID người dùng ra khỏi mảng (`Unlike`).
  * **Nếu chưa có:** Thêm ID người dùng vào mảng (`Like`).
* Trả về trạng thái mới (`isLiked`), tổng số lượt thích (`likesCount`) và mảng `likes` để Frontend cập nhật giao diện ngay lập tức mà không cần tải lại trang.

### 7.3. Phân quyền Sửa và Xóa bình luận

* **Hiển thị giao diện (`CommentSection.jsx`):** So sánh `comment.user._id` với `user._id` từ `AuthContext` để hiển thị nút **Sửa** và **Xóa** cho chính chủ; nếu `user.role === 'admin'` thì hiển thị nút **Xóa** để quản trị nội dung.
* **Bảo vệ ở Backend (`interactionController.js`):**
  * `updateComment`: Bắt buộc `comment.user.toString() === req.user._id.toString()`. Nếu sai trả về `403`.
  * `deleteComment`: Cho phép nếu là chính chủ **hoặc** `req.user.role === 'admin'`. Nếu sai trả về `403`.

## 8. Cách các phần khác của nhóm dùng lại phần C

```jsx
// Frontend: Nhúng vào trang Chi tiết công thức (RecipeDetail.jsx của Phần B)
import LikeButton from '../components/LikeButton';
import CommentSection from '../components/CommentSection';

// Trong phần render của RecipeDetail:
<LikeButton recipeId={recipe._id} initialLikes={recipe.likes} />
<CommentSection recipeId={recipe._id} />
```

```js
// Backend: Dọn dẹp bình luận khi xóa công thức (đã tích hợp trong recipeController.js của Phần B)
const Comment = require('../models/Comment');
await Comment.deleteMany({ recipe: recipe._id });
```

## 9. Kiểm thử

Danh sách các luồng kiểm thử với MongoDB thật:

* [x] Khách chưa đăng nhập vào trang chi tiết công thức: xem được số lượt thích, danh sách bình luận và thấy thông báo yêu cầu đăng nhập để bình luận.
* [x] Khách chưa đăng nhập bấm nút **Thích** -> hiển thị thông báo yêu cầu đăng nhập; gọi API trực tiếp bị chặn (`401`).
* [x] Người dùng đã đăng nhập bấm **Thích** -> tim chuyển màu đỏ, số lượng tăng lên 1; bấm lần nữa -> bỏ thích, số lượng giảm đi 1 (`200`).
* [x] Tải lại trang (F5) -> trạng thái **Đã thích** và tổng số lượt thích vẫn giữ nguyên từ CSDL.
* [x] Đăng bình luận kèm chọn số sao (1–5 sao) -> bình luận mới xuất hiện ngay trên đầu danh sách (`201`), trường `averageRating` và `numReviews` của công thức trong MongoDB cập nhật chính xác.
* [x] Sửa bình luận và đổi số sao của chính mình -> cập nhật thành công (`200`) và tính lại điểm trung bình.
* [x] Tài khoản khác không thấy nút **Sửa/Xóa** trên bình luận của người khác; gọi API `PUT`/`DELETE` trực tiếp bị trả về `403`.
* [x] Tài khoản `admin` thấy nút **Xóa** trên mọi bình luận vi phạm và xóa thành công (`200`).

## 10. Hạn chế và hướng phát triển

* **Đồng bộ Schema `Comment.js` cho trường `rating`:** Hiện tại file `Comment.js` khung ban đầu mới khai báo 3 trường `content`, `user`, `recipe` (chưa khai báo trường `rating` trong schema nên Mongoose mặc định bỏ qua trường này khi lưu). Cần bổ sung `rating: { type: Number, min: 1, max: 5, default: 5 }` vào `backend/models/Comment.js` để tính năng đánh giá sao lưu và tính trung bình hoạt động đầy đủ.
* **Đồng bộ axios instance dùng chung:** Hiện tại `CommentSection.jsx` và `LikeButton.jsx` đang gọi trực tiếp `axios` kèm URL `http://localhost:5000/api` và lấy token từ `localStorage`. Hướng tối ưu là chuyển sang dùng `api` instance chung (`frontend/src/api.js` của Phần A) để tự động gắn token và dễ dàng cấu hình biến môi trường `VITE_API_URL` khi deploy.
* **Chưa có phân trang bình luận:** Khi một công thức có hàng trăm bình luận, cần bổ sung phân trang hoặc nút "Xem thêm bình luận" (`limit` / `skip`).
* **Chưa có bình luận trả lời lồng nhau (Nested Reply):** Hiện mới hỗ trợ bình luận 1 cấp; có thể mở rộng thêm trường `parentComment` để cho phép tác giả trả lời từng bình luận.

## 11. Lịch sử Git của phần C

Nhánh `feature/auth-comment`, các Pull Request và commit tiêu biểu:

| Mã / PR | Nội dung | 
| ----- | ----- | 
| `Merge pull request #3 from Flowtics-coder/feature/auth-comment` | Đưa API bình luận, đánh giá sao (`interactionController.js`, `interactionRoutes.js`) và giao diện `CommentSection`, `LikeButton` vào nhánh chung (`ntridung1234-afk`) | 
| `854f387` — `fix(interaction): sua trang thai Like va dong bo CommentSection voi Auth` | Cập nhật xử lý trạng thái Like và đồng bộ `CommentSection` với `AuthContext` | 
| `017fba9` — `Merge pull request #5 from Flowtics-coder/feature/auth-comment` | Gộp bản cập nhật hoàn thiện tính năng tương tác từ nhánh `feature/auth-comment` | 

## 12. Thành viên nhóm

| Thành viên | Phần phụ trách | 
| ----- | ----- | 
| Phạm Đức Đỗ | A: Xác thực và quản lý người dùng | 
| Đàm Đức Phong | B: Quản lý công thức nấu ăn (Recipe) | 
| Nguyễn Trí Dũng | C: Bình luận và thích (Comment, Like) | 
| Vũ Văn Quân | D: Tìm kiếm và bộ sưu tập (Search, Collection) | 

Phân công chi tiết của cả nhóm xem ở `README.md` chung.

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

