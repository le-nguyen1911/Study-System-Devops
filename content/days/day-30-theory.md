## Bảng nguồn tài liệu cho Ngày 30

Ngày 30 tổng hợp kiến thức từ **`07 - Docker Handout.pdf`** (Slides 20–21, 28–31) và **`07 -Docker Checklist.pdf`** (p.5):

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Docker Compose (`docker-compose.yaml`)** | `NEW handouts + checklists/07 - Docker Handout.pdf` | Slides 20–21 | Định nghĩa & chạy nhiều container; tự tạo network chung (`--net`). |
| **2. Docker Volumes (Host, Anonymous, Named)** | `07 - Docker Handout.pdf` | Slides 28–31 | Giữ nguyên 100% 3 lệnh `docker run -v ...` gốc. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích được vai trò của **Docker Compose** và cách nó tự động tạo network chung cho các service.
- Hiểu vì sao dữ liệu mặc định bị mất khi xóa container và cách **Docker Volumes** giúp lưu trữ bền vững (*persist data*) cho databases / stateful apps.
- Phân biệt rõ **3 loại Volume**: **Host Volume**, **Anonymous Volume**, và **Named Volume** *(nên dùng ở production)*.

---

## 1. Docker Compose (`07 - Docker Handout.pdf` Slides 20–21 & `Docker+for+Beginners` Slides 85–90)

- **Docker Compose:** công cụ định nghĩa và chạy **nhiều Docker container** cùng lúc bằng 1 file YAML (`docker-compose.yml` / `docker-compose.yaml`).
- **Tự động tạo Network:** Compose tự tạo một **common docker network** cho mọi container khai báo bên trong (tương đương cờ `--net` khi dùng `docker run`).
- Ví dụ `docker-compose.yml` gốc (Slide 90 — Voting App tách `front-end` & `back-end` network, `version: 2`):
```yaml
version: 2
services:
  redis:
    image: redis
    networks:
      - back-end
  db:
    image: postgres:9.4
    networks:
      - back-end
  vote:
    image: voting-app
    networks:
      - front-end
      - back-end
  result:
    image: result
    networks:
      - front-end
      - back-end
networks:
  front-end:
  back-end:
```
> **Bổ sung (ngoài tài liệu gốc):** Dòng `version: 2` đã lỗi thời trong Docker Compose hiện đại (có thể bỏ qua trường `version:`), và lệnh mới được khuyến nghị là **`docker compose`** (thay cho `docker-compose`). YAML phía trên vẫn giữ nguyên 100% theo slide gốc.

*(Ghi chú: Slide 88 có ví dụ dùng `build: ./vote` và `links:` — slide gốc đánh dấu **Deprecation Warning** cho `--link`.)*

## 2. Docker Networking (`Docker+for+Beginners` Slides 71–74)
- **3 mạng mặc định:** `bridge` (`docker0`, mặc định `172.17.0.1`), `none` (`--network=none`), `host` (`--network=host`).
- **User-defined network:**
  ```bash
  docker network create --driver bridge --subnet 182.18.0.0/16 custom-isolated-network
  docker network ls
  ```
- **Embedded DNS:** container giao tiếp bằng tên service qua DNS nội bộ **`127.0.0.11`**.

## 3. Docker Volumes & Storage Drivers (Slides 28–30 & `Docker+for+Beginners` Slides 77–82)

- **Vấn đề:** mặc định dữ liệu nằm trên virtual filesystem của container → **xóa container là mất sạch dữ liệu**.
- **Giải pháp:** mount một thư mục trên host filesystem vào bên trong virtual filesystem của container.

| Loại Volume | Lệnh gốc (`07 - Docker Handout.pdf` Slide 30) | Đặc điểm & Khi nào dùng |
|---|---|---|
| **Host Volume** *(Bind mount)* | `docker run -v /home/mount/data:/var/lib/mysql/data` | Bạn tự chỉ định đường dẫn cụ thể trên host |
| **Anonymous Volume** | `docker run -v /var/lib/mysql/data` | Docker tự tạo thư mục dưới `/var/lib/docker/volumes/random-hash/_data` |
| **Named Volume** | `docker run -v name:/var/lib/mysql/data` | Tham chiếu bằng **tên** — **nên dùng ở Production** |

```mermaid
flowchart LR
  C["Container<br/>/var/lib/mysql/data"] <-->|"Mount"| H["Host / Docker Volume<br/>/home/mount/data hoặc<br/>/var/lib/docker/volumes/<name>/_data"]
```

---

## 3. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - Các slide ví dụ `docker-compose.yaml` (`mongo-docker-compose.yaml`) ở Slide 21 và Slide 31 là ảnh minh họa trong PDF; chi tiết YAML đầy đủ nằm trong `day-30.json` và `Docker+for+Beginners-Mumshad+Mannambeth.pdf` (slides 69–90).
- **Bổ sung (ngoài tài liệu gốc):** Ghi chú `version: 2` đã lỗi thời và lệnh mới là `docker compose` (đặt ngay dưới khối YAML).

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Giải thích được lợi ích của **Docker Compose** và cách nó tạo network chung.
- [ ] Phân biệt được **Host Volume**, **Anonymous Volume** và **Named Volume** (production).
