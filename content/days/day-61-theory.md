## Bảng nguồn tổng hợp cho Ngày 61 (Mini-Project 2 — Phần 2/3)

Ngày 61 **không có PDF riêng**, chỉ tổng hợp và liên kết kiến thức đã học từ **Ngày 44–48**:

| Bước / Thành phần trong Mini-Project 2 | Ngày nguồn | Module gốc |
|---|---|---|
| **1. Pod, Deployment, YAML manifest & Probes** | Ngày 44 | M12 (`10 - Kubernetes Handout.pdf`) |
| **2. Namespaces, Services (`ClusterIP`/`NodePort`/`LB`), Ingress** | Ngày 45 | M12 |
| **3. `PV`/`PVC`/`StorageClass`, `StatefulSet`, Helm Charts** | Ngày 46 | M12 |
| **4. `imagePullSecrets`, RBAC (`ServiceAccount`/`Role`), Best Practices** | Ngày 47 | M12 |
| **5. `helmfile.yaml`, `NetworkPolicy`, `HPA`, `securityContext` non-root** | `day-61.json` | **Bổ sung (ngoài tài liệu gốc)** |

---

## Mục tiêu buổi học

- Kết nối **M12 (Kubernetes & Helm)** để đóng gói microservice `shop-api` thành Helm Chart và kết hợp cùng `redis` (`StatefulSet` + PVC) và Ingress.
- Biết kiểm chứng Chart offline/0đ bằng `helm lint` và `helm template` trong Docker (`alpine/helm:3.16.2`).

> **CẢNH BÁO CHI PHÍ:** Nếu chạy trên AWS EKS thay vì cụm local (`kind`/`minikube`), các `Service` type `LoadBalancer` hoặc `Ingress` (ALB/NLB) sẽ tự tạo Load Balancer AWS tính phí. Nhớ xóa release Helm và `Service` LoadBalancer trước khi xóa cluster (`eksctl delete cluster` hoặc `terraform destroy`).

---

## 1. Kiến trúc triển khai Kubernetes / Helm (liên kết Ngày 44–47)

```mermaid
flowchart LR
  Ing["Ingress<br/>(Ngày 45)"] --> Svc["Service: shop-api<br/>(Ngày 45)"]
  Svc --> Pod["Deployment: shop-api<br/>(Helm Chart — Ngày 46)"]
  Pod --> Redis["StatefulSet: redis + PVC<br/>(Ngày 46)"]
  RBAC["ServiceAccount + Role<br/>(Ngày 47)"] -.-> Pod
```

---

## 2. Lộ trình thực hiện & Ngày nguồn từng bước

1. **Đóng gói Helm Chart cho `shop-api`** — dựa trên **Ngày 44 (YAML manifest)**, **Ngày 45 (Service, Ingress)** và **Ngày 46 (Helm Charts)**.
2. **Triển khai Redis bền vững** — dựa trên **Ngày 46 (`StatefulSet` vs `Deployment`, `PV`/`PVC`/`StorageClass`)**.
3. **Phân quyền RBAC tối thiểu** — dựa trên **Ngày 47 (`ServiceAccount`, `Role`, `RoleBinding`, `imagePullSecrets`)**.
4. **Kiểm chứng Chart** — chạy `helm lint` và `helm template` bằng Docker `alpine/helm:3.16.2` (0đ).

---

## 3. Bổ sung (ngoài tài liệu gốc)

> **Bổ sung (ngoài tài liệu gốc):** Các công cụ/tài nguyên mở rộng trong `day-61.json` dưới đây nằm ngoài phạm vi chính của `10 - Kubernetes Handout.pdf` (lưu ý tránh `Helm Hub` đã ngừng hỗ trợ — xem cảnh báo Ngày 46):
> - **`helmfile`:** công cụ khai báo nhiều Helm release (ingress, redis, app) trong 1 file YAML để triển khai đồng bộ theo môi trường (`dev`/`prod`).
> - **`NetworkPolicy`:** tài nguyên K8s giới hạn lưu lượng mạng L3/L4 (Ingress/Egress) giữa các Pod/Namespace (ví dụ chỉ cho `shop-api` gọi vào Redis).
> - **`HPA` (Horizontal Pod Autoscaler):** tự động tăng/giảm số lượng replica Pod theo mức CPU/RAM hoặc custom metrics.
> - **`securityContext`:** cấu hình bảo mật runtime cho Pod/Container (ví dụ `runAsNonRoot: true`, bỏ quyền không cần thiết).

---

## Tóm tắt & Checklist nghiệm thu Ngày 61

- [ ] `helm lint` và `helm template` pass không lỗi cú pháp.
- [ ] Microservice `shop-api` tách config/secret qua ConfigMap/Secret, dùng `ServiceAccount` riêng.
- [ ] Redis sử dụng `StatefulSet` + `PVC` để giữ dữ liệu khi Pod khởi động lại.
- [ ] Dọn sạch workload/LoadBalancer sau khi test nếu dùng EKS thật.
