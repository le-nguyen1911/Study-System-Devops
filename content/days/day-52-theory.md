## Bảng nguồn tài liệu cho Ngày 52

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Tự động cấp phát EKS Cluster bằng Terraform** | `NEW handouts + checklists/12 - Terraform Handout.pdf` | Slide 22 | Thay thế tạo tay thủ công (có history, dễ replicate & dọn dẹp). |
| **2. Remote State (S3, GCS, TF Cloud, Azure Blob)** | `12 - Terraform Handout.pdf` | Slides 23–24 | Lưu state tập trung, backup, chia sẻ nhóm, không lưu secrets trên ổ cứng local. |
| **3. Best Practices cho State & Code/CI-CD** | `12 - Terraform Handout.pdf` | Slides 25–26 | Locking, versioning, 1 state/env, chỉ apply qua CD pipeline, quy ước đặt tên `_` chữ thường. |
| **4. Ví dụ `backend "s3"`, Terraform→Ansible & Jenkinsfile** | `day-52.json` *(Bổ sung)* | Theory, Walkthrough & Lab | Không in code HCL/Groovy đầy đủ trong text PDF. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích vì sao **Terraform là cách tốt nhất để cấp phát cụm EKS**.
- Hiểu lợi ích và **2 bước cấu hình Remote State** (ví dụ AWS S3 bucket).
- Áp dụng trọn bộ **Best Practices** về Terraform State và quy chuẩn code/CI-CD.
- Hiểu mẫu tích hợp **Terraform → sinh Ansible Inventory** và **Jenkins pipeline cho Terraform** (có bước duyệt thủ công).

---

## 1. Terraform + EKS & Remote State (`12 - Terraform Handout.pdf` Slides 22–24)

- **EKS với Terraform:** khắc phục việc tạo tay thiếu version control, khó nhân bản hạ tầng, khó dọn dẹp và khó làm việc nhóm.
  > **CẢNH BÁO CHI PHÍ:** Cụm EKS tạo bằng Terraform tính phí theo giờ ngay cả khi không có Pod nào (control plane + worker nodes + NAT/ELB) — luôn chạy **`terraform destroy`** ngay sau khi kiểm tra xong!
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

## 3. Bổ sung (ngoài tài liệu gốc) — Ví dụ `backend "s3"`, Ansible Inventory & Jenkinsfile (`day-52.json`)

> **Bổ sung (ngoài tài liệu gốc):** `12 - Terraform Handout.pdf` không chứa code HCL đầy đủ cho `backend "s3"` / pipeline; các ví dụ dưới đây trích từ `day-52.json`.

### 3.1. Cấu hình Remote State S3 (`backend "s3"`)

> **CẢNH BÁO CHI PHÍ & PLACEHOLDER:** Tên bucket `"company-tf-state-prod"` và bảng DynamoDB `"terraform-state-locks"` là **placeholder mẫu** — thay bằng tên tài nguyên của riêng bạn trước khi chạy. S3 và DynamoDB có thể phát sinh chi phí nhỏ ngoài Free Tier; nhớ dọn bucket/table lab sau khi xong bài (`terraform destroy` không xóa chính S3 bucket chứa backend state).

```hcl
terraform {
  backend "s3" {
    bucket         = "company-tf-state-prod"
    key            = "eks/terraform.tfstate"
    region         = "ap-southeast-1"
    dynamodb_table = "terraform-state-locks"
    encrypt        = true
  }
}
```

### 3.2. Sinh Ansible Inventory động từ Terraform (chạy local, miễn phí)

```hcl
terraform {
  required_providers {
    local = {
      source  = "hashicorp/local"
      version = "~> 2.5"
    }
    null = {
      source  = "hashicorp/null"
      version = "~> 3.2"
    }
  }
}

variable "nodes" {
  type = map(string)
  default = {
    app-1 = "10.0.1.10"
    app-2 = "10.0.1.11"
  }
}

resource "local_file" "ansible_inventory" {
  filename = "${path.module}/inventory.ini"
  content  = "[app_servers]\n${join("\n", [for name, ip in var.nodes : "${name} ansible_host=${ip} ansible_user=ubuntu"])}\n"
}

resource "null_resource" "ansible_trigger" {
  triggers = {
    inv_sha = sha256(local_file.ansible_inventory.content)
  }
  provisioner "local-exec" {
    command = "cat ${local_file.ansible_inventory.filename}"
  }
}
```

```bash
terraform init -backend=false
terraform validate
terraform apply -auto-approve
# Dọn tài nguyên lab sau khi xong
terraform destroy -auto-approve
```

*(Lưu ý: `local-exec` chỉ dùng cho mô phỏng/kích hoạt nhẹ; nhớ lưu ý Slide 18 Ngày 51 về việc hạn chế Provisioners trên production.)*

---

## 4. Ghi chú CẦN KIỂM TRA

- **`dynamodb_table` trong `backend "s3"`:** cú pháp truyền thống vẫn hoạt động tốt trên Terraform 1.9; từ Terraform 1.10+ HashiCorp bổ sung tùy chọn `use_lockfile = true` (native S3 locking) không bắt buộc DynamoDB.
- **Tài nguyên EKS:** PDF gốc không cung cấp code module EKS cụ thể; khi thực hành AWS thật cần dùng `terraform-aws-modules/eks/aws` phiên bản mới và nhớ xóa Service `LoadBalancer` trước khi `terraform destroy`.
- **Tên biến/tài nguyên:** ví dụ `app-1`/`app-2` là key map (không phải tên resource HCL); tên resource (`ansible_inventory`, `ansible_trigger`) đều tuân thủ quy ước `_` chữ thường.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi (Kết thúc M13)

- [ ] Giải thích lợi ích dùng **Remote State** và 2 bước cấu hình S3 backend.
- [ ] Nhớ trọn bộ **Best Practices** về state locking/versioning/1 state per env và naming convention `_`.
- [ ] Hoàn thành bài Lab M13 trong `day-52.json` (nhớ `terraform destroy` nếu chạy trên cloud).
