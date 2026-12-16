# Ghi chú phân tích: Lesson 2 — Do Lab Everything & Linux Training

## Nguồn tài liệu
- `Lesson 2. Do Lab Everything/Buoi 02_Lesson 1. DevOps Fundamentals_DevOps_Build_Automation.pdf` (37 slides)
- `Lesson 2. Do Lab Everything/Buoi 03_Lesson 2. Do Lab Everything _DevOps_Introduction_Tools.pdf` (25 slides)
- `Lesson 2. Do Lab Everything/Devops Component.gif` (infographic 6 thành phần DevOps)
- `Lesson 2. Do Lab Everything/DevOps Essential concepts.pdf` (15 trang, ~70+ khái niệm DevOps)
- `Lesson 2. Do Lab Everything/Devops Online-Class_Minh_buoi02.pdf` (38 slides)
- `Lesson 2. Do Lab Everything/t1qe564vr1vm-PreparingYourComputerforLinuxTraining.pdf` (16 trang)
- `Lesson 2. Do Lab Everything/Linux_Training/01_Install/` (5 PDFs)
- `Lesson 2. Do Lab Everything/Linux_Training/02_Directories/` (5 PDFs)
- `Lesson 2. Do Lab Everything/Linux_Training/03_Permission/` (9 PDFs)
- `Lesson 2. Do Lab Everything/Linux_Training/04_cp_remove/` (7 PDFs)
- `Lesson 2. Do Lab Everything/VmSetup/` (4 PDFs + `vmOnMacOS.rtf`)

## Cấu trúc & Chủ đề chính
1. **Các khái niệm DevOps cốt lõi (`Buoi 02`, `Buoi 03`, `Devops Online-Class_Minh_buoi02`, `DevOps Essential concepts`, `Devops Component.gif`)**:
   - **Build Automation**: Biên dịch, lint, minify, unit test qua CLI độc lập với IDE (`ant`, `maven`, `gradle`, `Make`, `npm`, `grunt`, `gulp`, `Packer`).
   - **CI (Continuous Integration)**: Merge code liên tục hàng ngày + automated build/test (`Jenkins`, `TravisCI`, `Bamboo`, `Azure Pipeline`).
   - **CD (Continuous Delivery vs Continuous Deployment)**: Delivery = luôn sẵn sàng deploy; Deployment = tự động deploy lên production, rollback nhanh.
   - **IaC & Configuration Management**: Quản lý hạ tầng bằng code, chống configuration drift (`Ansible`, `Puppet`, `Chef`, `Salt`, `Terraform`).
   - **Orchestration & Virtualization/Containerization**: Hypervisor Type 1 (ESXi, Hyper-V, XenServer) vs Type 2 (VirtualBox, VMware Workstation/Fusion); Containers (`Docker`), `Docker Swarm`, `Kubernetes`, `Zookeeper`.
   - **Monitoring & Logging**: Infra monitoring vs APM (`Nagios`, `Sensu`, `NewRelic`, `Elastic Stack/ELK`).
   - **Microservices vs Monolith** & **SRE** ("class SRE implements DevOps").
   - **70+ khái niệm mở rộng** (`DevOps Essential concepts.pdf`): GitOps, Canary/Blue-Green/A-B deployment, Chaos Engineering, Service Mesh, JWT, WAF, SSO, HSM, Observability, MTTR, etc.
2. **Chuẩn bị môi trường Lab & Ảo hóa (`t1qe564vr1vm...`, `01_Install`, `VmSetup`, `vmOnMacOS.rtf`)**:
   - Các dòng Linux distro: Red Hat (RHEL, CentOS, Fedora, AlmaLinux, Rocky), Debian (Debian, Ubuntu, Mint), SUSE (SLES, openSUSE).
   - Cài đặt VirtualBox / VMware / UTM (Apple Silicon), xử lý lỗi VirtualBox (`rc=-19008`, `E_FAIL`, `VT-x/AMD-v`, `PAE/NX`, `VBox.log`), tắt Hyper-V/WSL khi dùng VirtualBox trên Windows, Vagrant cơ bản (`vagrant up`, `vagrant ssh`, `vagrant halt`, `vagrant destroy`).
3. **Linux Training Cơ bản (`02_Directories`, `03_Permission`, `04_cp_remove`)**:
   - **Shell & Thư mục**: `$` vs `#`, `~`, `pwd`, `cd`, `cd -`, `ls -laFtrR`, `tree`, `mkdir -p`, `rmdir`, `rm -rf`, `$PATH`, cấu trúc thư mục FHS (`/`, `/bin`, `/etc`, `/home`, `/opt`, `/usr/local`, `/var/log`, `/tmp`, `/proc`, `/dev`, `/srv`).
   - **Editors**: `vi`/`vim` (3 modes, `i/a/o`, `dd/yy/p`, `:wq`, `:%s/.../.../g`), `nano`, `emacs` (`C-x C-s`, `C-x C-c`), graphical editors (`gedit`, `kate`, `gvim`).
   - **Permissions & Tìm kiếm**: `r/w/x` cho file vs dir, `chmod` symbolic & octal (`755`, `644`, `700`), `chown`, `chgrp`, `umask` (`022`, `002`, `077`), `find`, `locate`.
   - **File, I/O Redirection, Pipes & Transfer**: `cat`, `more`, `less`, `head`, `tail -f`, `cp`, `mv`, `rm`, `sort`, `tar`, `gzip`, `du`, `diff`, `sdiff`, `vimdiff`, `stdin(0)/stdout(1)/stderr(2)`, `>`, `>>`, `2>&1`, `/dev/null`, `grep`, `cut`, `tr`, `column`, `scp`, `sftp`, `alias`/`unalias`.

## Độ khó & Điều kiện tiên quyết
- **Độ khó**: Cơ bản → Trung bình.
- **Tiên quyết**: Lesson 1.
