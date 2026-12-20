## Bảng nguồn tài liệu cho Ngày 9

Ngày 9 tổng hợp kiến thức từ **2 file lab thực hành**, **1 bộ slide truyền file mạng** và **1 cheat sheet lệnh** trong bộ tài liệu gốc:

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Tài liệu trùng lặp & Lý do chọn nguồn chính |
|---|---|---|---|
| **1. Quản lý dịch vụ nền với `systemd` (`systemctl`)** | `Lesson 4. Vagrant/LinuxCommands/10. linux commands.txt` | Toàn bộ (24 dòng) | Giữ nguyên 100% lệnh quản lý `httpd`, `sshd`, `is-active`, `is-enabled` và kiểm tra symlink `/etc/systemd/system/multi-user.target.wants/httpd.service`. |
| **2. Quản lý Process & Signals (`top`, `ps`, `kill`, `xargs`, `bg`/`fg`/`renice`)** | `Lesson 4. Vagrant/LinuxCommands/11. linux commands.txt` & `Linux Command.pdf` | Toàn bộ (21 dòng) & Mục 3, 17 | Giữ nguyên chuỗi pipe `ps -ef \| grep httpd \| grep -v 'grep' \| awk '{print $2}' \| xargs kill -9` và lệnh `pkill`, `bg`, `fg`, `renice`, `htop`, `vmstat`, `iostat`. |
| **3. Lập lịch tự động với `cron` (`crontab`)** | `Lesson 3. Linux Server Administration/Linux Command.pdf` | Mục 14 (p.6) | Giữ nguyên đầy đủ `-l`, `-e`, `-r`, `-v`, `crontab file` và `@reboot command`. |
| **4. Linux Networking & Chẩn đoán mạng** | `Lesson 3. Linux Server Administration/Linux Command.pdf` | Mục 5 (p.3) | Giữ nguyên 13 lệnh: `ping`, `whois`, `dig`, `netstat -pnltu`, `ifconfig`, `ssh`, `scp`, `wget`, `curl`, `traceroute`, `mtr`, `ss`, `nmap`. |
| **5. Truyền file qua mạng (`scp`, `sftp`, `ftp` & GUI)** | `Lesson 2. Do Lab Everything/Linux_Training/04_cp_remove/Transferring-and-Copying-Files.pdf` | Slides 3–8 | Giữ nguyên danh sách CLI (`scp`, `sftp`, `pscp.exe`, `psftp.exe`, `ftp`) và GUI (`Cyberduck`, `FileZilla`, `WinSCP`). |

> **Phạm vi Ngày 9:** Không lấn sang phần Bash scripting chi tiết (`if`, `for`, `while`, `function`, `export`) và cấu hình bảo mật `/etc/ssh/sshd_config` của **Ngày 10**.

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Quản lý tiến trình Linux bằng **`ps`, `top`, `htop`, `kill`, `kill -9`, `pkill`, `bg`, `fg`, `renice`**.
- Quản lý dịch vụ với **`systemctl`** (`status`, `start`, `restart`, `reload`, `enable`, `is-active`, `is-enabled`).
- Lập lịch tác vụ định kỳ bằng **`crontab`** (`-l`, `-e`, `-r`, `-v`, `@reboot`).
- Chẩn đoán mạng Linux bằng bộ công cụ trong `Linux Command.pdf` (`ping`, `dig`, `ss`, `netstat -pnltu`, `curl`, `wget`, `traceroute`, `mtr`, `nmap`) và truyền file an toàn qua **`scp` / `sftp`**.

---

## 1. Quản lý Process & Job Control

Theo `11. linux commands.txt` và `Linux Command.pdf` (Mục 3 & Mục 17):

```bash
top                                                    # Xem tiến trình thời gian thực
htop                                                   # Thay thế tương tác thân thiện hơn top
ps                                                     # Tiến trình đang chạy của phiên hiện tại
ps aux                                                 # Tất cả tiến trình (dạng BSD)
ps -ef                                                 # Tất cả tiến trình (dạng đầy đủ)
ps -ef | grep httpd | grep -v 'grep'                   # Lọc bỏ dòng lệnh grep
kill 1420                                              # Gửi tín hiệu dừng nhẹ nhàng tới PID 1420
kill -9 1476                                           # Buộc dừng ngay lập tức (SIGKILL)
pkill name                                             # Dừng tiến trình theo tên

# Lấy PID tự động bằng awk và truyền vào kill -9 qua xargs (11. linux commands.txt)
ps -ef | grep httpd | grep -v 'grep' | awk '{print $2}' | xargs kill -9
```

| Lệnh Job Control / Hiệu năng | Công dụng theo `Linux Command.pdf` |
|---|---|
| `bg` | Tiếp tục chạy job đang bị tạm dừng ở chế độ nền |
| `fg` / `fg n` | Đưa job gần nhất (hoặc job `n`) lên foreground |
| `renice +n [pid]` | Thay đổi độ ưu tiên của tiến trình đang chạy |
| `vmstat` | Báo cáo process, memory, paging, block I/O, disk, CPU |
| `iostat` | Báo cáo thống kê CPU và I/O cho thiết bị/phân vùng |
| `command &` | Chạy lệnh ở chế độ nền (background) |

---

## 2. Quản lý dịch vụ nền với `systemd` (`systemctl`)

Toàn bộ lệnh giữ nguyên 100% theo `Lesson 4. Vagrant/LinuxCommands/10. linux commands.txt`:

```bash
yum install httpd -y
systemctl status httpd
systemctl start httpd
systemctl restart httpd        # Dừng hẳn rồi khởi động lại
systemctl reload httpd         # Nạp lại cấu hình không dừng tiến trình (nếu hỗ trợ)
systemctl enable httpd         # Tự động chạy khi khởi động máy
systemctl status sshd
systemctl is-active httpd      # Kiểm tra dịch vụ đang chạy hay không
systemctl is-enabled httpd     # Kiểm tra dịch vụ có bật auto-start không

# Symlink do `systemctl enable httpd` tạo ra
cat /etc/systemd/system/multi-user.target.wants/httpd.service
```

```mermaid
flowchart LR
  Unit["httpd.service"] --> Start["systemctl start / stop"]
  Unit --> Cfg["systemctl reload / restart"]
  Unit --> Boot["systemctl enable -> symlink<br/>/etc/systemd/system/multi-user.target.wants/"]
  Unit --> Check["systemctl status / is-active / is-enabled"]
```

---

## 3. Lập lịch công việc định kỳ (`cron`)

Theo `Linux Command.pdf` (Mục 14, p.6):

| Lệnh | Công dụng |
|---|---|
| `crontab -l` | Liệt kê tất cả cron job của user |
| `crontab -e` | Chỉnh sửa cron job |
| `crontab -r` | Xóa toàn bộ cron job |
| `crontab -v` | Hiển thị lần cuối chỉnh sửa cron job |
| `crontab file` | Cài đặt cron job từ một file |
| `@reboot command` | Lập lịch chạy lệnh khi hệ thống khởi động |

---

## 4. Linux Networking & Truyền file qua mạng

### 4.1. Bộ lệnh mạng trong `Linux Command.pdf` (Mục 5, p.3)

| Lệnh | Công dụng theo tài liệu gốc |
|---|---|
| `ping host` | Kiểm tra kết nối ICMP tới `host` |
| `whois domain` | Xem thông tin whois của tên miền |
| `dig domain` | Truy vấn thông tin DNS của tên miền |
| `netstat -pnltu` | Xem kết nối mạng, cổng đang mở, routing table, thống kê interface |
| `ss` | Tiện ích kiểm tra socket hiện đại hơn, thay thế `netstat` |
| `ifconfig` | Hiển thị địa chỉ IP của các network interface |
| `ssh user@host` | Đăng nhập từ xa vào `host` bằng tài khoản `user` |
| `scp` | Truyền file giữa các host qua SSH |
| `wget url` | Tải file từ web |
| `curl url` | Gửi request tới URL và in phản hồi |
| `traceroute domain` | In đường đi (các hop) mà gói tin đi qua tới domain |
| `mtr domain` | Kết hợp tính năng của `traceroute` và `ping` |
| `nmap` | Công cụ dò mạng và quét bảo mật |

### 4.2. Truyền file qua mạng (`scp`, `sftp`, `ftp`)
Theo `Transferring-and-Copying-Files.pdf` (Slides 3–8):

```bash
scp source destination       # Copy bảo mật qua SSH
sftp host                    # Mở phiên truyền file bảo mật
sftp jason@host              # Đăng nhập sftp bằng user jason
ftp host                     # Truyền file không mã hóa (tránh dùng nếu có scp/sftp)
```

- **CLI clients trên Windows (PuTTY):** `pscp.exe`, `psftp.exe`.
- **GUI clients:** `Cyberduck`, `FileZilla`, `WinSCP`.
- **Khuyến nghị Slide 8:** Luôn ưu tiên **`scp`** hoặc **`sftp`** thay vì `ftp` khi có thể.

---

## 5. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `Linux Command.pdf` và `10–11. linux commands.txt` không chứa ví dụ file `.service` tùy biến hoàn chỉnh, `journalctl` chi tiết hay `ufw`/`firewalld` (những phần này tham chiếu trong `Linux-Basics-Course-Study-Guide-1-1.pdf` Chương 6 & 9).
  - Trên các bản Linux hiện đại tối giản, `ifconfig` và `netstat` có thể không cài sẵn — nên dùng `ip` và `ss`.
- **Bổ sung (ngoài tài liệu gốc):**
  - Cú pháp 5 trường thời gian của cron: `phút (0-59)  giờ (0-23)  ngày (1-31)  tháng (1-12)  thứ (0-7)  <lệnh>`.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

### Điểm cần nhớ
1. Tiến trình: `top`/`htop`, `ps -ef`, `kill`, `kill -9`, `pkill`, `bg`/`fg`, `renice`.
2. Dịch vụ: `systemctl status/start/restart/reload/enable/is-active/is-enabled`.
3. Cron: `crontab -l/-e/-r/-v`, `@reboot command`.
4. Mạng: `ping`, `dig`, `ss`/`netstat -pnltu`, `curl`, `wget`, `traceroute`, `mtr`, `nmap`.
5. Truyền file: ưu tiên `scp`/`sftp` (mã hóa qua SSH) thay vì `ftp`.

### Checklist tự kiểm tra cuối buổi
- [ ] Tìm được PID của một dịch vụ và dừng bằng `kill` (hoặc `awk` + `xargs kill -9`).
- [ ] Phân biệt `systemctl restart` vs `reload` và `is-active` vs `is-enabled`.
- [ ] Dùng được `crontab -l` / `-e` và hiểu `@reboot`.
- [ ] Biết dùng `dig`, `ss`, `curl`, `mtr` để chẩn đoán lỗi mạng/cổng.
- [ ] Truyền file an toàn bằng `scp` hoặc `sftp`.
