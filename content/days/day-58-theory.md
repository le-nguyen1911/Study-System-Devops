## Bảng nguồn tổng hợp cho Ngày 58 (Mini-Project 1 — Phần 2/3)

Ngày 58 **không có PDF riêng**, chỉ tổng hợp và liên kết kiến thức đã học từ **Ngày 25–34**:

| Bước / Thành phần trong Mini-Project 1 | Ngày nguồn | Module gốc |
|---|---|---|
| **1. Kết nối PostgreSQL & externalize config** | Ngày 25–26 | M07 (`Bonus - Databases Handout.pdf`) |
| **2. `Dockerfile` (multi-stage/best practices) & `docker-compose`** | Ngày 27, 29–30 | M08 (`07 - Docker Handout.pdf`, `Docker+for+Beginners`) |
| **3. Private Docker Registry & Artifact Repository** | Ngày 31, 34 | M08, M09 |
| **4. Maven `pom.xml`, `settings.xml` & Nexus (`maven-*`, `docker-hosted`)** | Ngày 32, 34 | M09 (`04 - Build Tools`, `06 - Nexus`) |
| **5. Kịch bản tích hợp app + DB + Nexus** | `day-58.json` | **Bổ sung (ngoài tài liệu gốc)** |

---

## Mục tiêu buổi học

- Kết nối **M07–M09** để đóng gói artifact Java (Maven → Nexus) và container image (Docker multi-stage + Docker Compose + PostgreSQL).
- Tuân thủ các quy tắc bảo mật cơ bản từ tài liệu gốc (externalize DB credentials, không chạy container bằng `root`, không dùng `admin/admin` ngoài lab).

---

## 1. Luồng Build & Artifact Repository (liên kết Ngày 25–34)

```mermaid
flowchart LR
  Code["Source Code Java<br/>(pom.xml — Ngày 32)"] --> Mvn["mvn deploy<br/>(settings.xml — Ngày 34)"]
  Mvn --> Nexus["Nexus Repositories<br/>(maven-releases / snapshots / public)"]
  Code --> Dkr["Dockerfile multi-stage<br/>(Ngày 29)"]
  Dkr --> Reg["Docker Hosted Registry<br/>(Nexus — Ngày 31 & 34)"]
  Reg --> Comp["Docker Compose + PostgreSQL<br/>(Ngày 25 & 30)"]
```

---

## 2. Lộ trình thực hiện & Ngày nguồn từng bước

1. **Cấu hình Nexus Repositories** — dựa trên **Ngày 34** (phân biệt `hosted`, `proxy`, `group`, `Component` vs `Asset`, Cleanup Policies).
   - *Cảnh báo từ Ngày 34:* mật khẩu mặc định của Nexus chỉ dùng trong lab local, đổi ngay nếu mở mạng.
2. **Đẩy JAR lên Nexus với Maven** — dựa trên **Ngày 32 (`pom.xml`, `java -jar`)** và **Ngày 34 (`distributionManagement`, `~/.m2/settings.xml`)**.
3. **Viết `Dockerfile` và `docker-compose.app.yml`** — dựa trên **Ngày 29 (Image layers, Build Context, Best Practices)** và **Ngày 30 (Compose, DNS nội bộ, Volumes)**.
   - *Lưu ý từ Ngày 30:* ưu tiên lệnh **`docker compose`** (Compose v2) thay cho `docker-compose` cũ.
4. **Cấu hình PostgreSQL bên ngoài ứng dụng** — dựa trên **Ngày 25 (externalize DB credentials qua env vars)**.

---

## 3. Bổ sung (ngoài tài liệu gốc)

> **Bổ sung (ngoài tài liệu gốc):** Cấu hình tích hợp đầy đủ `pom.xml`, `settings.xml`, `Dockerfile` multi-stage chạy Spring Boot + PostgreSQL và `docker-compose.app.yml` trong `day-58.json` là bài tập tổng hợp tự soạn để liên kết M07–M09 (không có PDF riêng cho Ngày 58).

---

## Tóm tắt & Checklist nghiệm thu Ngày 58

- [ ] Cấu hình đúng 3 repo Maven (`releases`, `snapshots`, `public`) và 1 Docker hosted repo trên Nexus.
- [ ] `Dockerfile` build thành công, image chạy ổn định với user không phải `root`.
- [ ] `docker compose` dựng được app + PostgreSQL và kết nối bằng biến môi trường (không hardcode mật khẩu).
