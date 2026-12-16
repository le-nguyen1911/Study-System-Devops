# Ghi chú phân tích: Lesson 1 — DevOps Fundamentals

## Nguồn tài liệu
- `Lesson 1. DevOps Fundamentals/Buoi 01_Lesson 1. DevOps Fundamentals_DevOps_Introduction.pdf` (23 slides)
- `Lesson 1. DevOps Fundamentals/DevOps RoadMap.jpg` (1 sơ đồ lộ trình tổng thể)
- `Lesson 1. DevOps Fundamentals/DevOps roadmap.pdf` (20 slides, song ngữ Việt/Anh)
- Đối chiếu `NEW handouts + checklists`:
  - `0 - Tools Installation.pdf` (5 trang)
  - `01 - Intro to DevOps Handout.pdf` (11 slides)

## Cấu trúc & Chủ đề chính
1. **Định nghĩa DevOps (`Buoi 01`, `01 - Intro to DevOps Handout`)**:
   - DevOps = Dev (Development) + Ops (Operations). Văn hóa (Culture) hợp tác giữa Dev và Ops, sinh ra các Practices, phong trào từ người làm thực tế (grassroots movement).
   - DevOps KHÔNG PHẢI là: chỉ là tools (dù tools rất thiết yếu), một chuẩn (standard), một sản phẩm (product), hay một chức danh (job title).
2. **Lịch sử DevOps (`Buoi 01`)**:
   - Xuất phát từ Agile Software Development (chu kỳ nhỏ, thường xuyên).
   - 2007: Patrick Debois trải nghiệm khoảng cách Dev–Ops.
   - 2008: Patrick Debois & Andrew Shafer gặp nhau tại Agile2008 (Toronto).
   - 24/06/2009: John Allspaw & Paul Hammond thuyết trình *"10+ Deploy Per Day: Dev and Ops Cooperation at Flickr"* tại Velocity Conference.
   - 30–31/10/2009: DevOpsDays đầu tiên tại Ghent, Bỉ (`#devops`).
3. **Mục tiêu & Văn hóa DevOps vs Traditional Silos (`Buoi 01`, `01 - Intro to DevOps Handout`)**:
   - Traditional Silos: Dev (tối ưu tốc độ ra feature) vs Ops (tối ưu uptime/stability) -> "throw code over the wall", "black box", đổ lỗi ("works on my machine!").
   - DevOps: Chung mục tiêu Speed + Stability; Fast Time-to-Market (TTM), ít lỗi production, khôi phục tức thì (immediate recovery / rollback), tự động hóa build/test/deploy/monitoring, ít/không downtime.
   - Vòng lặp DevOps: Idea → Implement → Test → Build → Deploy → Observe.
   - 8 mẫu thực hành phổ biến (`01 - Intro to DevOps Handout`): Planning & Collaboration, Package Management, Source Code Management, CI/CD, IaC, Container Orchestration, Cloud, Continuous Monitoring.
4. **Vai trò, Kỹ năng & Lộ trình DevOps Engineer (`DevOps roadmap.pdf`, `DevOps RoadMap.jpg`)**:
   - Công việc: Documentation (`git wiki`, `git issue`, `markdown`, `confluence`, `quip`), System analysis, Development, Project planning, Testing, Deployment, Monitoring, Maintenance & troubleshooting.
   - Lộ trình công cụ trong tài liệu: OS (Linux LPI 1, 2), Shell Scripting, Programming (Python/Java/C++/C), VCS (Git, GitHub/GitLab/Bitbucket), Cloud (AWS/GCP/Azure), CI/CD (Jenkins/CircleCI, Maven, SonarQube), Containerization (Docker), Configuration Management (Ansible/Puppet/Chef), Orchestration (Kubernetes/Docker Swarm), IaC Provisioning (Terraform), Monitoring & Logging (Nagios, Zabbix, Prometheus, Grafana, Datadog, ELK), DevSecOps.
   - Phỏng vấn DevOps: Coding challenge, Homework, Technical design, Q/A, tiếng Anh, đàm phán lương.
5. **Cài đặt công cụ ban đầu (`0 - Tools Installation.pdf`)**:
   - Package managers: `Homebrew` (macOS/Linux), `Chocolatey` (Windows), `apt-get`/`yum` (Linux).
   - IDE/Editor: `IntelliJ IDEA`, `VS Code`.
   - CLI & Runtimes: `Git CLI` / `Git Bash`, `OpenJDK`, `Maven`, `Gradle`, `Node.js` & `npm`, `Docker`, `Docker-Compose`, `AWS CLI`, `eksctl`, `aws-iam-authenticator`, `Minikube`, `kubectl`, `Terraform CLI`, `Python`, `PyCharm`, `Ansible`.

## Độ khó & Điều kiện tiên quyết
- **Độ khó**: Cơ bản (nhập môn).
- **Tiên quyết**: Không có (là bài mở đầu). Là nền tảng tư duy cho toàn bộ 70 ngày.
