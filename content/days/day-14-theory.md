## Bảng nguồn tài liệu cho Ngày 14 (Ôn tập Tuần 2)

Ngày 14 **không bổ sung kiến thức mới**, chỉ tổng hợp lại từ các ngày đã hoàn thành: **Ngày 8–10 (M02 phần nâng cao)**, **Ngày 11–12 (M03 Vagrant)** và **Ngày 13 & 15 (M04 Git)**:

| Khối ôn tập | Ngày gốc tương ứng | File tổng hợp nguồn |
|---|---|---|
| **1. Package Manager, Đĩa/RAM & LVM** | Ngày 8 | `day-08-theory.md` |
| **2. Process, `systemd`, `cron`, Networking & `scp`/`sftp`** | Ngày 9 | `day-09-theory.md` |
| **3. Env vars, Bash scripting & SSH Key** | Ngày 10 | `day-10-theory.md` |
| **4. Vagrant, `Vagrantfile`, Synced Folder, Provision & Multi-VM** | Ngày 11–12 | `day-11-theory.md`, `day-12-theory.md` |
| **5. Git Core (`.git/`, `add`/`commit`, `.gitignore`, Branch/Merge)** | Ngày 13 | `day-13-theory.md` |
| **6. Git Nâng cao (`rebase`, `tag`, `revert`, `gc`, Remote & GitLab CE)** | Ngày 15 | `day-15-theory.md` |

---

## Mục tiêu buổi học

- Kết nối mạch kiến thức từ **quản trị Linux nâng cao** → **tự động hóa Multi-VM với Vagrant** → **quản lý mã nguồn & quy trình cộng tác với Git/GitLab**.
- Ôn nhanh các lệnh dễ nhầm lẫn trước khi bước sang **M05 (Ansible)**.
- Hoàn thành bài kiểm tra tổng hợp Tuần 2 trong tab **Trắc nghiệm / Bài tập** của `day-14.json`.

---

## 1. Ôn tập Linux Nâng cao (Ngày 8–10)

- **Packages:** `rpm -ivh / -qa / -e` + `yum` (`/etc/yum.repos.d/`) vs `dpkg -i / -l / -r` + `apt` / `apt-get` (`/etc/apt/sources.list`) + `snap`.
- **Disk / RAM / LVM:** `df -h`, `du -sh`, `free -m`, `fdisk`, `dd`, `hdparm`; MBR vs GPT; LVM (`PV → VG → LV → mkfs.ext4 → /etc/fstab UUID`).
- **Process / Services / Cron / Network:** `ps -ef`, `top`/`htop`, `kill`/`kill -9`, `pkill`, `bg`/`fg`, `renice`; `systemctl status/start/restart/reload/enable/is-active/is-enabled`; `crontab -l/-e/-r/-v`, `@reboot`; `ping`, `dig`, `ss`/`netstat -pnltu`, `curl`, `wget`, `traceroute`, `mtr`, `nmap`, `scp`/`sftp`.
- **Env / Bash / SSH:** `env`, `export`, `$PATH`, `;` / `&&` / `||` / `&`, `#!/bin/bash`, `$0..${11}`, `if`/`for`/`while`/`function`; quy trình SSH Key pair + `scp` + xóa tài nguyên cloud sau khi lab.

---

## 2. Ôn tập Vagrant & Multi-VM (Ngày 11–12)

- **Kiến trúc:** `CLI → Vagrant + Vagrantfile → Box → Hypervisor (VirtualBox/VMware) → VM`.
- **3 kiểu mạng:** `forwarded_port`, `private_network`, `public_network`.
- **Synced folder & Provision:** `config.vm.synced_folder`, `config.vm.provision "shell", inline: <<-SHELL`.
- **Multi-VM:** `config.vm.define "web01"`, `web02`, `web03`, `db01` (lưu ý lỗi gốc trùng IP `192.168.56.41` trong `8.MultiVM.zip` cần sửa khi chạy thực tế).

---

## 3. Ôn tập Git Core & Git Nâng cao (Ngày 13 & Ngày 15)

| Nhóm | Lệnh cốt lõi cần nắm |
|---|---|
| **Khởi tạo & Commit** | `git init` (`--bare`), `git config --list`, `git add`, `git status -s/-v`, `git commit -m / -a -m`, `git rm`, `.gitignore`, `git check-ignore` |
| **Xem lịch sử & Diff** | `git diff`, `git log --graph --stat --pretty=format:` |
| **Branch & Merge** | `git branch`, `git checkout`, `git merge`, `git branch -d`, xử lý Merge Conflict |
| **Nâng cao & Bảo trì** | `git rebase`, `git revert`, `git tag -a`, `git tag -d`, `git gc --prune` |
| **Remote & Cộng tác** | `git clone`, `git remote -v`, `git fetch`, `git push -u <remote> <branch>`, Merge Request / Pull Request |
| **GitLab CE (CentOS 7)** | `gitlab-ce`, `/etc/gitlab/ssl`, `/etc/gitlab/gitlab.rb` (`external_url`, `ssl_certificate`), `sudo gitlab-ctl reconfigure` |

---

## 4. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:** Không có nội dung mới; xem lại mục `CẦN KIỂM TRA` ở từng file `day-08` đến `day-15`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới trong ngày ôn tập.

---

## Checklist tự kiểm tra Tuần 2

- [ ] Quản lý được gói phần mềm, dịch vụ `systemd`, tiến trình và chẩn đoán mạng trên Linux.
- [ ] Đọc/viết được `Vagrantfile` đơn VM, synced folder, shell provision và Multi-VM.
- [ ] Thành thạo quy trình Git từ `init` → `add` → `commit` → `branch` → `merge` → `push` và hiểu `rebase` / `revert` / `tag` / `fetch`.
- [ ] Hoàn thành bài kiểm tra tổng hợp Tuần 2 trong `day-14.json`.
