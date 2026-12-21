## Bảng nguồn tài liệu cho Ngày 25

Ngày 25 tổng hợp kiến thức từ **`Bonus - Databases Handout.pdf`** (Slides 2–10):

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Vai trò Database & CRUD** | `NEW handouts + checklists/Bonus - Databases Handout.pdf` | Slide 2 | Create, Read, Update, Delete. |
| **2. Database trong quy trình phát triển (Local vs Shared)** | `Bonus - Databases Handout.pdf` | Slides 3–4 | Ưu/nhược điểm cài local vs shared remote DB; giải pháp lý tưởng: có cả hai. |
| **3. Cấu hình kết nối DB từ bên ngoài** | `Bonus - Databases Handout.pdf` | Slides 5–9 | Endpoint + Credentials; không hardcode/commit secrets; 3 cách truyền env (CLI, IDE, config/properties file). |
| **4. Vận hành Database ở Production** | `Bonus - Databases Handout.pdf` | Slide 10 | Khởi chạy trước app, replicate, regular backups, hiệu năng tải cao; vai trò SysAdmin/DB Engineer/DevOps. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích được **CRUD** và vai trò của database trong việc lưu trữ bền vững (*persist data*).
- So sánh **Local DB** vs **Shared Remote DB** trong quy trình phát triển.
- Nắm nguyên tắc **externalize DB config** (Endpoint & Credentials) bằng biến môi trường / file cấu hình theo từng môi trường (`DEV`, `TEST`, `PROD`).
- Hiểu 4 yêu cầu cốt lõi khi vận hành database ở **Production** (sẵn sàng trước app, replication, backup định kỳ, chịu tải cao).

---

## 1. Databases & CRUD (`Bonus - Databases Handout.pdf` Slide 2)
- Database được dùng để **lưu trữ bền vững dữ liệu** (*persist data*) với 4 thao tác **CRUD**:
  - **C**reate (tạo)
  - **R**ead (đọc)
  - **U**pdate (cập nhật)
  - **D**elete (xóa)

---

## 2. Database trong Dev / Test: Local vs Shared Remote (Slides 3–4)

| Tiêu chí | Option 1: Mỗi dev cài DB local | Option 2: Shared DB trên remote |
|---|---|---|
| **Ưu điểm** | Dữ liệu test riêng, không làm hỏng dữ liệu người khác | Không cần cài đặt local, code được ngay; sẵn dữ liệu test |
| **Nhược điểm** | DB ban đầu trống (cần tự tạo dữ liệu test); phải cài & cấu hình cho **mọi** developer | Không thể thử nghiệm thoải mái mà không ảnh hưởng người khác |

> **Giải pháp lý tưởng (Slide 4):** kết hợp **cả hai** (mỗi dev có local DB để thử nghiệm + shared DB để test dữ liệu thực tế).

---

## 3. Externalize cấu hình kết nối DB (Slides 5–9)

Để ứng dụng kết nối DB, cần 2 thông tin:
- **Database Endpoint** = kết nối tới DB **NÀO**
- **Credentials** = **XÁC THỰC** với DB đó bằng cách nào

**Nguyên tắc bắt buộc (Slide 6):**
- Chỉ định nghĩa biến trong code; **không hardcode** thông tin kết nối DB trong mã nguồn.
- **KHÔNG commit credentials vào Git/source code**.
- Truyền endpoint & credentials từ bên ngoài cho từng môi trường (`DEV`, `TEST`, `PROD`).

**3 cách truyền biến môi trường khi khởi động app (Slide 7):**
1. Qua **Command Line**
2. Cấu hình trong **code editor / IDE**
3. Dùng **properties / configuration files** *(tài liệu gốc khuyến nghị tốt nhất vì sạch sẽ và minh bạch — ví dụ Spring properties file cho Java, config file cho Node.js)*

---

## 4. Vận hành Database ở Production (Slide 10)
- **Thứ tự triển khai:** DB phải sẵn sàng (đã cài & cấu hình) **trước khi** khởi động ứng dụng kết nối vào nó.
- **3 yêu cầu bảo vệ dữ liệu Production:**
  1. **Replicate database** (nhân bản dự phòng)
  2. **Do regular backups** (sao lưu định kỳ)
  3. **Make sure it performs under high load** (đảm bảo hiệu năng khi tải cao)
- **Người thực hiện:** có thể là *System Administrator*, *Database Engineer* hoặc *DevOps Engineer*.

---

## 5. Bổ sung (ngoài tài liệu gốc) — Ví dụ PostgreSQL Docker & Biến môi trường (`day-25.json`)

> **Bổ sung (ngoài tài liệu gốc):** `Bonus - Databases Handout.pdf` trình bày nguyên lý không gắn tên sản phẩm cụ thể ở phần cài đặt. Ví dụ dưới đây trích từ `day-25.json` minh họa truyền DB credentials qua biến môi trường khi chạy PostgreSQL local (mật khẩu `<DB_PASSWORD>` chỉ dùng lab).

```bash
docker run -d --name pg-day25 \
  -e POSTGRES_USER=appuser \
  -e POSTGRES_PASSWORD="<DB_PASSWORD>" \
  -e POSTGRES_DB=ordersdb \
  -p 5439:5432 \
  postgres:16-alpine
```

```bash
docker exec -i pg-day25 psql -U appuser -d ordersdb <<'SQL'
CREATE TABLE orders (id SERIAL PRIMARY KEY, customer_email TEXT, total INT);
INSERT INTO orders (customer_email, total) VALUES ('a@example.com', 100), ('b@example.com', 250);
CREATE INDEX idx_orders_email ON orders(customer_email);
SELECT * FROM orders;
SQL
```

---

## 6. Ghi chú CẦN KIỂM TRA

- `Bonus - Databases Handout.pdf` (20 trang) có trang 11 trống; không mở rộng sang SQL nâng cao theo đúng phạm vi đã chốt.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Hiểu 4 thao tác **CRUD** và ưu/nhược của **Local DB vs Shared DB**.
- [ ] Nắm nguyên tắc **không hardcode/commit credentials**; tách cấu hình `DEV`/`TEST`/`PROD`.
- [ ] Nhớ 3 yêu cầu vận hành DB ở Production (replication, regular backups, hiệu năng tải cao).
