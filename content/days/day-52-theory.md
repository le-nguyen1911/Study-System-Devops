## Bảng nguồn tài liệu cho Ngày 52

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Tự động cấp phát EKS Cluster bằng Terraform** | `NEW handouts + checklists/12 - Terraform Handout.pdf` | Slide 22 | Thay thế tạo tay thủ công (có history, dễ replicate & dọn dẹp). |
| **2. Remote State (S3, GCS, TF Cloud, Azure Blob)** | `12 - Terraform Handout.pdf` | Slides 23–24 | Lưu state tập trung, backup, chia sẻ nhóm, không lưu secrets trên ổ cứng local. |
| **3. Best Practices cho State & Code/CI-CD** | `12 - Terraform Handout.pdf` | Slides 25–26 | Locking, versioning, 1 state/env, chỉ apply qua CD pipeline, quy ước đặt tên `_` chữ thường. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích vì sao **Terraform là cách tốt nhất để cấp phát cụm EKS**.
- Hiểu lợi ích và **2 bước cấu hình Remote State** (ví dụ AWS S3 bucket).
- Áp dụng trọn bộ **Best Practices** về Terraform State và quy chuẩn code/CI-CD.

---

## 1. Terraform + EKS & Remote State (`12 - Terraform Handout.pdf` Slides 22–24)

- **EKS với Terraform:** khắc phục việc tạo tay thiếu version control, khó nhân bản hạ tầng, khó dọn dẹp và khó làm việc nhóm.
  > **CẢNH BÁO CHI PHÍ:** Cụm EKS tạo bằng Terraform tính phí theo giờ ngay cả khi rỗng — chạy **`terraform destroy`** ngay sau khi kiểm tra xong!
- **Remote State:** giải quyết rủi ro mất đồng bộ khi mỗi người giữ 1 file `terraform.tfstate` riêng. Hỗ trợ: **Amazon S3**, **Google Cloud Storage**, **Terraform Cloud**, **Azure Blob Storage**.
- **2 bước cấu hình S3 Remote State:** (1) Tạo S3 bucket → (2) Cấu hình bucket làm vị trí backend remote state trong Terraform.

---

## 2. Best Practices cho State & Code (Slides 25–26)

| Nhóm | Best Practice bắt buộc nhớ |
|---|---|
| **State** | Chỉ thao tác state qua lệnh `terraform` (không sửa tay). |
| **State** | Luôn dùng **shared remote state** (không lưu trên laptop hoặc trong Git). |
| **State** | Bật **state locking**, **backup & versioning**, và **1 state cho mỗi môi trường**. |
| **Code & CI/CD** | Lưu TF trong Git, chạy CI review/test, và **chỉ apply qua CD pipeline**. |
| **Naming** | Dùng dấu **`_`** (underscore) thay cho `-` (dash) ở mọi resource/data source/variable/output; chỉ dùng **chữ thường và số**. |
| **Config** | Không hardcode giá trị — truyền qua **variables** hoặc lấy qua **data sources**. |

---

## 3. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `12 - Terraform Handout.pdf` không chứa code HCL đầy đủ cho `backend "s3"` / EKS module; xem chi tiết code mẫu ở `day-52.json`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi (Kết thúc M13)

- [ ] Giải thích lợi ích dùng **Remote State** và 2 bước cấu hình S3 backend.
- [ ] Nhớ trọn bộ **Best Practices** về state locking/versioning/1 state per env và naming convention `_`.
- [ ] Hoàn thành bài Lab M13 trong `day-52.json` (nhớ `terraform destroy` nếu chạy trên cloud).
