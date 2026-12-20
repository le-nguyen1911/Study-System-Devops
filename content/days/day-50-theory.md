## Bảng nguồn tài liệu cho Ngày 50

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Giới thiệu Terraform, Declarative vs Imperative & So sánh Ansible** | `NEW handouts + checklists/12 - Terraform Handout.pdf` | Slides 2–4 | Cấp phát hạ tầng (*provisioning*) vs cấu hình (*configuration management*). |
| **2. Core Workflow, State, Architecture & Commands** | `12 - Terraform Handout.pdf` | Slides 5–10 | `main.tf`, `terraform.tfstate`, `refresh`/`plan`/`apply`/`destroy`, Providers, Resources vs Data Sources. |
| **3. Input Variables, Env Vars & Git Repo** | `12 - Terraform Handout.pdf` | Slides 11–15 | 3 cách truyền biến + `TF_LOG=off` / AWS env vars; tách riêng repo app và repo Terraform. |
| **4. Ví dụ HCL hoàn chỉnh chạy local** | `day-50.json` *(Bổ sung)* | Walkthrough & Lab | Không in code `.tf` đầy đủ trong text PDF. |

> Bảng đối chiếu đầy đủ M13–M14 nằm tại `content/coverage/terraform-prometheus-slide-map.md`.
>
> *Phạm vi so với Ngày 20 & Ngày 43:* Ngày 20 (`15 -Ansible Handout.pdf`) chỉ nêu sơ đồ tổng quan Terraform + Ansible; Ngày 43 (`09 - AWS Handout.pdf`) chỉ giới thiệu bảng so sánh nhanh AWS CLI vs Terraform. Ngày 50 bắt đầu đi sâu vào kiến trúc, state, workflow và HCL.

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích **Terraform** (declarative IaC) và phân biệt rõ với **Ansible**.
- Hiểu cơ chế **`terraform.tfstate`**, core workflow (**`Write → Plan → Apply`**) và 4 lệnh cốt lõi (`refresh`, `plan`, `apply`, `destroy`).
- Phân biệt **Providers**, **Resources** vs **Data Sources** và **4 cách truyền giá trị biến** (gồm env vars như `TF_LOG=off`).
- Chạy được một cấu hình HCL hoàn chỉnh với `provider`, `variable`, `resource`, `data` và `output`.

---

## 1. Terraform & So sánh với Ansible (`12 - Terraform Handout.pdf` Slides 2–4)

- **Terraform:** công cụ **Infrastructure as Code (IaC)** mã nguồn mở của HashiCorp, cấu hình theo phong cách **declarative** (*định nghĩa kết quả mong muốn — WHAT*, khác *imperative — HOW*).
- **Ansible vs Terraform:** cả hai đều là IaC, nhưng **Terraform** mạnh nhất cho **provisioning** (tạo hạ tầng), còn **Ansible** mạnh nhất cho **configuration management** (cấu hình hạ tầng đã tạo).

---

## 2. Architecture, State, Workflow & Commands (Slides 5–10)

```mermaid
flowchart LR
  C["main.tf<br/>(Desired State)"] --> Core["Terraform Core"]
  S["terraform.tfstate<br/>(Current State)"] --> Core
  Core --> P["Providers<br/>(AWS / Azure / K8s / Fastly)"]
  P --> I["Real Infrastructure"]
```

- **State file (`terraform.tfstate`):** lưu trạng thái hạ tầng thực tế để Terraform so sánh *desired state* với *actual state*.
- **3 bước core workflow:** (1) `Write` (`main.tf`) → (2) `Plan` → (3) `Apply` (cập nhật cả hạ tầng và state file).
- **4 lệnh cốt lõi:** `refresh` (đọc lại state thực tế), `plan` (tạo & xem kế hoạch), `apply` (thực thi thay đổi), **`destroy`** (xóa toàn bộ tài nguyên).
- **Resources vs Data Sources:** `Resource` tạo mới tài nguyên; `Data Source` truy vấn tài nguyên đã tồn tại.

> **CẢNH BÁO CHI PHÍ & BẢO MẬT:** Khi tạo tài nguyên cloud thật (EC2/VPC/EKS), luôn dùng biến môi trường hoặc profile AWS (`<AWS_ACCESS_KEY_ID>`, `<AWS_SECRET_ACCESS_KEY>`, **KHÔNG hardcode credentials**) và nhớ chạy **`terraform destroy`** ngay sau khi hoàn tất lab!

---

## 3. Variables & Git Repository (Slides 11–15)

- **4 cách gán giá trị biến:** (1) Nhập tương tác khi chạy; (2) Truyền qua CLI option; (3) Dùng **variable file** *(khuyến nghị)*; (4) Dùng **environment variables** (ví dụ `export TF_LOG=off` hoặc AWS credentials).
- **Best Practice Git (Slide 15):** lưu script Terraform trong Git và **tách riêng Git repository** cho app code vs Terraform code.

---

## 4. Bổ sung (ngoài tài liệu gốc) — Ví dụ HCL hoàn chỉnh (`day-50.json`)

> **Bổ sung (ngoài tài liệu gốc):** `12 - Terraform Handout.pdf` trình bày nguyên lý ở mức khái niệm và không chứa code `.tf` đầy đủ trong phần text. Ví dụ dưới đây dùng provider `hashicorp/local` (miễn phí, chạy offline/local, **không phát sinh chi phí AWS**), trích từ `day-50.json`.

```hcl
terraform {
  required_providers {
    local = {
      source  = "hashicorp/local"
      version = "~> 2.5"
    }
  }
}

variable "app_env" {
  type    = string
  default = "dev"
}

resource "local_file" "app_config" {
  filename = "${path.module}/generated-${var.app_env}.conf"
  content  = "ENV=${var.app_env}\nPORT=8080\n"
}

output "config_path" {
  value = local_file.app_config.filename
}
```

Lệnh chạy theo đúng core workflow (đã kiểm tra `terraform fmt -check` và `terraform validate` bằng `hashicorp/terraform:1.9`):

```bash
terraform init
terraform fmt -check
terraform validate
terraform plan -var="app_env=staging"
terraform apply -auto-approve -var="app_env=staging"
cat generated-staging.conf
terraform state list
# Dọn tài nguyên sau khi hoàn tất lab (bắt buộc nếu đổi sang provider AWS)
terraform destroy -auto-approve -var="app_env=staging"
```

---

## 5. Ghi chú CẦN KIỂM TRA

- **`hashicorp/local` version `~> 2.5` & Terraform `>= 1.5.0`:** phiên bản khuyến nghị trong `day-50.json`; PDF gốc không ghi version Terraform/provider cụ thể.
- **Provider AWS/CLI:** khi chuyển ví dụ trên sang `provider "aws"`, tài liệu gốc đề cập dùng env vars thay vì hardcode key; cần dùng placeholder `<AWS_ACCESS_KEY_ID>` / `<AWS_SECRET_ACCESS_KEY>` hoặc IAM Role.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Phân biệt declarative vs imperative và Terraform vs Ansible.
- [ ] Hiểu vai trò **`terraform.tfstate`**, `refresh`/`plan`/`apply`/`destroy`, `Resource` vs `Data Source`.
- [ ] Biết 4 cách truyền biến (`TF_LOG=off`, var file) và lý do tách repo app vs Terraform.
- [ ] Chạy thử ví dụ HCL local và nhớ lệnh `terraform destroy` khi dùng cloud.
