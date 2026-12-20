> Một số công cụ trong phần này (`Trivy`, `HPA`, `PDB`, `NetworkPolicy`, `helmfile`, probes, `IRSA`) là phần mở rộng ngoài nội dung Ngày 1–56; hãy tra tài liệu chính thức khi cần:
> [Trivy](https://trivy.dev/latest/docs/) · [K8s HPA](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/) · [K8s PDB](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/) · [K8s NetworkPolicy](https://kubernetes.io/docs/concepts/services-networking/network-policies/) · [K8s Probes](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/) · [Helmfile](https://helmfile.readthedocs.io/en/latest/) · [AWS EKS IRSA](https://docs.aws.amazon.com/eks/latest/userguide/iam-roles-for-service-accounts.html)

## Bảng nguồn tổng hợp cho Ngày 64 (Capstone — Phần 1/6)

Ngày 64 **không có PDF riêng**, chỉ tổng hợp và liên kết kiến thức đã học từ **Ngày 40–52**:

| Bước / Thành phần Capstone | Ngày nguồn | Module gốc |
|---|---|---|
| **1. Thiết kế tổng thể nền tảng DevOps (End-to-End)** | Ngày 1–55 | M01–M14 |
| **2. AWS IAM, VPC Multi-AZ, Subnets, IGW, NACL vs SG** | Ngày 40 | M11 |
| **3. EC2 Jenkins/Ansible Node & `.pem` `chmod 400`** | Ngày 41 | M11 |
| **4. ECR, EKS & tổng quan OIDC/IRSA** | Ngày 48 | M12 |
| **5. Terraform Modules, Remote State (S3 + locking) & EKS** | Ngày 50–52 | M13 |
| **6. Rubric 100 điểm & bộ module Capstone mẫu** | `day-64.json` | **Bổ sung (ngoài tài liệu gốc)** |

---

## Mục tiêu buổi học

- Thiết kế kiến trúc tổng thể **Capstone Project (Ngày 64–69)** tích hợp toàn bộ 14 Module đã học.
- Cấp phát (hoặc kiểm chứng offline 0đ) tầng hạ tầng AWS bằng **Terraform Modules**: S3 + DynamoDB Remote State, VPC, ECR, EKS và EC2 CI/CD node.

> **CẢNH BÁO CHI PHÍ CLOUD:** Toàn bộ hạ tầng Capstone trên AWS thật (**EKS + EC2 + VPC NAT Gateway + Elastic IP + ECR + RDS + Load Balancer**) tính phí theo giờ — **đặc biệt NAT Gateway và Elastic IP vẫn tính phí dù không dùng**! Ưu tiên kiểm chứng offline bằng `hashicorp/terraform:1.9` (`fmt`, `validate`) hoặc LocalStack. Nếu chạy thật:
> - Luôn dùng IAM Profile / env vars (`<AWS_ACCESS_KEY_ID>`, `<AWS_SECRET_ACCESS_KEY>`), **KHÔNG hardcode key**.
> - Dọn tài nguyên **đúng thứ tự**: (1) **workload & `LoadBalancer` Service / Helm release** → (2) **cluster (EKS) & RDS** (chạy **`terraform destroy`**) → (3) **NAT Gateway & Elastic IP** còn sót + S3 bucket/DynamoDB table lab (vì `terraform destroy` không xóa chính backend state).

---

## 1. Kiến trúc tổng thể Capstone Project (liên kết Ngày 1–55)

```mermaid
flowchart LR
  Git["Git / GitLab<br/>(Ngày 13–15)"] --> CI["EC2: Jenkins + Ansible<br/>(Ngày 16–20, 36–41)"]
  CI --> ECR["AWS ECR<br/>(Ngày 31, 48)"]
  TF["Terraform + S3 Remote State<br/>(Ngày 50–52)"] --> EKS["Amazon EKS<br/>(Ngày 44–48)"]
  ECR --> EKS
  EKS --> DB["RDS / Redis<br/>(Ngày 25–26, 46)"]
  EKS --> Mon["Prometheus / Grafana / AM<br/>(Ngày 53–55)"]
```

---

## 2. Lộ trình thực hiện & Ngày nguồn từng bước

1. **Remote State S3 + Locking** — dựa trên **Ngày 52** (1 state/env, versioning, encryption).
2. **Mạng AWS VPC/Subnet/SG & EC2 CI Node** — dựa trên **Ngày 40–41**.
3. **ECR & EKS** — dựa trên **Ngày 48** và **Ngày 52** (Terraform provisioning thay vì tạo tay).
4. **Kiểm chứng HCL offline** — dựa trên **Ngày 50** (`terraform fmt -check`, `terraform validate`).

---

## 3. Bổ sung (ngoài tài liệu gốc)

> **Bổ sung (ngoài tài liệu gốc):** Kịch bản **Capstone Project**, Rubric 100 điểm và bộ mã Terraform mẫu tích hợp trong `day-64.json` là bài tập tổng hợp tự soạn để kết nối các module M01–M14 (không có PDF riêng cho Ngày 64).

---

## Tóm tắt & Checklist nghiệm thu Ngày 64

- [ ] Sơ đồ kiến trúc tổng thể rõ ràng luồng CI/CD, hạ tầng, dữ liệu và giám sát.
- [ ] `terraform fmt -check` và `terraform validate` pass không lỗi.
- [ ] Không chứa credentials thật; có sẵn kế hoạch `terraform destroy`.
