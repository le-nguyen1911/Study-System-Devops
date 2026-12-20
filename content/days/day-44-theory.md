## Bảng nguồn tài liệu cho Ngày 44

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Định nghĩa K8s, Nhu cầu & 8 Core Components** | `NEW handouts + checklists/10 - Kubernetes Handout.pdf` | Slides 3–11 | `Pod`, `Volume`, `ConfigMap`, `Secret`, `Service`, `Ingress`, `Deployment`, `StatefulSet`. |
| **2. Kiến trúc Cluster: Worker Node & Control Plane** | `10 - Kubernetes Handout.pdf` | Slides 13–18 | `Container Runtime`, `kubelet`, `kube-proxy`; `API Server`, `Scheduler`, `Controller Manager`, `etcd`. |
| **3. Minikube, `kubectl`, YAML Manifest & Labels/Ports** | `10 - Kubernetes Handout.pdf` | Slides 20–27 | `~/.kube/config`, `metadata`/`spec`/`status`, `port`/`targetPort`/`containerPort`, ví dụ MongoDB + Mongo Express. |

> Bảng đối chiếu đầy đủ toàn bộ slides M12 nằm tại `content/coverage/kubernetes-slide-map.md` (không hiển thị trên web).

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích **Kubernetes (K8s)** là gì, 4 vấn đề K8s giải quyết và **8 thành phần cốt lõi**.
- Phân biệt rõ **3 tiến trình Worker Node** và **4 tiến trình Control Plane**.
- Hiểu cách **Minikube** chạy K8s local, vai trò **`kubectl`** (`~/.kube/config`), cấu trúc YAML manifest (`metadata`/`spec`/`status`), **Labels/Selectors** và **3 loại port**.

---

## 1. Tổng quan Kubernetes & 8 Core Components (`10 - Kubernetes Handout.pdf` Slides 3–11)

- **Kubernetes (K8s / Kube):** công cụ **container orchestration** mã nguồn mở do Google phát triển, cung cấp: **High Availability**, **Automatic Scaling**, **Disaster Recovery (Backup & Restore)**, và **Self-Healing**.

| Thành phần | Vai trò cốt lõi theo tài liệu gốc |
|---|---|
| **Pod** | Đơn vị nhỏ nhất của K8s (thường 1 container/Pod); **ephemeral** (tạo lại sẽ có IP mới). |
| **Service** | Địa chỉ IP tĩnh/lâu dài + loadbalancer gắn với Pod; vòng đời tách biệt với Pod (*Internal* vs *External*). |
| **Ingress** | Điểm vào (*entrypoint*) của cluster; định tuyến request tới Service (`https://my-app.com`). |
| **ConfigMap** | Lưu cấu hình **không nhạy cảm** dạng `key-value`. |
| **Secret** | Lưu dữ liệu nhạy cảm (password, token). *(Lưu ý Slide 9: mặc định chưa mã hóa/bảo mật mạnh — nên cân nhắc công cụ quản lý secret bên thứ ba.)* |
| **Volume** | Gắn lưu trữ vật lý vào Pod *(container crash sẽ mất dữ liệu nếu không có Volume).* |
| **Deployment** | Bản thiết kế (*blueprint*) quản lý các bản sao (*replicas*) của **Pod stateless**. |
| **StatefulSet** | Bản thiết kế cho ứng dụng **stateful** (như databases), đồng bộ đọc/ghi tránh sai lệch dữ liệu. |

---

## 2. Kiến trúc Cluster: Control Plane & Worker Nodes (Slides 13–18)

```mermaid
flowchart LR
  CLI["kubectl (~/.kube/config)"] --> API["API Server"]
  subgraph CP["Control Plane"]
    API --- SCH["Scheduler"]
    API --- CM["Controller Manager"]
    API --- ETCD["etcd (key-value store)"]
  end
  subgraph WN["Worker Node"]
    KL["kubelet"] --- CR["Container Runtime<br/>(containerd / CRI-O / Docker)"]
    KP["kube-proxy"]
  end
  API --> KL
  API --> KP
```

- **Worker Node (3 tiến trình):** **Container Runtime** (`containerd`, `CRI-O`, `Docker`), **`kubelet`** (agent đảm bảo container chạy trong Pod), **`kube-proxy`** (network proxy định tuyến request tới Pod).

> **Lưu ý:** Tài liệu gốc (`10 - Kubernetes Handout.pdf` Slide 14) liệt kê `Docker` như container runtime; từ **Kubernetes v1.24+** đã loại bỏ `dockershim`, mặc định dùng `containerd` hoặc `CRI-O`.
- **Control Plane (4 tiến trình):** **`API Server`** (gateway duy nhất xác thực & kiểm tra request), **`Scheduler`** (chọn Node đặt Pod), **`Controller Manager`** (phát hiện & khôi phục trạng thái lỗi), **`etcd`** (key-value store lưu trạng thái cluster — *KHÔNG lưu dữ liệu ứng dụng*).

---

## 3. Minikube, `kubectl`, YAML Manifest & Ports (Slides 20–27)

- **Minikube:** chạy cả Control Plane và Worker trên **1 máy local** (dành cho phát triển/học tập).
- **`kubectl`:** công cụ CLI gọi API Server qua file **`~/.kube/config`**.
- **3 phần của K8s YAML manifest:** `metadata`, `spec` (trạng thái mong muốn — *desired state*), `status` (K8s tự sinh từ `etcd` — *current state*).
- **Labels & Selectors:** cặp `key/value` để `Service` định danh và kết nối tới nhóm `Pod` của `Deployment`.
- **3 loại Port (Slide 26):**
  - `port`: cổng của chính `Service`.
  - `targetPort`: cổng container đang nhận traffic.
  - `containerPort`: cổng khai báo trong `Deployment`/container.

---

## 4. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `10 - Kubernetes Handout.pdf` Slide 14 nêu `Docker` như container runtime ví dụ; từ Kubernetes v1.24+ đã loại bỏ `dockershim` (mặc định dùng `containerd`/`CRI-O`).
  - Các ví dụ YAML manifest hoàn chỉnh (MongoDB + Mongo Express) và lệnh `kubectl` chi tiết nằm trong `day-44.json`; đối chiếu thêm `Lesson 9` slides 48–55 (slide dạng ảnh).
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Giải thích vai trò của **8 core components** K8s (`Pod` đến `StatefulSet`).
- [ ] Kể đúng **3 tiến trình Worker Node** và **4 tiến trình Control Plane** (`etcd` không lưu app data).
- [ ] Phân biệt `port`, `targetPort`, `containerPort` và 3 phần manifest (`metadata`/`spec`/`status`).
