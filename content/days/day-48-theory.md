## Bảng nguồn tài liệu cho Ngày 48

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Managed K8s Services & So sánh `ECS` vs `EKS`** | `10 - Kubernetes Handout.pdf` (54–55) & `11 - K8s on AWS Handout.pdf` (2–8) | Toàn bộ | `EKS`, `AKS`, `GKE`, `LKE`; `EC2` vs `Fargate`; `ECS` vs `EKS`. |
| **2. Kiến trúc EKS & Các bước tạo cụm** | `11 - K8s on AWS Handout.pdf` | Slides 9–16 | EC2 self-managed vs Nodegroup vs Fargate; IAM Role, VPC, `eksctl` / Terraform, Node Group IAM Role. |
| **3. `ECR`, Jenkins CD → EKS & Best Practices (`AWS KMS`)** | `11 - K8s on AWS Handout.pdf` | Slides 17–18, 20–21 | 5 bước deploy EKS từ Jenkins (`kubectl`, `aws-iam-authenticator`, `kubeconfig`), `AWS KMS` envelope encryption. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- So sánh **`ECS`** vs **`EKS`** và **`EC2`** vs **`AWS Fargate`**.
- Nắm **4 bước mức cao** và **5 thành phần bắt buộc** khi tạo cụm **EKS** (IAM Role, VPC public/private subnet, `eksctl`/Terraform, Node Group IAM Role).
- Hiểu quy trình **5 bước deploy từ Jenkins lên EKS** và best practice mã hóa K8s Secrets bằng **AWS KMS**.

---

## 1. AWS Container Services: `ECR`, `ECS`, `Fargate` & `EKS` (`11 - K8s on AWS Handout.pdf` Slides 2–8)

> **CẢNH BÁO CHI PHÍ & DỌN DẸP:** Cụm **AWS EKS Control Plane** tính phí theo giờ ngay cả khi không chạy Pod (cộng thêm phí Worker Nodes EC2 / NAT Gateway / Load Balancer). **Trước khi xóa cluster**, hãy xóa các workload và **`Service` type `LoadBalancer`** (hoặc Ingress tạo Load Balancer) để tránh để lại Load Balancer mồ côi tiếp tục tính phí, sau đó mới xóa cụm:
> ```bash
> kubectl delete svc --all -n <NAMESPACE>
> eksctl delete cluster --name <CLUSTER_NAME> --region <REGION>
> ```

| Tiêu chí | **`ECS`** | **`EKS`** |
|---|---|---|
| **Bản chất** | Dịch vụ điều phối riêng của AWS | **Managed Kubernetes** (open-source API) |
| **Kết nối Worker** | Qua `ECS Agent` | Qua K8s Worker Processes (`kubelet`…) |
| **Di chuyển đa cloud** | Khó migrate (đặc thù AWS) | **Dễ migrate** sang platform khác |
| **Chi phí Control Plane** | Miễn phí control plane | Tính phí control plane theo giờ |

- **3 lựa chọn host Worker Nodes cho EKS (Slide 10):**
  - *Self-managed:* **EKS with EC2 Instances**
  - *Semi-managed:* **EKS with Nodegroup**
  - *Fully-managed (serverless):* **EKS with Fargate**

---

## 2. Tạo cụm EKS & Jenkins CD → EKS (Slides 11–21)

```mermaid
flowchart LR
  S1["1. IAM Role cho EKS"] --> S2["2. VPC (public + private subnet)"]
  S2 --> S3["3. Tạo EKS Cluster<br/>(eksctl hoặc Terraform)"]
  S3 --> S4["4. EC2 IAM Role cho Node Group"]
  S4 --> S5["5. Jenkins CD<br/>(kubectl + aws-iam-authenticator + kubeconfig)"]
```

- **5 bước triển khai từ Jenkins Pipeline lên EKS (Slide 20):**
  1. Cài `kubectl` CLI trong Jenkins container.
  2. Cài `aws-iam-authenticator` trong Jenkins container.

> **Lưu ý:** Tài liệu gốc nhắc **`aws-iam-authenticator`**; với **AWS CLI v2** mới, bạn có thể xác thực trực tiếp qua `aws eks get-token` và `aws eks update-kubeconfig`.
  3. Tạo `kubeconfig` kết nối tới EKS cluster.
  4. Thêm AWS credentials (best practice: **IAM User quyền tối thiểu**) vào Jenkins.
  5. Cập nhật `Jenkinsfile` deploy lên EKS.
- **Security Best Practice (Slide 21):** tạo VPC có cả public & private subnet; dùng **AWS KMS** để thực hiện *envelope encryption* cho Kubernetes Secrets.

---

## 3. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `11 - K8s on AWS Handout.pdf` nhắc `aws-iam-authenticator` (bản AWS CLI v2 mới hỗ trợ trực tiếp `aws eks get-token` và `aws eks update-kubeconfig`).
  - `Lesson 9` slides 48–55 (triển khai K8s từ Jenkins) là slide dạng ảnh.
- **Bổ sung (ngoài tài liệu gốc):** Lệnh tham chiếu `eksctl delete cluster --name <ten-cum>` trong cảnh báo chi phí.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi (Kết thúc M12)

- [ ] Phân biệt `ECS` vs `EKS`, `EC2` vs `Fargate`, và 3 lựa chọn Worker Nodes trên EKS.
- [ ] Nắm các bước tạo cụm EKS (`IAM Role`, `VPC`, `eksctl`/Terraform, Node Group Role) và Jenkins CD → EKS.
- [ ] Nhớ xóa cụm EKS ngay sau khi thực hành để tránh phát sinh chi phí.
