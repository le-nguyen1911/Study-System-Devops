## Bảng nguồn tổng hợp cho Ngày 59 (Mini-Project 1 — Phần 3/3)

Ngày 59 **không có PDF riêng**, chỉ tổng hợp và liên kết kiến thức đã học từ **Ngày 15–41**:

| Bước / Thành phần trong Mini-Project 1 | Ngày nguồn | Module gốc |
|---|---|---|
| **1. Declarative `Jenkinsfile` (`pipeline`/`agent`/`stages`/`post`)** | Ngày 36–37 | M10 (`08 - Jenkins Handout.pdf`) |
| **2. Jenkins Credentials & Shared Library** | Ngày 38 | M10 |
| **3. Dynamic Versioning & Git commit-back (`[ci skip]`)** | Ngày 39 | M10 |
| **4. Triển khai sang `app-node` qua SSH Agent** | Ngày 41 | M11 (`09 - AWS Handout.pdf` — SSH Agent deploy pattern) |
| **5. Smoke Test, Auto-Rollback & Nghiệm thu MP1** | `day-59.json` | **Bổ sung (ngoài tài liệu gốc)** |

---

## Mục tiêu buổi học

- Hoàn thiện pipeline CI/CD End-to-End cho Mini-Project 1 trên Jenkins, kết nối toàn bộ kiến thức từ **M01–M10** (và mô hình SSH deploy ở Ngày 41).
- Chạy nghiệm thu Mini-Project 1 theo Rubric 100 điểm trong `day-59.json`.

---

## 1. Luồng CI/CD End-to-End (liên kết Ngày 36–41)

```mermaid
flowchart LR
  Git["Git Push"] --> J["Jenkins Pipeline<br/>(Ngày 37–38)"]
  J --> Ver["Dynamic Versioning<br/>(Ngày 39)"]
  Ver --> Build["Maven Build & Push Nexus<br/>(Ngày 32 & 34)"]
  Build --> Img["Docker Build & Push Registry<br/>(Ngày 29 & 31)"]
  Img --> Deploy["SSH Deploy -> app-node<br/>(Ngày 41)"]
```

---

## 2. Lộ trình thực hiện & Ngày nguồn từng bước

1. **Shared Library & Declarative `Jenkinsfile`** — dựa trên **Ngày 37** (cấu trúc chuẩn `pipeline`, `agent`, `stages`, `steps`, `post`) và **Ngày 38** (Shared Library & Credentials).
   - *Cảnh báo từ Ngày 36:* không để mật khẩu admin mặc định và không hardcode token/SSH key trong `Jenkinsfile`.
2. **Dynamic Versioning** — dựa trên **Ngày 39** (Semantic Versioning, tăng version tự động và tránh vòng lặp trigger CI bằng `[ci skip]`).
3. **SSH Deploy sang `app-node`** — dựa trên **Ngày 41** (cách dùng SSH Agent + script triển khai Docker Compose trên server đích).

---

## 3. Bổ sung (ngoài tài liệu gốc)

> **Bổ sung (ngoài tài liệu gốc):** Hàm `vars/pushToNexus.groovy`, `server-cmds.sh` có Smoke Test/Auto-Rollback và Rubric chấm điểm 100 điểm nghiệm thu Mini-Project 1 trong `day-59.json` là phần hướng dẫn tích hợp tự soạn ngoài tài liệu gốc.

---

## Tóm tắt & Checklist nghiệm thu Mini-Project 1

- [ ] `Jenkinsfile` gọi đúng Shared Library và Credentials (không hardcode secrets).
- [ ] Pipeline thực hiện đầy đủ: Versioning → Build → Push Nexus/Registry → Deploy qua SSH.
- [ ] Kiểm tra Smoke Test sau deploy và xác nhận luồng rollback nếu container lỗi.
- [ ] Dừng các VM lab (`vagrant halt` hoặc `vagrant destroy`) sau khi nghiệm thu nếu không dùng tiếp.
