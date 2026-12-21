## Bảng nguồn tài liệu cho Ngày 46

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Persistent Volumes (`PV`, `PVC`, `StorageClass`)** | `NEW handouts + checklists/10 - Kubernetes Handout.pdf` | Slides 43–48 | Access modes (`ReadWriteOnce`, `ReadOnlyMany`, `ReadWriteMany`), local vs remote storage, dynamic provisioning. |
| **2. `StatefulSet` vs `Deployment`** | `10 - Kubernetes Handout.pdf` | Slides 50–52 | Sticky identity `$(statefulset name)-$(ordinal)`, đồng bộ storage cho DB. |
| **3. Helm Package Manager & Charts** | `10 - Kubernetes Handout.pdf` | Slides 57–60 | `Chart.yaml`, `values.yaml`, `charts/`, `templates/`, `helm search <keyword>`. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Phân biệt **`PV`**, **`PVC`**, **`StorageClass`** và **3 Access Modes** (`ReadWriteOnce`, `ReadOnlyMany`, `ReadWriteMany`).
- Phân biệt **`Deployment`** (stateless) vs **`StatefulSet`** (stateful — sticky identity `$(statefulset name)-$(ordinal)`).
- Hiểu vai trò **Helm**, **Helm Charts** và cấu trúc chuẩn của 1 thư mục chart (`Chart.yaml`, `values.yaml`, `charts/`, `templates/`).

---

## 1. Persistent Storage (`PV`, `PVC`, `StorageClass`) (`10 - Kubernetes Handout.pdf` Slides 43–48)

- **3 yêu cầu cho Persistent Storage:** không phụ thuộc vòng đời Pod, truy cập được trên mọi Node, sống sót ngay cả khi cluster crash (*dùng **remote storage** cho database; local volume vi phạm 2 yêu cầu sau*).

| Tài nguyên | Phạm vi | Vai trò |
|---|---|---|
| **Persistent Volume (`PV`)** | **Cluster-wide** (không namespaced) | Vùng lưu trữ do admin tạo sẵn hoặc tạo động qua `StorageClass`. |
| **Persistent Volume Claim (`PVC`)** | Namespaced | Yêu cầu dung lượng & access mode từ người dùng/Pod (`ReadWriteOnce`, `ReadOnlyMany`, `ReadWriteMany`). |
| **Storage Class (`SC`)** | Cluster-wide | Khai báo `provisioner` để **cấp phát `PV` động** khi có `PVC`. |

---

## 2. `Deployment` vs `StatefulSet` (Slides 50–52)

| Tiêu chí | `Deployment` (Stateless) | `StatefulSet` (Stateful / DB) |
|---|---|---|
| **Pod** | Giống hệt nhau, thay thế lẫn nhau được | Không thay thế ngẫu nhiên; có **sticky identity** |
| **Đặt tên** | Random hash | **`$(statefulset name)-$(ordinal)`** |
| **Khởi tạo / Xóa** | Thứ tự ngẫu nhiên | Có thứ tự chặt chẽ, mỗi replica có storage riêng được đồng bộ |

---

## 3. Helm Charts (`apt`/`yum` cho Kubernetes) (Slides 57–60)

- **Helm:** package manager cho K8s; đóng gói các YAML manifests thành **Charts** và chia sẻ qua public/private repo (ví dụ Nexus).
- Tìm chart: `helm search <keyword>`.

> **Lưu ý:** Tài liệu gốc (`10 - Kubernetes Handout.pdf` Slide 58) nhắc ***"Helm Hub"***; hiện nay kho trung tâm đã chuyển sang **Artifact Hub**.
- **Cấu trúc thư mục Chart (`mychart/`):**
  - `Chart.yaml`: tên & metadata của chart
  - `values.yaml`: giá trị truyền vào template files
  - `charts/`: dependencies của chart
  - `templates/`: các file template K8s manifest thực tế

---

## 4. Bổ sung (ngoài tài liệu gốc) — Ví dụ lệnh Storage & Helm (`day-46.json`)

> **Bổ sung (ngoài tài liệu gốc):** Ví dụ kiểm tra `StorageClass`/`PVC` và tạo/lint Helm Chart trích từ `day-46.json`.

```bash
# Kiểm tra StorageClass và PVC
kubectl get storageclass
kubectl apply -f pvc-demo.yaml
kubectl get pvc
# Kỳ vọng STATUS: Bound

# Tạo, render thử và kiểm tra cú pháp Helm Chart
helm create my-web-chart
helm template my-release ./my-web-chart --set replicaCount=3 | head -n 40
helm lint ./my-web-chart
```

---

## 5. Ghi chú CẦN KIỂM TRA

- `10 - Kubernetes Handout.pdf` Slide 58 nhắc *"Helm Hub"* (hiện đã chuyển sang **Artifact Hub**).
- Các ví dụ YAML `PV`/`PVC`/`StorageClass`/`StatefulSet` đầy đủ nằm trong `day-46.json`.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Phân biệt `PV`, `PVC`, `StorageClass` và 3 access modes.
- [ ] Giải thích khác biệt `Deployment` vs `StatefulSet` (`$(statefulset name)-$(ordinal)`).
- [ ] Nắm cấu trúc thư mục Helm Chart (`Chart.yaml`, `values.yaml`, `charts/`, `templates/`).
