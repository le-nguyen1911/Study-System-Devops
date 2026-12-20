## Bảng nguồn tài liệu cho Ngày 55

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Giám sát ứng dụng bên thứ ba (`redis-exporter` + `ServiceMonitor`)** | `NEW handouts + checklists/16 - Prometheus Handout.pdf` | Slides 28–29 | Giám sát ở tầng ứng dụng (Redis), không chỉ tầng K8s. |
| **2. Instrumentation app tự viết (`Node.js` Client Library)** | `16 - Prometheus Handout.pdf` | Slide 30 | 4 loại metric: `Counter`, `Gauge`, `Histogram`, `Summary`. |
| **3. Best Practices chính thức của Prometheus** | `16 - Prometheus Handout.pdf` | Slide 31 | 5 đường dẫn tài liệu chính thức. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Quy trình giám sát dịch vụ bên thứ ba bằng **Exporter + `ServiceMonitor`** (ví dụ `redis-exporter`).
- Quy trình gắn instrumentation cho ứng dụng tự viết (ví dụ Node.js) và phân biệt **4 loại metric** (`Counter`, `Gauge`, `Histogram`, `Summary`).

---

## 1. Giám sát 3rd-Party & App tự viết (`16 - Prometheus Handout.pdf` Slides 28–30)

- **3rd-Party App (ví dụ Redis):** (1) Deploy **`redis-exporter`** → (2) Deploy **`ServiceMonitor`** (custom K8s resource) để báo cho Prometheus scrape exporter mới.
- **Own App (ví dụ Node.js):** (1) Expose metrics bằng client library đúng ngôn ngữ → (2) Deploy app lên K8s → (3) Cấu hình **`ServiceMonitor`** cho Prometheus scrape → (4) Vẽ dashboard trên Grafana.
- **4 loại Metric trong Client Libraries (Slide 30):**
  - **`Counter`**
  - **`Gauge`**
  - **`Histogram`**
  - **`Summary`**

---

## 2. Official Best Practices (Slide 31)
- Metric and Label Naming: `https://prometheus.io/docs/practices/naming/`
- Instrumentation: `https://prometheus.io/docs/practices/instrumentation/`
- Consoles and Dashboards: `https://prometheus.io/docs/practices/consoles/`
- Alerting: `https://prometheus.io/docs/practices/alerting/`
- Pushgateway: `https://prometheus.io/docs/practices/pushing/`

---

## 3. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `16 - Prometheus Handout.pdf` không in code `prom-client` hay YAML `ServiceMonitor` trong text; xem lab/code đầy đủ trong `day-55.json`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi (Kết thúc M14)

- [ ] Biết dùng `Exporter` + `ServiceMonitor` cho app bên thứ ba (Redis).
- [ ] Biết dùng Client Library cho app tự viết và nhớ 4 loại metric (`Counter`, `Gauge`, `Histogram`, `Summary`).
- [ ] Hoàn thành bài Project M14 trong `day-55.json`.
