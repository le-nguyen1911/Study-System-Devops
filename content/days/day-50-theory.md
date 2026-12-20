## Bảng nguồn tài liệu cho Ngày 50

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Giới thiệu Terraform, Declarative vs Imperative & So sánh Ansible** | `NEW handouts + checklists/12 - Terraform Handout.pdf` | Slides 2–4 | Cấp phát hạ tầng (*provisioning*) vs cấu hình (*configuration management*). |
| **2. Core Workflow, State, Architecture & Commands** | `12 - Terraform Handout.pdf` | Slides 5–10 | `main.tf`, `terraform.tfstate`, `refresh`/`plan`/`apply`/`destroy`, Providers, Resources vs Data Sources. |
| **3. Input Variables, Env Vars & Git Repo** | `12 - Terraform Handout.pdf` | Slides 11–15 | 3 cách truyền biến + `TF_LOG=off` / AWS env vars; tách riêng repo app và repo Terraform. |

> Bảng đối chiếu đầy đủ M13–M14 nằm tại `content/coverage/terraform-prometheus-slide-map.md`.

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích **Terraform** (declarative IaC) và phân biệt rõ với **Ansible**.
- Hiểu cơ chế **`terraform.tfstate`**, core workflow (**`Write → Plan → Apply`**) và 4 lệnh cốt lõi (`refresh`, `plan`, `apply`, `destroy`).
- Phân biệt **Providers**, **Resources** vs **Data Sources** và **4 cách truyền giá trị biến** (gồm env vars như `TF_LOG=off`).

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

> **CẢNH BÁO CHI PHÍ & BẢO MẬT:** Khi tạo tài nguyên cloud thật (EC2/VPC/EKS), luôn dùng biến môi trường hoặc profile AWS (**KHÔNG hardcode credentials**) và nhớ chạy **`terraform destroy`** ngay sau khi hoàn tất lab!

---

## 3. Variables & Git Repository (Slides 11–15)

- **4 cách gán giá trị biến:** (1) Nhập tương tác khi chạy; (2) Truyền qua CLI option; (3) Dùng **variable file** *(khuyến nghị)*; (4) Dùng **environment variables** (ví dụ `export TF_LOG=off` hoặc AWS credentials).
- **Best Practice Git (Slide 15):** lưu script Terraform trong Git và **tách riêng Git repository** cho app code vs Terraform code.

---

## 4. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `12 - Terraform Handout.pdf` trình bày nguyên lý ở mức khái niệm; các file `.tf` mẫu (`provider`, `resource`, `data`, `variable`) nằm trong `day-50.json`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Phân biệt declarative vs imperative và Terraform vs Ansible.
- [ ] Hiểu vai trò **`terraform.tfstate`**, `refresh`/`plan`/`apply`/`destroy`, `Resource` vs `Data Source`.
- [ ] Biết 4 cách truyền biến (`TF_LOG=off`, var file) và lý do tách repo app vs Terraform.
