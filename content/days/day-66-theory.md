## Bảng nguồn tổng hợp cho Ngày 66 (Capstone — Phần 3/6)

Ngày 66 **không có PDF riêng**, chỉ tổng hợp và liên kết kiến thức đã học từ **Ngày 29–39 và Ngày 48**:

| Bước / Thành phần Capstone | Ngày nguồn | Module gốc |
|---|---|---|
| **1. `Dockerfile` (layers, build context, best practices)** | Ngày 29 | M08 |
| **2. Private Registry / AWS ECR** | Ngày 31, 48 | M08, M12 |
| **3. Build Tools (Maven/Gradle, npm/webpack)** | Ngày 32–33 | M09 |
| **4. Declarative `Jenkinsfile`, Multibranch, Credentials, Shared Library** | Ngày 36–38 | M10 |
| **5. Dynamic Versioning (`[ci skip]`)** | Ngày 39 | M10 |
| **6. `Trivy` scan & `capstoneBuildAndPush.groovy` mẫu** | `day-66.json` | **Bổ sung (ngoài tài liệu gốc)** |

---

## Mục tiêu buổi học

- Xây dựng **Multi-stage `Dockerfile`** tối ưu cho cả backend (`shop-api`) và frontend (`shop-web`).
- Kết nối **Shared Library**, **Multibranch Pipeline**, **Dynamic Versioning** và push image lên **AWS ECR** (hoặc registry local `registry:2`/Nexus).

---

## 1. Luồng Build & Push Capstone (liên kết Ngày 29–39, 48)

```mermaid
flowchart LR
  Git["Git Multibranch<br/>(Ngày 38)"] --> Lib["Jenkins Shared Library<br/>(Ngày 38)"]
  Lib --> Ver["SemVer + [ci skip]<br/>(Ngày 39)"]
  Ver --> Dkr["Multi-stage Docker Build<br/>(Ngày 29)"]
  Dkr --> Reg["AWS ECR / Local Registry<br/>(Ngày 31 & 48)"]
```

---

## 2. Lộ trình thực hiện & Ngày nguồn từng bước

1. **Multi-stage `Dockerfile` cho `shop-api` & `shop-web`** — dựa trên **Ngày 29** (tối ưu layer cache, `.dockerignore`, user non-root) và **Ngày 33** (build frontend `npm`/`yarn`/`webpack`).
2. **Shared Library & Multibranch `Jenkinsfile`** — dựa trên **Ngày 37** (cú pháp Declarative `pipeline`/`agent`/`stages`/`steps`/`post`) và **Ngày 38** (Shared Library & Credentials).
3. **Dynamic Versioning & Push ECR** — dựa trên **Ngày 39** (Semantic Versioning) và **Ngày 48** (AWS ECR; lưu ý account ID `523450290` ở Ngày 31 chỉ là giá trị mẫu — thay bằng `<AWS_ACCOUNT_ID>` 12 chữ số thật của bạn).

---

## 3. Bổ sung (ngoài tài liệu gốc)

> **Bổ sung (ngoài tài liệu gốc):** Hàm Shared Library `vars/capstoneBuildAndPush.groovy` và `Jenkinsfile` tích hợp hoàn chỉnh trong `day-66.json` là phần tự soạn ngoài PDF gốc.
> - **`Trivy`:** công cụ mã nguồn mở quét lỗ hổng bảo mật (CVE) trong container image trước khi push lên registry.

---

## Tóm tắt & Checklist nghiệm thu Ngày 66

- [ ] `Dockerfile` của `shop-api` và `shop-web` build thành công, chạy bằng non-root user.
- [ ] `Jenkinsfile` không hardcode AWS key/token; dùng Credentials ID.
- [ ] Có cơ chế `[ci skip]` tránh vòng lặp CI vô tận khi tự động commit version mới.
