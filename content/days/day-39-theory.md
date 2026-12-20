## Bảng nguồn tài liệu cho Ngày 39

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Software Versioning (`Major.Minor.Patch-Suffix`)** | `NEW handouts + checklists/08 - Jenkins Handout.pdf` | Slides 37–38 | Ví dụ `1.1.0-SNAPSHOT`, ý nghĩa Major/Minor/Patch/Suffix (`SNAPSHOT`, `alpha`). |
| **2. Dynamic Version Increment** | `08 - Jenkins Handout.pdf` | Slides 39–40 | Tăng version tự động bằng build tool (Maven/Gradle/`npm` `package.json`). |
| **3. Hoàn thiện CI Part & Chuyển sang CD / Cloud** | `08 - Jenkins Handout.pdf` | Slides 42–43 | Tổng kết CI, Shared Library, link tham chiếu best practices gốc. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Hiểu quy ước **Semantic Versioning (`Major.Minor.Patch-Suffix`)**, ý nghĩa **`SNAPSHOT`** và cách nâng version tự động trong pipeline.
- Kết nối toàn bộ **Module M10 (Jenkins CI/CD)**: Git Webhook → Build Tool → Version Increment → Docker Build & Push → Shared Library → Credentials.

---

## 1. Software Versioning (`08 - Jenkins Handout.pdf` Slides 37–40)

Ví dụ trong tài liệu gốc: **`1.1.0-SNAPSHOT`**

| Thành phần | Ý nghĩa theo tài liệu gốc |
|---|---|
| **Major** (`1`) | Thay đổi lớn, **breaking changes**, KHÔNG tương thích ngược |
| **Minor** (`1`) | Tính năng API mới, **tương thích ngược** (*backward-compatible*) |
| **Patch** (`0`) | Thay đổi nhỏ & sửa lỗi (*bug fixes*), không đổi API |
| **Suffix** (`-SNAPSHOT`, `alpha`) | Phiên bản *pre-release* chưa ổn định đang phát triển; khi phát hành chính thức thì **gỡ bỏ `-SNAPSHOT`** |

- **Tự động tăng version:** thay vì sửa tay, cấu hình build tool tự tăng phiên bản (ví dụ với `npm`, đọc version từ `package.json`, tăng lên rồi ghi lại).

---

## 2. Kết thúc Module M10 — Bức tranh CI/CD hoàn chỉnh (Slides 42–43)

```mermaid
flowchart LR
  G["Git Push / Webhook"] --> J["Jenkins Multibranch Pipeline<br/>(Jenkinsfile + Shared Library)"]
  J --> B["Build & Test<br/>(Maven/Gradle/npm)"]
  B --> V["Dynamic Version Increment"]
  V --> D["Docker Build & Push<br/>(Credentials -> Registry)"]
```

- Link tham chiếu best practices trong tài liệu gốc (Slide 42): `https://www.lambdatest.com/blog/jenkins-best-practices/` *(có thể đổi theo thời gian)*.

---

## 3. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `DevOps_Introduction_Gradle_Jenkins.pdf` slides 36–47 (Dockerized App CD Pipeline với Jenkins) là slide dạng ảnh; phần code mẫu Jenkinsfile + Git commit-back nằm trong `day-39.json`.
  - **Cảnh báo:** không hardcode token/password Git hay Docker Registry khi commit-back version — luôn dùng Jenkins Credentials!
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi (Kết thúc M10)

- [ ] Giải thích chính xác **Major / Minor / Patch / `-SNAPSHOT`**.
- [ ] Hiểu nguyên lý tự động tăng version và commit-back an toàn với Jenkins Credentials.
- [ ] Hoàn thành bài Lab/Mini-Project M10 trong `day-39.json`.
