## Bảng nguồn tài liệu cho Ngày 27

Ngày 27 tổng hợp kiến thức từ **`07 - Docker Handout.pdf`**, **`07 -Docker Checklist.pdf`** và tham chiếu **`Docker+for+Beginners-Mumshad+Mannambeth.pdf`**:

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Docker, Container, Image vs Container & Container vs VM** | `NEW handouts + checklists/07 - Docker Handout.pdf` | Slides 3–10 | Đầy đủ trước/sau Docker ở Development & Deployment, kích thước, tốc độ, OS kernel. |
| **2. Kiến trúc Docker Engine & Components** | `07 - Docker Handout.pdf` | Slides 11–13, 15 | Kèm 2 ảnh WebP gốc `docker-architecture-1.webp` & `docker-architecture-2.webp`. |
| **3. Main Docker Commands, Debug & Port Mapping** | `07 - Docker Handout.pdf` & `07 -Docker Checklist.pdf` | Slides 16–18 & p.4 | `run`, `pull`, `start`, `stop`, `images`, `ps`, `ps -a`, `logs`, `exec -it`, `-d`, `-p`. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích được **Docker là gì**, **Container là gì**, lợi ích trước & sau Docker trong Development và Deployment.
- Phân biệt rõ **Docker Image vs Docker Container** và **Container vs Virtual Machine**.
- Hiểu kiến trúc **Docker Engine** (`Server`, `API`, `CLI`, `Container Runtime`, `Volumes`, `Network`, `build images`).
- Thành thạo các lệnh Docker cốt lõi & debug (`pull`, `run`, `run -d`, `run -p`, `ps`, `ps -a`, `start`, `stop`, `images`, `logs`, `exec -it`).

---

## 1. Docker, Container & Lợi ích trước/sau (`07 - Docker Handout.pdf` Slides 3–10)

- **Docker:** nền tảng container hóa mã nguồn mở giúp đóng gói ứng dụng thành các container.
- **Container:** đóng gói ứng dụng kèm **mọi dependencies và cấu hình cần thiết** thành artifact chuẩn hóa, dễ di chuyển (*portable*) cho dev, ship và deploy.
- **Trước vs Sau Docker:**
  - *Development:* thay vì mỗi OS cài đặt khác nhau dễ lỗi, chỉ cần 1 lệnh chạy trong môi trường cô lập, dễ chạy **2 phiên bản khác nhau của cùng ứng dụng**.
  - *Deployment:* không cần cấu hình môi trường thủ công trên server (trừ Container Runtime), loại bỏ xung đột phiên bản dependency.

### 1.1. Docker Image vs Docker Container (Slide 8)

| Docker Image | Docker Container |
|---|---|
| Gói thực tế (file/artifact) có thể di chuyển | Môi trường **đang chạy** sinh ra từ Image (*runtime*) |
| Không ở trạng thái *running* | Thực sự khởi chạy ứng dụng |
| Gồm nhiều **layers** (base Linux image + app layer) | Có virtual filesystem & **port binding** để giao tiếp bên ngoài |

### 1.2. Containers vs Virtual Machines (Slides 9–10)

| Tiêu chí | Virtual Machines (VM) | Containers (Docker) |
|---|---|---|
| **Tầng trừu tượng** | Phần cứng vật lý | Tầng ứng dụng (*app layer*) |
| **Hệ điều hành** | Mỗi VM chứa **một bản OS đầy đủ** | Nhiều container **chia sẻ OS kernel** của host |
| **Kích thước & Tốc độ** | Lớn hơn, khởi động chậm hơn | **Nhỏ hơn nhiều, khởi động & chạy nhanh hơn** |
| **Tương thích OS** | Chạy VM mọi OS trên mọi host | Không chạy Linux container trực tiếp trên Windows kernel *(dùng **Docker Desktop** cho Windows/Mac)* |

---

## 2. Kiến trúc Docker Engine (Slides 11–12)

![Kiến trúc Docker Engine gồm Server, API và CLI từ 07 - Docker Handout.pdf Slide 11](/images/days/day-27/docker-architecture-1.webp)

![Các thành phần bên trong Docker Server: Container Runtime, Volumes, Network và build images từ Slide 12](/images/days/day-27/docker-architecture-2.webp)

---

## 3. Lệnh Docker cơ bản, Debug & Port Mapping (Slides 16–18)

| Lệnh | Công dụng theo tài liệu gốc |
|---|---|
| `docker pull` | Tải image từ Docker repository |
| `docker run` | Tạo & chạy container từ image (`-d` chạy nền detached, `-p` ánh xạ port) |
| `docker start` / `docker stop` | Khởi động / dừng container |
| `docker images` | Liệt kê các image đã lưu local |
| `docker ps` / `docker ps -a` | Liệt kê container đang chạy / tất cả (cả exited) |
| `docker logs` | Xem log của container |
| `docker exec -it` | Mở phiên bash tương tác bên trong container để debug |

**Port Mapping (`host port : container port`):**
- Vì nhiều container có thể dùng cùng một cổng nội bộ nhưng host chỉ có số cổng nhất định, ta ánh xạ cổng từ host vào container (ví dụ truy cập qua `localhost:3001`).

---

## 4. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - Các slide `Docker+for+Beginners-Mumshad+Mannambeth.pdf` (138 slides) có đi sâu **Namespaces/cgroups**, `docker inspect`, `docker attach`, `docker rm`/`rmi` — tra cứu thêm trong file PDF gốc và `day-27.json` khi thực hành lab.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Phân biệt được **Image vs Container** và **Container vs VM**.
- [ ] Hiểu kiến trúc **Docker Engine** (`CLI`, `API`, `Server`, `Runtime`, `Volumes`, `Network`).
- [ ] Sử dụng thành thạo `pull`, `run -d -p`, `ps -a`, `start`, `stop`, `images`, `logs`, `exec -it`.
