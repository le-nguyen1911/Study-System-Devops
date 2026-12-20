## Bảng nguồn tài liệu cho Ngày 8

Ngày 8 tổng hợp kiến thức từ **2 file lab thực hành**, **2 cheat sheet/slide** và tham chiếu **Study Guide / Handout** trong bộ tài liệu gốc:

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Tài liệu trùng lặp & Lý do chọn nguồn chính |
|---|---|---|---|
| **1. Quản lý gói RPM (`rpm`, `yum`) trên CentOS 7** | `Lesson 4. Vagrant/LinuxCommands/9. linux commands.txt` | Toàn bộ (43 dòng) | Giữ nguyên 100% lệnh, phiên bản gói (`tree-1.6.0-10.el7.x86_64.rpm`, `httpd-2.4.6-95.el7.centos.x86_64.rpm`), repo `/etc/yum.repos.d/jenkins.repo`, và `java-1.8.0-openjdk-devel`. |
| **2. Quản lý gói DEB (`dpkg`, `apt`, `apt-get`) trên Ubuntu** | `Lesson 4. Vagrant/LinuxCommands/13. linux commands.txt` & `Linux Command.pdf` | Toàn bộ (46 dòng) & Mục 10 (p.5) | Giữ nguyên 100% lệnh, phiên bản gói (`tree_1.7.0-3_amd64.deb`), `/etc/apt/sources.list`, `apt remove` vs `apt purge`, và nhóm lệnh `apt-get`. |
| **3. Phân loại RPM-based vs Debian-based & Snap** | `Lesson 3. Linux Server Administration/LinuxSlides.pdf` & `02 - Linux Checklist.pdf` | Slides 11–12 & p.4 | Bổ sung link tham chiếu Snap (`https://snapcraft.io/`). |
| **4. Công cụ kiểm tra đĩa, RAM, tốc độ & phân vùng** | `Lesson 3. Linux Server Administration/Linux Command.pdf` | Mục 1, 8, 9, 12 (p.1, 4–5, 8) | Giữ nguyên lệnh `fdisk`, `df -h`, `du -sh`, `free -m`, `dd`, `hdparm`. |
| **5. Storage & LVM (`pvcreate`, `vgcreate`, `lvcreate`, `gdisk`, `/etc/fstab`)** | `Lesson 5. Ansible/Linux-Basics-Course-Study-Guide-1-1.pdf` | Chương 8 (Storage & LVM) | Phần tóm tắt kiến trúc PV → VG → LV và MBR vs GPT *(Ghi chú: CẦN KIỂM TRA số trang/ví dụ output cụ thể trong PDF 276 trang khi thực hành trên VM thật).* |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Phân biệt rõ **Low-level Package Manager** (`rpm`, `dpkg` — cài file lẻ, không tự tải dependencies) với **High-level Package Manager** (`yum`/`dnf`, `apt`/`apt-get` — tự giải quyết dependencies qua Repository).
- Thành thạo thao tác cài đặt, tra cứu, nâng cấp, gỡ bỏ gói và thêm repo ngoài trên cả **CentOS/RHEL** lẫn **Ubuntu/Debian**.
- Sử dụng các lệnh kiểm tra dung lượng đĩa/RAM (`df -h`, `du -sh`, `free -m`, `fdisk`, `dd`, `hdparm`).
- Nắm vững kiến trúc **MBR vs GPT**, mount bền vững qua `/etc/fstab` (`UUID`) và mô hình **LVM** (`PV → VG → LV`).

---

## 1. So sánh Package Managers: CentOS/RHEL vs Ubuntu/Debian

Theo `LinuxSlides.pdf` (Slides 11–12), `9. linux commands.txt`, `13. linux commands.txt` và `Linux Command.pdf`:

| Hệ điều hành | Low-level (cài file lẻ) | High-level (tự xử lý dependencies) | Vị trí cấu hình Repo |
|---|---|---|---|
| **RPM-based** (`RHEL`, `CentOS`, `Oracle Linux`) | `rpm` (`.rpm`) | `yum` (và `dnf` trên bản mới) | `/etc/yum.repos.d/` |
| **Debian-based** (`Ubuntu`, `Debian`, `Kali`) | `dpkg` (`.deb`) | `apt` / `apt-get` | `/etc/apt/sources.list` |
| **Đa distro** | — | `snap` (`https://snapcraft.io/` trong `02 - Linux Checklist.pdf`) | Snap Store |

---

## 2. Quản lý gói trên CentOS 7 (`rpm` & `yum`)

Toàn bộ lệnh giữ nguyên 100% theo `Lesson 4. Vagrant/LinuxCommands/9. linux commands.txt`:

### 2.1. Low-level: `rpm`
```bash
curl https://rpmfind.net/linux/centos/7.9.2009/os/x86_64/Packages/tree-1.6.0-10.el7.x86_64.rpm -o tree-1.6.0-10.el7.x86_64.rpm
rpm -ivh tree-1.6.0-10.el7.x86_64.rpm
tree /var/log/

curl https://rpmfind.net/linux/centos/7.9.2009/os/x86_64/Packages/httpd-2.4.6-95.el7.centos.x86_64.rpm -o httpd-2.4.6-95.el7.centos.x86_64.rpm
rpm -ivh httpd-2.4.6-95.el7.centos.x86_64.rpm

rpm --help
rpm -qa                      # Liệt kê toàn bộ gói đã cài
rpm -qa | grep tree          # Kiểm tra gói tree đã cài chưa
rpm -e tree-1.6.0-10.el7.x86_64   # Gỡ bỏ gói bằng rpm
```

### 2.2. High-level: `yum` & Thêm Repo ngoài (Jenkins)
```bash
cd /etc/yum.repos.d/
ls
cat CentOS-Base.repo

yum search httpd
yum install httpd
yum remove httpd
yum search nginx
yum install nginx

# Thêm repository ngoài để cài Jenkins
yum install wget -y
sudo wget -O /etc/yum.repos.d/jenkins.repo \
  https://pkg.jenkins.io/redhat-stable/jenkins.repo
cat /etc/yum.repos.d/jenkins.repo
rpm --import https://pkg.jenkins.io/redhat-stable/jenkins.io.key
yum install jenkins java-1.8.0-openjdk-devel -y
yum upgrade
```

---

## 3. Quản lý gói trên Ubuntu/Debian (`dpkg`, `apt`, `apt-get`)

Toàn bộ lệnh giữ nguyên 100% theo `Lesson 4. Vagrant/LinuxCommands/13. linux commands.txt` và `Linux Command.pdf` (Mục 10):

### 3.1. Low-level: `dpkg`
```bash
wget http://archive.ubuntu.com/ubuntu/pool/universe/t/tree/tree_1.7.0-3_amd64.deb
dpkg -i tree_1.7.0-3_amd64.deb
tree
dpkg -l                      # Liệt kê tất cả gói đã cài
dpkg -l | grep tree
dpkg -r tree                 # Gỡ gói tree
```

### 3.2. High-level: `apt` & `apt-get`
```bash
cd /etc/apt/
cat sources.list

apt update                   # Cập nhật danh sách gói
apt search tree
apt install tree
apt install apache2
systemctl status apache2
systemctl is-enabled apache2
apt upgrade                  # Nâng cấp các gói
apt remove apache2           # Gỡ gói (thường giữ config)
apt purge apache2            # Gỡ sạch gói kèm config
```

Từ `Linux Command.pdf` (Mục 10):
```bash
sudo apt-get update          # Updates package lists for upgrades
sudo apt-get upgrade         # Upgrades all upgradable packages
sudo apt-get install pkgname # Install pkgname
sudo apt-get remove pkgname  # Removes pkgname
```

---

## 4. Kiểm tra đĩa, RAM, phân vùng & Kiến trúc LVM

### 4.1. Lệnh đĩa, bộ nhớ & benchmark trong `Linux Command.pdf`
```bash
df                                                 # Dung lượng đĩa
df -h                                              # Dạng người đọc (human readable)
du -h --max-depth=1                                # Dung lượng thư mục con cấp 1
du -sh                                             # Tổng dung lượng thư mục hiện tại
free                                               # RAM & swap
free -m                                            # Theo đơn vị MB
fdisk                                              # Thao tác phân vùng đĩa
dd if=/dev/zero of=/tmp/output.img bs=8k count=256k  # Tạo file test tốc độ ghi đĩa
hdparm -Tt /dev/sda                                # Đo tốc độ đọc ổ cứng
```

### 4.2. Tổng quan MBR vs GPT & Kiến trúc LVM
*(Theo `day-08.json` & tham chiếu `Linux-Basics-Course-Study-Guide-1-1.pdf` Chương 8 — không đưa lệnh phá hủy đĩa thật trên host):*

```mermaid
flowchart LR
  Disk["Ổ đĩa / Phân vùng<br/>(/dev/sdb, /dev/sdc)"] --> PV["Physical Volume (PV)<br/>pvcreate"]
  PV --> VG["Volume Group (VG)<br/>vgcreate"]
  VG --> LV["Logical Volume (LV)<br/>lvcreate / lvresize"]
  LV --> FS["Filesystem (ext4)<br/>mkfs.ext4 / resize2fs"]
  FS --> MNT["Mount Point (/etc/fstab)<br/>theo UUID"]
```

| Khái niệm | Ghi chú chính |
|---|---|
| **MBR vs GPT** | MBR giới hạn tối đa **2 TB** và **4 primary partitions**; GPT hỗ trợ đĩa lớn hơn nhiều và nhiều phân vùng. |
| **LVM** | Gom nhiều ổ/phân vùng vật lý (`PV`) vào một pool chung (`VG`), rồi cắt thành volume linh hoạt (`LV`) để dễ mở rộng online (`lvresize` + `resize2fs`). |
| **`/etc/fstab` & `UUID`** | Mount bền vững sau khi reboot; nên dùng `UUID` thay vì tên thiết bị `/dev/sdX` có thể thay đổi. |

---

## 5. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `9. linux commands.txt` cài `jenkins` kèm **`java-1.8.0-openjdk-devel`** và tải gói từ **`centos/7.9.2009`**; đây là lệnh gốc của khóa học cũ (CentOS 7 đã EOL, Jenkins bản mới yêu cầu Java 17/21+). Giữ nguyên lệnh gốc để đối chiếu, không tự ý sửa.
  - Phần **LVM** (`pvcreate`, `vgcreate`, `lvcreate`, `lvresize`, `resize2fs`), `gdisk`, `lscpu`/`lsblk`/`lsmem`/`lspci`/`lshw`/`dmesg` và `NFS` nằm trong `Linux-Basics-Course-Study-Guide-1-1.pdf` Chương 8 (276 trang) — chưa trích trực tiếp từng dòng output từ PDF đó.
- **Bổ sung (ngoài tài liệu gốc):**
  - Chú thích phân biệt `apt remove` (gỡ binary, thường giữ file cấu hình) vs `apt purge` (gỡ cả file cấu hình).

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

### Điểm cần nhớ
1. **Low-level** (`rpm`, `dpkg`) cài file lẻ, không tự giải quyết phụ thuộc; **High-level** (`yum`/`dnf`, `apt`/`apt-get`) tải từ repository và tự cài phụ thuộc.
2. Repo CentOS nằm ở `/etc/yum.repos.d/`; repo Ubuntu nằm ở `/etc/apt/sources.list`.
3. Kiểm tra tài nguyên đĩa/RAM: `df -h`, `du -sh`, `du -h --max-depth=1`, `free -m`.
4. LVM tách lớp `PV → VG → LV → Filesystem → /etc/fstab (UUID)` giúp mở rộng dung lượng linh hoạt.

### Checklist tự kiểm tra cuối buổi
- [ ] Cài, tra cứu (`rpm -qa` / `dpkg -l`) và gỡ gói bằng cả công cụ low-level và high-level.
- [ ] Biết cách thêm repo ngoài (`/etc/yum.repos.d/jenkins.repo` + `rpm --import`).
- [ ] Phân biệt `apt remove` vs `apt purge` và MBR vs GPT.
- [ ] Giải thích được luồng tạo và mở rộng **LVM** (`pvcreate` → `vgcreate` → `lvcreate` → `mkfs.ext4` → `lvresize` + `resize2fs`).
