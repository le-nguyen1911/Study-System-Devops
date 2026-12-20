## Bảng nguồn tài liệu cho Ngày 53

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Monitoring Fundamentals & Nhu cầu với Prometheus** | `NEW handouts + checklists/16 - Prometheus Handout.pdf` | Slides 2–5 | Open-source monitoring & alerting toolkit, theo dõi time-series. |
| **2. Kiến trúc Prometheus (`Targets`, `Metrics`, `Exporters`, `Pushgateway`, `Alertmanager`, `TSDB`, `PromQL`)** | `16 - Prometheus Handout.pdf` | Slides 6–15 | Pull vs Push model, `/metrics` (`TYPE`/`HELP`), `node_exporter`, local TSDB. |
| **3. `prometheus.yml`, Federation & Docker/K8s** | `16 - Prometheus Handout.pdf` | Slides 16–19 | `scrape_interval`, rules, service discovery, Federation. |

> Bảng đối chiếu đầy đủ M13–M14 nằm tại `content/coverage/terraform-prometheus-slide-map.md`.

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích lý do cần monitoring tập trung trong môi trường container động.
- Nắm **kiến trúc Prometheus** (`Server`, `Targets`, `/metrics`, `Exporters`, `Pushgateway`, `Alertmanager`, Local TSDB, `PromQL`) và sự khác biệt **Pull vs Push Model**.
- Hiểu vai trò **`prometheus.yml`**, **Prometheus Federation** và cách kết hợp Docker/Kubernetes.

---

## 1. Kiến trúc Prometheus & Pull vs Push (`16 - Prometheus Handout.pdf` Slides 6–15)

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

## 2. `prometheus.yml` & Federation (Slides 16–19)

- **`prometheus.yml`:** cấu hình *scrape target nào*, *chu kỳ bao lâu*, *service discovery*, và *rules* tổng hợp/cảnh báo. Prometheus cũng tự mở `/metrics` của chính nó.
- **Federation:** cho phép một Prometheus server scrape dữ liệu từ các Prometheus server khác để mở rộng lên hàng chục data center / hàng triệu node.

---

## 3. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `16 - Prometheus Handout.pdf` Slide 15–17 minh họa truy vấn PromQL và `prometheus.yml` dưới dạng ảnh; các đoạn YAML và truy vấn PromQL chạy thực tế nằm trong `day-53.json`.
  - `Lesson 9` slides 56–62 là slide dạng ảnh bổ trợ.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Giải thích khác biệt giữa **Pull Model** (Prometheus) vs **Push Model** và khi nào dùng **Pushgateway**.
- [ ] Kể được các thành phần chính: `Server`, `Exporter`, `Pushgateway`, `Alertmanager`, `TSDB`, `PromQL`.
- [ ] Nắm vai trò `prometheus.yml` và **Prometheus Federation**.
