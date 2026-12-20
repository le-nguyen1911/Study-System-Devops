## Bảng nguồn tài liệu cho Ngày 2

Ngày 2 tổng hợp kiến thức từ **8 file PDF** chính trong bộ tài liệu gốc (bỏ qua trang bìa/trang trống/mục lục không chứa nội dung ở `Buoi 02` p.1–2; `Buoi 03` p.1–2; `VirtualBox_Troubleshooting_Tips.pdf` p.5; `linux-distros.pdf` p.7, 10–11 chỉ có hình trang trí hoặc chữ lặp):

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Tài liệu trùng lặp & Lý do chọn nguồn chính |
|---|---|---|---|
| **1. Build Automation, CI, CD (Delivery vs Deployment)** | `Lesson 2. Do Lab Everything/Buoi 02_Lesson 1. DevOps Fundamentals_DevOps_Build_Automation.pdf` | Slides 3–17 | `Devops Online-Class_Minh_buoi02.pdf` (p.17–21) có sơ đồ minh họa ngắn gọn; chọn `Buoi 02` làm nguồn chính vì giải thích đầy đủ *là gì, trông thế nào, tại sao cần*, kết hợp ảnh sơ đồ `cd-vs-continuous-deployment.webp` từ `Minh_buoi02` p.21. |
| **2. IaC, Configuration Management, Orchestration, Monitoring, Microservices** | `Buoi 02_Lesson 1. DevOps Fundamentals_DevOps_Build_Automation.pdf` | Slides 18–37 | `Devops Online-Class_Minh_buoi02.pdf` (p.22–27) có nhắc lại ngắn gọn; giữ `Buoi 02` làm nguồn chính vì có ví dụ thực tế (upgrade package, auto-scale khi tải tăng, postmortem SQL query chậm) và sơ đồ `Monolith vs Microservices`. |
| **3. Bản đồ hệ sinh thái công cụ DevOps** | `Lesson 2. Do Lab Everything/Buoi 03_Lesson 2. Do Lab Everything _DevOps_Introduction_Tools.pdf` | Slides 3–25 | Trùng danh sách ngắn ở Ngày 1; `Buoi 03` đi sâu vào đặc điểm từng công cụ (`Jenkins`, `TravisCI`, `Bamboo`, `Azure Pipeline`, `Ansible`, `Puppet`, `Chef`, `Salt`, `Sensu`, `NewRelic`, `Elastic Stack`, `Docker Swarm`, `Kubernetes`, `Zookeeper`, `Terraform`). |
| **4. Ảo hóa (Virtualization) & Hypervisor Type 1 / Type 2** | `Lesson 2. Do Lab Everything/VmSetup/Virtualization.pdf` | Slides 3–6 | Bản sao trong `Lesson 3/03.VmSetup/Virtualization.pdf` trùng 100%, bỏ qua để không lặp. |
| **5. Các dòng Linux Distribution & Chuẩn bị cài Linux** | `Lesson 2. Do Lab Everything/Linux_Training/01_Install/linux-distros.pdf` & `t1qe564vr1vm-PreparingYourComputerforLinuxTraining.pdf` | `linux-distros` p.2–15; `Preparing...` 16 trang | `linux-distros.pdf` giải thích ngắn gọn RHEL vs Ubuntu vs AlmaLinux; `Preparing...` bổ sung các phương pháp cài Linux (Live Media, VM, Native Install, Cloud VM). |
| **6. Danh sách cài đặt bộ công cụ Lab DevOps** | `NEW handouts + checklists/0 - Tools Installation.pdf` | Toàn bộ (Trang 1–5) | Giữ nguyên 100% link chính thức và mốc thời gian cần dùng từng công cụ (Homebrew/Chocolatey, IntelliJ/VS Code, Git CLI, OpenJDK, Maven/Gradle/Node, Docker, AWS CLI/eksctl, Minikube/kubectl, Terraform, Python, Ansible). |
| **7. Tiền điều kiện Windows & Troubleshooting VirtualBox** | `Lesson 2/.../VmSetup/VMPrerequisite.pdf` & `.../01_Install/VirtualBox_Troubleshooting_Tips.pdf` | `VMPrerequisite` p.1–3; `Troubleshooting` p.1–4 | Giữ nguyên toàn bộ mã lỗi (`rc=-19008`, `E_FAIL (0x80004005)`, `VERR_OPEN_FAILED`, `VBoxDrvStub`, `i686`, `pae`) và đường dẫn `VBox.log`. |

> **Tham chiếu thêm (không chép lại toàn bộ vào Ngày 2):** `DevOps Essential concepts.pdf` (15 trang, ~70+ thuật ngữ) đóng vai trò từ điển tham chiếu xuyên suốt khóa học.

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích và phân biệt rõ ràng: **Build Automation**, **Continuous Integration (CI)**, **Continuous Delivery vs Continuous Deployment (CD)**, **IaC**, **Configuration Management (CM)**, **Orchestration**, **Monitoring** và **Microservices vs Monolith**.
- Phân loại được các công cụ DevOps phổ biến theo đúng 6 nhóm trong `Buoi 03` (`Build`, `CI`, `CM`, `Virtualization/Container`, `Monitoring`, `Orchestration`).
- Phân biệt được **Hypervisor Type 1 (Bare Metal)** vs **Type 2 (Hosted)**, khái niệm `Host OS / Guest OS / VM / Snapshot`, và các dòng **Linux Distribution** (`RHEL`/`AlmaLinux`, `Ubuntu`/`Debian`, `SUSE`).
- Lập danh sách cài đặt đầy đủ bộ công cụ Lab từ `0 - Tools Installation.pdf` và biết cách xử lý các lỗi **VirtualBox / Hyper-V / VT-x** kinh điển trên Windows, macOS và Linux.

---

## 1. Các trụ cột tự động hóa của DevOps

Theo `Buoi 02_Lesson 1. DevOps Fundamentals_DevOps_Build_Automation.pdf` (Slides 3–37):

```mermaid
flowchart LR
  Build["Build Automation<br/>(CLI, độc lập IDE)"] --> CI["CI<br/>(Merge thường xuyên + Auto Test)"]
  CI --> CD["CD<br/>(Delivery / Deployment)"]
  CD --> IaC["IaC & CM<br/>(Chống Configuration Drift)"]
  IaC --> Orch["Orchestration<br/>(Auto-scale & Self-healing)"]
  Orch --> Mon["Monitoring<br/>(Real-time notify & Postmortem)"]
```

### 1.1. Build Automation (Slides 3–6)
- **Định nghĩa:** Tự động hóa quá trình chuẩn bị code sẵn sàng triển khai lên môi trường live: biên dịch (*compile*), kiểm tra cú pháp (*lint*), nén (*minify*), chuyển đổi (*transform*), chạy *unit test*…
- **Nguyên tắc quan trọng (Slide 4):** Thường chạy qua **command-line tool (CLI)** với file cấu hình/script nằm chung trong source code, và **phải độc lập với IDE** (dù build được trong IDE thì ngoài IDE vẫn phải chạy giống hệt).
- **5 lợi ích cốt lõi:**
  1. **FAST** — nhanh hơn làm thủ công.
  2. **CONSISTENT** — mỗi lần build đều giống hệt nhau.
  3. **REPEATABLE** — lặp lại nhiều lần cùng 1 kết quả, phiên bản code cũ nào cũng chuyển thành bản deploy được.
  4. **PORTABLE** — chạy giống nhau trên máy mọi thành viên và trên build server chung.
  5. **RELIABLE** — ít sự cố do bản build lỗi.

### 1.2. Continuous Integration — CI (Slides 7–10)
- **Định nghĩa:** Thực hành merge code thay đổi thường xuyên trong ngày vào nhánh chung (thay vì làm tách biệt hàng tuần rồi mới merge một lần lớn ở cuối), kèm chạy **automated tests** tự động để phát hiện lỗi sớm.
- **Cách hoạt động với CI server:** Dev commit code → CI server phát hiện → tự động build + chạy test → nếu lỗi thì **báo ngay lập tức**. Ai làm *"break the build"* có trách nhiệm sửa ngay hoặc rollback để không chặn người khác.
- **5 lý do dùng CI:** Phát hiện bug sớm (*early detection*), xóa bỏ cảnh cuống cuồng merge trước release, hỗ trợ phát hành thường xuyên, tạo điều kiện kiểm thử liên tục (*continuous testing*), khuyến khích viết code đơn giản/module hóa.

### 1.3. Continuous Delivery vs Continuous Deployment — CD (Slides 11–17)

![So sánh quy trình Continuous Delivery có bước phê duyệt thủ công lên Production và Continuous Deployment tự động hoàn toàn](/images/days/day-02/cd-vs-continuous-deployment.webp)

| Tiêu chí | Continuous Delivery | Continuous Deployment |
|---|---|---|
| **Bản chất** | Duy trì code **luôn ở trạng thái sẵn sàng deploy** (*deployable state*) | Thực sự **đẩy tự động các thay đổi nhỏ lên production** nhiều lần trong ngày |
| **Bước lên Production** | Có thể có bước phê duyệt thủ công (*manual approval*) | Tự động hoàn toàn sau khi vượt qua các bước test |
| **Rủi ro & Rollback** | Deploy đều đặn nên dễ phát hiện lỗi quy trình; rollback tự động nhanh | Thay đổi mỗi lần rất nhỏ nên **ít rủi ro hơn**, triển khai trở thành việc thường ngày (*fearless deployments*) |

- **5 lợi ích chung:** Fast time-to-market, ít lỗi do quy trình deploy, rủi ro thấp hơn (*lower risk*), rollback tin cậy (*reliable rollbacks*), triển khai không còn đáng sợ (*fearless deployments*).

### 1.4. Infrastructure as Code — IaC (Slides 18–23)
- **Định nghĩa:** Quản lý và cấp phát hạ tầng (`servers`, `instances`, `environments`, `containers`…) thông qua **code và tự động hóa**, thay vì SSH vào từng host rồi gõ lệnh thủ công.
- **Quy trình:** Sửa code/config → **commit vào source control** → công cụ automation áp dụng thay đổi (cả tạo mới lẫn cập nhật tài nguyên đang chạy).
- **5 lợi ích:** **Consistency** (nhất quán), **Reusability** (tái sử dụng trên nhiều host), **Scalability** (dựng instance mới giống hệt trong vài phút/giây), **Self-documenting** (lịch sử cấu hình nằm ngay trong Git), **Simplify complexity** (dựng cụm nhiều server phụ thuộc nhau theo yêu cầu).

### 1.5. Configuration Management — CM (Slides 24–26)
- **Định nghĩa:** Duy trì và thay đổi trạng thái hạ tầng một cách nhất quán, dễ bảo trì và ổn định.
- **Vấn đề giải quyết — Configuration Drift:** Những thay đổi nhỏ tích tụ theo thời gian khiến các server khác nhau dần và khó quản lý. Ví dụ trong tài liệu: nâng cấp 1 package bằng tay trên nhiều server dễ bỏ sót máy hoặc lệch phiên bản gây downtime.
- **Tư tưởng cốt lõi:** Quản lý cấu hình **bên ngoài bản thân server**.
- **4 lợi ích:** Save time, Insight (nắm trạng thái toàn hạ tầng), Maintainability, Less configuration drift.

### 1.6. Orchestration (Slides 27–30)
- **Định nghĩa:** Tự động hóa các quy trình và luồng công việc phức tạp (như cấp phát tài nguyên). Tài liệu ví von như **nhạc trưởng chỉ huy dàn nhạc**: chỉ cần ra tín hiệu việc cần làm, các "nhạc công" (automation) tự phối hợp thực hiện.
- **Ví dụ thực tế:**
  - *Theo yêu cầu:* Chiến dịch marketing sắp tăng tải → yêu cầu thêm 5 node mới, vài phút sau cả 5 node sẵn sàng.
  - *Tự động (auto-scale):* Monitoring thấy tải tăng → Orchestration tự bật thêm tài nguyên → tải giảm tự thu hồi lại (*"while the engineer is getting coffee"*).
- **5 lợi ích:** Scalability, Stability (tự xử lý lỗi trước khi người dùng thấy), Save time, Self-service, Granular insight về mức dùng tài nguyên.

### 1.7. Monitoring (Slides 31–34)
- **Định nghĩa:** Thu thập và trình bày dữ liệu về hiệu năng & độ ổn định của dịch vụ và hạ tầng dưới dạng biểu đồ, đồ thị và cảnh báo thời gian thực.
- **Dữ liệu thu thập:** Memory, CPU, Disk I/O, Network traffic, Application log.
- **2 kịch bản điển hình:**
  1. **Real-time notifications:** Thời gian phản hồi website chậm dần → monitoring báo ngay → admin can thiệp **trước khi xảy ra downtime**.
  2. **Postmortem analysis:** Đêm qua production lỗi nhưng sáng đã bình thường → nhờ dữ liệu thu thập sẵn, Dev & Ops tìm ra nguyên nhân gốc (ví dụ: *một câu SQL query chậm*).
- **4 lợi ích:** Fast recovery, Better root cause analysis, Visibility across teams, Automated response (kết hợp với orchestration).

### 1.8. Microservices vs Monolith (Slides 35–37)

![So sánh kiến trúc Monolith nguyên khối và kiến trúc Microservices tách thành các dịch vụ nhỏ độc lập](/images/days/day-02/monolith-vs-microservices.webp)

- **Monolith:** Toàn bộ tính năng nằm chung trong 1 ứng dụng lớn; khi phình to sẽ gắn chặt (*tightly coupled*), khó sửa mà không làm hỏng phần khác.
- **Microservices:** Tách ứng dụng thành các dịch vụ **nhỏ** và **liên kết lỏng (*loosely coupled*)**, giao tiếp qua các **API ổn định, rõ ràng**.
- **3 lợi ích:** **Modularity**, **Technological flexibility** (mỗi service chọn ngôn ngữ/công nghệ phù hợp nhất), **Optimized scalability** (chỉ scale đúng service chịu tải cao).
- **Lưu ý thực tế (Slide 37):** Microservices **không phải lúc nào cũng tốt nhất** — với ứng dụng nhỏ, đơn giản thì **Monolith dễ quản lý hơn**.

---

## 2. Bản đồ hệ sinh thái công cụ DevOps (`Buoi 03`)

Theo `Buoi 03_Lesson 2. Do Lab Everything _DevOps_Introduction_Tools.pdf` (Slides 3–25), công cụ không phải bản chất DevOps nhưng là phương tiện để đạt *tốc độ cao đi kèm ổn định*.

### 2.1. Build Automation & Continuous Integration

| Nhóm | Công cụ | Ghi chú từ tài liệu gốc (`Buoi 03`) |
|---|---|---|
| **Build Automation** | `Ant`, `Maven`, `Gradle` | Dành cho **Java** |
| **Build Automation** | `Make` | Phổ biến trên hệ thống Unix-based |
| **Build Automation** | `npm`, `Grunt`, `Gulp` | Dành cho **JavaScript** |
| **Build Automation** | `Packer` | Build machine images và containers |
| **CI** | `Jenkins` | Open source (fork từ Hudson), rất phổ biến, nền Java servlet |
| **CI** | `TravisCI` | Open source, tích hợp GitHub, chạy build trong VM sạch |
| **CI** | `Bamboo` | Sản phẩm doanh nghiệp của Atlassian, tích hợp sẵn JIRA & Confluence |
| **CI** | `Azure Pipeline` | Dịch vụ CI/CD managed của Azure; hỗ trợ GitHub, Azure Repos Git, Bitbucket; đa ngôn ngữ & deploy đa nền tảng |

### 2.2. Configuration Management (`Buoi 03` Slides 11–15)

| Công cụ | Phong cách | Kiến trúc | Ngôn ngữ / Đặc điểm |
|---|---|---|---|
| **Ansible** | Declarative | **Agentless** (không cần control server bắt buộc; có Ansible Tower) | **YAML**, chỉ cần **Python và SSH** |
| **Puppet** | Declarative | Control server + **Agent** trên client | Puppet DSL, quản lý state qua UI |
| **Chef** | **Procedural** | Server + **Agent** | Chef DSL |
| **Salt** | Declarative | Master (server) + Minions (agent) — *hỗ trợ cả agentless* | **YAML**, hỗ trợ event-driven automation |

### 2.3. Virtualization, Containerization, Monitoring & Orchestration (`Buoi 03` Slides 16–25)

| Nhóm | Công cụ | Đặc điểm chính trong tài liệu gốc |
|---|---|---|
| **Virtualization** | `VMware ESX/ESXi`, `Microsoft Hyper-V`, `Citrix XenServer` | Hypervisor chạy bare-metal quản lý nhiều máy ảo (VM) |
| **Containerization** | `Docker` | Nhẹ hơn VM (VM chứa cả OS + phần cứng ảo; container chỉ chứa phần tối thiểu để chạy phần mềm) |
| **Monitoring (Infra & APM)** | `Sensu` | Thay thế hiện đại cho Nagios; server/agent đẩy dữ liệu qua AMQP broker |
| **Monitoring (Infra & APM)** | `NewRelic` | SaaS + agent, nhiều metric, hỗ trợ cả APM |
| **Aggregation & Analytics** | `Elastic Stack` | Đổ dữ liệu vào để tổng hợp, trực quan hóa và chẩn đoán sự cố nhanh |
| **Orchestration** | `Docker Swarm` | Gốc Docker (*Docker-native*), điều phối container Docker |
| **Orchestration** | `Kubernetes` | Open source, điều phối ứng dụng container trên nhiều host |
| **Orchestration** | `Zookeeper` | Open source (Apache), có thể phối hợp Kubernetes làm service registry tập trung |
| **Orchestration + IaC** | `Terraform` | Kết hợp orchestration + IaC; phối hợp tốt với Ansible, AWS/Azure/GCP, Kubernetes |

> *Ghi chú nguồn:* Slide 4 của `Buoi 03` giới thiệu thêm **The Periodic Table of DevOps Tools** (`https://xebialabs.com/periodic-table-of-devops-tools`). Slide 12–15 của `Buoi 03` có lỗi copy-paste tiêu đề góc dưới ghi nhầm *"Continuous Integration Tools"* thay vì *"Configuration Management Tools"*.

---

## 3. Ảo hóa (Virtualization) & Các dòng Linux Distribution

### 3.1. Vì sao cần Virtualization & Hypervisor Type 1 vs Type 2
Theo `VmSetup/Virtualization.pdf` (Slides 3–6):
- **Trước khi có ảo hóa:** *One Service – One Server* (cô lập ứng dụng bằng server vật lý riêng) → cấp phát dư thừa (*overprovisioned*), lãng phí tài nguyên, chi phí đầu tư (*CapEx*) và vận hành (*OpEx*) rất lớn.
- **Ảo hóa (Virtualization):** Phân chia tài nguyên phần cứng vật lý thành tài nguyên ảo, cho phép **một máy tính chạy nhiều hệ điều hành cô lập** (mỗi VM có OS riêng).
- **Thuật ngữ chính:** `Host OS` (hệ điều hành máy thật), `Guest OS` (hệ điều hành trong VM), `VM` (máy ảo), `Snapshot` (bản chụp trạng thái VM), `Hypervisor` (tầng quản lý tạo và chạy VM).

```mermaid
flowchart TB
  subgraph T1["Type 1 — Bare Metal (Production)"]
    direction TB
    A1["VM 1 (Guest OS)"] --- H1["Hypervisor (ESXi, Xen, Hyper-V)"]
    A2["VM 2 (Guest OS)"] --- H1
    H1 --- HW1["Phần cứng vật lý (Hardware)"]
  end
  subgraph T2["Type 2 — Hosted (Learn & Test)"]
    direction TB
    B1["VM 1 (Guest OS)"] --- H2["Hypervisor (VirtualBox, VMware)"]
    B2["VM 2 (Guest OS)"] --- H2
    H2 --- OS2["Host OS (Windows / macOS / Linux)"]
    OS2 --- HW2["Phần cứng vật lý (Hardware)"]
  end
```

| Loại | Đặc điểm | Mục đích | Ví dụ trong tài liệu |
|---|---|---|---|
| **Type 1 (Bare Metal)** | Chạy trực tiếp trên phần cứng như Base OS | **Production** | `VMware ESXi`, `Xen Hypervisor` (`Microsoft Hyper-V`, `Citrix XenServer` ở `Buoi 03`) |
| **Type 2 (Hosted)** | Chạy như một phần mềm trên Host OS | **Learn & Test** | `Oracle VirtualBox`, `VMware Server` *(cùng VMware Workstation/Player/Fusion, UTM trên macOS Apple Silicon)* |

### 3.2. Các dòng Linux Distribution (`linux-distros.pdf`)

![Cấu trúc Linux Distribution gồm các ứng dụng người dùng chạy trên Linux Kernel và phần cứng](/images/days/day-02/linux-distro-layers.webp)

- `Linux OS = Linux Distribution (Distro / Flavor) = Linux Kernel + Curated software (Apps)`.
- **Red Hat Enterprise Linux (RHEL):** Phổ biến ở ngân hàng, hàng không, viễn thông, y tế, chính phủ. **AlmaLinux** = RHEL bỏ branding/logos.
- **Ubuntu:** Phổ biến ở startups, SaaS, mạng xã hội, hệ thống Cloud.
- **Các distro khác:** `Linux Mint`, `Manjaro`, `Pop!_OS`, `Fedora`, `Debian`, `openSUSE`, `Arch Linux`, `Slackware`.
- **Tinh thần cốt lõi (Slide 14):** *"Linux is Linux"* — khái niệm cốt lõi giống nhau trên mọi distro, bạn không thể chọn "sai"!

---

## 4. Checklist cài đặt công cụ Lab (`0 - Tools Installation.pdf`)

> **Lưu ý về đường dẫn:** Các URL trong `0 - Tools Installation.pdf` được lấy nguyên gốc từ tài liệu cũ và **có thể đã thay đổi hoặc chuyển hướng theo thời gian**. Không tự ý đoán hay thay bằng link khác chưa kiểm chứng; nếu một link lỗi, hãy tìm trang chủ chính thức tương ứng của công cụ đó.

Theo `NEW handouts + checklists/0 - Tools Installation.pdf` (Trang 2–5), khuyến nghị dùng **package manager** để cài đặt thay vì tải thủ công từng file:

| Công cụ | Vai trò & Link chính thức | Khi nào cần |
|---|---|---|
| **Package Manager** | macOS/Linux: **Homebrew** (`brew.sh`); Windows: **Chocolatey** (`chocolatey.org`); Linux: `apt-get` / `yum` | Ngay từ đầu |
| **Code Editor** | **IntelliJ IDEA** (`jetbrains.com/idea/download/`) hoặc **VS Code** (`code.visualstudio.com/download`) | Build Tools trở đi |
| **Git CLI** | `git-scm.com` (Windows: **Git Bash** tại `gitforwindows.org`) | Version Control (M04) trở đi |
| **Java — OpenJDK** | OpenJDK (macOS/Linux/Windows) | Build Tools (M09) trở đi |
| **Build Tools** | `Maven`, `Gradle`, `Node.js` (kèm `npm`) | Build Tools (M09) trở đi |
| **Docker & Compose** | `docs.docker.com/get-docker/` & `/compose/install/` | Docker (M08) trở đi |
| **AWS CLI / eksctl** | `AWS CLI`, `eksctl`, `aws-iam-authenticator` | Cloud/AWS (M11–M12) |
| **Minikube & kubectl** | `minikube.sigs.k8s.io` & `kubernetes.io/docs/tasks/tools/install-kubectl/` | Kubernetes (M12) |
| **Terraform CLI** | `learn.hashicorp.com/tutorials/terraform/install-cli` | IaC (M13) |
| **Python & PyCharm** | `python.org/downloads/` & `jetbrains.com/pycharm/download/` | Python/Automation (M06) |
| **Ansible** | `docs.ansible.com` | Ansible (M05) |

---

## 5. Tiền điều kiện Windows & Troubleshooting VirtualBox

Theo `VmSetup/VMPrerequisite.pdf` (chỉ dành cho Windows) và `01_Install/VirtualBox_Troubleshooting_Tips.pdf`:

### 5.1. Tiền điều kiện Windows trước khi chạy VirtualBox (`VMPrerequisite.pdf`)
1. **Bật Virtualization trong BIOS:** `VT-x` / `Secure virtual machine` / `Virtualization`.
2. **Tắt các tính năng ảo hóa khác của Windows nếu xung đột VirtualBox:**
   - `Microsoft Hyper-V`
   - `Windows Hypervisor Platform`
   - `Windows Subsystem for Linux (WSL)`
   - `Docker Desktop`
   - `Virtual Machine Platform`

### 5.2. Bảng xử lý lỗi VirtualBox thường gặp

| Mã lỗi / Thông báo | Nguyên nhân | Cách khắc phục |
|---|---|---|
| `Kernel Driver Not Installed (rc=-19008)` *(Mac)* | macOS chặn kernel extension của Oracle | `System Preferences → Security & Privacy` → bấm **Allow** |
| `E_FAIL (0x80004005)`, `VERR_OPEN_FAILED`, `NtCreateFile(\Device\VBoxDrvStub) failed`, `supR3HardenedWinReSpawm` *(Win)* | Xung đột phần mềm Antivirus (Avira, AVG…) | Tắt tạm antivirus, reboot kiểm tra; cập nhật hoặc đổi antivirus |
| `This kernel requires an x86-64 CPU, but only detected an i686 CPU` | Chưa bật `VT-x` (Intel) / `AMD-v` (AMD) trong BIOS hoặc chọn nhầm VM 32-bit | Bật virtualization trong BIOS; vào `Settings → General → Basic` chọn bản **64-bit** |
| `This kernel requires the following features not present on the cpu: pae` | Chưa bật PAE/NX | `Settings → System → Processor` → tick **Extended Features: Enable PAE/NX** |
| Vẫn lỗi sau khi thử hết | Trạng thái driver/update tạm thời | **Reboot** máy host và đọc file **`VBox.log`** |

**Đường dẫn file log `VBox.log` theo hệ điều hành (`Troubleshooting` p.4):**
```text
Windows: C:\Users\<user>\VirtualBox VMs\centos\Logs\VBox.log
macOS  : /Users/<user>/VirtualBox VMs/centos/Logs/VBox.log
Linux  : /home/<user>/VirtualBox VMs/centos/Logs/VBox.log
```

---

## 6. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `Buoi 02` Slide 2 và `Buoi 03` Slide 2 (Agenda) chỉ trích được bullet rỗng.
  - `Buoi 03` Slides 12–15 ghi nhầm tiêu đề góc dưới là *"Continuous Integration Tools"* dù nội dung nói về `Ansible`, `Puppet`, `Chef`, `Salt` (Configuration Management).
  - `VirtualBox_Troubleshooting_Tips.pdf` ghi tên một dòng lỗi là `supR3HardenedWinReSpawm` (giữ nguyên chính tả theo PDF gốc; thực tế lỗi VirtualBox thường viết `supR3HardenedWinReSpawn`).
  - `0 - Tools Installation.pdf` được biên soạn từ năm trước nên một số đường link (như `learn.hashicorp.com` hoặc `aws-iam-authenticator`) có thể đã chuyển hướng sang tài liệu mới hơn.
- **Bổ sung (ngoài tài liệu gốc):**
  - Với máy **Windows 10/11** hiện đại muốn chạy song song cả Docker Desktop lẫn Linux lab mà không tắt Hyper-V, có thể dùng trực tiếp **Docker Desktop / WSL2** (thay vì tắt Hyper-V cho VirtualBox thuần).
  - Các lệnh kiểm tra nhanh phiên bản công cụ (`git --version`, `docker --version`, `docker compose version`, `ssh -V`, `docker run --rm hello-world`) trong phần Walkthrough của `day-02.json`.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

### Điểm cần nhớ
1. **Build Automation** chuẩn bị code qua **CLI, độc lập với IDE** (nhanh, nhất quán, lặp lại được, portable, đáng tin cậy).
2. **Continuous Delivery** giữ code *luôn sẵn sàng deploy*; **Continuous Deployment** *tự động đẩy thẳng lên production*.
3. **IaC** quản lý hạ tầng bằng code trong Git; **CM** chống **Configuration Drift**; **Orchestration** tự điều phối/auto-scale/self-healing như nhạc trưởng.
4. **Monitoring** gồm cảnh báo real-time (chặn trước downtime) và dữ liệu postmortem (tìm root cause).
5. **Hypervisor Type 1** (bare metal) cho production; **Type 2** (hosted) cho learn & test. `Linux Distro = Kernel + Apps`.

### Checklist tự kiểm tra cuối buổi
- [ ] Phân biệt được **Build Automation**, **CI**, **Continuous Delivery** và **Continuous Deployment**.
- [ ] Giải thích được **Configuration Drift** và vai trò của **IaC / CM / Orchestration**.
- [ ] Phân loại được các công cụ chính trong `Buoi 03` (`Maven/Gradle`, `Jenkins`, `Ansible/Puppet/Chef/Salt`, `Docker/ESXi`, `Sensu/NewRelic/ELK`, `K8s/Swarm/Terraform`).
- [ ] Phân biệt được **Hypervisor Type 1 vs Type 2** và **RHEL/AlmaLinux vs Ubuntu**.
- [ ] Biết cách kiểm tra **VT-x/Hyper-V**, xử lý các lỗi VirtualBox (`rc=-19008`, `E_FAIL`, `i686`, `pae`) và vị trí file `VBox.log`.
