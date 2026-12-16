# Lộ trình học DevOps 70 ngày (`analysis/roadmap.md`)

- **Tổng thời lượng:** 70 ngày (10 tuần), 4–5 giờ/ngày (~270 phút/ngày).
- **Cấu trúc:**
  - **Tuần 1–8 (Ngày 1–56):** 48 ngày học + 8 ngày Ôn tập & Kiểm tra tổng hợp (mỗi Chủ nhật/ngày thứ 7 của tuần).
  - **Tuần 9 (Ngày 57–63):** 2 Mini-project tích hợp liên module + 1 ngày ôn tập hệ thống.
  - **Tuần 10 (Ngày 64–70):** Capstone Project hoàn chỉnh (6 ngày) + Thi cuối khóa có bấm giờ (Ngày 70).

---

## Tổng quan 14 Module (Tuần 1–8: 48 ngày học + 8 ngày ôn)

| Module | Tên Module | Số ngày học | Khoảng ngày | Project cuối Module |
|---|---|---|---|---|
| M01 | DevOps Fundamentals & Lab Environment Setup | 2 | Ngày 1–2 | Thiết lập hoàn chỉnh môi trường Lab đa nền tảng & Checklist công cụ |
| M02 | Linux Server Administration & Shell Scripting | 7 | Ngày 3–6, 8–10 | Triển khai Web Server (CentOS `httpd` + Ubuntu `apache2`/WordPress) bằng Bash Script |
| M03 | Vagrant & Multi-VM Lab Automation | 2 | Ngày 11–12 | Dựng cụm Multi-VM (`control`, `web01`, `web02`, `db01`) tự động qua `Vagrantfile` |
| M04 | Git & Source Version Control | 2 | Ngày 13, 15 | Quy trình Git Flow/Feature Branch, xử lý Merge Conflict & cài đặt GitLab CE |
| M05 | Configuration Management with Ansible | 5 | Ngày 16–20 | Tự động hóa triển khai Node.js App + Nexus + Docker Host bằng Ansible Roles & Vault |
| M06 | Python Programming & Automation | 3 | Ngày 22–24 | Hệ thống Python kiểm tra sức khỏe Website, gửi email cảnh báo & tự phục hồi container |
| M07 | Databases Fundamentals for DevOps | 2 | Ngày 25–26 | Thiết kế cấu hình đa môi trường (`DEV/TEST/PROD`) & lựa chọn Polyglot DB cho ứng dụng |
| M08 | Docker & Containerization | 4 | Ngày 27, 29–31 | Đóng gói ứng dụng Node.js + MongoDB + Mongo Express với Docker Compose & Private Registry |
| M09 | Build Tools & Artifact Repository (Nexus) | 3 | Ngày 32–34 | Build Java (Maven/Gradle) & JS (npm/webpack) và publish artifact lên Nexus |
| M10 | CI/CD with Jenkins | 4 | Ngày 36–39 | Pipeline CI/CD hoàn chỉnh với Shared Library, Dynamic Versioning & Docker Push |
| M11 | Cloud & IaaS Basics + AWS Services | 3 | Ngày 40–41, 43 | Tự động hóa hạ tầng AWS (IAM, VPC, EC2, ECR) bằng AWS CLI & Jenkins Deploy lên EC2 |
| M12 | Kubernetes & K8s on AWS (EKS) | 5 | Ngày 44–48 | Triển khai Microservices lên EKS với Helm/Helmfile, RBAC & Jenkins CD Pipeline |
| M13 | Infrastructure as Code with Terraform | 3 | Ngày 50–52 | Cấp phát AWS VPC + EKS + EC2 bằng Terraform Modules, Remote State S3 & tích hợp Ansible/Jenkins |
| M14 | Monitoring & Observability (Prometheus & Grafana) | 3 | Ngày 53–55 | Triển khai Prometheus Stack + Grafana + Alertmanager giám sát K8s, Redis & Node.js App |

---

## Chi tiết từng ngày (Ngày 1 – Ngày 70)

### TUẦN 1 (Ngày 1–7): Nền tảng DevOps & Linux Core
- **Ngày 1 (M01 - Học):** Văn hóa DevOps, Lịch sử (2007–2009), Traditional Silos vs DevOps, Agile & SRE (`Buoi 01`, `DevOps roadmap.pdf`, `DevOps RoadMap.jpg`, `01 - Intro to DevOps Handout`).
- **Ngày 2 (M01 - Học + Project M01):** Các khái niệm cốt lõi (Build Automation, CI/CD, IaC, CM, Orchestration, Microservices), Ảo hóa & Cài đặt công cụ/VM Lab (`Buoi 02`, `Buoi 03`, `DevOps Essential concepts`, `Devops Online-Class_Minh_buoi02`, `Devops Component.gif`, `PreparingYourComputerforLinuxTraining`, `01_Install/*`, `VmSetup/*`, `Prereqs_doc`, `UbuntuPrereqs`, `0 - Tools Installation`).
- **Ngày 3 (M02 - Học):** Kiến trúc Linux, Kernel vs User Space, Boot Sequence (`systemd`), Cấu trúc thư mục FHS & Điều hướng CLI (`02_Directories/*`, `Linux Directories`, `Study Guide` Ch 1–3, `02 - Linux Handout` s1–31, `LinuxCommands/1`).
- **Ngày 4 (M02 - Học):** Trình soạn thảo văn bản (`vi`/`vim`, `nano`, `emacs`), Thao tác file & Tìm kiếm (`find`, `locate`) (`03_Permission/*` editors/files/find, `LinuxQuickstartV5` mods 2–3, `LinuxCommands/2,3`).
- **Ngày 5 (M02 - Học):** I/O Redirection, Pipes, Filters (`grep`, `cut`, `awk`, `sed`, `diff`, `sort`, `tar`/`gzip`) & Aliases (`04_cp_remove/*`, `Study Guide` Ch 4, `LinuxCommands/4,5,12`).
- **Ngày 6 (M02 - Học):** Quản lý Users, Groups, Permissions (`chmod`, `chown`, `umask`) & `sudo` (`File-and-Directory-Permissions-Explained`, `Study Guide` Ch 5, `LinuxQuickstartV5` mods 5–7, `LinuxCommands/6,7,8`).
- **Ngày 7 (Ôn tập Tuần 1):** Ôn tập & Kiểm tra tổng hợp Tuần 1 + Bộ bài tập tổng hợp Tuần 1 (8–10 bài).

### TUẦN 2 (Ngày 8–14): Linux Nâng cao, Vagrant & Git Cơ bản
- **Ngày 8 (M02 - Học):** Quản lý gói phần mềm (`rpm`/`yum`/`dnf` vs `dpkg`/`apt`/`snap`), Phần cứng & Lưu trữ (MBR/GPT, `ext4`, `/etc/fstab`, NFS, **LVM**) (`Study Guide` Ch 4 & 8, `LinuxQuickstartV5` mod 8, `LinuxCommands/9,13`).
- **Ngày 9 (M02 - Học):** Quản lý Tiến trình, `systemd` Services, `journalctl`, Cron & Mạng Linux (`ip`, `ss`, `dig`, DNS, Firewall) (`Study Guide` Ch 6, 7, 9, `02 - Linux Handout` s89–100, `Linux Command`, `LinuxCommands/10,11`).
- **Ngày 10 (M02 - Học + Project M02):** Shell Scripting (Bash), Biến môi trường, SSH Security & **Project cuối Module 2** (CentOS `httpd` + Ubuntu `apache2`/WordPress) (`02 - Linux Handout` s73–109, `LinuxSlides` s12).
- **Ngày 11 (M03 - Học):** Vagrant Core, Boxes, `Vagrantfile`, Synced Folders & Port/Private/Public Networking (`Lesson 4/Vagrant.pdf` s1–26, `VmSetup/Vagrant.pdf`).
- **Ngày 12 (M03 - Học + Project M03):** Multi-VM Topologies, Provisioning (Shell/Ansible) & **Project cuối Module 3** (`Lesson 4/Vagrant.pdf` s27–47, `Lesson 5/code/*.zip`, `Vagrantfile*`).
- **Ngày 13 (M04 - Học):** Version Control, Cấu trúc `.git/`, Workflow (`init`, `clone`, `add`, `commit`, `status`, `.gitignore`, `diff`, `log`) (`Git.pdf` s1–13, `Introduction_Source_Version_Control` s1–16, `03 - Git Handout` s1–10).
- **Ngày 14 (Ôn tập Tuần 2):** Ôn tập & Kiểm tra tổng hợp Tuần 2 + Bộ bài tập tổng hợp Tuần 2.

### TUẦN 3 (Ngày 15–21): Git Nâng cao & Ansible Core
- **Ngày 15 (M04 - Học + Project M04):** Branching, Merging, Conflicts, Rebase, Cherry-pick, Stash, Reset/Revert, GitLab CE & **Project cuối Module 4** (`Git.pdf` s14–24, `Introduction_Source_Version_Control` s16–30, `8. GitLab-InstallationManual.md`, `03 - Git Checklist`).
- **Ngày 16 (M05 - Học):** Kiến trúc Ansible, `ansible.cfg`, Static Inventory (INI/YAML, groups, ranges) & Ad-Hoc Commands (`Slide 1`, `Slide 2`, `5-Ansible+...pdf`, `ad+hoc.pptx`, `15 -Ansible Handout` p1–13).
- **Ngày 17 (M05 - Học):** Viết Playbook, Biến, Variable Precedence, `register`/`set_fact` & Ansible Vault (`Slide 3` s1–34, `playbooks-ansible/devops/*`, `variables-*`, `variable_precedence/*`).
- **Ngày 18 (M05 - Học):** Loops, Conditionals (`when`, `ansible_facts`), Handlers (`notify`) & Error Recovery Blocks (`block/rescue/always`) (`Slide 3` s35–68, `web-server-install.yml`, `create_user_with_vault.yml`).
- **Ngày 19 (M05 - Học):** Jinja2 Templates, Filters, Lookups (`lookup`/`query`) & Roles, Collections, Galaxy (`Slide 4`, `Slide 5`, `templating-I/II`, `roles_section/*`).
- **Ngày 20 (M05 - Học + Project M05):** Ansible thực tế (Node.js App, Nexus, Docker Host), Dynamic Inventory (`aws_ec2`) & **Project cuối Module 5** (`15 - Ansible Checklist`, `15 -Ansible Handout` p23–33, `Lesson 5/Vagrantfile`).
- **Ngày 21 (Ôn tập Tuần 3):** Ôn tập & Kiểm tra tổng hợp Tuần 3 + Bộ bài tập tổng hợp Tuần 3.

### TUẦN 4 (Ngày 22–28): Python Automation, Databases & Docker Bắt đầu
- **Ngày 22 (M06 - Học):** Python cho DevOps: Cú pháp, Hàm, Conditionals, `try/except`, Loops, List/Set/Dict, OOP & PEP 8 (`13 - Programming Handout` p1–14, `13 - Programming Checklist` Project 1).
- **Ngày 23 (M06 - Học):** Python Modules, `pip`, REST APIs (`requests` + GitLab API) & `boto3` AWS Basics (`13 - Programming Handout` p15–20, `14 - Automation Handout` p1–5, `14 - Automation Checklist` Part 1).
- **Ngày 24 (M06 - Học + Project M06):** `boto3` EKS/Backup/Cleanup/Restore, Website Monitoring (`requests`, `smtplib`, `paramiko`) & **Project cuối Module 6** (`14 - Automation Checklist` Parts 2–3, `14 - Automation Handout` p6–11).
- **Ngày 25 (M07 - Học):** Databases trong Dev/Test/Prod, Externalize Connection Configs & Vận hành Production (Replication, Backup, Performance) (`Bonus - Databases Handout` p1–10).
- **Ngày 26 (M07 - Học + Project M07):** 6 loại Database (Key-Value/Redis, Wide-Column, Document/MongoDB, Relational/SQL/ACID, Graph, Search-Engine), Polyglot Persistence & **Project cuối Module 7** (`Bonus - Databases Handout` p11–20).
- **Ngày 27 (M08 - Học):** Containerization, Docker Architecture, Namespaces/cgroups, Core CLI & Debug (`Mumshad` s1–49, `07 - Docker Handout` s1–18, `diagrams/01..11`).
- **Ngày 28 (Ôn tập Tuần 4):** Ôn tập & Kiểm tra tổng hợp Tuần 4 + Bộ bài tập tổng hợp Tuần 4.

### TUẦN 5 (Ngày 29–35): Docker Nâng cao, Build Tools & Nexus
- **Ngày 29 (M08 - Học):** `Dockerfile`, Image Layers & Caching, `CMD` vs `ENTRYPOINT`, Multi-stage Builds & Security Best Practices (`Mumshad` s50–68, `07 - Docker Handout` s21–23, 31–32, `diagrams/12..19`).
- **Ngày 30 (M08 - Học):** Docker Networking (Bridge/Host/None/User-defined/Embedded DNS), Persistent Volumes & Docker Compose (`Mumshad` s69–90, `07 - Docker Handout` s19–20, 27–30).
- **Ngày 31 (M08 - Học + Project M08):** Private Registries (`registry:2`, Nexus Docker Repo, AWS ECR), Remote Engine, Swarm Intro & **Project cuối Module 8** (`Mumshad` s91–134, `07 - Docker Handout` s24–26, `07 -Docker Checklist`).
- **Ngày 32 (M09 - Học):** Build Tools Java — Maven (`pom.xml`, `target/`) & Gradle (`build.gradle`, `gradlew`, Tasks, Automated Testing) (`04 - Build Tools Handout` s1–14, `DevOps_Introduction_Gradle_Jenkins` s1–15).
- **Ngày 33 (M09 - Học):** Package Managers JS (`npm`, `yarn`, `webpack`), Công cụ đa ngôn ngữ & Dockerized Artifacts (`04 - Build Tools Handout` s15–31, `04 - Build Tools Checklist`).
- **Ngày 34 (M09 - Học + Project M09):** Sonatype Nexus Repository Manager (Setup, Hosted/Proxy/Group, Publish Maven/Gradle, Blob Store, REST API, Cleanup) & **Project cuối Module 9** (`06 - Nexus Handout`, `06 - Nexus Checklist`).
- **Ngày 35 (Ôn tập Tuần 5):** Ôn tập & Kiểm tra tổng hợp Tuần 5 + Bộ bài tập tổng hợp Tuần 5.

### TUẦN 6 (Ngày 36–42): Jenkins CI/CD & Cloud/AWS Khởi đầu
- **Ngày 36 (M10 - Học):** Jenkins Architecture, Cài đặt (Docker & OS), Build Tools, Docker-in-Jenkins (`docker.sock`, `daemon.json`) & Freestyle Jobs (`08 - Jenkins Handout` s1–16, `08 -Jenkins Checklist` p1–5, `DevOps_Introduction_Gradle_Jenkins` s16–24).
- **Ngày 37 (M10 - Học):** Pipeline as Code (`Jenkinsfile` Declarative vs Scripted, `stages`, `steps`, `post`, `when`, `environment`, `tools`, `parameters`, `input`) (`08 - Jenkins Handout` s17–25, `DevOps_Introduction_Gradle_Jenkins` s28–35).
- **Ngày 38 (M10 - Học):** Multibranch Pipelines, Credentials (System/Global), Shared Libraries (Groovy) & Git Webhooks (`08 - Jenkins Handout` s23, 26–34, `DevOps_Introduction_Gradle_Jenkins` s25–27).
- **Ngày 39 (M10 - Học + Project M10):** Dynamic Versioning (Maven/npm), Git Commit-back, Complete Docker CI/CD Pipeline & **Project cuối Module 10** (`08 - Jenkins Handout` s36–43, `08 -Jenkins Checklist` p6–9, `DevOps_Introduction_Gradle_Jenkins` s36–47).
- **Ngày 40 (M11 - Học):** Cloud & IaaS Basics (DigitalOcean Droplet, Firewall, Deploy `.jar`, Least-Privilege Users) & AWS IAM, VPC, Subnets, CIDR, NACL, SG (`05 - Cloud & IaaS Basics`, `09 - AWS Handout` p1–16).
- **Ngày 41 (M11 - Học):** EC2 Compute & Jenkins CI/CD Deployment lên EC2 (SSH Agent, Docker Compose, ECR, Versioning) (`09 - AWS Handout` p17–21, `09 -AWS Checklist` Demos 4–7).
- **Ngày 42 (Ôn tập Tuần 6):** Ôn tập & Kiểm tra tổng hợp Tuần 6 + Bộ bài tập tổng hợp Tuần 6.

### TUẦN 7 (Ngày 43–49): AWS CLI & Kubernetes Core + EKS
- **Ngày 43 (M11 - Học + Project M11):** AWS CLI (`ec2`, `iam`), Query/Filter, Best Practices & **Project cuối Module 11** (`09 - AWS Handout` p22–27, `09 -AWS Checklist` p8–11).
- **Ngày 44 (M12 - Học):** Kubernetes Architecture (Control Plane & Worker Nodes), Core Objects (Pod, Service, Deployment) & Minikube/`kubectl` (`10 - Kubernetes Handout` p1–26, `DevOps_Introduction_Gradle_Jenkins` s48–53).
- **Ngày 45 (M12 - Học):** Namespaces, Services (`ClusterIP`/`NodePort`/`LoadBalancer`/`Headless`), Ingress, ConfigMap & Secret (`10 - Kubernetes Handout` p27–41).
- **Ngày 46 (M12 - Học):** Persistent Storage (PV, PVC, StorageClass), StatefulSets, Helm Charts & Helmfile (`10 - Kubernetes Handout` p42–60, `10 - Kubernetes Checklist`).
- **Ngày 47 (M12 - Học):** Private Registries (`imagePullSecrets`), Operators, RBAC, Microservices & Production/Security Best Practices (`10 - Kubernetes Handout` p61–84, `10 - Kubernetes Checklist`).
- **Ngày 48 (M12 - Học + Project M12):** AWS Container Services (ECS, Fargate, ECR, EKS với Nodegroup/Fargate/`eksctl`), Jenkins CD deploy lên EKS & **Project cuối Module 12** (`11 - K8s on AWS Handout`, `11 - K8s on AWS Checklist`, `DevOps_Introduction_Gradle_Jenkins` s54–55).
- **Ngày 49 (Ôn tập Tuần 7):** Ôn tập & Kiểm tra tổng hợp Tuần 7 + Bộ bài tập tổng hợp Tuần 7.

### TUẦN 8 (Ngày 50–56): Terraform IaC & Prometheus Monitoring
- **Ngày 50 (M13 - Học):** Terraform Core, State (`terraform.tfstate`), Workflow (`plan`/`apply`/`destroy`/`refresh`), Providers, Resources vs Data Sources & Variables (`12 - Terraform Handout` p1–14, `12 - Terraform Checklist` p1–6).
- **Ngày 51 (M13 - Học):** Tự động hóa hạ tầng AWS (VPC, Subnet, Route Table, SG, EC2), `user_data` vs Provisioners & Terraform Modules (`12 - Terraform Handout` p15–20, `12 - Terraform Checklist` p7–9).
- **Ngày 52 (M13 - Học + Project M13):** Terraform + EKS, Jenkins + Terraform CI/CD, Ansible + Terraform (`null_resource`), Remote State (S3) & **Project cuối Module 13** (`12 - Terraform Handout` p21–26, `12 - Terraform Checklist` p10–12, `15 - Ansible Checklist` 9/12).
- **Ngày 53 (M14 - Học):** Monitoring Fundamentals, Prometheus Architecture (Pull vs Push, Targets, Exporters, Pushgateway, PromQL, Federation) (`16 - Prometheus Handout` p1–18, `DevOps_Introduction_Gradle_Jenkins` s56–58).
- **Ngày 54 (M14 - Học):** Triển khai Prometheus Stack trên K8s (Helm + Prometheus Operator), Grafana Dashboards & Alerting (`PrometheusRule`, `AlertmanagerConfig`) (`16 - Prometheus Handout` p19–26, `16 - Prometheus Checklist`, `DevOps_Introduction_Gradle_Jenkins` s59–62).
- **Ngày 55 (M14 - Học + Project M14):** Giám sát Redis (`redis-exporter`), Instrumentation ứng dụng Node.js (`prom-client`, `ServiceMonitor`) & **Project cuối Module 14** (`16 - Prometheus Handout` p27–31, `16 - Prometheus Checklist` p7–9).
- **Ngày 56 (Ôn tập Tuần 8):** Ôn tập & Kiểm tra tổng hợp Tuần 8 + Bộ bài tập tổng hợp Tuần 8.

### TUẦN 9 (Ngày 57–63): Hai Mini-Project Tích hợp Liên Module
- **Ngày 57–59 (Mini-Project 1):** *On-Prem / Multi-VM CI/CD & Artifact Platform* — Tích hợp **Vagrant + Linux + Git/GitLab + Ansible + Maven/Gradle + Nexus + Docker + Jenkins** (dựng hạ tầng Multi-VM bằng Vagrant, cấu hình server & Nexus bằng Ansible, build & push artifact/Docker image qua Jenkins Pipeline).
- **Ngày 60–62 (Mini-Project 2):** *Cloud-Native Microservices, IaC & Observability* — Tích hợp **Terraform + AWS (VPC/EKS/ECR) + Kubernetes (Helm/Helmfile/RBAC) + Prometheus/Grafana + Python/Boto3** (cấp phát EKS bằng Terraform, triển khai microservices bằng Helmfile, giám sát & cảnh báo bằng Prometheus/Alertmanager, viết script Python tự động snapshot/health-check).
- **Ngày 63 (Ôn tập Tuần 9):** Hệ thống hóa toàn bộ kiến thức 14 Module, Troubleshooting tổng hợp & Chuẩn bị cho Capstone.

### TUẦN 10 (Ngày 64–70): Capstone Project & Thi cuối khóa
- **Ngày 64–69 (Capstone Project — 6 ngày):** *End-to-End Production DevOps Platform*:
  - **Ngày 64:** Thiết kế kiến trúc & Cấp phát hạ tầng AWS (VPC, Subnets, EKS, EC2 Jenkins/Ansible Node, S3 Remote State) bằng **Terraform**.
  - **Ngày 65:** Cấu hình tự động hóa server phụ trợ (Nexus / Bastion / Docker) bằng **Ansible Roles & Vault** + **Git/GitLab** workflow.
  - **Ngày 66:** Xây dựng **Docker** multi-stage & **Jenkins** Shared Library + Multibranch Pipeline (test, dynamic versioning, push ECR/Nexus).
  - **Ngày 67:** Triển khai ứng dụng Microservices + Database lên **Kubernetes (EKS)** bằng **Helm/Helmfile**, cấu hình Ingress, PV/PVC, Probes & RBAC.
  - **Ngày 68:** Thiết lập **Prometheus, Grafana, Alertmanager** (`ServiceMonitor`, `PrometheusRule`) + script **Python/Boto3** tự động backup & cảnh báo.
  - **Ngày 69:** Nghiệm thu, Stress test / Chaos simulation, viết Runbook & trình bày kiến trúc Capstone (kèm kiến trúc mẫu & rubric chấm điểm).
- **Ngày 70 (Thi cuối khóa có bấm giờ):** Bài thi tổng hợp cuối khóa (trắc nghiệm tổng hợp + tình huống thực hành + debug + mindset) có bấm giờ & Tổng kết khóa học.
