## Bảng nguồn tài liệu cho Ngày 49 (Ôn tập Tuần 7)

Ngày 49 **không bổ sung kiến thức mới**, chỉ tổng hợp lại từ **M12 (Ngày 44–48)**:

| Khối ôn tập | Ngày gốc tương ứng | File tổng hợp nguồn |
|---|---|---|
| **1. K8s Architecture, Core Objects, Minikube & `kubectl`** | Ngày 44 | `day-44-theory.md` |
| **2. Namespaces, Services & Ingress** | Ngày 45 | `day-45-theory.md` |
| **3. Persistent Storage (`PV`/`PVC`/`SC`), `StatefulSet` & Helm** | Ngày 46 | `day-46-theory.md` |
| **4. `imagePullSecrets`, Operators/CRDs, RBAC & Best Practices** | Ngày 47 | `day-47-theory.md` |
| **5. AWS `ECR`/`ECS`/`Fargate`/`EKS` & Jenkins CD → EKS** | Ngày 48 | `day-48-theory.md` |

---

## 1. Tổng hợp kiến thức M12 — Kubernetes & EKS (Ngày 44–48)

- **Kiến trúc & Core:** 8 core components (`Pod`, `Service`, `Ingress`, `ConfigMap`, `Secret`, `Volume`, `Deployment`, `StatefulSet`); Worker (`Container Runtime`, `kubelet`, `kube-proxy`); Control Plane (`API Server`, `Scheduler`, `Controller Manager`, `etcd` — không lưu app data); `port` / `targetPort` / `containerPort`.
- **Namespaces & Traffic:** không sửa `kube-system`; `ClusterIP` (mặc định, gồm Headless & Multi-Port), `NodePort`, `LoadBalancer`; `Ingress` + `Ingress Controller`.
- **Storage, Stateful & Helm:** `PV` (cluster-wide), `PVC`, `StorageClass` (dynamic); `StatefulSet` (`$(statefulset name)-$(ordinal)`); Helm Chart (`Chart.yaml`, `values.yaml`, `charts/`, `templates/`).
- **Security & Production:** `imagePullSecrets`, Operators/CRDs, RBAC (`Role`/`ClusterRole`/`RoleBinding`/`ClusterRoleBinding`/`ServiceAccount`), pinned image tag, liveness/readiness probes, limits/requests, no NodePort prod, >1 replica/node, scan vulnerabilities, non-root.
- **AWS EKS:** `ECS` vs `EKS`, `EC2` vs `Nodegroup` vs `Fargate`, `IAM Role`, `VPC`, `eksctl`/Terraform, Jenkins CD (`kubectl`, `aws-iam-authenticator`, `kubeconfig`), `AWS KMS` envelope encryption.

---

## 2. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:** Không có nội dung mới; xem lại mục `CẦN KIỂM TRA` ở `day-44` đến `day-48`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới trong ngày ôn tập.

---

## Checklist tự kiểm tra Tuần 7 (Kết thúc M12)

- [ ] Vẽ lại được kiến trúc Control Plane + Worker Node và luồng traffic từ Ingress → Service → Pod.
- [ ] Phân biệt `Deployment` vs `StatefulSet`, `PV`/`PVC`/`SC`, `Role` vs `ClusterRole`.
- [ ] Hoàn thành bài kiểm tra tổng hợp Tuần 7 trong `day-49.json`.
