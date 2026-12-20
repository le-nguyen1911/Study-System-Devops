## Bảng nguồn tài liệu cho Ngày 45

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Namespaces (`default`, `kube-system`, namespaced vs cluster-wide)** | `NEW handouts + checklists/10 - Kubernetes Handout.pdf` | Slides 28–31 | `kubectl create namespace my-ns`, cảnh báo không sửa `kube-system`. |
| **2. Services (`ClusterIP`, Headless, Multi-Port, `NodePort`, `LoadBalancer`)** | `10 - Kubernetes Handout.pdf` | Slides 33–37 | Mặc định là `ClusterIP`; `NodePort` kém an toàn hơn `LoadBalancer`/`Ingress`. |
| **3. Ingress & Ingress Controller** | `10 - Kubernetes Handout.pdf` | Slides 38–41 | Routing theo path/domain, TLS `https://`, `K8s Nginx Ingress Controller`. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Sử dụng **Namespaces** để cô lập tài nguyên, phân quyền và phân biệt **namespaced** vs **cluster-wide resources**.
- Phân biệt **`ClusterIP`** (mặc định), **Headless**, **Multi-Port**, **`NodePort`** và **`LoadBalancer`** Service.
- Giải thích cơ chế **Ingress** & **Ingress Controller** (gom nhiều rules, path, domain/subdomain, TLS dưới 1 IP).

---

## 1. Namespaces (`10 - Kubernetes Handout.pdf` Slides 28–31)

- Hoạt động như *"virtual cluster bên trong một cluster"*; tên resource chỉ cần duy nhất trong cùng 1 namespace.
- **Namespace mặc định:** `default` (nơi triển khai ứng dụng nếu không chỉ định) và **`kube-system`** (chứa tiến trình control plane — **KHÔNG được chỉnh sửa `kube-system`!**).
- Tạo namespace nhanh:
  ```bash
  kubectl create namespace my-ns
  ```
- **4 Use Cases:** nhóm logic tài nguyên, cô lập team, tách môi trường, giới hạn quyền và compute resources.
- **Namespaced vs Cluster-wide:** Pods/Services thuộc namespace; tài nguyên cấp thấp như **Volumes (`PV`), Nodes** là *cluster-wide*.

---

## 2. Kubernetes Services (Slides 33–37)

| Loại Service | Truy cập | Đặc điểm theo tài liệu gốc |
|---|---|---|
| **`ClusterIP`** *(mặc định)* | Nội bộ cluster | IP ổn định nội bộ; gồm 2 biến thể: **Headless** (gọi thẳng 1 Pod cụ thể, ví dụ master DB) và **Multi-Port** (bắt buộc đặt tên cho mọi port). |
| **`NodePort`** | Bên ngoài (`NodeIP:nodePort`) | Mở cổng tĩnh trên mỗi Worker Node; tự tạo `ClusterIP` phía sau. **Không an toàn cho production**. |
| **`LoadBalancer`** | Bên ngoài qua LB của Cloud | Tự tạo `NodePort` & `ClusterIP` phía sau; **1 entry point** an toàn, hiệu quả hơn. |

---

## 3. Ingress & Ingress Controller (Slides 38–41)

```mermaid
flowchart LR
  User["User (https://my-app.com)"] --> LB["Load Balancer (Cloud / Bare Metal)"]
  LB --> IC["Ingress Controller<br/>(vd: Nginx Ingress Controller)"]
  IC --> S1["Service A (path /api)"]
  IC --> S2["Service B (subdomain)"]
```

- **Ingress** không phải là một loại `Service`, mà là **entry point** cho phép cấu hình routing nhiều path, nhiều domain/subdomain và **TLS (`https://`)** trên cùng một IP.
- Bắt buộc cài **Ingress Controller** (ví dụ `K8s Nginx Ingress Controller`) để thực thi các rules.

> **Lưu ý:** Slide 34 của `10 - Kubernetes Handout.pdf` gõ nhầm ví dụ tên Service là **`"miroservice-one-service"`** (tên đúng chính tả nên là `microservice-one-service`).

---

## 4. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - Slide 34 gốc gõ nhầm `"miroservice-one-service"` (chỉ mang tính minh họa).
  - Các file YAML `Service`, `Ingress`, `ConfigMap`, `Secret` đầy đủ nằm trong `day-45.json`; link tài liệu gốc Ingress: `https://kubernetes.io/docs/concepts/services-networking/ingress/`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Giải thích vì sao không được sửa `kube-system` và phân biệt namespaced vs cluster-wide.
- [ ] Phân biệt `ClusterIP` (gồm Headless, Multi-Port), `NodePort`, `LoadBalancer`.
- [ ] Hiểu vai trò của **Ingress** và **Ingress Controller**.
