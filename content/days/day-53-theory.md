## Bảng nguồn tài liệu cho Ngày 53

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Monitoring Fundamentals & Nhu cầu với Prometheus** | `NEW handouts + checklists/16 - Prometheus Handout.pdf` | Slides 2–5 | Open-source monitoring & alerting toolkit, theo dõi time-series. |
| **2. Infrastructure vs APM, Aggregation vs Alerting, Prometheus & Grafana** | `Lesson 9.Jenkins/DevOps_Introduction_Gradle_Jenkins.pdf` | Slides 56–58 (đọc ảnh trực tiếp) | 2 loại dữ liệu (Infrastructure, APM) và 2 cách dùng dữ liệu (Aggregation, Alerting). |
| **3. Kiến trúc Prometheus (`Targets`, `Metrics`, `Exporters`, `Pushgateway`, `Alertmanager`, `TSDB`, `PromQL`)** | `16 - Prometheus Handout.pdf` | Slides 6–15 | Pull vs Push model, `/metrics` (`TYPE`/`HELP`), `node_exporter`, local TSDB. |
| **4. `prometheus.yml`, Federation & Docker/K8s** | `16 - Prometheus Handout.pdf` | Slides 16–19 | `scrape_interval`, rules, service discovery, Federation. |
| **5. Ví dụ `prometheus.yml` & PromQL hoàn chỉnh** | `day-53.json` *(Bổ sung)* | Walkthrough & Lab | PDF minh họa bằng ảnh; YAML và PromQL chạy được lấy từ JSON. |

> Bảng đối chiếu đầy đủ M13–M14 nằm tại `content/coverage/terraform-prometheus-slide-map.md`.

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Phân biệt **Infrastructure Monitoring** vs **Application Performance Monitoring (APM)** và **Aggregation** vs **Alerting**.
- Nắm **kiến trúc Prometheus** (`Server`, `Targets`, `/metrics`, `Exporters`, `Pushgateway`, `Alertmanager`, Local TSDB, `PromQL`) và sự khác biệt **Pull vs Push Model**.
- Hiểu vai trò **`prometheus.yml`**, **Prometheus Federation** và chạy được ví dụ `prometheus.yml` + truy vấn PromQL cơ bản.

---

## 1. Tổng quan Monitoring (`Lesson 9` Slides 56–58 — đọc trực tiếp từ ảnh)

- **Monitoring** là thu thập và trình bày dữ liệu về hiệu năng, độ ổn định của ứng dụng và hạ tầng — mắt xích quan trọng của CI/CD pipeline giúp phát hiện và sửa lỗi nhanh.
- **2 nhóm dữ liệu chính (Slide 56):**
  - **Infrastructure monitoring:** CPU load, Memory usage, disk usage...
  - **Application performance monitoring (APM):** Requests per minute, error rate, average response time...
- **2 cách sử dụng dữ liệu (Slide 57):**
  - **Aggregation:** hiển thị thành đồ thị/dashboard để ra quyết định.
  - **Alerting:** đẩy thông báo thời gian thực khi có sự kiện quan trọng.
- **Vai trò kết hợp (Slide 58):** **Prometheus** thu thập, lưu trữ dữ liệu và alerting; **Grafana** hiển thị và xây dựng dashboard.

---

## 2. Kiến trúc Prometheus & Pull vs Push (`16 - Prometheus Handout.pdf` Slides 6–15)

```mermaid
flowchart LR
  T["Targets / Exporters<br/>(vd: node_exporter)<br/>HTTP /metrics"] -->|"Pull (Scrape)"| P["Prometheus Server<br/>(Local TSDB + PromQL)"]
  BJ["Batch Jobs"] -->|"Push (giới hạn)"| PG["Pushgateway"]
  PG -->|"Pull (Scrape)"| P
  P --> AM["Alertmanager<br/>(Email / PagerDuty / Slack)"]
  P --> G["Grafana / Web UI"]
```

- **Targets & Metrics:** target phải mở endpoint HTTP **`[hostaddress]/metrics`** dạng text gồm thuộc tính **`TYPE`** và **`HELP`**.
- **Exporters:** dịch vụ chuyển đổi metrics của hệ thống bên thứ ba sang định dạng Prometheus (ví dụ: `node_exporter` cho Linux server).
- **Pull vs Push Model (Slide 11):**
  - **Prometheus (Pull):** server chủ động pull metrics từ `/metrics`.
  - **Khác (CloudWatch, New Relic — Push):** service tự đẩy về kho trung tâm → dễ tăng tải mạng/bottleneck và phải cài thêm agent đẩy.
- **`Pushgateway`:** chỉ khuyến nghị cho các trường hợp giới hạn như **service-level batch job** không thể scrape trực tiếp.
- **Alertmanager:** chống trùng (*deduplicating*), gom nhóm (*grouping*) và định tuyến cảnh báo tới *Email, PagerDuty, Slack…*
- **Data Storage:** lưu cục bộ dạng TSDB trên đĩa (tùy chọn tích hợp remote storage).
- **`PromQL`:** ngôn ngữ truy vấn functional để chọn và tổng hợp dữ liệu time-series theo thời gian thực.

---

## 3. `prometheus.yml` & Federation (Slides 16–19)

- **`prometheus.yml`:** cấu hình *scrape target nào*, *chu kỳ bao lâu*, *service discovery*, và *rules* tổng hợp/cảnh báo. Prometheus cũng tự mở `/metrics` của chính nó.
- **Federation:** cho phép một Prometheus server scrape dữ liệu từ các Prometheus server khác để mở rộng lên hàng chục data center / hàng triệu node.

---

## 4. Bổ sung (ngoài tài liệu gốc) — Ví dụ `prometheus.yml` & PromQL (`day-53.json`)

> **Bổ sung (ngoài tài liệu gốc):** `16 - Prometheus Handout.pdf` Slides 15–17 minh họa cấu hình và PromQL dưới dạng ảnh. Ví dụ dưới đây trích từ `day-53.json` và đã kiểm tra bằng `promtool check config` (`prom/prometheus:v2.54.1`).

```yaml
# prometheus.yml
global:
  scrape_interval: 5s
scrape_configs:
  - job_name: 'prometheus'
    static_configs:
      - targets: ['localhost:9090']
  - job_name: 'node-exporter'
    static_configs:
      - targets: ['node-exporter:9100']
```

Truy vấn **PromQL** thực tế (`node_exporter`):

```promql
# % RAM da su dung:
(1 - (node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes)) * 100

# % CPU su dung (loai tru mode='idle'):
100 - (avg by (instance) (rate(node_cpu_seconds_total{mode="idle"}[1m])) * 100)
```

```bash
# Kiểm tra cú pháp file cấu hình bằng promtool (chạy trong Docker)
docker compose up -d prometheus node-exporter
curl -s "http://localhost:9099/api/v1/query?query=up" | jq .
```

---

## 5. Ghi chú CẦN KIỂM TRA

- **`prometheus.yml` & PromQL trong PDF:** Slide 15–17 của `16 - Prometheus Handout.pdf` là ảnh; ví dụ ở mục 4 lấy từ `day-53.json` (`scrape_interval: 5s` chỉ phù hợp lab; production thường dùng `15s`–`30s`).
- **Cổng `9099`:** trong lệnh `curl`, `9099` là port host ánh xạ vào container Prometheus ở lab Docker Compose của dự án (port mặc định trong container vẫn là `9090`).

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Phân biệt Infrastructure Monitoring vs APM và Aggregation vs Alerting.
- [ ] Giải thích khác biệt giữa **Pull Model** (Prometheus) vs **Push Model** và khi nào dùng **Pushgateway**.
- [ ] Kể được các thành phần chính: `Server`, `Exporter`, `Pushgateway`, `Alertmanager`, `TSDB`, `PromQL`.
- [ ] Đọc hiểu `prometheus.yml` và chạy thử 2 truy vấn PromQL tính `% RAM` / `% CPU`.
