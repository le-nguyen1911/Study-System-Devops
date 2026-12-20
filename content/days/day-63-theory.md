## Bảng nguồn ôn tập cho Ngày 63 (Ôn tập Tuần 9)

Ngày 63 **không bổ sung kiến thức mới**, chỉ hệ thống hóa toàn bộ **14 Module (Ngày 1–56)** qua **2 Mini-Project (Ngày 57–62)** để chuẩn bị cho **Capstone Project (Ngày 64–69)** và **Thi cuối khóa (Ngày 70)**:

| Khối hệ thống hóa | Ngày nguồn | Module |
|---|---|---|
| **1. DevOps Fundamentals, Linux, Vagrant & Git** | Ngày 1–15 | M01–M04 |
| **2. Ansible, Python/Boto3 & Databases** | Ngày 16–26 | M05–M07 |
| **3. Docker, Build Tools, Nexus & Jenkins CI/CD** | Ngày 27–39 | M08–M10 |
| **4. Cloud/AWS, Kubernetes/EKS, Terraform & Prometheus** | Ngày 40–55 | M11–M14 |
| **5. Tổng hợp Mini-Project 1 & 2** | Ngày 57–62 | M15 |

---

## 1. Bức tranh toàn cảnh 14 Module (M01–M14)

- **Nền tảng & Quản lý mã nguồn:** DevOps Mindset (**CAMS**, Ngày 1) → Linux (`rwx`, `systemd`, networking, Bash, Ngày 3–10) → Vagrant Multi-VM (Ngày 11–12) → Git/GitLab (Ngày 13–15).
- **Tự động hóa & Dữ liệu:** Ansible (Inventory, Playbook, Jinja2, Vault, Roles, Ngày 16–20) → Python/Boto3 (Ngày 22–24) → Databases (CRUD, ACID, SQL vs NoSQL, Ngày 25–26).
- **Container & CI/CD:** Docker/Compose/Registry (Ngày 27–31) → Maven/Gradle/npm & Nexus (Ngày 32–34) → Jenkins Pipeline/Shared Library/SemVer (Ngày 36–39).
- **Cloud, Orchestration, IaC & Monitoring:** AWS IAM/VPC/EC2/CLI (Ngày 40–43) → Kubernetes/Helm/EKS (Ngày 44–48) → Terraform State/Modules/Remote Backend (Ngày 50–52) → Prometheus/Grafana/Alertmanager/`ServiceMonitor` (Ngày 53–55).

---

## 2. Ma trận Troubleshooting xuyên tầng (tổng hợp từ M02–M14)

| Tầng nghi lỗi | Triệu chứng thường gặp | Điểm kiểm tra chính (theo ngày học) |
|---|---|---|
| **Linux / Network** | SSH lỗi, service không lên, hết đĩa | Quyền `.pem` `chmod 400`, `systemctl status`, `df -h` (Ngày 6, 9–10) |
| **Docker / Compose** | Container thoát sớm, lỗi kết nối giữa service | `docker logs`, `docker compose`, tên service DNS nội bộ `127.0.0.11` (Ngày 29–30) |
| **Jenkins / Nexus** | Build fail, push artifact 401/403 | Credentials, `settings.xml`, repository type `hosted`/`group` (Ngày 34, 36–38) |
| **Terraform / AWS** | Sai state, lỗi permission IAM, quên dọn tài nguyên | `terraform fmt/validate/plan`, remote state locking, `terraform destroy` (Ngày 40, 50–52) |
| **Kubernetes / Helm** | `ImagePullBackOff`, Service không định tuyến | `kubectl describe`/`logs`, `imagePullSecrets`, selector/port, `ServiceMonitor` label (Ngày 44–47, 55) |
| **Prometheus / Grafana** | Target `DOWN`, alert không bắn | `/metrics`, `promtool check config/rules`, `Alertmanager` route (Ngày 53–54) |

---

## 3. Ghi chú Bổ sung & Checklist chuẩn bị Capstone

- **Bổ sung (ngoài tài liệu gốc):** Không thêm kiến thức mới; xem chi tiết bài tập ôn tập tổng hợp trong `day-63.json`.
- [ ] Nắm vững luồng liên kết xuyên suốt: Git → Jenkins → Nexus/ECR → Terraform/Ansible → Kubernetes/Helm → Prometheus/Grafana.
- [ ] Sẵn sàng môi trường local Docker để kiểm thử offline các thành phần của Capstone (Ngày 64–69) mà không tốn phí cloud.
