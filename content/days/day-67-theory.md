## Bảng nguồn tổng hợp cho Ngày 67 (Capstone — Phần 4/6)

Ngày 67 **không có PDF riêng**, chỉ tổng hợp và liên kết kiến thức đã học từ **Ngày 25–26 và Ngày 44–48**:

| Bước / Thành phần Capstone | Ngày nguồn | Module gốc |
|---|---|---|
| **1. Kết nối DB an toàn (externalize credentials)** | Ngày 25–26 | M07 (`Bonus - Databases`) |
| **2. Pod, Deployment, `kubectl`, YAML manifest** | Ngày 44 | M12 |
| **3. Namespaces, Services, Ingress** | Ngày 45 | M12 |
| **4. `PV`/`PVC`/`StorageClass`, `StatefulSet`, Helm Charts** | Ngày 46 | M12 |
| **5. `imagePullSecrets`, RBAC (`ServiceAccount`/`Role`), Microservices** | Ngày 47 | M12 |
| **6. Triển khai lên EKS** | Ngày 48 | M12 (`11 - K8s on AWS`) |
| **7. `helmfile.yaml`, `HPA`, `PDB`, `NetworkPolicy`, `ExternalName`** | `day-67.json` | **Bổ sung (ngoài tài liệu gốc)** |

---

## Mục tiêu buổi học

- Triển khai đồng bộ tầng ứng dụng Capstone (`shop-api`, `shop-web`, `redis`) lên Kubernetes/EKS bằng Helm Charts.
- Áp dụng đúng chuẩn lưu trữ bền vững (`PV`/`PVC`/`StatefulSet`), bảo mật RBAC và tách cấu hình DB (RDS/ConfigMap/Secret).

> **CẢNH BÁO CHI PHÍ:** **AWS RDS**, **EKS**, **Load Balancer**, **NAT Gateway** và **Elastic IP** đều tính phí theo giờ (NAT Gateway và Elastic IP vẫn tính phí dù không dùng). Luôn kiểm chứng Helm Chart offline bằng `alpine/helm:3.16.2` (`helm lint` & `helm template`) hoặc trên cụm `kind`/`minikube` trước; nếu chạy AWS thật, dọn đúng thứ tự: **(1) workload & `LoadBalancer` Service / Helm release → (2) cluster/RDS → (3) NAT Gateway/Elastic IP**.

---

## 1. Kiến trúc triển khai ứng dụng Capstone trên EKS (liên kết Ngày 44–48)

```mermaid
flowchart LR
  Ing["Ingress / Load Balancer<br/>(Ngày 45)"] --> Web["shop-web<br/>(Helm Chart — Ngày 46)"]
  Ing --> Api["shop-api<br/>(Helm Chart — Ngày 46)"]
  Api --> Redis["StatefulSet: redis + PVC<br/>(Ngày 46)"]
  Api --> RDS["AWS RDS / External DB<br/>(Ngày 25)"]
```

---

## 2. Lộ trình thực hiện & Ngày nguồn từng bước

1. **Helm Charts cho `shop-api` & `shop-web`** — dựa trên **Ngày 44–46** (YAML manifest, Service, Ingress, Helm templates).
2. **Redis bền vững & kết nối RDS** — dựa trên **Ngày 46 (`StatefulSet` + `PVC`)** và **Ngày 25 (externalize DB URL/user/password qua ConfigMap/Secret)**.
3. **RBAC & Private Registry auth** — dựa trên **Ngày 47 (`ServiceAccount`, `Role`, `imagePullSecrets`)**.
4. **Kiểm chứng Chart** — chạy `helm lint` và `helm template` trong Docker `alpine/helm:3.16.2` (0đ).

---

## 3. Bổ sung (ngoài tài liệu gốc)

> **Bổ sung (ngoài tài liệu gốc):** Các thành phần mở rộng trong `day-67.json` dưới đây là phần hướng dẫn thực chiến tự soạn ngoài phạm vi PDF gốc:
> - **`helmfile`:** khai báo và triển khai đồng bộ nhiều Helm release trong 1 file YAML (xem thêm Ngày 61).
> - **`HPA` / `PDB` (Pod Disruption Budget):** `HPA` tự động scale số replica; `PDB` giữ tối thiểu số Pod sẵn sàng khi bảo trì/drain node.
> - **`NetworkPolicy`:** giới hạn lưu lượng mạng L3/L4 giữa các Pod/Namespace (xem thêm Ngày 61).
> - **`ExternalName` Service:** ánh xạ tên Service nội bộ trong K8s sang DNS bên ngoài (ví dụ endpoint AWS RDS).
> - **`startupProbe` / `readinessProbe` / `livenessProbe`:** kiểm tra Pod khởi động xong, sẵn sàng nhận traffic hay cần khởi động lại container.

---

## Tóm tắt & Checklist nghiệm thu Ngày 67

- [ ] `helm lint` và `helm template` pass sạch cho cả `shop-api` và `shop-web`.
- [ ] Không hardcode DB credentials trong Helm `values.yaml` commit lên Git.
- [ ] Redis gắn `PVC` bền vững; đã tách `ServiceAccount` riêng theo nguyên tắc quyền tối thiểu.
