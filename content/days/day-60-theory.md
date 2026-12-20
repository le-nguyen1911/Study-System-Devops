## Bảng nguồn tổng hợp cho Ngày 60 (Mini-Project 2 — Phần 1/3)

Ngày 60 **không có PDF riêng**, chỉ tổng hợp và liên kết kiến thức đã học từ **Ngày 40–52**:

| Bước / Thành phần trong Mini-Project 2 | Ngày nguồn | Module gốc |
|---|---|---|
| **1. AWS IAM, VPC, Subnet, IGW, NACL vs SG** | Ngày 40 | M11 (`05 - Cloud`, `09 - AWS`) |
| **2. ECR, EKS & OIDC/IRSA (tổng quan)** | Ngày 48 | M12 (`11 - K8s on AWS`) |
| **3. Terraform Core, Workflow, Variables & Modules** | Ngày 50–51 | M13 (`12 - Terraform Handout.pdf`) |
| **4. Remote State (S3 + locking) & EKS bằng Terraform** | Ngày 52 | M13 (`12 - Terraform Handout.pdf`) |
| **5. Kịch bản MP2, Rubric 100 điểm & config LocalStack** | `day-60.json` | **Bổ sung (ngoài tài liệu gốc)** |

---

## Mục tiêu buổi học

- Kết nối **M11–M13** để thiết kế tầng hạ tầng Cloud-Native (VPC, ECR, EKS) cho Mini-Project 2 bằng Terraform Modules.
- Biết cách kiểm thử **0đ** trên LocalStack / Docker (`hashicorp/terraform:1.9`) trước khi quyết định chạy trên AWS thật.

> **CẢNH BÁO CHI PHÍ CLOUD:** Cụm **AWS EKS**, **NAT Gateway**, **Elastic IP**, **Load Balancer** và **EC2 worker nodes** đều **tính phí theo giờ dù không dùng**! Ưu tiên chạy `terraform fmt` / `validate` offline hoặc trên **LocalStack**. Nếu chạy trên AWS thật, dọn tài nguyên **đúng thứ tự**:
> 1. Xóa toàn bộ **workload** và Kubernetes `Service` type **`LoadBalancer`**.
> 2. Xóa **cluster (EKS) / RDS** (bằng **`terraform destroy`** hoặc `eksctl delete cluster`).
> 3. Kiểm tra và xóa **NAT Gateway** cùng **Elastic IP** còn sót (chúng vẫn tính phí theo giờ dù không gắn traffic).
> 4. Dùng IAM Profile/biến môi trường (`<AWS_ACCESS_KEY_ID>`, `<AWS_SECRET_ACCESS_KEY>`) — **KHÔNG hardcode credentials**.

---

## 1. Kiến trúc hạ tầng Mini-Project 2 (liên kết Ngày 40–52)

```mermaid
flowchart TB
  TF["Terraform Modules<br/>(Ngày 50–52)"] --> S3["S3 + DynamoDB Remote State<br/>(Ngày 52)"]
  TF --> VPC["AWS VPC / Subnets / IGW<br/>(Ngày 40)"]
  TF --> ECR["AWS ECR<br/>(Ngày 48)"]
  TF --> EKS["Amazon EKS Cluster<br/>(Ngày 48 & 52)"]
```

---

## 2. Lộ trình thực hiện & Ngày nguồn từng bước

1. **Thiết kế Remote State (`01-backend`)** — dựa trên **Ngày 52** (S3 backend + state locking + versioning + 1 state/env).
2. **Thiết kế Modules mạng & EKS (`02-infra`)** — dựa trên **Ngày 40** (VPC/Subnet/SG), **Ngày 48** (ECR/EKS) và **Ngày 51** (Terraform Modules với input/output, hạn chế Provisioners).
3. **Kiểm chứng vòng đời Terraform offline/LocalStack** — dựa trên **Ngày 50** (`init`, `fmt -check`, `validate`, `plan`, `apply`, `destroy`).

---

## 3. Bổ sung (ngoài tài liệu gốc)

> **Bổ sung (ngoài tài liệu gốc):** Đề bài **Mini-Project 2**, Rubric 100 điểm, bộ module mẫu `01-backend` / `02-infra` và cấu hình LocalStack trong `day-60.json` là nội dung tự soạn để tổng hợp M11–M13 (không có PDF riêng cho Ngày 60).
> - **`IRSA` (IAM Roles for Service Accounts):** cơ chế gắn IAM Role cho Kubernetes `ServiceAccount` trên EKS qua OIDC, giúp Pod nhận credential tạm thời thay vì lưu AWS Access Key tĩnh.

---

## Tóm tắt & Checklist nghiệm thu Ngày 60

- [ ] Mọi resource/variable/output HCL tuân thủ quy ước `_` chữ thường (Ngày 52).
- [ ] Không chứa access key/secret thật trong code `.tf` (dùng placeholder hoặc env vars).
- [ ] `terraform fmt -check` và `terraform validate` pass sạch bằng `hashicorp/terraform:1.9`.
- [ ] Đã ghi nhận lệnh dọn tài nguyên **`terraform destroy`** trước khi triển khai cloud thật.
