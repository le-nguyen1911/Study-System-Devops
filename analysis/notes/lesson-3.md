# Ghi chú phân tích: Lesson 3 — Linux Server Administration

## Nguồn tài liệu
- `Lesson 3. Linux Server Administration/Linux Command.pdf` (8 trang, 100+ lệnh thiết yếu)
- `Lesson 3. Linux Server Administration/Linux Directories.pdf` (4 trang, 18 thư mục gốc)
- `Lesson 3. Linux Server Administration/LinuxQuickstartV5.pdf` (44 slides, workbook 19 chủ đề)
- `Lesson 3. Linux Server Administration/LinuxSlides.pdf` (13 slides)
- `Lesson 3. Linux Server Administration/Prereqs_doc.pdf` & `UbuntuPrereqs.pdf` & `ChocolateyLinks.txt` & `SignUpsLinks.txt`
- `Lesson 3. Linux Server Administration/03.VmSetup/*` (bản sao của `Lesson 2/VmSetup`)
- Đối chiếu `NEW handouts + checklists`:
  - `02 - Linux Checklist.pdf` (6 trang)
  - `02 - Linux Handout.pdf` (109 slides)

## Cấu trúc & Chủ đề chính
1. **5 Nguyên tắc Linux & Kiến trúc OS (`LinuxSlides`, `02 - Linux Handout`)**:
   - Everything is a file; small single-purpose programs; chain programs; avoid captive UI; config in text files.
   - Kernel vs Application layer; Client OS vs Server OS; RHEL/CentOS (RPM) vs Ubuntu/Debian (DEB).
2. **Quản trị Hệ thống & Thư mục (`Linux Directories`, `LinuxQuickstartV5`, `02 - Linux Handout`)**:
   - 18 thư mục hệ thống (`/bin`, `/sbin`, `/etc`, `/home`, `/var`, `/usr`, `/tmp`, `/opt`, `/boot`, `/dev`, `/proc`, `/sys`, `/lib`, `/mnt`, `/media`, `/srv`, `/run`, `/root`).
   - Soft link (`ln -s`) & Hard link.
3. **Filters, Redirection & Text Processing (`LinuxQuickstartV5`, `Linux Command`)**:
   - `grep`, `less`, `more`, `head`, `tail -f`, `cut`, `sed -i`, `awk`, `wc`, `diff`, `find`, `locate`/`updatedb`.
4. **Users, Groups, Permissions & Sudo (`LinuxQuickstartV5`, `02 - Linux Handout`)**:
   - Root (UID 0), Regular (1000–60000), Service/System (1–999 `/sbin/nologin`).
   - `/etc/passwd`, `/etc/group`, `/etc/shadow` (9 trường).
   - `useradd`/`adduser`, `groupadd`, `usermod -aG`, `passwd`, `userdel -r`, `id`, `who`, `last`, `lsof -u`, `visudo`, `/etc/sudoers.d/`, `NOPASSWD`.
5. **Quản lý Phần mềm (`LinuxQuickstartV5`, `02 - Linux Handout`)**:
   - CentOS/RHEL: `rpm` (`-ivh`, `-qa`, `-e`, `-qf`), `yum`/`dnf` (`/etc/yum.repos.d/`).
   - Ubuntu/Debian: `dpkg` (`-i`, `-l`, `-r`), `apt`/`apt-get` (`/etc/apt/sources.list`, PPA), `snap`.
   - Download CLI: `curl`, `wget`.
6. **Services, Processes, Cron & Monitoring (`LinuxQuickstartV5`, `Linux Command`)**:
   - `systemd`: `systemctl start/stop/restart/reload/status/enable/disable/is-active/is-enabled` (`httpd` trên CentOS, `apache2` trên Ubuntu).
   - Processes: `ps aux`, `ps -ef`, `top`, `htop`, `kill`, `kill -9`, `pkill`, `bg/fg`, `renice`, `iostat`, `vmstat`.
   - Cron: `crontab -l/-e/-r`, `@reboot`.
7. **Shell Scripting & Environment Variables (`02 - Linux Handout`, `Linux Command`)**:
   - `#!/bin/bash`, `chmod +x`, biến, `$1..$9`, `$#`, `$*`, `if/test`, `for/while/until/select`, functions.
   - `export`, `printenv`, `~/.bashrc`, `/etc/environment`, `$PATH`.
8. **Networking & SSH Security (`02 - Linux Handout`, `Linux Command`)**:
   - IPv4, Subnet, CIDR, NAT, Firewall, Ports (`22`, `80`, `3306`, `5432`), DNS resolution flow, `ping`, `dig`, `whois`, `netstat`, `ss`, `ifconfig`, `traceroute`, `mtr`, `nmap`.
   - SSH Key Pair (`ssh-keygen`, `authorized_keys`, `known_hosts`), `scp`, tắt root SSH login, `rsync` backup.
9. **Lab Capstone Lesson 3 (`LinuxSlides` Slide 12)**:
   - Triển khai website tĩnh trên CentOS 7 (`httpd`) & WordPress trên Ubuntu 18 (`apache2`, `mysql`, `PHP`).

## Độ khó & Điều kiện tiên quyết
- **Độ khó**: Trung bình.
- **Tiên quyết**: Lesson 2 (VM setup & Linux cơ bản).
