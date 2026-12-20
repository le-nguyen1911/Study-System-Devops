## Bảng nguồn tài liệu cho Ngày 54

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Deploy Monitoring Stack trên K8s (Helm & Operator)** | `NEW handouts + checklists/16 - Prometheus Handout.pdf` | Slides 20–21 | 3 cách deploy; `Prometheus Operator`, `Grafana`, `Kube State Metrics`, `Node Exporter DaemonSet`. |
| **2. Helm Installation & Community Dashboard #3131** | `Lesson 9.Jenkins/DevOps_Introduction_Gradle_Jenkins.pdf` | Slides 59–60 (đọc ảnh trực tiếp) | 5 bước cài Helm chart cũ và dashboard **Kubernetes All Nodes** (`3131`). |
| **3. Grafana (`Dashboard`, `Row`, `Panel`)** | `16 - Prometheus Handout.pdf` | Slides 22–24 | Quy trình 3 bước trực quan hóa dữ liệu. |
| **4. Alerting Rules & Alertmanager** | `16 - Prometheus Handout.pdf` + `Lesson 9` | Slides 25–27 + L9 Slide 62 | Tách 2 phần: Alerting rules (Prometheus) → Alertmanager; L9 nhắc demo alert trong Grafana. |
| **5. Ví dụ `alert_rules.yml`, `alertmanager.yml` & lệnh Helm** | `day-54.json` *(Bổ sung)* | Walkthrough & Lab | Slide 27 minh họa dạng ảnh; YAML đầy đủ lấy từ JSON. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Nắm **3 cách triển khai Prometheus stack trên Kubernetes** và 4 nhóm tài nguyên được tạo ra bởi Helm chart + Prometheus Operator.
- Hiểu cấu trúc trực quan hóa của **Grafana**: **`Dashboard` → `Row` → `Panel`** và cách import community dashboard (`3131`).
- Thiết kế luồng **Alerting 2 phần** (Alerting rules trong Prometheus + routing/receivers trong Alertmanager) và đọc hiểu `alert_rules.yml` / `alertmanager.yml`.

---

## 1. Triển khai Monitoring Stack trên K8s (`16 - Prometheus Handout.pdf` Slides 20–21 & `Lesson 9` Slide 59)

- **3 cách triển khai:** (1) Tự viết tay toàn bộ YAML manifests; (2) Dùng **Prometheus Operator**; (3) **Dùng Helm cài Prometheus Operator** *(Helm lo setup ban đầu, Operator lo vận hành)*.
- **Các tài nguyên K8s được triển khai (Slide 21):**
  - **3 Deployments:** `Prometheus Operator` (tạo StatefulSet Prometheus & Alertmanager), `Grafana`, `Kube State Metrics`.
  - **1 DaemonSet:** `Node Exporter` (thu thập CPU, load của Worker Nodes).
- **5 bước cài Helm trong `Lesson 9` Slide 59 (đọc từ ảnh):**
  1. Install and initialize Helm.
  2. Clone the Kubernetes charts repo from GitHub.
  3. Create `values.yml` files cho các cấu hình tùy chỉnh.
  4. Cài Prometheus và Grafana bằng `helm install`.
  5. Thiết lập Prometheus datasource trong Grafana và kiểm tra kết nối.

> **Lưu ý lỗi thời (Helm v2):** Tài liệu gốc `Lesson 9` Slide 59 nhắc bước "initialize Helm" (`helm init`) và clone repo `kubernetes/charts` trên GitHub. Cả hai đều thuộc **Helm v2** (đã ngừng hỗ trợ). Ở **Helm v3+**, bạn không cần `helm init` mà thêm repo `prometheus-community` và cài chart `kube-prometheus-stack` (xem mục 3).

---

## 2. Grafana & Alerting (Slides 22–27 & `Lesson 9` Slides 60, 62)

- **Grafana:**
  - **`Dashboard`:** tập hợp 1 hoặc nhiều `Panels`, chia theo **`Row`** (dải nhóm logic).
  - **`Panel`:** khối trực quan cơ bản gồm **query** (theo data source) + **visualization**.
  - **Community Dashboards (`Lesson 9` Slide 60):** có thể import nhanh dashboard dựng sẵn từ `https://grafana.com/dashboards`, ví dụ **Kubernetes All Nodes** tại `https://grafana.com/dashboards/3131`.
- **Alerting (2 phần tách biệt):**
  1. **Prometheus Server** đánh giá *alerting rules* (VD: CPU > 50%, Pod không start được) và gửi alert tới Alertmanager.
  2. **Alertmanager** xử lý (*deduplicate, group, route*) và gửi tới **Receivers** (VD: lỗi K8s cluster → email admin; lỗi app → kênh Slack team dev).
- **Ghi chú `Lesson 9` Slide 62:** alert có thể cấu hình ở **cả Prometheus và Grafana**; khóa học demo nhanh cảnh báo email/Slack khi *average response time* vượt ngưỡng ngay trên Grafana.
- **3 bước cấu hình:** (1) Cài & cấu hình Alertmanager → (2) Cấu hình Prometheus kết nối Alertmanager → (3) Tạo alerting rules trong Prometheus. *(Mỗi thành phần có file cấu hình riêng.)*

---

## 3. Bổ sung (ngoài tài liệu gốc) — Ví dụ Helm v3, `alert_rules.yml` & `alertmanager.yml` (`day-54.json`)

> **Bổ sung (ngoài tài liệu gốc):** `16 - Prometheus Handout.pdf` Slide 27 minh họa cấu hình Alertmanager dạng ảnh. Các file YAML và lệnh Helm v3 dưới đây trích từ `day-54.json` (`alert_rules.yml` đã kiểm tra bằng `promtool check rules` với `prom/prometheus:v2.54.1`).

```bash
# Cài kube-prometheus-stack bằng Helm v3
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update
helm upgrade --install monitoring prometheus-community/kube-prometheus-stack \
  --namespace monitoring --create-namespace
kubectl get pods -n monitoring
```

```yaml
# alert_rules.yml
groups:
  - name: devops_lab_alerts
    rules:
      - alert: TargetDown
        expr: up == 0
        for: 10s
        labels:
          severity: critical
        annotations:
          summary: "Target {{ $labels.instance }} is down"
      - alert: HighMemoryUsageTest
        expr: (1 - (node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes)) * 100 > 1
        for: 5s
        labels:
          severity: warning
        annotations:
          summary: "Memory usage > 1% (test alert)"
```

```yaml
# alertmanager.yml
route:
  receiver: 'default-null'
  group_wait: 5s
  group_interval: 10s
  repeat_interval: 1h
receivers:
  - name: 'default-null'
```

*(Lưu ý: `HighMemoryUsageTest` dùng ngưỡng `> 1%` chỉ để kích hoạt test alert nhanh trong lab; production thường dùng `> 85%` hoặc `> 90%`. Tài khoản `admin:admin` khi gọi Grafana API ở lab chỉ dùng local.)*

---

## 4. Ghi chú CẦN KIỂM TRA

- **Dashboard ID `3131` (`Lesson 9` Slide 60):** là dashboard cộng đồng cũ trên `grafana.com/dashboards/3131`; có thể đã lỗi thời với Kubernetes/kube-prometheus-stack mới (cần kiểm tra lại metric name khi import).
- **Slide 27 (`alertmanager.yml`):** được trình bày dạng ảnh trong PDF gốc; file `alertmanager.yml` ở mục 3 là bản tối giản trích từ `day-54.json` (chưa cấu hình receiver Slack/Email thật).

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Nắm 3 Deployments + 1 DaemonSet khi triển khai Prometheus stack bằng Helm Operator.
- [ ] Phân biệt `Dashboard`, `Row`, `Panel` trong Grafana và biết nguồn community dashboard.
- [ ] Giải thích luồng **Alerting rules (Prometheus) → Alertmanager → Receiver**.
- [ ] Đọc hiểu `alert_rules.yml`, `alertmanager.yml` và lý do `helm init` thuộc Helm v2 cũ.
