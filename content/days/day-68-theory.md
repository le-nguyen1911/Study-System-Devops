## Bảng nguồn tổng hợp cho Ngày 68 (Capstone — Phần 5/6)

Ngày 68 **không có PDF riêng**, chỉ tổng hợp và liên kết kiến thức đã học từ **Ngày 22–24 và Ngày 53–55**:

| Bước / Thành phần Capstone | Ngày nguồn | Module gốc |
|---|---|---|
| **1. Python & Boto3 tự động hóa backup/cleanup AWS** | Ngày 22–24 | M06 (`13 - Programming`, `14 - Automation`) |
| **2. Prometheus Architecture, `prometheus.yml`, `PromQL`** | Ngày 53 | M14 (`16 - Prometheus`, `L9` slides 56–58) |
| **3. `kube-prometheus-stack`, Grafana, Alertmanager** | Ngày 54 | M14 (`16 - Prometheus`, `L9` slides 59–60, 62) |
| **4. `ServiceMonitor`, `redis-exporter`, `prom-client` (4 metric types)** | Ngày 55 | M14 (`16 - Prometheus`, `L9` slide 61) |
| **5. 4 Golden Signals dashboard & script backup S3/DB tích hợp** | `day-68.json` | **Bổ sung (ngoài tài liệu gốc)** |

---

## Mục tiêu buổi học

- Triển khai tầng giám sát đầy đủ (`Prometheus`, `Grafana`, `Alertmanager`, `node-exporter`, `kube-state-metrics`) cho hệ thống Capstone trên K8s/`kind` hoặc Docker Compose (0đ).
- Kết hợp script **Python/Boto3** (Ngày 24) để tự động hóa backup và kiểm tra sức khỏe dịch vụ.

> **CẢNH BÁO AN TOÀN SCRIPT BOTO3:** Script backup/cleanup dùng Boto3 xóa snapshot/object cũ sẽ **xóa dữ liệu thật** nếu chạy trên tài khoản AWS thật. Chỉ chạy trên LocalStack / môi trường lab có tag riêng, luôn kiểm tra bằng cờ dry-run trước và không hardcode AWS keys.

---

## 1. Kiến trúc Monitoring & Backup Capstone (liên kết Ngày 24 & 53–55)

```mermaid
flowchart LR
  App["Capstone Apps (/metrics)<br/>(Ngày 55)"] --> SM["ServiceMonitor<br/>(Ngày 55)"]
  Node["Node Exporter / Kube State Metrics<br/>(Ngày 54)"] --> Prom["Prometheus + Alert Rules<br/>(Ngày 53–54)"]
  SM --> Prom
  Prom --> AM["Alertmanager<br/>(Ngày 54)"]
  Prom --> Graf["Grafana Dashboard<br/>(Ngày 54)"]
  Py["Python/Boto3 Backup<br/>(Ngày 24)"] -.->|"Snapshot / S3"| AWS["AWS / LocalStack"]
```

---

## 2. Lộ trình thực hiện & Ngày nguồn từng bước

1. **Cài monitoring stack bằng Helm v3** — dựa trên **Ngày 54** (lưu ý `helm init` thuộc Helm v2 cũ).
2. **Cấu hình `ServiceMonitor` & `PrometheusRule`** — dựa trên **Ngày 54–55** (label `release` khớp tên Helm release; kiểm tra cú pháp bằng `promtool`).
3. **Script Python/Boto3 backup & health check** — dựa trên **Ngày 23–24** (`try/except`, biến môi trường/IAM Role).

---

## 3. Bổ sung (ngoài tài liệu gốc)

> **Bổ sung (ngoài tài liệu gốc):** Kịch bản backup S3/DB tích hợp cho Capstone trong `day-68.json` là phần hướng dẫn tự soạn ngoài PDF gốc.
> - **4 Golden Signals:** khung giám sát gồm *Latency*, *Traffic*, *Errors*, và *Saturation* (xem thêm Ngày 62).

---

## Tóm tắt & Checklist nghiệm thu Ngày 68

- [ ] `prometheus.yml` và `alert_rules.yml` pass `promtool check config` / `promtool check rules`.
- [ ] `ServiceMonitor` có `release` label khớp Helm release của `kube-prometheus-stack`.
- [ ] Script Python/Boto3 dùng placeholder/env vars, không hardcode credentials.
