## Bảng nguồn tổng hợp cho Ngày 62 (Mini-Project 2 — Phần 3/3)

Ngày 62 **không có PDF riêng**, chỉ tổng hợp và liên kết kiến thức đã học từ **Ngày 22–24 và Ngày 53–55**:

| Bước / Thành phần trong Mini-Project 2 | Ngày nguồn | Module gốc |
|---|---|---|
| **1. Python, `requests`, Boto3 & tự động hóa AWS/cleanup** | Ngày 22–24 | M06 (`13 - Programming`, `14 - Automation`) |
| **2. Kiến trúc Prometheus, `prometheus.yml`, `PromQL`** | Ngày 53 | M14 (`16 - Prometheus`, `L9` slides 56–58) |
| **3. `kube-prometheus-stack`, Grafana, Alertmanager** | Ngày 54 | M14 (`16 - Prometheus`, `L9` slides 59–60, 62) |
| **4. `redis-exporter`, `ServiceMonitor`, `prom-client` (4 metric types)** | Ngày 55 | M14 (`16 - Prometheus`, `L9` slide 61) |
| **5. `inhibit_rules`, Golden Signals & Nghiệm thu MP2** | `day-62.json` | **Bổ sung (ngoài tài liệu gốc)** |

---

## Mục tiêu buổi học

- Kết nối **M06 (Python/Boto3)** và **M14 (Prometheus/Grafana/Alertmanager)** vào Mini-Project 2 để hoàn thiện tầng Observability và tự động hóa vận hành.
- Nghiệm thu toàn bộ Mini-Project 2 trên môi trường local Docker (0đ) hoặc cụm K8s.

> **CẢNH BÁO AN TOÀN SCRIPT BOTO3 & CHI PHÍ:** Mọi script Python/Boto3 dọn dẹp **EBS Snapshot** (kế thừa từ Ngày 24) sẽ **xóa tài nguyên thật** nếu chạy trên tài khoản AWS thật. Luôn chạy thử với `--dry-run` / LocalStack hoặc chỉ trên tài khoản lab có tag riêng, và nhớ dọn tài nguyên sau bài.

---

## 1. Kiến trúc Observability & Automation (liên kết Ngày 24 & 53–55)

```mermaid
flowchart LR
  App["shop-api (/metrics)<br/>(prom-client — Ngày 55)"] --> SM["ServiceMonitor<br/>(Ngày 55)"]
  Redis["Redis + redis-exporter<br/>(Ngày 55)"] --> SM
  SM --> Prom["Prometheus + Rules<br/>(Ngày 53–54)"]
  Prom --> AM["Alertmanager<br/>(Ngày 54)"]
  Prom --> Graf["Grafana Dashboard<br/>(Ngày 54)"]
  Boto["Python/Boto3 Backup<br/>(Ngày 24)"] -.->|"EBS Snapshot / Health Check"| AWS["AWS / LocalStack"]
```

---

## 2. Lộ trình thực hiện & Ngày nguồn từng bước

1. **Triển khai monitoring stack** — dựa trên **Ngày 54** (`kube-prometheus-stack` qua Helm v3, tránh `helm init` của Helm v2 cũ).
2. **Thu thập metrics cho `shop-api` & `redis`** — dựa trên **Ngày 55** (`redis-exporter`, `ServiceMonitor`, `prom-client` với `Counter`/`Gauge`/`Histogram`/`Summary`).
3. **Viết cảnh báo & cấu hình Alertmanager** — dựa trên **Ngày 53–54** (`alert_rules.yml`, `alertmanager.yml`).
4. **Script Python/Boto3 backup/cleanup** — dựa trên **Ngày 23–24** (dùng `try/except`, tag filter và placeholder credentials).

---

## 3. Bổ sung (ngoài tài liệu gốc)

> **Bổ sung (ngoài tài liệu gốc):** Kịch bản nghiệm thu MP2 và script Python kiểm tra sức khỏe tổng hợp trong `day-62.json` là phần hướng dẫn thực chiến tự soạn ngoài PDF gốc:
> - **`inhibit_rules` (Alertmanager):** quy tắc tạm tắt cảnh báo mức thấp khi đã có cảnh báo gốc nghiêm trọng hơn đang bắn (giảm nhiễu alert).
> - **4 Golden Signals:** khung đo sức khỏe hệ thống gồm *Latency* (độ trễ), *Traffic* (lưu lượng), *Errors* (tỷ lệ lỗi), và *Saturation* (mức bão hòa tài nguyên).

---

## Tóm tắt & Checklist nghiệm thu Mini-Project 2

- [ ] Prometheus scrape được cả `shop-api` và `redis-exporter` (`up == 1`).
- [ ] `alert_rules.yml` và `alertmanager.yml` pass kiểm tra bằng `promtool`.
- [ ] Grafana hiển thị được dashboard metrics từ Prometheus.
- [ ] Script Python/Boto3 có cảnh báo xóa thật và không hardcode AWS keys.
- [ ] Đã dọn tài nguyên cloud (nếu có chạy ngoài Docker local).
