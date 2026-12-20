## Bảng nguồn tài liệu cho Ngày 43

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. AWS CLI (`Access Key` / `Secret Key` & cấu trúc lệnh)** | `NEW handouts + checklists/09 - AWS Handout.pdf` | Slides 23–24 | `aws <command> <subcommand>`, khởi chạy EC2 qua CLI. |
| **2. AWS & Terraform Preview (Declarative vs Imperative)** | `09 - AWS Handout.pdf` | Slide 25 | Dẫn nhập ngắn sang M13 (Terraform). |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Phân biệt xác thực AWS UI (**password**) vs AWS CLI (**Access Key ID & Secret Access Key**).
- Hiểu cấu trúc chuẩn **`aws <command> <subcommand>`**.
- Phân biệt nhanh cách làm **imperative (AWS CLI)** vs **declarative IaC (Terraform)**.

---

## 1. AWS CLI (`09 - AWS Handout.pdf` Slides 23–24)

> **CẢNH BÁO BẢO MẬT & CHI PHÍ:** **Access Key ID / Secret Access Key** chỉ dùng giá trị mẫu khi học — **TUYỆT ĐỐI KHÔNG commit lên Git** hoặc chia sẻ. Mọi tài nguyên EC2 tạo bằng CLI phải được xóa sau lab để tránh phát sinh phí.

- **Cấu trúc lệnh AWS CLI:**
  - `aws` = gọi chương trình AWS CLI
  - `command` = tên dịch vụ AWS (ví dụ: `ec2`, `iam`, `eks`)
  - `subcommand` = thao tác cần thực hiện (ví dụ: `describe-instances`, `run-instances`)

---

## 2. AWS & Terraform Preview (Slide 25)

| Trước khi dùng IaC (AWS CLI/Script) | Sau khi dùng IaC (Terraform — học sâu ở M13) |
|---|---|
| Nhiều lệnh rời rạc, khó có cái nhìn tổng quan | Định nghĩa & quản lý tài nguyên bằng **code** |
| **Imperative** (ra lệnh từng bước *làm thế nào*) | **Declarative** (mô tả *trạng thái mong muốn*) |

---

## 3. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `09 - AWS Handout.pdf` trình bày AWS CLI ở mức tổng quan; các ví dụ lệnh `--query` / `--filter` và Project cuối M11 nằm trong `day-43.json`.
  - **Cảnh báo:** mọi tài nguyên thật (EC2/NAT Gateway/EKS) cần được dọn sạch ngay sau khi thực hành.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi (Kết thúc M11)

- [ ] Hiểu cấu trúc lệnh `aws <command> <subcommand>` và bảo mật Access Key/Secret Key.
- [ ] Hiểu khác biệt giữa AWS CLI (imperative) vs Terraform (declarative).
- [ ] Hoàn thành bài Lab/Project M11 trong `day-43.json`.
