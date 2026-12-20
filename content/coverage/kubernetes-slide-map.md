# Bảng đối chiếu `10 - Kubernetes Handout.pdf` (84 slides), `11 - K8s on AWS Handout.pdf` (21 slides) & `Lesson 9` slides 48–55

> Tài liệu đối chiếu nội bộ (không render trên giao diện web).

## 1. `10 - Kubernetes Handout.pdf` (84 slides)
| Phạm vi slide | Chủ đề chính | Ngày học / Xử lý |
|---|---|---|
| 1–2 | Bìa / Trống | Bỏ qua |
| 3–11 | Định nghĩa K8s, 8 core components (`Pod`, `Volume`, `ConfigMap`, `Secret`, `Service`, `Ingress`, `Deployment`, `StatefulSet`) | Ngày 44 |
| 12 | Trống | Bỏ qua |
| 13–18 | Worker Node (`containerd`/`CRI-O`/`Docker`, `kubelet`, `kube-proxy`), Control Plane (`API Server`, `Scheduler`, `Controller Manager`, `etcd`), tăng năng lực cluster | Ngày 44 |
| 19 | Trống | Bỏ qua |
| 20–27 | Minikube, `kubectl`, `~/.kube/config`, YAML manifest (`metadata`/`spec`/`status`), Labels & Selectors, Ports (`port`/`targetPort`/`containerPort`), ví dụ MongoDB + Mongo Express | Ngày 44 |
| 28–31 | Namespaces (`default`, `kube-system`, namespaced vs cluster-wide) | Ngày 45 |
| 32 | Trống | Bỏ qua |
| 33–41 | Services (`ClusterIP`, Headless, Multi-Port, `NodePort`, `LoadBalancer`) & Ingress / Ingress Controller | Ngày 45 |
| 42 | Trống | Bỏ qua |
| 43–48 | Persistent Storage (`PV`, `PVC`, `StorageClass`, access modes, local vs remote) | Ngày 46 |
| 49 | Trống | Bỏ qua |
| 50–52 | Stateless vs Stateful, `StatefulSet` vs `Deployment`, `$(statefulset name)-$(ordinal)` | Ngày 46 |
| 53 | Trống | Bỏ qua |
| 54–55 | Managed K8s Services trên Cloud (`EKS`, `AKS`, `GKE`, `LKE`) | Ngày 48 |
| 56 | Trống | Bỏ qua |
| 57–60 | Helm, Helm Charts (`Chart.yaml`, `values.yaml`, `charts/`, `templates/`), Templating Engine | Ngày 46 |
| 61 | Trống | Bỏ qua |
| 62–63 | Pull image từ Private Registry (`Secret` + `imagePullSecrets`) | Ngày 47 |
| 64 | Trống | Bỏ qua |
| 65–66 | Kubernetes Operators & CRDs | Ngày 47 |
| 67 | Trống | Bỏ qua |
| 68–74 | Authentication, Authorization, RBAC (`Role`, `ClusterRole`, `RoleBinding`, `ClusterRoleBinding`, `ServiceAccount`) | Ngày 47 |
| 75 | Trống | Bỏ qua |
| 76–79 | Microservices, Service Mesh (`Istio`, `Linkerd`, `Consul`), triển khai microservices trên K8s | Ngày 47 |
| 80 | Trống | Bỏ qua |
| 81–84 | Best Practices & Security Best Practices (pinned tag, liveness/readiness probes, limits/requests, no NodePort prod, >1 replica/node, labels, namespaces, scan image, non-root, update K8s) | Ngày 47 |

## 2. `11 - K8s on AWS Handout.pdf` (21 slides)
| Phạm vi slide | Chủ đề chính | Ngày học / Xử lý |
|---|---|---|
| 1 | Bìa | Bỏ qua |
| 2–8 | AWS Container Services (`ECR`, `ECS`, `Fargate`, `EKS`), so sánh `ECS` vs `EKS` | Ngày 48 |
| 9–16 | Kiến trúc EKS, lựa chọn Worker Nodes (EC2 / Nodegroup / Fargate), các bước tạo cụm (`IAM Role`, `VPC`, `eksctl`/Terraform, Node Group IAM Role) | Ngày 48 |
| 17–18 | `ECR` workflow (pull vào EKS/ECS) | Ngày 48 |
| 19 | Trống | Bỏ qua |
| 20–21 | Deploy lên EKS từ Jenkins Pipeline (`kubectl`, `aws-iam-authenticator`, `kubeconfig`, IAM User tối thiểu quyền) & Best Practices (`AWS KMS`) | Ngày 48 |

## 3. `Lesson 9.Jenkins/DevOps_Introduction_Gradle_Jenkins.pdf` (slides 48–55)
| Phạm vi slide | Chủ đề chính | Ngày học |
|---|---|---|
| 48–55 | K8s `kubeadm` & Deploy to K8s with Jenkins (`kubernetes-cd`) — slide dạng ảnh | Ngày 44, Ngày 48 |
