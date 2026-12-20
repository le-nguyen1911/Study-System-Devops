## Bảng nguồn tài liệu cho Ngày 55

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Giám sát ứng dụng bên thứ ba (`redis-exporter` + `ServiceMonitor`)** | `NEW handouts + checklists/16 - Prometheus Handout.pdf` | Slides 28–29 | Giám sát ở tầng ứng dụng (Redis), không chỉ tầng K8s. |
| **2. Instrumentation app tự viết (`Node.js` Client Library)** | `16 - Prometheus Handout.pdf` + `Lesson 9` | Slide 30 + L9 Slide 61 (đọc ảnh) | 4 loại metric: `Counter`, `Gauge`, `Histogram`, `Summary`; ví dụ Train Schedule `prom-client` & annotation `prometheus.io/scrape: 'true'`. |
| **3. Best Practices chính thức của Prometheus** | `16 - Prometheus Handout.pdf` | Slide 31 | 5 đường dẫn tài liệu chính thức. |
| **4. Ví dụ `prom-client`, `prometheus.yml`, `alert_rules.yml` & `ServiceMonitor`** | `day-55.json` *(Bổ sung)* | Walkthrough & Lab | Không in code đầy đủ trong text PDF. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Quy trình giám sát dịch vụ bên thứ ba bằng **Exporter + `ServiceMonitor`** (ví dụ `redis-exporter`).
- Quy trình gắn instrumentation cho ứng dụng tự viết (ví dụ Node.js với `prom-client`) và phân biệt **4 loại metric** (`Counter`, `Gauge`, `Histogram`, `Summary`).
- Viết được manifest **`ServiceMonitor`**, `prometheus.yml` và `alert_rules.yml` cho Redis + Node.js app.

---

## 1. Giám sát 3rd-Party & App tự viết (`16 - Prometheus Handout.pdf` Slides 28–30 & `Lesson 9` Slide 61)

- **3rd-Party App (ví dụ Redis):** (1) Deploy **`redis-exporter`** → (2) Deploy **`ServiceMonitor`** (custom K8s resource) để báo cho Prometheus scrape exporter mới.
- **Own App (ví dụ Node.js):** (1) Expose metrics bằng client library đúng ngôn ngữ → (2) Deploy app lên K8s → (3) Cấu hình **`ServiceMonitor`** cho Prometheus scrape → (4) Vẽ dashboard trên Grafana.
- **Ghi chú từ `Lesson 9` Slide 61 (đọc trực tiếp từ ảnh):**
  - Ứng dụng mẫu Train Schedule (Node.js) dùng thư viện **`prom-client`** để expose endpoint `/metrics`.
  - Khi không dùng Prometheus Operator `ServiceMonitor`, có thể thêm service annotation trên Kubernetes: **`prometheus.io/scrape: 'true'`** để báo Prometheus tự động phát hiện và scrape endpoint `/metrics`.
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

## 3. Bổ sung (ngoài tài liệu gốc) — Ví dụ `prom-client`, `prometheus.yml`, Alert Rules & `ServiceMonitor` (`day-55.json`)

> **Bổ sung (ngoài tài liệu gốc):** `16 - Prometheus Handout.pdf` không in code `prom-client` hay YAML `ServiceMonitor` trong phần text. Các ví dụ dưới đây trích từ `day-55.json` (`prometheus.yml` và `alert_rules.yml` đã kiểm tra bằng `promtool` trên `prom/prometheus:v2.54.1`).

### 3.1. Instrumentation Node.js (`prom-client`)

```javascript
const express = require('express');
const client = require('prom-client');

const app = express();
const register = new client.Registry();
client.collectDefaultMetrics({ register });

const httpReqCounter = new client.Counter({
  name: 'http_requests_total',
  help: 'Total HTTP requests',
  labelNames: ['method', 'route', 'status'],
  registers: [register],
});

const httpDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'HTTP request latency in seconds',
  labelNames: ['method', 'route', 'status'],
  buckets: [0.05, 0.1, 0.3, 0.5, 1, 2],
  registers: [register],
});

app.use((req, res, next) => {
  if (req.path === '/metrics') return next();
  const end = httpDuration.startTimer();
  res.on('finish', () => {
    const route = req.route ? req.route.path : req.path;
    const labels = { method: req.method, route, status: res.statusCode };
    httpReqCounter.inc(labels);
    end(labels);
  });
  next();
});

app.get('/api/hello', (req, res) => res.json({ ok: true }));
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});
app.listen(3000);
```

### 3.2. `prometheus.yml` & `alert_rules.yml` cho `redis-exporter` + `node-app`

```yaml
# prometheus.yml
global:
  scrape_interval: 5s
  evaluation_interval: 5s
rule_files:
  - /etc/prometheus/alert_rules.yml
alerting:
  alertmanagers:
    - static_configs:
        - targets: ['alertmanager:9093']
scrape_configs:
  - job_name: 'redis-exporter'
    static_configs:
      - targets: ['redis-exporter:9121']
  - job_name: 'node-app'
    static_configs:
      - targets: ['node-app:3000']
```

```yaml
# alert_rules.yml
groups:
  - name: app_and_redis
    rules:
      - alert: RedisDown
        expr: redis_up == 0
        for: 30s
        labels: { severity: critical }
        annotations:
          summary: "Redis server mat ket noi!"
      - alert: High5xxErrorRate
        expr: (sum(rate(http_requests_total{status=~"5.."}[5m])) or vector(0)) / sum(rate(http_requests_total[5m])) > 0.05
        for: 2m
        labels: { severity: critical }
        annotations:
          summary: "Ty le loi 5xx vuot qua 5%"
```

### 3.3. Manifest Kubernetes `ServiceMonitor`

```yaml
apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: node-app-sm
  namespace: monitoring
  labels:
    release: prom-stack
spec:
  namespaceSelector:
    matchNames: ["app-prod"]
  selector:
    matchLabels: { app: node-app }
  endpoints:
    - port: metrics
      path: /metrics
      interval: 15s
```

---

## 4. Ghi chú CẦN KIỂM TRA

- **`release: prom-stack` trong `ServiceMonitor`:** label này phải khớp với tên Helm release của `kube-prometheus-stack` (ví dụ ở Ngày 54 nếu cài với tên `monitoring` thì sửa thành `release: monitoring`).
- **`apiVersion: monitoring.coreos.com/v1`:** cần cài CRD từ Prometheus Operator (`kube-prometheus-stack`) trước khi `kubectl apply`.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi (Kết thúc M14)

- [ ] Biết dùng `Exporter` + `ServiceMonitor` cho app bên thứ ba (Redis).
- [ ] Biết dùng Client Library (`prom-client`) cho app tự viết và nhớ 4 loại metric (`Counter`, `Gauge`, `Histogram`, `Summary`).
- [ ] Phân biệt cách scrape qua annotation `prometheus.io/scrape: 'true'` vs `ServiceMonitor`.
- [ ] Hoàn thành bài Project M14 trong `day-55.json`.
