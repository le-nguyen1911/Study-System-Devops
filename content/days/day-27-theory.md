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

## 3. Lệnh Docker cơ bản, Debug & Port Mapping (Slides 16–18 & `Docker+for+Beginners` Slides 22–49)

| Lệnh | Công dụng theo tài liệu gốc |
|---|---|
| `docker pull` | Tải image từ Docker repository |
| `docker run` | Tạo & chạy container từ image (`-d` chạy nền, `-i`/`-it` nhận stdin tương tác, `-p` ánh xạ port, `-v` volume, `-e` biến môi trường) |
| `docker run redis:4.0` | Chạy image theo **tag** phiên bản cụ thể (mặc định là `latest`) |
| `docker run ubuntu sleep 5` | Truyền thêm lệnh ghi đè khi chạy container |
| `docker start` / `docker stop` | Khởi động / dừng container |
| `docker rm <name>` / `docker rmi <image>` | Xóa container / xóa image *(phải xóa container phụ thuộc trước khi `rmi`)* |
| `docker images` | Liệt kê các image đã lưu local |
| `docker ps` / `docker ps -a` | Liệt kê container đang chạy / tất cả (cả exited) |
| `docker logs` | Xem log của container |
| `docker exec -it` | Mở phiên tương tác / chạy lệnh bên trong container đang chạy |
| `docker attach <id>` | Gắn terminal vào container đang chạy nền (`-d`) |
| `docker inspect <name>` | Xem JSON chi tiết (`State`, `Mounts`, `Config.Env`, `Entrypoint`, `NetworkSettings`) |

**Port Mapping (`host port : container port`):**
- Ví dụ từ `Docker+for+Beginners` Slide 38: `docker run -p 80:5000 kodekloud/simple-webapp`, `docker run -p 8000:5000 ...`, `docker run -p 8306:3306 mysql`.

## 4. Namespaces, cgroups & Remote Docker Engine (`Docker+for+Beginners` Slides 99–102)

- **5 Linux Namespaces** cô lập container: **PID** (Process ID), **Network**, **Unix Timesharing (UTS)**, **InterProcess (IPC)**, **Mount**.
- **cgroups (Control Groups)** giới hạn tài nguyên CPU/RAM:
  ```bash
  docker run --cpus=.5 ubuntu
  docker run --memory=100m ubuntu
  ```
- **Remote Docker Engine (REST API):**
  ```bash
  docker -H=remote-docker-engine:2375
  docker -H=10.123.2.1:2375 run nginx
  ```

## 5. Bảng đối chiếu `Docker+for+Beginners` (138 slides) → Ngày học

| Phạm vi slide | Chủ đề chính | Đưa vào ngày / Lý do |
|---|---|---|
| 1–20 | Giới thiệu, Overview, Matrix from Hell, Container vs VM, Image vs Container, Editions | Ngày 27 (bỏ bìa/ngăn cách) |
| 21–49 | CLI (`run`, `ps`, `stop`, `rm`, `images`, `rmi`, `pull`, `exec`, `attach`, `tag`, `-it`, `-p`, `-v`, `inspect`, `logs`, `-e`) | Ngày 27 |
| 50–68 | `Dockerfile`, Layered Architecture, Build, `CMD` vs `ENTRYPOINT` | Ngày 29 |
| 69–90 | Networking (`bridge`/`host`/`none`/custom/DNS `127.0.0.11`), Storage/CoW/Volumes/Drivers, `docker-compose.yml` (`v1/v2/v3`) | Ngày 30 |
| 91–96 | Image naming, `docker login`, Private Registry, `registry:2` | Ngày 31 |
| 97–102 | Remote Engine (`-H`), Namespaces (5 loại), `cgroups` (`--cpus`, `--memory`) | Ngày 27 |
| 103–115 | Docker Toolbox / Desktop trên Windows & Mac (Windows Server 2016 / macOS 10.8–10.12) | Bỏ qua chi tiết cũ (chỉ tóm tắt ở Ngày 27) |
| 116–125 | Container Orchestration & **Docker Swarm** (`swarm init`, `swarm join`, `service create --replicas`) | **Ngoài phạm vi trọng tâm K8s** (xem ghi chú ngắn ở Ngày 31) |
| 126–138 | Giới thiệu **Kubernetes** (`kubectl`, Master/Worker, `etcd`) & kết thúc | Học sâu ở **M12 (Ngày 44–49)** |

---

## 6. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `Docker+for+Beginners` dùng một số ví dụ/phiên bản cũ (`redis:4.0`, `postgres:9.4`, `PYTHON_VERSION=3.6.6`, Docker Toolbox, Windows Server 2016) và dấu gạch ngang typographic (`–d`, `–p`, `–v`, `–H`) — đã chuẩn hóa dấu `-` để copy chạy được trên CLI.
  - 18 diagram trong `diagrams.zip` / `diagrams.xml` là file draw.io XML trùng chủ đề với các slide minh họa của `Docker+for+Beginners` (flow, CLI, kernel, namespaces, Dockerfile, layers).
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Phân biệt được **Image vs Container** và **Container vs VM**.
- [ ] Hiểu kiến trúc **Docker Engine** (`CLI`, `API`, `Server`, `Runtime`, `Volumes`, `Network`).
- [ ] Sử dụng thành thạo `pull`, `run -d -p`, `ps -a`, `start`, `stop`, `images`, `logs`, `exec -it`.
