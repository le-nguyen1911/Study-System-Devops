## Bảng nguồn tài liệu cho Ngày 47

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Pull Private Registry (`imagePullSecrets`)** | `NEW handouts + checklists/10 - Kubernetes Handout.pdf` | Slides 62–63 | 2 bước: tạo `Secret` chứa dockerconfig → cấu hình `imagePullSecrets` trong `Deployment`. |
| **2. Kubernetes Operators & CRDs** | `10 - Kubernetes Handout.pdf` | Slides 65–66 | Control loop + CRDs để tự động hóa ứng dụng stateful (ví dụ MySQL). |
| **3. Authentication, Authorization & RBAC** | `10 - Kubernetes Handout.pdf` | Slides 68–74 | `Client Certificates`, `Static Token`, `LDAP`; `Role`, `ClusterRole`, `RoleBinding`, `ClusterRoleBinding`, `ServiceAccount`. |
| **4. Microservices, Service Mesh & Production Best Practices** | `10 - Kubernetes Handout.pdf` | Slides 76–79, 81–84 | `Istio`/`Linkerd`/`Consul`; pinned tag, probes, limits/requests, no NodePort prod, >1 replica/node, scan image, non-root, update K8s. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- 2 bước kéo image từ Private Registry bằng **`imagePullSecrets`**.
- Vai trò của **Kubernetes Operators** và **CRDs** đối với ứng dụng stateful.
- Phân biệt **Authentication** vs **Authorization**, **`Role` vs `ClusterRole`**, **`RoleBinding` vs `ClusterRoleBinding`** và **`ServiceAccount`**.
- Nắm trọn bộ **Production & Security Best Practices** của Kubernetes.

---

## 1. Private Registry & Operators (`10 - Kubernetes Handout.pdf` Slides 62–66)

- **Pull image từ Private Registry (2 bước):** (1) Tạo **`Secret`** chứa credential Docker registry → (2) Tham chiếu Secret qua **`imagePullSecrets`** trong `Deployment`.
- **Operators & CRDs:** ứng dụng stateful (như DB) cần vận hành liên tục (tạo cụm, đồng bộ, cập nhật) → **Operator** dùng *control loop* và **Custom Resource Definitions (CRDs)** (mở rộng K8s API) để tự động hóa thay con người.

---

## 2. Authentication, Authorization & RBAC (Slides 68–74)

- **Authentication (API Server):** *Client Certificates*, *Static Token File* (CSV: token, username, uid, groups), *3rd Party Identity (LDAP)*.
- **Authorization (Least Privilege Rule):** hỗ trợ `ABAC`, **`RBAC`**, `Webhook`. Bật RBAC:
  ```bash
  kube-apiserver --authorization-mode=RBAC --other-options
  ```
- **4 tài nguyên RBAC + `ServiceAccount`:**

| Tài nguyên | Phạm vi / Chức năng |
|---|---|
| **`Role`** / **`ClusterRole`** | Chứa tập quyền (rules, mang tính cộng dồn *additive*): `Role` theo namespace, `ClusterRole` toàn cluster. |
| **`RoleBinding`** / **`ClusterRoleBinding`** | Gắn (*bind*) Role/ClusterRole vào **User, Group** hoặc **`ServiceAccount`**. |
| **`ServiceAccount`** | Định danh cho tiến trình chạy trong Pod (ví dụ Jenkins, Prometheus). |

---

## 3. Microservices & Production/Security Best Practices (Slides 76–84)

- **3 kiểu giao tiếp Microservices:** Service-to-Service API, Message-Based (`RabbitMQ`/`Redis`), **Service Mesh** (`Istio`, `Linkerd`, `HashiCorp Consul`).
- **Best Practices (Slides 81–84):**
  1. Ghim **pinned version** cho container image (không dùng `latest`).
  2. Cấu hình **liveness probe** (biết khi nào cần restart) và **readiness probe** (biết khi nào sẵn sàng nhận traffic).
  3. Đặt **resource limits & requests** cho mỗi container.
  4. **Không dùng `NodePort` ở production** — dùng `LoadBalancer` hoặc `Ingress`.
  5. Chạy **>1 replica** và **>1 Worker Node** để tránh Single Point of Failure.
  6. Gắn **labels** cho mọi tài nguyên và phân nhóm bằng **namespaces**.
  7. **Scan vulnerabilities** cho images, **không chạy container bằng `root`**, và **cập nhật phiên bản K8s** (zero downtime).

---

## 4. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `10 - Kubernetes Handout.pdf` nêu khái niệm `RBAC`, probes, `imagePullSecrets` ở mức nguyên lý; các file YAML manifest đầy đủ nằm trong `day-47.json`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Biết 2 bước dùng `imagePullSecrets` và mục đích của **Operator / CRD**.
- [ ] Phân biệt `Role`/`ClusterRole`/`RoleBinding`/`ClusterRoleBinding`/`ServiceAccount`.
- [ ] Nhớ trọn bộ **Production & Security Best Practices** trên Kubernetes.
