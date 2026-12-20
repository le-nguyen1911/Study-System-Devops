## Bảng nguồn tài liệu cho Ngày 51

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. `user_data` vs Provisioners (`remote-exec`, `file`, `local-exec`)** | `NEW handouts + checklists/12 - Terraform Handout.pdf` | Slides 16–18 | Vì sao **KHÔNG khuyến nghị Provisioners** (phá vỡ idempotency); thay bằng `user_data` hoặc Ansible. |
| **2. Terraform Modules (Input, Output, Registry)** | `12 - Terraform Handout.pdf` | Slides 19–21 | Đóng gói nhóm tài nguyên tái sử dụng như function (`input variables` = args, `output values` = return). |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Phân biệt **`user_data`** với **3 loại Provisioners** (`remote-exec`, `file`, `local-exec`) và lý do không khuyến nghị dùng Provisioners.
- Giải thích vai trò của **Terraform Modules** (`input variables`, `output values`, **Terraform Registry**).

---

## 1. `user_data` vs Provisioners (`12 - Terraform Handout.pdf` Slides 16–18)

| Cơ chế | Cách hoạt động |
|---|---|
| **`user_data`** | Truyền dữ liệu/script cho cloud provider ngay **lúc khởi tạo instance** *(ưu tiên dùng nếu có)*. |
| **`remote-exec`** | Terraform kết nối SSH chạy lệnh/script (`inline` hoặc `script`) trên resource sau khi tạo. |
| **`file`** | Copy file/thư mục (`source` → `destination` tuyệt đối) từ local lên resource mới tạo. |
| **`local-exec`** | Chạy lệnh **trên máy local** (KHÔNG phải trên resource mới tạo). |

- **Vì sao Provisioners KHÔNG được khuyến nghị (Slide 18):** phá vỡ tính **idempotency**; Terraform không biết những gì đã chạy bên trong nên phá vỡ phép so sánh *current vs desired state*. Giải pháp thay thế: dùng **`user_data`** hoặc bàn giao cho **Ansible** sau khi cấp phát.

> **CẢNH BÁO CHI PHÍ:** Mọi lab tạo AWS VPC/Subnet/Security Group/EC2 trong `day-51.json` có thể phát sinh chi phí — luôn chạy **`terraform destroy`** sau khi hoàn tất!

---

## 2. Terraform Modules (Slides 19–21)

- **Module:** *container* gom nhiều resources thường dùng chung (ví dụ: EC2 + networking + permissions) thành một thành phần logic để tái sử dụng qua nhiều region/môi trường.
- **Ví von như Function:** `input variables` ≈ tham số đầu vào; `output values` ≈ giá trị trả về.
- Có thể dùng sẵn module từ **Terraform Registry** hoặc tự viết module riêng theo cấu trúc chuẩn.

---

## 3. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `12 - Terraform Handout.pdf` không in code `.tf` đầy đủ trong phần text; các file `.tf` mẫu (`aws_vpc`, `aws_subnet`, `aws_instance`, module) nằm trong `day-51.json` — giữ nguyên khi rà soát cuối dự án.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Phân biệt `user_data` vs `remote-exec` vs `file` vs `local-exec`.
- [ ] Giải thích vì sao Provisioners phá vỡ idempotency của Terraform.
- [ ] Giải thích mô hình **Terraform Module** (input variables & output values).
