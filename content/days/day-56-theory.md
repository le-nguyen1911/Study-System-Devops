## Bảng nguồn tài liệu cho Ngày 56 (Ôn tập Tuần 8)

Ngày 56 **không bổ sung kiến thức mới**, chỉ tổng hợp lại từ **M13 (Ngày 50–52)** và **M14 (Ngày 53–55)**:

| Khối ôn tập | Ngày gốc tương ứng | File tổng hợp nguồn |
|---|---|---|
| **1. Terraform Core, State, Workflow, Providers, Data Sources & Vars** | Ngày 50 | `day-50-theory.md` |
| **2. `user_data` vs Provisioners & Terraform Modules** | Ngày 51 | `day-51-theory.md` |
| **3. Terraform + EKS, Remote State (S3) & Best Practices** | Ngày 52 | `day-52-theory.md` |
| **4. Prometheus Architecture, Pull/Push, Pushgateway, `prometheus.yml`** | Ngày 53 | `day-53-theory.md` |
| **5. K8s Monitoring Stack (Helm/Operator), Grafana & Alertmanager** | Ngày 54 | `day-54-theory.md` |
| **6. `redis-exporter`, Client Libraries (4 metric types) & `ServiceMonitor`** | Ngày 55 | `day-55-theory.md` |

---

## 1. Tổng hợp kiến thức Tuần 8 (Ngày 50–55)

- **Terraform (M13):**
  - Declarative IaC (`WHAT`), provisioning (khác Ansible configuration); `terraform.tfstate`; workflow `Write → Plan → Apply`; lệnh `refresh`/`plan`/`apply`/`destroy`; `Resource` vs `Data Source`; 4 cách gán biến (`TF_LOG=off`).
  - `user_data` ưu tiên hơn Provisioners (`remote-exec`/`file`/`local-exec` phá idempotency); Modules (input/output).
  - EKS bằng TF; Remote State (S3/GCS/TF Cloud/Azure Blob), state locking, versioning, 1 state/env, naming `_` chữ thường, chỉ apply qua CD.
- **Prometheus & Grafana (M14):**
  - Pull model (`/metrics` gồm `TYPE`/`HELP`), `Exporters` (`node_exporter`), `Pushgateway` (batch job giới hạn), `Alertmanager` (deduplicate/group/route), local TSDB, `PromQL`, Federation.
  - Helm + Prometheus Operator (3 Deployments + 1 DaemonSet), Grafana (`Dashboard → Row → Panel`), Alerting 2 phần.
  - `redis-exporter` + `ServiceMonitor`, Node.js client library (`Counter`, `Gauge`, `Histogram`, `Summary`).

---

## 2. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:** Không có nội dung mới; xem lại mục `CẦN KIỂM TRA` ở `day-50` đến `day-55`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới trong ngày ôn tập.

---

## Checklist tự kiểm tra Tuần 8

- [ ] Giải thích rõ Terraform state, remote backend, modules, và lý do hạn chế provisioners.
- [ ] Giải thích kiến trúc Prometheus (Pull vs Push), Grafana, Alertmanager và `ServiceMonitor`.
- [ ] Hoàn thành bài kiểm tra tổng hợp Tuần 8 trong `day-56.json`.
