## Bảng nguồn tài liệu cho Ngày 31

Ngày 31 tổng hợp kiến thức từ **`07 - Docker Handout.pdf`** (Slides 4, 25–27) và **`07 -Docker Checklist.pdf`** (p.6–9):

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Public vs Private Docker Registry (`DockerHub`, `AWS ECR`)** | `NEW handouts + checklists/07 - Docker Handout.pdf` | Slides 4, 25–27 | Quy ước đặt tên `registryDomain/imageName:tag`, 3 bước login → tag → push. |
| **2. Pull cả Public & Private Image trên Remote Server** | `07 - Docker Handout.pdf` | Slide 27 | MySQL/MongoDB từ DockerHub + App image nội bộ từ AWS ECR. |
| **3. Docker & Nexus Repository** | `07 -Docker Checklist.pdf` | p.2 | Push/Pull với Nexus Repository & chạy Nexus dưới dạng Docker container. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Phân biệt **Public Registry** (`DockerHub` / `docker.io`) vs **Private Registry** (`AWS ECR`, `Nexus`).
- Nắm **3 bước đẩy image lên private registry**: `login` → `tag` → `push`.
- Đọc hiểu định dạng tên image đầy đủ **`registryDomain/imageName:tag`** và ví dụ pull từ `docker.io` vs `AWS ECR`.

---

## 1. Public vs Private Docker Registry (`07 - Docker Handout.pdf` Slides 4, 25–27)

- **3 bước đẩy image lên Private Registry (Slide 25):**
  1. **Login / Authenticate** với registry trước khi pull/push.
  2. **Tag** image với địa chỉ registry và tên (`registryDomain/imageName:tag`).
  3. **Push** image đã tag lên registry.

| Loại Registry | Ví dụ lệnh pull gốc (`07 - Docker Handout.pdf` Slide 26) | Ghi chú |
|---|---|---|
| **Public (DockerHub)** | `docker pull docker.io/library/mongo:4.2` = `docker pull mongo:4.2` | `docker.io` là registry mặc định |
| **Private (AWS ECR)** | `docker pull 523450290.dkr.ecr.eu-central-1.amazonaws.com/my-app:1.0` | **Bắt buộc** ghi đầy đủ domain của registry |

```mermaid
flowchart LR
  DH["Public: DockerHub<br/>(mysql, mongo:4.2)"] --> S["Remote Deployment Server"]
  ECR["Private: AWS ECR / Nexus<br/>(my-app:1.0)"] --> S
```

- **Lưu ý triển khai (Slide 27):** Trên server triển khai, bạn có thể đồng thời pull public images (như `MySQL`, `MongoDB` từ DockerHub) và private images (ứng dụng, thư viện nội bộ từ AWS ECR / Nexus).

---

## 2. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - Ví dụ gốc dùng tag **`mongo:4.2`** (phiên bản cũ) và account ID mẫu **`523450290`** trên AWS ECR (`eu-central-1`). Giữ nguyên 100% theo tài liệu gốc.
  - Phần **Docker Swarm** (`swarm init/join`, `service create`) và `registry:2` được trình bày trong `Docker+for+Beginners-Mumshad+Mannambeth.pdf` (slides 91–134) và `day-31.json`.
  - **Cảnh báo chi phí:** khi tạo private registry thật trên AWS ECR, lưu trữ image tính phí theo GB/tháng.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi (Kết thúc M08)

- [ ] Phân biệt được **DockerHub** (`docker.io`) vs **Private Registry** (`AWS ECR`, `Nexus`).
- [ ] Nhớ đúng thứ tự **login → tag → push** và cú pháp `registryDomain/imageName:tag`.
- [ ] Hoàn thành bài Lab/Mini-Project M08 trong `day-31.json`.
