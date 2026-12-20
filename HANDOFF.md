# HANDOFF — DevOps 70 Ngày (Đưa tài liệu PDF vào Web)

> **Tài liệu chuyển giao** để tiếp tục công việc mượt mà giữa các phiên. Luôn cập nhật file này **trong cùng commit** sau mỗi ngày hoặc module hoàn thành.

---

## 1. Mục tiêu
Đưa toàn bộ kiến thức chi tiết từ **92 file PDF gốc** (2.019 trang/slide trong `d:\devops\`) vào thẳng từng trang bài học trên web (`DevOps 70 Ngày`), đầy đủ văn bản, bảng tham chiếu, lệnh/code, sơ đồ/hình ảnh WebP, để người học **không cần mở PDF song song với web**.

---

## 2. Quyết định đã chốt
- **Nơi lưu nội dung lý thuyết chi tiết:** Tách file riêng tại `Study System/content/days/day-XX-theory.md`.
  - `ContentSeeder.java` ưu tiên đọc `day-XX-theory.md` nếu file tồn tại; nếu không thì fallback về `theoryMd` trong `day-XX.json`.
  - **Không đổi schema DB**, không tạo Flyway migration.
  - Các trường khác (`objectives`, `prerequisites`, `walkthroughMd`, `lab`, `exercises`, `mindsetItems`, `quizQuestions`, `flashcards`, `interviewQuestions`, `summaryMd`, `nextDayNoteMd`, `resources`) giữ nguyên trong `day-XX.json`.
- **Nơi lưu hình ảnh:** Trích từ PDF, nén định dạng **WebP** (tối ưu dung lượng), đặt tên rõ nghĩa tại `Study System/frontend/public/images/days/day-XX/<ten-anh>.webp`, chèn bằng Markdown kèm alt text tiếng Việt.
- **Mẫu chuẩn:** **`content/days/day-03-theory.md`** (đã duyệt).
  - Cấu trúc bắt buộc mỗi ngày:
    1. **Bảng nguồn tài liệu** (mục kiến thức → PDF nguồn chính → trang/slide → tài liệu trùng & lý do chọn; ghi rõ trang trắng đã bỏ qua).
    2. **Mục tiêu buổi học** (3–5 gạch đầu dòng).
    3. **Nội dung đánh số chi tiết** (`## 1.`, `### 1.1.`...) theo đúng thứ tự và mức độ chi tiết của PDF.
    4. **Code block** có gắn ngôn ngữ (`bash`, `yaml`, `text`, `mermaid`...), giữ nguyên 100% lệnh/đường dẫn/phiên bản gốc + output mẫu nếu PDF có.
    5. **Bảng Markdown** cho bảng so sánh/tham chiếu (không biến thành đoạn văn).
    6. **Hình/sơ đồ**: WebP nén nhẹ đúng vị trí (hoặc Mermaid cho sơ đồ đơn giản).
    7. **Ghi chú trung thực**: chỗ chưa chắc ghi **`CẦN KIỂM TRA`**; phần bổ sung ngoài PDF tách khối riêng **`Bổ sung (ngoài tài liệu gốc)`**.
    8. **Tóm tắt nhanh & Checklist tự đánh giá** (`- [ ]`).
- **Quy tắc ôn tập:** Với ngày ôn tập (như Ngày 7, 14, 21...), chỉ tổng hợp lại từ các ngày trước, không bịa nội dung mới.
- **Hạ tầng Production:** Backend trên Render free (512MB RAM, `JAVA_TOOL_OPTIONS=-Xmx350m -XX:+UseSerialGC -XX:TieredStopAtLevel=1`, `lazy-initialization=true`, Actuator `/actuator/health` không đánh thức Neon), DB trên Neon (host `-pooler`), Frontend trên Vercel (`https://study-system-devops.vercel.app`).
- **Bảng đối chiếu slide:** Lưu riêng tại `Study System/content/coverage/*.md` (không render trên web): `docker-slide-map.md`, `jenkins-slide-map.md`, v.v.
- **Không tự chạy reseed lên Neon/production** — chỉ test ở local.

---

## 3. Đã xong
- **Backend cold start & Neon/Actuator:** commit `293d0f3`.
- **Frontend Mobile Drawer, Accordion & Scroll UX (`<= 768px`):** commit `6acc3b7`.
- **Hạ tầng render nội dung chi tiết & TOC:**
  - `ContentSeeder.java` đọc `day-XX-theory.md`.
  - `MarkdownView.jsx` (heading IDs, `.table-scroll` cuộn ngang, `.md-img` responsive, Copy code).
  - `DayPage.jsx` (Mục lục TOC tự động từ `##`/`###`, thu gọn được trên mobile).
  - `styles.css` (CSS cho TOC, bảng cuộn ngang, ảnh responsive, `scroll-margin-top: 64px`).
- **M01 — DevOps Fundamentals & Lab Setup:**
  - Ngày 1 (`day-01-theory.md` + 7 ảnh WebP, 214,8 KB) — đã duyệt & chỉnh sửa CAMS, Package Management, ghi chú bổ sung Walkthrough, click-to-zoom lightbox.
  - Ngày 2 (`day-02-theory.md` + 3 ảnh WebP, 60,3 KB) — chờ người dùng xem trước khi sang M02.
- **Lightbox ảnh trong `MarkdownView.jsx`:** Bấm vào ảnh bất kỳ để phóng to toàn màn hình (cuộn xem rõ ảnh nhiều chữ trên mobile 390px, đóng bằng nút X / overlay / `Escape`, không cài thư viện mới).
- **M02 — Linux Server Administration & Shell Scripting (HOÀN THÀNH Ngày 3–10):**
  - Ngày 3 (mẫu chuẩn): `content/days/day-03-theory.md` + 3 ảnh WebP tại `frontend/public/images/days/day-03/` (64,2 KB).
  - Ngày 4: `day-04-theory.md` (Editors `vi`/`nano`/`emacs`, file ops, `tar`/`gzip`, `find`/`locate`).
  - Ngày 5: `day-05-theory.md` (I/O redirection, pipes, `grep`/`cut`/`sed`/`awk`/`diff`, `alias`).
  - Ngày 6: `day-06-theory.md` + 2 ảnh WebP tại `frontend/public/images/days/day-06/` (70,7 KB) (Permissions `rwx`/`chmod`/`chown`/`chgrp`, `umask`, special modes).
  - Ngày 7: `day-07-theory.md` (Ôn tập Tuần 1 — tổng hợp Ngày 1–6, không thêm kiến thức mới).
  - Ngày 8: `day-08-theory.md` (`rpm`/`yum` vs `dpkg`/`apt`/`apt-get`/`snap`, kiểm tra đĩa/RAM, tổng quan LVM).
  - Ngày 9: `day-09-theory.md` (Process, `systemd`/`systemctl`, `cron`, Linux Networking, `scp`/`sftp`).
- **M03 — Vagrant (HOÀN THÀNH Ngày 11–12):** commit `8cdeb77`
  - Ngày 11: `day-11-theory.md` + 1 ảnh WebP (`vagrant-synced-folder.webp`, 40,6 KB).
  - Ngày 12: `day-12-theory.md` + 1 ảnh WebP (`vagrant-multi-vm.webp`, 37,7 KB). Phát hiện & ghi chú `CẦN KIỂM TRA` lỗi trùng IP `192.168.56.41` trong `8.MultiVM.zip`.
- **M04 — Git & GitLab (HOÀN THÀNH Ngày 13–15):** commit `8c3dd0d` + inline source-error callouts `92f4162`.
  - Ngày 13: `day-13-theory.md` + 2 ảnh WebP (`git-local-remote.webp` 60,0 KB, `git-basics-cheatsheet.webp` 53,8 KB).
  - Ngày 14: `day-14-theory.md` (Ôn tập Tuần 2 — tổng hợp từ Ngày 8–13 & 15, không thêm kiến thức mới).
  - Ngày 15: `day-15-theory.md` (Tags, rebase, revert, gc, Remote/MR, Git cho DevOps, cài GitLab CE + SSL).
- **M05 — Ansible (HOÀN THÀNH Ngày 16–21):** commit `fa9f1cb`
  - `day-16-theory.md` (Agentless, `ansible.cfg`, Inventory INI/YAML, Ad-hoc, `ansible-doc`).
  - `day-17-theory.md` (Playbook/Play/Task/Module, `web-server-install.yml` gốc, Ansible 2.9 vs 2.10+ Collections).
  - `day-18-theory.md` (Variables, `{{ }}`, `register`, Facts, `when`, Loops, Handlers).
  - `day-19-theory.md` (Jinja2 `template1.yml/.j2`, filter `filter1.yml`, Vault `create_user_with_vault.yml` gốc + cảnh báo `no_log`).
  - `day-20-theory.md` (Roles, Galaxy, Dynamic Inventory, Terraform + Ansible).
  - `day-21-theory.md` (Ôn tập Tuần 3 — tổng hợp Ngày 16–20, không thêm kiến thức mới).
- **M06 — Python & Automation (HOÀN THÀNH Ngày 22–24):** commit `080808b` + `d32df91`.
  - `day-22-theory.md` (Cú pháp Python, functions, collections `list`/`set`/`dict`, OOP, PEP 8, DRY; cảnh báo `[]` vs `{}` ở Slide 10).
  - `day-23-theory.md` (Modules, packages/`__init__.py`, PyPI/`pip`, REST APIs/`requests`, Boto3, Terraform vs Python).
  - `day-24-theory.md` (7 demo automation AWS/monitoring, error handling & rollback/cleanup; gắn nhãn bổ sung & cảnh báo xóa thật cho Boto3 code trong `day-24.json`).
- **M07 — Databases (HOÀN THÀNH Ngày 25–26):** commit `c9238fd`
  - `day-25-theory.md` (CRUD, Local vs Shared DB, externalize config/credentials, Production DB).
  - `day-26-theory.md` (6 loại DB, ACID, SQL vs NoSQL, Polyglot Persistence).
- **M08 — Docker (HOÀN THÀNH Ngày 27–31):** commit `90b60fa` + `9d384e3` (bổ sung coverage gaps `Docker+for+Beginners` 138 slides).
  - `day-27-theory.md` + 2 ảnh WebP (`docker-architecture-1.webp` 71,8 KB, `docker-architecture-2.webp` 77,0 KB).
  - `day-28-theory.md` (Ôn tập Tuần 4 — tổng hợp Ngày 22–27, không thêm kiến thức mới).
  - `day-29-theory.md` (`Dockerfile`, Image Layers, Build Context, `CMD` vs `ENTRYPOINT`, 9 Docker Best Practices).
  - `day-30-theory.md` (Docker Compose, Networking/DNS `127.0.0.11`, 3 loại Volumes).
  - `day-31-theory.md` (Public vs Private Registry: DockerHub, AWS ECR `523450290`, `registry:2`, Swarm overview).
- **M09 — Build Tools & Nexus (HOÀN THÀNH Ngày 32–35):** commit `b4c2c25`
  - `day-32-theory.md` (Maven vs Gradle, `pom.xml`/`build.gradle`, `java -jar`).
  - `day-33-theory.md` (`npm`/`yarn`/`webpack`, build tools 7 ngôn ngữ, Dockerized artifacts).
  - `day-34-theory.md` (Sonatype Nexus: Hosted/Proxy/Group, user `nexus`, port `8081`, REST API, Component vs Asset, Cleanup Policies).
  - `day-35-theory.md` (Ôn tập Tuần 5 — tổng hợp Ngày 29–34, không thêm kiến thức mới).
- **M10 — Jenkins CI/CD (HOÀN THÀNH Ngày 36–39):** commit `549457f` + `196e8dd` (`content/coverage/jenkins-slide-map.md`, cảnh báo mật khẩu khởi tạo Jenkins).
  - `day-36-theory.md` (Build Automation, Plugins, Admin vs User, 5 thuật ngữ, cài đặt, Build Tools, Docker-in-Jenkins, Freestyle vs Pipeline).
  - `day-37-theory.md` (Pipeline as Code, Declarative vs Scripted, `pipeline`/`agent`/`stages`/`stage`/`steps`, `post`, `tools`, `parameters`, best practices).
  - `day-38-theory.md` (Multibranch Pipeline, Credentials 2 scopes & 6 types, Shared Library, 3 triggers & Webhooks).
  - `day-39-theory.md` (Semantic Versioning `1.1.0-SNAPSHOT`, dynamic version increment, CI/CD end-to-end).
- **M11 — Cloud & AWS (HOÀN THÀNH Ngày 40–43):** commit `a67a526`
  - `day-40-theory.md` (Cloud/IaaS, DigitalOcean best practice, AWS IAM, VPC/Subnet/IGW/NACL vs SG).
  - `day-41-theory.md` (EC2 6 bước launch, Docker deploy, `.pem` `chmod 400`, Jenkins CD SSH Agent).
  - `day-42-theory.md` (Ôn tập Tuần 6 — tổng hợp Ngày 36–41, không thêm kiến thức mới).
  - `day-43-theory.md` (AWS CLI `aws <command> <subcommand>`, Terraform preview).
- **M12 — Kubernetes & EKS (HOÀN THÀNH Ngày 44–49):** commit `cc17d23` + `af102d3` (slide map, Day 37 Jenkinsfile, cleanup & deprecation callouts).
  - `day-44-theory.md` (8 core components, Control Plane & Worker Node, Minikube, `kubectl`, YAML manifest, ports).
  - `day-45-theory.md` (Namespaces, Services `ClusterIP`/Headless/Multi-Port/`NodePort`/`LoadBalancer`, Ingress).
  - `day-46-theory.md` (`PV`/`PVC`/`StorageClass`, `StatefulSet` vs `Deployment`, Helm Charts).
  - `day-47-theory.md` (`imagePullSecrets`, Operators/CRDs, RBAC/`ServiceAccount`, Microservices, Best Practices).
  - `day-48-theory.md` (`ECR`/`ECS`/`Fargate`/`EKS`, các bước tạo EKS, Jenkins CD → EKS, `AWS KMS`).
  - `day-49-theory.md` (Ôn tập Tuần 7 — tổng hợp Ngày 44–48, không thêm kiến thức mới).
- **M13 — Terraform (HOÀN THÀNH Ngày 50–52):** commit `1b8b5f3` (`content/coverage/terraform-prometheus-slide-map.md`)
  - `day-50-theory.md` (Terraform vs Ansible, state, workflow `Write→Plan→Apply`, commands, providers, data sources, variables).
  - `day-51-theory.md` (`user_data` vs Provisioners, Terraform Modules).
  - `day-52-theory.md` (Terraform + EKS, Remote State S3, State & Code Best Practices).
- **M14 — Prometheus & Grafana (HOÀN THÀNH Ngày 53–56):** commit `7d9bd7c` + `fix(m13-m14)` (bổ sung ví dụ HCL/YAML/PromQL/ServiceMonitor hoàn chỉnh kèm nhãn Bổ sung, đọc trực tiếp ảnh `Lesson 9` slides 56–62, kiểm chứng `terraform fmt/validate` + `promtool check config/rules`).
  - `day-53-theory.md` (Architecture, Pull vs Push, Exporters, Pushgateway, Alertmanager, TSDB, PromQL, `prometheus.yml`, Federation; L9 slides 56–58).
  - `day-54-theory.md` (Helm + Prometheus Operator stack, Grafana `Dashboard`/`Row`/`Panel`, Alerting 2 phần; L9 slides 59–60, 62 + `alert_rules.yml`/`alertmanager.yml`).
  - `day-55-theory.md` (`redis-exporter` + `ServiceMonitor`, Node.js Client Library 4 metric types, Best Practices; L9 slide 61 `prom-client` & annotation `prometheus.io/scrape`).
  - `day-56-theory.md` (Ôn tập Tuần 8 — tổng hợp Ngày 50–55, không thêm kiến thức mới).

- **M15 — Mini-Projects Tuần 9 (HOÀN THÀNH Ngày 57–63):** (không có PDF riêng — chỉ tổng hợp liên kết Ngày 1–56 kèm nhãn Bổ sung cho phần khung tự soạn & cảnh báo chi phí cloud)
  - `day-57-theory.md`, `day-58-theory.md`, `day-59-theory.md` (Mini-Project 1: On-Prem Multi-VM, Maven/Nexus/Docker, Jenkins CI/CD).
  - `day-60-theory.md`, `day-61-theory.md`, `day-62-theory.md` (Mini-Project 2: Terraform/AWS/LocalStack, K8s/Helm, Prometheus/Grafana/Boto3).
  - `day-63-theory.md` (Ôn tập Tuần 9 — hệ thống hóa 14 module, ma trận troubleshooting).

- **M16 — Capstone & Thi cuối khóa Tuần 10 (HOÀN THÀNH Ngày 64–70):** (không có PDF riêng — chỉ tổng hợp liên kết Ngày 1–56 kèm nhãn Bổ sung cho khung tự soạn & cảnh báo chi phí/an toàn cloud)
  - `day-64-theory.md` .. `day-69-theory.md` (Capstone 1/6–6/6: Terraform hạ tầng, Ansible/Vault/Git, Docker/Jenkins/ECR, Helm/EKS/RDS/Redis, Prometheus/Grafana/Boto3, Stress/Chaos/Runbook & dọn tài nguyên).
  - `day-70-theory.md` (Thi cuối khóa bấm giờ 45 phút & tổng kết hành trình 70 ngày).

---

## 4. Đang làm
- **70/70 nội dung xong, chờ duyệt thủ công và reseed production.**

---

## 5. Chưa làm (theo thứ tự ưu tiên)
1. Duyệt thủ công nội dung M15–M16 & rà soát các mục `day-XX.json` cũ (mục 8) nếu cần.
2. Triển khai production theo checklist ở mục 9 (chưa reseed lên Neon/production).

---

## 6. Quy tắc chất lượng
- Bám sát PDF gốc, không bịa kiến thức, không rút gọn qua loa.
- Không sửa lệnh, đường dẫn, số phiên bản gốc.
- Chỗ OCR/đọc PDF không chắc ghi **`CẦN KIỂM TRA`**.
- Nội dung ngoài tài liệu gốc ghi rõ **`Bổ sung (ngoài tài liệu gốc)`**.
- Không lấn phạm vi sang ngày khác; bỏ qua trang trắng/trang tiêu đề rỗng.
- Mỗi module 1 commit riêng; chạy build/test (`mvn -q test`, `npm run build`) trước khi commit.
- Giữ nguyên business logic, API, giao diện desktop (ngoài phần render Markdown/TOC), mobile drawer & logic cuộn.

---

## 7. Bẫy đã gặp
- **Repo Git:** Thư mục `d:\devops` không phải git repo; git repo nằm ở **`d:\devops\Study System`**.
- **PowerShell 5.1:** Không dùng `&&` hay `||`; dùng `;` và kiểm tra `$LASTEXITCODE` hoặc `$?`.
- **JDK khi chạy Maven trên host:** Máy có JDK 11 mặc định hoặc nhiều JDK → cần set `$env:JAVA_HOME = "C:\Program Files\Java\jdk-25"` (hoặc JDK 21+) trước khi chạy `mvn`.
- **Testcontainers trên Windows:** Khi chạy `StudyIntegrationTest` (`mvn verify`), thêm `"-Dapi.version=1.44" "-Duser.timezone=UTC"` để tránh lỗi API Docker Desktop và timezone `Asia/Saigon` của Postgres.
- **Trích ảnh PDF bằng Python:** Máy host không có Python chuẩn sẵn → dùng Docker `python:3.11-slim` cài `pymupdf pillow` để trích text & chuyển ảnh sang WebP.
- **File trùng lặp trong tài liệu gốc:** `Working-with-Files (1).pdf`, `Lesson 3/03.VmSetup/*`, `Lesson 7.Git/diagrams.zip`, `diagram.docx`, `color.ppt`, `Git.pdf` p.25–38 (trắng). Không tồn tại `Lesson 8`.
- **Render + Neon:** File `Dockerfile.render` copy cả `content/` vào `/app/content`. Nếu trên Render đặt sai Root Directory hoặc dùng `backend/Dockerfile` thì bảng `days` trên Neon sẽ rỗng (`day 1 not found`).

---

## 8. Rà nội dung JSON cũ (cuối dự án)
Các trường trong `day-XX.json` (`walkthroughMd`, `lab`, `exercises`, `quizQuestions`) được sinh ở giai đoạn trước khi tách `day-XX-theory.md`. Khi hoàn tất toàn bộ 70 ngày sẽ rà soát tổng thể các điểm sau:
- `day-01.json`: Walkthrough DORA metrics & Blameless Postmortem (đã gắn nhãn bổ sung).
- `day-24.json`: Code Boto3 & `paramiko` (đã gắn nhãn bổ sung + cảnh báo `delete_snapshot`).
- Các file `day-XX.json` có mở rộng thêm lệnh/tool ngoài PDF ngắn (ví dụ: `day-10.json` SSH hardening/`set -euo pipefail`, `day-15.json` `stash`/`reset`/`cherry-pick`/`--amend`, `day-23.json` `venv`, `day-29..31.json` ví dụ nâng cao).
- `day-70.json`: đã sửa tiêu đề/mục tiêu `"26 câu"` → **`"30 câu"`**, sửa Q1 `CALMS` → **`CAMS`**, gắn nhãn `"Câu mở rộng (ngoài nội dung Ngày 1-56)"` cho Q15, 16, 17, 19, 23, 26, 29. Đáp án đúng của 30/30 câu đều chính xác về mặt kỹ thuật.
- Đã bật `server.compression` (gzip) cho `application/json` (≥ 1024 bytes) ở cả `application.yml` và `application-prod.yml`; `frontend/nginx.conf` cũng đã bật `gzip on` + `gzip_proxied any`.
- Đã thêm blockquote công cụ mở rộng kèm link tài liệu chính thức ở đầu `day-57-theory.md` & `day-64-theory.md`, và chuẩn hóa cảnh báo chi phí **NAT Gateway / Elastic IP** + thứ tự dọn tài nguyên ở `day-60`, `day-64`, `day-67`, `day-69`.
- Chưa sửa hàng loạt các file JSON này để tránh ảnh hưởng tiến độ học (`order_index` / `ON DELETE CASCADE` khi reseed).

---

## 9. Checklist triển khai Production (thủ công)
- [ ] **1. Sao lưu Neon DB:** tạo snapshot/branch backup trên Neon Console (hoặc `pg_dump`) trước khi đụng dữ liệu production.
- [ ] **2. Push code lên GitHub:** `git push origin main` để kích hoạt deploy tự động trên Render (backend) và Vercel (frontend).
- [ ] **3. Kiểm tra health:** gọi `GET https://<render-url>/actuator/health` → `{"status":"UP"}` và `GET https://<render-url>/api/health` → `totalDays: 70`.
- [ ] **4. Reseed production:** gọi `POST https://<render-url>/api/admin/reseed` (chỉ chạy sau khi đã backup Neon).
- [ ] **5. Kiểm tra thử:** mở 1 số ngày đại diện (Ngày 1, 3, 27, 37, 50, 55, 64, 70) trên web để xác nhận TOC, ảnh WebP, bảng cuộn ngang, Mermaid và code block hiển thị đúng.
- [ ] *(Tùy chọn)* Cài monitor UptimeRobot/Cron-job.org ping `GET /actuator/health` mỗi 10–14 phút để Render Free không ngủ.
