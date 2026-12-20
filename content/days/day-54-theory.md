## Bảng nguồn tài liệu cho Ngày 54

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Deploy Monitoring Stack trên K8s (Helm & Operator)** | `NEW handouts + checklists/16 - Prometheus Handout.pdf` | Slides 20–21 | 3 cách deploy; `Prometheus Operator`, `Grafana`, `Kube State Metrics`, `Node Exporter DaemonSet`. |
| **2. Grafana (`Dashboard`, `Row`, `Panel`)** | `16 - Prometheus Handout.pdf` | Slides 22–24 | Quy trình 3 bước trực quan hóa dữ liệu. |
| **3. Alerting Rules & Alertmanager** | `16 - Prometheus Handout.pdf` | Slides 25–27 | Tách 2 phần: Alerting rules (Prometheus) → Alertmanager (deduplicate/group/route → Receiver). |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Nắm **3 cách triển khai Prometheus stack trên Kubernetes** và 4 nhóm tài nguyên được tạo ra bởi Helm chart + Prometheus Operator.
- Hiểu cấu trúc trực quan hóa của **Grafana**: **`Dashboard` → `Row` → `Panel`**.
- Thiết kế luồng **Alerting 2 phần** (Alerting rules trong Prometheus + routing/receivers trong Alertmanager).

---

## 1. Triển khai Monitoring Stack trên K8s (`16 - Prometheus Handout.pdf` Slides 20–21)

- **3 cách triển khai:** (1) Tự viết tay toàn bộ YAML manifests; (2) Dùng **Prometheus Operator**; (3) **Dùng Helm cài Prometheus Operator** *(Helm lo setup ban đầu, Operator lo vận hành)*.
- **Các tài nguyên K8s được triển khai (Slide 21):**
  - **3 Deployments:** `Prometheus Operator` (tạo StatefulSet Prometheus & Alertmanager), `Grafana`, `Kube State Metrics`.
  - **1 DaemonSet:** `Node Exporter` (thu thập CPU, load của Worker Nodes).

---

## 2. Grafana & Alerting (Slides 22–27)

- **Grafana:**
  - **`Dashboard`:** tập hợp 1 hoặc nhiều `Panels`, chia theo **`Row`** (dải nhóm logic).
  - **`Panel`:** khối trực quan cơ bản gồm **query** (theo data source) + **visualization**.
- **Alerting (2 phần tách biệt):**
  1. **Prometheus Server** đánh giá *alerting rules* (VD: CPU > 50%, Pod không start được) và gửi alert tới Alertmanager.
  2. **Alertmanager** xử lý (*deduplicate, group, route*) và gửi tới **Receivers** (VD: lỗi K8s cluster → email admin; lỗi app → kênh Slack team dev).
- **3 bước cấu hình:** (1) Cài & cấu hình Alertmanager → (2) Cấu hình Prometheus kết nối Alertmanager → (3) Tạo alerting rules trong Prometheus. *(Mỗi thành phần có file cấu hình riêng.)*

---

## 3. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - Slide 27 minh họa file cấu hình Alertmanager dạng ảnh; các file YAML `alertmanager.yml` và `PrometheusRule` đầy đủ nằm trong `day-54.json`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Nắm 3 Deployments + 1 DaemonSet khi triển khai Prometheus stack bằng Helm Operator.
- [ ] Phân biệt `Dashboard`, `Row`, `Panel` trong Grafana.
- [ ] Giải thích luồng **Alerting rules (Prometheus) → Alertmanager → Receiver**.
