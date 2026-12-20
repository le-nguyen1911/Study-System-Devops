# Bảng đối chiếu `12 - Terraform Handout.pdf` (26 slides), `16 - Prometheus Handout.pdf` (31 slides) & `Lesson 9` slides 56–62

> Tài liệu đối chiếu nội bộ (không render trên giao diện web).

## 1. `12 - Terraform Handout.pdf` (26 slides)
| Phạm vi slide | Chủ đề chính | Ngày học / Xử lý |
|---|---|---|
| 1 | Bìa | Bỏ qua |
| 2–4 | Giới thiệu Terraform, Declarative vs Imperative, So sánh Ansible vs Terraform | Ngày 50 |
| 5–10 | State file, core workflow (`Write → Plan → Apply`), Architecture, Commands (`refresh`/`plan`/`apply`/`destroy`), Providers, Resources vs Data Sources | Ngày 50 |
| 11–14 | Input Variables (3 cách truyền + env vars `TF_LOG=off`, AWS credentials) | Ngày 50 |
| 15 | Git repository cho Terraform (tách repo app vs repo Terraform) | Ngày 50 |
| 16–18 | `user_data` vs Provisioners (`remote-exec`, `file`, `local-exec`) — lý do không khuyến nghị | Ngày 51 |
| 19–21 | Terraform Modules (input variables, output values, TF Registry, tự viết module) | Ngày 51 |
| 22 | Tự động cấp phát EKS cluster với Terraform | Ngày 52 |
| 23–24 | Remote State (S3, GCS, Terraform Cloud, Azure Blob Storage) | Ngày 52 |
| 25–26 | Best Practices cho State (locking, versioning, 1 state/env) & Code/CI-CD | Ngày 52 |

## 2. `16 - Prometheus Handout.pdf` (31 slides)
| Phạm vi slide | Chủ đề chính | Ngày học / Xử lý |
|---|---|---|
| 1 | Bìa | Bỏ qua |
| 2–5 | Giới thiệu Prometheus, lý do cần monitoring | Ngày 53 |
| 6–15 | Architecture (`Server`, `Targets`, `Metrics`, `Exporters`, `node_exporter`, Client Libraries, Pull vs Push, `Pushgateway`, `Alertmanager`, Local TSDB, `PromQL`) | Ngày 53 |
| 16–19 | `prometheus.yml`, Characteristics, Federation, Docker & K8s | Ngày 53 |
| 20–21 | Deploy Monitoring Stack (3 cách: manual, Operator, Helm + Operator; `Prometheus Operator`, `Grafana`, `Kube State Metrics`, `Node Exporter DaemonSet`) | Ngày 54 |
| 22–24 | Data Visualization & Grafana (`Dashboard`, `Row`, `Panel`) | Ngày 54 |
| 25–27 | Alerting rules, Alertmanager config & receivers (Email, PagerDuty, Slack) | Ngày 54 |
| 28–31 | Giám sát 3rd-party (`redis-exporter` + `ServiceMonitor`) & app tự viết (`Node.js` client library + `ServiceMonitor` + Grafana) | Ngày 55 |

## 3. `Lesson 9.Jenkins/DevOps_Introduction_Gradle_Jenkins.pdf` (slides 56–62 — đọc trực tiếp từ ảnh)
| Slide | Nội dung chính đọc được từ ảnh | Ngày học |
|---|---|---|
| 56 | `Monitoring`: định nghĩa; 2 loại dữ liệu (Infrastructure monitoring vs APM) | Ngày 53 |
| 57 | `Monitoring`: 2 cách dùng dữ liệu (Aggregation vs Alerting) | Ngày 53 |
| 58 | `Prometheus and Grafana`: Prometheus thu thập/lưu trữ/alert; Grafana hiển thị/dashboard | Ngày 53 |
| 59 | `Helm Installation`: 5 bước cài Prometheus & Grafana (lưu ý `helm init` & `kubernetes/charts` thuộc Helm v2 cũ) | Ngày 54 |
| 60 | `The Kubernetes All Nodes Dashboard`: community dashboard `https://grafana.com/dashboards/3131` | Ngày 54 |
| 61 | `Getting Data from Applications`: Train Schedule (Node.js) dùng `prom-client`, `/metrics`, annotation `prometheus.io/scrape: 'true'` | Ngày 55 |
| 62 | `Alerting`: email/Slack khi vượt ngưỡng response time; demo cấu hình trong Grafana (có thể làm cả ở Prometheus & Grafana) | Ngày 54 |
