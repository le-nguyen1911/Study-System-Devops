# Hướng dẫn Deploy Cloud Miễn phí: Neon (DB) + Render (Backend) + Vercel (Frontend)

Kiến trúc triển khai tách 3 tầng lên cloud (0 USD/tháng trên gói Free):
- **Database**: **Neon** (PostgreSQL 16 Managed, hỗ trợ sẵn extension `unaccent` cho tìm kiếm tiếng Việt không dấu).
- **Backend**: **Render** (Docker Web Service chạy Spring Boot từ `Dockerfile.render`, đã đóng gói sẵn cả `backend/` và `content/` 70 ngày để tự động seed khi khởi động).
- **Frontend**: **Vercel** (Vite + React SPA, có `frontend/vercel.json` xử lý reload URL không bị 404).

---

## Bước 0: Đẩy code lên GitHub
Đưa thư mục `Study System` lên một repository GitHub (Public hoặc Private đều được).

---

## Bước 1: Tạo Database PostgreSQL trên Neon
1. Đăng nhập https://neon.tech → **Create Project**:
   - Tên project: `devops-study-system`
   - Postgres version: **16** (hoặc mới hơn)
   - Region: **AWS Singapore (`ap-southeast-1`)** (gần Việt Nam nhất)
2. Trong **Dashboard → Connection Details**, chọn **Connection string** (dạng Java/PSQL):
   Neon sẽ cấp chuỗi dạng:
   ```text
   postgresql://neondb_owner:npg_xxxx@ep-cool-sky-123456-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
   ```
3. Ghi lại 3 giá trị cho Render:
   - `SPRING_DATASOURCE_URL`: đổi đầu `postgresql://` thành `jdbc:postgresql://` và **bỏ phần `user:pass@`** (hoặc giữ nguyên host + db + `?sslmode=require`):
     ```text
     jdbc:postgresql://ep-cool-sky-123456-pooler.ap-southeast-1.aws.neon.tech:5432/neondb?sslmode=require
     ```
   - `SPRING_DATASOURCE_USERNAME`: `neondb_owner` (user Neon cấp)
   - `SPRING_DATASOURCE_PASSWORD`: `npg_xxxx` (password Neon cấp)

> **Lưu ý:** Khi Backend khởi động lần đầu, **Flyway** tự động tạo toàn bộ bảng + `unaccent` extension, và **ContentSeeder** tự động nạp đủ **70 ngày (962 bài tập, 1.410 câu trắc nghiệm, 352 flashcards)** vào Neon.

---

## Bước 2: Deploy Backend lên Render
Bạn có thể chọn **Blueprint (tự động đọc `render.yaml`)** hoặc **tạo thủ công**:

### Cách A: Dùng Blueprint (`render.yaml` — Khuyến nghị)
1. Vào https://dashboard.render.com → **New + → Blueprint**.
2. Chọn repo GitHub của bạn. (Nếu `Study System` nằm trong thư mục con của repo, đảm bảo đường dẫn trỏ tới `Study System/render.yaml` hoặc đặt Root Directory là `Study System`).
3. Nhập 3 biến còn trống (`sync: false`) lấy từ Bước 1:
   - `SPRING_DATASOURCE_URL`
   - `SPRING_DATASOURCE_USERNAME`
   - `SPRING_DATASOURCE_PASSWORD`
4. Bấm **Apply** → đợi ~3–5 phút Render build Docker image (`Dockerfile.render`) và khởi động.

### Cách B: Tạo Web Service thủ công trên Render
1. **New + → Web Service** → chọn repo GitHub.
2. Cấu hình:
   - **Root Directory**: `Study System` (hoặc để trống nếu repo chỉ chứa nội dung bên trong `Study System`)
   - **Runtime**: `Docker`
   - **Dockerfile Path**: `./Dockerfile.render`
   - **Docker Build Context Directory**: `.`
   - **Health Check Path**: `/api/health`
3. Thêm **Environment Variables**:
   - `SPRING_PROFILES_ACTIVE` = `prod`
   - `APP_CONTENT_DIR` = `/app/content`
   - `SPRING_DATASOURCE_URL` = `jdbc:postgresql://<neon-host>:5432/neondb?sslmode=require`
   - `SPRING_DATASOURCE_USERNAME` = `<neon-user>`
   - `SPRING_DATASOURCE_PASSWORD` = `<neon-password>`
   - `APP_CORS_ALLOWED_ORIGINS` = `https://study-system-devops.vercel.app,https://*.vercel.app,http://localhost:5173`
   - `SWAGGER_ENABLED` = `false`
4. Sau khi deploy xong, kiểm tra URL backend (ví dụ `https://devops-study-backend.onrender.com/api/health`) trả về `{"status":"UP"}` và `/api/roadmap` trả về `totalDays: 70`.

---

## Bước 3: Deploy Frontend lên Vercel
1. Vào https://vercel.com → **Add New → Project** → chọn cùng repo GitHub.
2. Cấu hình:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `Study System/frontend` (nếu repo gốc là `d:\devops`), hoặc `frontend` (nếu repo gốc là `Study System`).
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Thêm **Environment Variable**:
   - `VITE_API_URL` = `https://devops-study-backend.onrender.com` *(thay bằng URL Render thật của bạn, **không có dấu `/` ở cuối**)*.
4. Bấm **Deploy**.
5. *(Khuyến nghị bảo mật)* Sau khi có domain Vercel chính thức (ví dụ `https://devops-study-70d.vercel.app`), quay lại Render sửa `APP_CORS_ALLOWED_ORIGINS` thành đúng domain đó:
   ```text
   https://devops-study-70d.vercel.app,http://localhost:5173
   ```

---

## Lưu ý khi sử dụng gói Free
- **Cold start**: Render Free tự sleep sau 15 phút không có truy cập (lần mở đầu tiên mất ~30–50 giây để đánh thức Backend, Neon mất ~1–2 giây). Sau khi thức, chuyển trang rất nhanh.
- **Không mất dữ liệu**: Toàn bộ tiến độ học tập, điểm thi, flashcards được lưu bền vững trên **Neon PostgreSQL**, không bị mất khi Render ngủ hoặc redeploy.
- **Backup tiến độ**: Vào mục **Dashboard** trên web bấm **Export JSON** bất kỳ lúc nào để tải bản sao lưu tiến độ về máy.
