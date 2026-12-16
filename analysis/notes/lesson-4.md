# Ghi chú phân tích: Lesson 4 — Vagrant & Linux CLI Practice

## Nguồn tài liệu
- `Lesson 4. Vagrant/Vagrant.pdf` (47 slides — dạng slide ảnh chụp/tiêu đề)
- `Lesson 4. Vagrant/LinuxCommands/1..13. linux commands.txt` (13 file nhật ký thực hành terminal trên CentOS 7 và Ubuntu)

## Cấu trúc & Chủ đề chính
1. **Vagrant (`Vagrant.pdf`, `Lesson 2/3 VmSetup/Vagrant.pdf`)**:
   - Setup & Plugin Overview (`vagrant-hostmanager`, `vagrant-vbguest`, `vagrant-vmware-desktop`).
   - Tạo môi trường Vagrant, Boxes (`app.vagrantup.com`), `Vagrantfile` (Ruby DSL).
   - Truy cập & quản lý VM: `vagrant init`, `vagrant up`, `vagrant ssh`, `vagrant status`, `vagrant halt`, `vagrant reload`, `vagrant suspend`, `vagrant destroy`.
   - Synced Folders (Basic Syncing), Networking (Port Forwarding, Private Network, Public Network).
   - Multi-VM `Vagrantfile` (nhiều máy ảo giao tiếp qua private network).
   - Provisioning (shell script / inline / Ansible).
   - Packaging Existing VM & Creating from Base Box.
2. **13 phiên thực hành Linux CLI (`1..13. linux commands.txt`)**:
   - File 1–3: Navigation (`/`, `/bin`, `/sbin`, `/etc`, `/tmp`, `/boot`, `/proc`), `mkdir -p`, brace expansion `{1..10}`, `cp -r`, `mv`, `rm -rf`, `ln -s` & `unlink`, `hostname`.
   - File 4–5: `grep -iR/-vi`, `head`, `tail -f /var/log/messages`, `cut`, `awk`, `sed -i`, redirection (`>`, `>>`, `2>>`, `&>>`, `/dev/null`), pipes `|`, `wc -l`, `find`, `mlocate`/`updatedb`/`locate`.
   - File 6–8: Users/groups (`useradd`, `groupadd`, `usermod -aG`, `passwd`, `su -`, `lsof -u`, `userdel -r`), permissions (`chown -R`, `chmod 770/000/777`), `visudo` & `/etc/sudoers.d/`.
   - File 9–12: `rpm -ivh/-qa/-e`, `yum` (cài `httpd`, `nginx`, `jenkins` + `java-1.8.0-openjdk-devel`), `systemctl` (`httpd`, `sshd`), `ps -ef | grep ... | awk '{print $2}' | xargs kill -9`, `tar -czvf`/`-xzvf`, `zip`/`unzip`.
   - File 13: Ubuntu equivalents (`adduser`, `dpkg -i/-l/-r`, `apt update/search/install/upgrade/remove/purge`, `apache2`).

## Độ khó & Điều kiện tiên quyết
- **Độ khó**: Trung bình.
- **Tiên quyết**: Lesson 2 & Lesson 3.
