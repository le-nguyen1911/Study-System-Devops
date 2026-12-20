## Bảng nguồn tài liệu cho Ngày 51

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. `user_data` vs Provisioners (`remote-exec`, `file`, `local-exec`)** | `NEW handouts + checklists/12 - Terraform Handout.pdf` | Slides 16–18 | Vì sao **KHÔNG khuyến nghị Provisioners** (phá vỡ idempotency); thay bằng `user_data` hoặc Ansible. |
| **2. Terraform Modules (Input, Output, Registry)** | `12 - Terraform Handout.pdf` | Slides 19–21 | Đóng gói nhóm tài nguyên tái sử dụng như function (`input variables` = args, `output values` = return). |
| **3. Ví dụ Module HCL & AWS LocalStack provider** | `day-51.json` *(Bổ sung)* | Walkthrough & Lab | Không in code `.tf` đầy đủ trong text PDF. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Phân biệt **`user_data`** với **3 loại Provisioners** (`remote-exec`, `file`, `local-exec`) và lý do không khuyến nghị dùng Provisioners.
- Giải thích vai trò của **Terraform Modules** (`input variables`, `output values`, **Terraform Registry**).
- Viết và gọi một **child module** tái sử dụng cho nhiều môi trường (`dev`/`prod`).

---

## 1. `user_data` vs Provisioners (`12 - Terraform Handout.pdf` Slides 16–18)

| Cơ chế | Cách hoạt động |
|---|---|
| **`user_data`** | Truyền dữ liệu/script cho cloud provider ngay **lúc khởi tạo instance** *(ưu tiên dùng nếu có)*. |
| **`remote-exec`** | Terraform kết nối SSH chạy lệnh/script (`inline` hoặc `script`) trên resource sau khi tạo. |
| **`file`** | Copy file/thư mục (`source` → `destination` tuyệt đối) từ local lên resource mới tạo. |
| **`local-exec`** | Chạy lệnh **trên máy local** (KHÔNG phải trên resource mới tạo). |

- **Vì sao Provisioners KHÔNG được khuyến nghị (Slide 18):** phá vỡ tính **idempotency**; Terraform không biết những gì đã chạy bên trong nên phá vỡ phép so sánh *current vs desired state*. Giải pháp thay thế: dùng **`user_data`** hoặc bàn giao cho **Ansible** sau khi cấp phát.

---

## 2. Terraform Modules (Slides 19–21)

- **Module:** *container* gom nhiều resources thường dùng chung (ví dụ: EC2 + networking + permissions) thành một thành phần logic để tái sử dụng qua nhiều region/môi trường.
- **Ví von như Function:** `input variables` ≈ tham số đầu vào; `output values` ≈ giá trị trả về.
- Có thể dùng sẵn module từ **Terraform Registry** hoặc tự viết module riêng theo cấu trúc chuẩn.

---

## 3. Bổ sung (ngoài tài liệu gốc) — Ví dụ Module HCL & Provider LocalStack (`day-51.json`)

> **Bổ sung (ngoài tài liệu gốc):** `12 - Terraform Handout.pdf` không in code `.tf` đầy đủ trong phần text. Hai ví dụ dưới đây trích từ `day-51.json`.

### 3.1. Ví dụ child module `service_config` chạy local (miễn phí)

```hcl
# modules/service_config/main.tf
variable "service_name" { type = string }
variable "env"          { type = string }
variable "port"         { type = number }
variable "replicas"     { type = number }

resource "local_file" "cfg" {
  filename = "${path.root}/out/${var.env}-${var.service_name}.conf"
  content  = "SERVICE=${var.service_name}\nENV=${var.env}\nPORT=${var.port}\nREPLICAS=${var.replicas}\n"
}

output "config_path" {
  value = local_file.cfg.filename
}
```

```hcl
# main.tf (root module)
terraform {
  required_providers {
    local = { source = "hashicorp/local", version = "~> 2.5" }
  }
}

module "web_dev" {
  source       = "./modules/service_config"
  service_name = "web"
  env          = "dev"
  port         = 8080
  replicas     = 1
}

module "web_prod" {
  source       = "./modules/service_config"
  service_name = "web"
  env          = "prod"
  port         = 80
  replicas     = 3
}

output "all_configs" {
  value = [module.web_dev.config_path, module.web_prod.config_path]
}
```

```bash
terraform init && terraform validate && terraform apply -auto-approve
terraform state list
terraform destroy -auto-approve
```

*(Đã kiểm tra `terraform fmt -check` và `terraform validate` bằng `hashicorp/terraform:1.9`.)*

### 3.2. Ví dụ cấu hình AWS Provider trỏ LocalStack (tránh tốn phí thật)

> **CẢNH BÁO CHI PHÍ & CREDENTIALS:** Cấu hình dưới đây dùng giá trị giả `"test"`/`"test"` chỉ dành cho **LocalStack** (`http://localhost:4566`). Nếu bạn bỏ khối `endpoints` để chạy trên **AWS thật**, hãy thay bằng IAM Profile / biến môi trường (`<AWS_ACCESS_KEY_ID>`, `<AWS_SECRET_ACCESS_KEY>` — **KHÔNG hardcode key thật**). Mọi tài nguyên VPC/Subnet/SG/EC2 trên AWS thật đều có thể phát sinh chi phí — luôn chạy **`terraform destroy`** ngay sau khi hoàn tất lab!

```hcl
provider "aws" {
  region                      = "ap-southeast-1"
  access_key                  = "test" # chỉ dùng cho LocalStack, KHÔNG dùng trên AWS thật
  secret_key                  = "test" # chỉ dùng cho LocalStack, KHÔNG dùng trên AWS thật
  skip_credentials_validation = true
  skip_metadata_api_check     = true
  skip_requesting_account_id  = true

  endpoints {
    ec2 = "http://localhost:4566"
    s3  = "http://localhost:4566"
  }
}
```

```bash
# Bắt buộc dọn tài nguyên sau khi kiểm tra xong
terraform destroy -auto-approve
```

---

## 4. Ghi chú CẦN KIỂM TRA

- **`terraform-aws-modules` / AWS Provider version:** `day-51.json` không ghim phiên bản `hashicorp/aws`; với AWS Provider v5+, các tham số `skip_*` vẫn hợp lệ cho LocalStack nhưng cần kiểm tra lại tài liệu provider khi chạy thật.
- **Tài nguyên AWS:** các đoạn `aws_vpc`/`aws_subnet`/`aws_instance` mẫu gọi qua module (`./modules/subnet`, `./modules/webserver`) được mô tả ở mức cấu trúc trong `day-51.json`.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Phân biệt `user_data` vs `remote-exec` vs `file` vs `local-exec`.
- [ ] Giải thích vì sao Provisioners phá vỡ idempotency của Terraform.
- [ ] Giải thích mô hình **Terraform Module** (input variables & output values) và chạy thử module `service_config`.
- [ ] Nhớ chạy `terraform destroy` khi tạo bất kỳ tài nguyên AWS nào.
