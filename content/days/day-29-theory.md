## Bảng nguồn tài liệu cho Ngày 29

Ngày 29 tổng hợp kiến thức từ **`07 - Docker Handout.pdf`** (Slides 22–24, 32–33), **`07 -Docker Checklist.pdf`** (p.6) và tham chiếu **`Docker+for+Beginners-Mumshad+Mannambeth.pdf`**:

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. `Dockerfile`, Image Layers & Build Context** | `NEW handouts + checklists/07 - Docker Handout.pdf` | Slides 22–24 | Định nghĩa file text, build context `.`, mỗi instruction tạo 1 layer, vai trò trong CI/CD. |
| **2. Docker Best Practices (Security, Size, Maintainability)** | `07 - Docker Handout.pdf` | Slides 32–33 | Base image chính thức, ghim version cụ thể, Alpine, cache layers, `.dockerignore`, Multi-Stage Builds, least privileged user, scan lỗ hổng, không leak secret. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích được **`Dockerfile`**, **build context (`.`)** và cơ chế **Image Layers**.
- Nắm vai trò của `Dockerfile` trong CI/CD (build artifact → push registry → pull về server).
- Áp dụng **9 Best Practices** về bảo mật, tối ưu kích thước image và viết `Dockerfile` sạch dễ bảo trì.

---

## 1. `Dockerfile`, Image Layers & Build Context (`07 - Docker Handout.pdf` Slides 22–24)

- **`Dockerfile`** (bắt buộc đặt đúng tên `Dockerfile` theo `07 -Docker Checklist.pdf` p.6): file văn bản chứa các chỉ thị (*instructions*) để build Docker image.
- **Build context (`.`):** tập hợp file tại thư mục chỉ định được gửi vào Docker build để tham chiếu khi tạo image.
- **Image Layers:** **mỗi instruction trong `Dockerfile` tạo ra một layer**; thường bắt đầu bằng một base image sẵn có.
- **Trong CI/CD:** `Dockerfile` → build Docker image artifact → push lên Docker repository → pull về nhiều remote servers hoặc môi trường dev/test.

```mermaid
flowchart LR
  DF["Dockerfile + Build Context (.)"] --> B["docker build<br/>(tạo từng Image Layer)"]
  B --> R["Push lên Docker Registry"]
  R --> D["Pull về Dev / Test / Prod"]
```

---

## 2. `CMD` vs `ENTRYPOINT` (`Docker+for+Beginners` Slides 53–68)

**Ví dụ `Dockerfile` gốc (Slide 55):**
```dockerfile
FROM Ubuntu
RUN apt-get update && apt-get -y install python
RUN pip install flask flask-mysql
COPY . /opt/source-code
ENTRYPOINT FLASK_APP=/opt/source-code/app.py flask run
```

**So sánh `CMD` vs `ENTRYPOINT` (Slides 66–68):**

| Chỉ thị | Ví dụ trong slide gốc | Hành vi khi chạy `docker run ubuntu-sleeper 10` |
|---|---|---|
| **`CMD`** | `CMD sleep 5` hoặc `CMD ["sleep", "5"]` | Tham số truyền vào **ghi đè toàn bộ** `CMD` |
| **`ENTRYPOINT`** | `ENTRYPOINT ["sleep"]` | Tham số truyền vào được **nối thêm** → `sleep 10` *(chạy không tham số sẽ báo `sleep: missing operand`)* |
| **`ENTRYPOINT` + `CMD`** | `ENTRYPOINT ["sleep"]` + `CMD ["5"]` | Mặc định chạy `sleep 5`; truyền `10` thì thành `sleep 10`; ghi đè entrypoint bằng `--entrypoint` (`docker run --entrypoint sleep2.0 ubuntu-sleeper 10`) |

## 3. 9 Docker Best Practices (`07 - Docker Handout.pdf` Slides 32–33)

| Nhóm mục tiêu | Best Practice trong tài liệu gốc |
|---|---|
| **Security** | Chỉ dùng base image **official / trusted** để tránh malware |
| **Security** | Ghim **phiên bản image cụ thể** (không để mơ hồ) |
| **Size & Security** | Dùng **minimal base image** (ví dụ `alpine`) thay vì OS đầy đủ |
| **Size** | **Tối ưu caching image layers** |
| **Size** | Dùng **`.dockerignore`** để loại bỏ file/thư mục không cần thiết |
| **Cleaner Dockerfile** | Áp dụng **Multi-Stage Builds** |
| **Security** | Chạy ứng dụng bằng **least privileged user** (tạo user/group riêng quyền tối thiểu) |
| **Security** | **Scan images** để phát hiện lỗ hổng bảo mật |
| **Security** | **Không làm lộ thông tin nhạy cảm** (secrets) vào trong Docker image |

---

## 3. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `07 - Docker Handout.pdf` trình bày nguyên lý `Dockerfile` ở mức tổng quan; chi tiết từng chỉ thị (`FROM`, `WORKDIR`, `COPY`, `RUN`, `EXPOSE`, `CMD` vs `ENTRYPOINT`) nằm trong `Docker+for+Beginners-Mumshad+Mannambeth.pdf` (slides 50–68) và `day-29.json`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Hiểu rõ **build context (`.`)** và cơ chế **layer** của `Dockerfile`.
- [ ] Nhớ và áp dụng được **9 Docker Best Practices** (official image, version tag, alpine, `.dockerignore`, Multi-Stage Builds, non-root user, vulnerability scan, không leak secret).
