## Bảng nguồn tài liệu cho Ngày 3

Ngày 3 tổng hợp kiến thức từ **9 file PDF** và **1 file lệnh thực hành** trong bộ tài liệu gốc (bỏ qua các trang tiêu đề/trang trắng không chứa nội dung ở `Welcome-to-Shell-Slides.pdf` p.4–7, 10–11; `Linux-Directory-Structure-Slides.pdf` p.5–8; `02 - Linux Handout.pdf` p.2, 13, 20, 33):

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Tài liệu trùng lặp & Lý do chọn nguồn chính |
|---|---|---|---|
| **1. Open Source, 5 Nguyên tắc & Distro Linux** | `Lesson 3. Linux Server Administration/LinuxSlides.pdf` | Slides 4–12 | `02 - Linux Handout.pdf` (p.11–12) có nhắc lại UNIX/Linux; chọn `LinuxSlides.pdf` làm nguồn chính vì trình bày đủ 5 nguyên tắc Linux và phân loại RPM vs Debian rõ ràng. |
| **2. Kiến trúc OS, Kernel vs Application Layer** | `NEW handouts + checklists/02 - Linux Handout.pdf` | Slides 3–11 | Trùng một phần khái niệm OS ở `Linux-Basics-Course-Study-Guide-1-1.pdf`; chọn `02 - Linux Handout.pdf` vì có sơ đồ phân tầng Hardware → Kernel → Application Layer trực quan. |
| **3. Boot Sequence & `systemd` Targets** | `Lesson 5. Ansible/Linux-Basics-Course-Study-Guide-1-1.pdf` | Chương Core Concepts (Boot/systemd) | Chỉ có trong Study Guide (các slide cơ bản không đi sâu 4 bước BIOS → GRUB2 → Kernel → `systemd`). *(Ghi chú: CẦN KIỂM TRA số trang chính xác phần Boot Sequence trong Study Guide 276 trang nếu cần đối chiếu từng trang).* |
| **4. Shell, Prompt, `root`, Tilde `~`, Built-in vs External** | `Lesson 2/.../02_Directories/Welcome-to-Shell-Slides.pdf` & `Study Guide` | Slides 3–18 (Shell) & p.16–19 (Study Guide) | `02 - Linux Handout.pdf` (p.34–35) giải thích thêm CLI vs GUI; gộp bổ sung định nghĩa CLI/Terminal từ Handout, giữ cấu trúc chính từ `Welcome-to-Shell-Slides.pdf`. |
| **5. Cấu trúc thư mục FHS (18 thư mục gốc)** | `Lesson 2/.../02_Directories/Linux-Directory-Structure-Slides.pdf` & `Lesson 3/Linux Directories.pdf` | Slides 4–22 & Trang 1–4 | `02 - Linux Handout.pdf` (p.21–32) giải thích thêm lý do tách `/usr/local` vs `/opt` và dotfiles; kết hợp 3 nguồn theo bảng chuẩn, không lặp lại ý trùng. |
| **6. Lệnh điều hướng & `ls`, `mkdir`, `$PATH`** | `Essential-Linux-Commands.pdf`, `Listing-Files-and-Understanding-ls-Output.pdf`, `Working-with-Directories.pdf`, `1. linux commands.txt` | Toàn bộ (12s, 15s, 10s, 52 dòng) | Các file tách riêng từng chủ đề, không mâu thuẫn; giữ nguyên 100% lệnh, cờ và ví dụ output gốc. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Trình bày được khái niệm Open Source, **5 nguyên tắc thiết kế cốt lõi của Linux** và phân biệt hai họ phân phối server phổ biến (**RPM-based** vs **Debian-based**).
- Hiểu vai trò của **Hệ điều hành**, **Linux Kernel** (Resource/File/Device/Security/Network Management) và **4 bước khởi động (Boot Sequence)** từ BIOS đến `systemd`.
- Phân biệt được **GUI vs CLI/Terminal/Shell**, vai trò tài khoản siêu người dùng **`root` (`#`)** vs user thường (`$`), lệnh built-in vs external (`type`).
- Giải thích được chức năng của **18 thư mục gốc chuẩn FHS** (đặc biệt `/etc`, `/var`, `/opt` vs `/usr/local`, `/proc`, `/dev`, `/tmp`) và sử dụng thành thạo `pwd`, `cd`, `ls -laFtrRd`, `tree`, `cat`, `man`, `mkdir -p`, `rmdir`, `rm -rf`.

---

## 1. Tổng quan Linux, Mã nguồn mở & 5 Nguyên tắc thiết kế

Theo `LinuxSlides.pdf` (Slides 4–12) và `02 - Linux Handout.pdf` (Slides 11–12):

### 1.1. Open Source là gì?
- **Open source software** là phần mềm có mã nguồn mà bất kỳ ai cũng có thể xem (**inspect**), chỉnh sửa (**modify**) và cải tiến (**enhance**).
- **Hiểu lầm phổ biến:** *"Open source chỉ có nghĩa là miễn phí?"* → **Không đúng.** Bản chất là quyền truy cập và tự do sửa đổi mã nguồn, không đơn thuần là giá tiền.

### 1.2. Lịch sử ngắn gọn & Tiêu chuẩn POSIX
- **1970 (UNIX):** Nhiều hệ điều hành được xây dựng trên nền UNIX.
- **1991 (Linux):** Do **Linus Torvalds** tạo ra, phát triển song song như một bản clone của UNIX ("unix-like") nhưng **không dùng mã nguồn của UNIX**.
- **POSIX (Portable Operating System Interface):** Tiêu chuẩn giúp các hệ điều hành họ UNIX (như Linux và macOS) tương thích về dòng lệnh và cấu trúc file, trong khi Windows có kiến trúc hoàn toàn khác.

### 1.3. 5 Nguyên tắc thiết kế của Linux (`LinuxSlides.pdf` Slide 7)
1. **Everything is a file (Including Hardware):** Mọi thứ trong hệ thống đều được biểu diễn như một file descriptor — từ văn bản, ảnh, câu lệnh (`pwd`, `ls`), thư mục (file chứa danh sách tên file khác) cho đến thiết bị phần cứng (`/dev/...` như máy in, bàn phím, USB).
2. **Small Single purpose Programs:** Mỗi chương trình/công cụ chỉ làm tốt một việc cụ thể.
3. **Ability to chain programs together for complex operations:** Có thể nối các chương trình nhỏ lại với nhau (qua pipe `|`) để xử lý tác vụ phức tạp.
4. **Avoid Captive User Interface:** Tránh giao diện đồ họa gò bó; ưu tiên dòng lệnh để dễ tự động hóa.
5. **Configuration data stored in text file:** Mọi cấu hình hệ thống và dịch vụ đều lưu trong file văn bản thuần (ví dụ trong `/etc/`).

### 1.4. Vì sao DevOps dùng Linux & Các Distro phổ biến
- **Lý do (`LinuxSlides.pdf` Slide 8):** Mã nguồn mở, cộng đồng hỗ trợ lớn, chạy trên nhiều loại phần cứng, tùy biến cao, **hầu hết server trên thế giới chạy Linux**, dễ tự động hóa và bảo mật tốt.
- **Hai họ Linux Server phổ biến nhất hiện nay (`LinuxSlides.pdf` Slides 10–12):**

| Nhóm nền tảng | Các bản phân phối (Distro) tiêu biểu | Ứng dụng phổ biến |
|---|---|---|
| **RPM-based** | Red Hat Enterprise Linux (RHEL), CentOS, Oracle Linux | Hệ thống doanh nghiệp, server truyền thống |
| **Debian-based** | Ubuntu Server, Debian, Kali Linux | Cloud, container, môi trường học & triển khai nhanh |
| **Desktop Linux khác** | Linux Mint, Arch Linux, Fedora, openSUSE | Máy cá nhân có giao diện đồ họa |

---

## 2. Hệ điều hành, Linux Kernel & User Space

Theo `02 - Linux Handout.pdf` (Slides 3–11):

### 2.1. Vai trò của Hệ điều hành (OS)
Thay vì để từng ứng dụng (như trình duyệt) phải giao tiếp trực tiếp với phần cứng phức tạp, OS đóng vai trò **lớp trừu tượng (abstraction layer)** ở giữa, quản lý 5 nhóm tác vụ chính:
1. **Resource Allocation & Management:**
   - **Process Management (CPU):** 1 CPU chỉ xử lý 1 tác vụ tại một thời điểm; OS quyết định tiến trình nào được dùng CPU, khi nào và trong bao lâu (chuyển đổi rất nhanh).
   - **Memory Management (RAM):** Cấp phát bộ nhớ làm việc hữu hạn cho từng ứng dụng.
   - **Storage Management (Hard Drive / Secondary Memory):** Lưu trữ dữ liệu lâu dài (file, cấu hình, ảnh, video) theo cấu trúc cây thư mục.
2. **File Management:** Tổ chức lưu trữ dữ liệu có cấu trúc thành thư mục.
3. **Device Management:** Giao tiếp với thiết bị phần cứng thông qua **device drivers**, theo dõi và phân phối quyền dùng thiết bị.
4. **Security:** Quản lý người dùng (**Users**) và phân quyền (**Permissions**) tách biệt không gian riêng.
5. **Networking:** Quản lý IP và Ports, truyền gói tin đi và điều phối gói tin đến đúng tiến trình.

### 2.2. Linux Kernel & Application Layer
- **Kernel** là trái tim của OS, được nạp đầu tiên khi khởi động, gồm device drivers, dispatcher, scheduler, file system... Kernel khởi tạo tiến trình cho app, cấp phát tài nguyên và thu hồi khi app tắt.
- **Cùng Linux Kernel, khác Application Layer:** Ubuntu, Mint, CentOS, Debian (và cả Android) dùng chung nhân **Linux Kernel**, chỉ khác lớp ứng dụng và công cụ quản lý gói phía trên. (macOS/iOS dùng nhân khác).
- Kiểm tra phiên bản Kernel đang chạy bằng lệnh:
  ```bash
  uname -r
  ```
  Ví dụ output: `4.15.0-72-generic` (`kernel.major.minor-patch-distro`).

![Kiến trúc Linux Kernel và các bản phân phối](/images/days/day-03/linux-kernel-distros.webp)

### 2.3. Client OS vs Server OS
- **Client OS:** Dành cho máy cá nhân, có đầy đủ GUI và ứng dụng người dùng.
- **Server OS:** Nhẹ và hiệu năng cao hơn vì **không cài GUI** hay ứng dụng giải trí dư thừa; chủ yếu thao tác qua **CLI**.

---

## 3. Quá trình Khởi động (Boot Sequence) & `systemd` Targets

Theo `Linux-Basics-Course-Study-Guide-1-1.pdf` (Chương Core Concepts — Boot & `systemd`) và `1. linux commands.txt` (lệnh `/boot/grub2/`):

```mermaid
flowchart LR
  B["1. BIOS POST<br/>Kiểm tra phần cứng"] --> G["2. Boot Loader (GRUB2)<br/>Chọn & nạp Kernel"]
  G --> K["3. Kernel Init<br/>Mount rootfs, khởi tạo drivers"]
  K --> S["4. INIT (systemd PID 1)<br/>Khởi chạy services & target"]
```

1. **BIOS / UEFI POST (Power-On Self-Test):** Kiểm tra phần cứng cơ bản (RAM, CPU, ổ đĩa) và tìm thiết bị khởi động.
2. **Boot Loader (`GRUB2`):** Cấu hình nằm trong `/boot/grub2/` (trên CentOS/RHEL) hoặc `/boot/grub/`. Nạp nhân Linux Kernel và `initramfs` vào RAM.
3. **Kernel Initialization:** Kernel tự giải nén, nhận diện phần cứng, nạp drivers và mount hệ thống file gốc (`/`).
4. **INIT (`systemd` — PID 1):** Tiến trình đầu tiên được Kernel gọi (`/sbin/init -> /lib/systemd/systemd`), khởi chạy các dịch vụ hệ thống theo **Target** (thay thế khái niệm Runlevel cũ):
   - `multi-user.target` (tương đương Runlevel 3): Chế độ dòng lệnh nhiều người dùng (chuẩn Server).
   - `graphical.target` (tương đương Runlevel 5): Chế độ có giao diện đồ họa (Desktop).
   - Kiểm tra target mặc định hiện tại: `systemctl get-default`.

---

## 4. Shell, Terminal & Siêu người dùng `root`

Theo `Welcome-to-Shell-Slides.pdf` (Slides 3–18), `02 - Linux Handout.pdf` (Slides 34–35) và `Linux-Basics-Course-Study-Guide-1-1.pdf` (Slides 16–19):

### 4.1. Phân biệt GUI, Terminal, CLI và Shell
- **GUI (Graphical User Interface):** Giao diện đồ họa có nút bấm, cửa sổ.
- **CLI (Command Line Interface):** Giao diện dòng lệnh nơi người dùng gõ lệnh và nhận kết quả dạng văn bản. Mạnh mẽ hơn GUI, phù hợp thao tác hàng loạt và là **giao diện duy nhất trên Server Linux**.
- **Terminal:** Cửa sổ ứng dụng nhận lệnh từ bàn phím và in kết quả ra màn hình.
- **Shell:** Chương trình thông dịch dòng lệnh (**command line interpreter** — phổ biến nhất là `bash`, ngoài ra có `zsh`, `sh`) nhận lệnh từ người dùng và gửi tới Kernel thực thi.

### 4.2. Dấu nhắc lệnh (Prompt) & Siêu người dùng `root`
- **User thường:** Dấu nhắc thường kết thúc bằng **`$`** (ví dụ `[jason@linuxsvr ~]$` hoặc `jason@linuxsvr:~>`). Chỉ làm được các tác vụ trong phạm vi quyền hạn của mình.
- **Superuser (`root`):** Dấu nhắc kết thúc bằng **`#`** (ví dụ `[root@linuxsvr:~]#`). `root` có toàn quyền trên hệ thống (cài/gỡ phần mềm, bật/tắt dịch vụ, sửa cấu hình `/etc`). Trong vận hành thực tế, dùng tài khoản thường hàng ngày và chỉ nâng quyền khi cần thiết (`sudo -i`).

### 4.3. Mở rộng dấu ngã (`~` — Tilde Expansion)
Ký hiệu `~` đại diện cho thư mục cá nhân (`$HOME`):
- `~` → thư mục home của user hiện tại
- `~jason` → `/home/jason`
- `~root` → `/root`
- `~ftp` → `/var/ftp`

### 4.4. Cấu trúc lệnh & Phân biệt Built-in vs External Command
Cú pháp chung: `command <options> <arguments>` (ví dụ `echo -n Hello`, trong đó `echo` là command, `-n` là option, `Hello` là argument).

- **Internal / Built-in Commands:** Tích hợp sẵn trong Shell (như `echo`, `cd`, `pwd`, `set`).
- **External Commands:** Là các file chương trình độc lập nằm trên ổ đĩa (như `mv`, `cp`, `date`, `uptime`, `mkdir`).
- Kiểm tra loại lệnh bằng `type`:
  ```bash
  type echo    # echo is a shell built-in
  type mv      # mv is hashed (/bin/mv)
  ```

---

## 5. Cấu trúc Cây Thư mục Chuẩn FHS (18 Thư mục Gốc)

Theo `Linux-Directory-Structure-Slides.pdf` (Slides 4–22), `Linux Directories.pdf` (Trang 1–4) và `02 - Linux Handout.pdf` (Slides 21–32):

- Khác với Windows chia nhiều ổ gốc (`C:\`, `D:\`), hệ thống file Linux có cấu trúc **cây phân cấp duy nhất (single hierarchical tree)** bắt đầu từ thư mục gốc **`/`** (root). Ngăn cách giữa các thư mục luôn dùng dấu gạch chéo xuôi **`/`** (forward slash).

![Cây thư mục chuẩn FHS bắt đầu từ thư mục gốc /](/images/days/day-03/fhs-tree.webp)

### 5.1. Bảng tham chiếu đầy đủ các thư mục gốc FHS

| Thư mục | Tên gọi & Chức năng chính | Ví dụ & Lệnh liên quan trong tài liệu |
|---|---|---|
| **`/`** | **Root:** Đỉnh của toàn bộ cây thư mục Linux | Điểm gốc của mọi đường dẫn |
| **`/bin`** | **Binaries:** File nhị phân thực thi thiết yếu cho mọi user | `ls /bin`, `cp`, `mv`, `rm`, `echo`, tìm đường dẫn bằng `which <cmd>` |
| **`/sbin`** | **System Binaries:** Lệnh quản trị hệ thống dành cho `root`/admin | `ifconfig`, `route`, `shutdown -h now`, `reboot`, `service` |
| **`/etc`** | **Configuration Files:** Toàn bộ file cấu hình dạng văn bản thuần | `/etc/passwd`, `/etc/group`, `/etc/hostname`, `/etc/resolv.conf`, `/etc/network/interfaces`, `/etc/iptables` |
| **`/home`** | **User Home Directories:** Thư mục cá nhân của các user thường | `/home/username`, chứa `.bashrc`, `.profile` |
| **`/root`** | Thư mục cá nhân riêng của tài khoản siêu người dùng `root` | Không nằm trong `/home` để tách biệt khi mount phân vùng |
| **`/var`** | **Variable Data:** Dữ liệu thay đổi liên tục (log, spool, web, cache) | `/var/log/syslog`, `/var/www`, `/var/spool`, `/var/cache`, `truncate -s 0 /var/log/syslog` |
| **`/usr`** | **User Programs/Utilities:** Chương trình, thư viện, tài liệu của hệ thống | `/usr/bin`, `/usr/sbin`, `/usr/lib`, `/usr/share/man`, `/usr/local` |
| **`/usr/local`** | Phần mềm bạn tự cài thêm (không thuộc gói OS gốc), dùng chung mọi user | Chia theo cấu trúc con: `/usr/local/bin/myapp`, `/usr/local/etc/myapp.conf`, `/usr/local/lib/` |
| **`/opt`** | **Optional Software:** Phần mềm bên thứ 3 cài thêm không tách lẻ thành phần | `/opt/myapp/bin`, `/opt/myapp/lib`, `/opt/google/chrome`, cấu hình có thể ở `/etc/opt/myapp` |
| **`/tmp`** | **Temporary Space:** Chứa file tạm của hệ thống/ứng dụng, thường xóa khi reboot | `mktemp`, `tmpwatch`, `session.save_path` |
| **`/boot`** | **Boot Files:** Nhân Kernel, initramfs và cấu hình Boot Loader (GRUB) | `/boot/grub2/`, `update-grub` |
| **`/dev`** | **Device Files:** File đại diện cho thiết bị phần cứng | `lsblk`, `fdisk`, `mkfs`, `/dev/ttyUSB0`, `/dev/null` |
| **`/proc`** | **Process/Resource Info:** Hệ thống file ảo thông tin tiến trình & tài nguyên | `cat /proc/cpuinfo`, `cat /proc/meminfo`, `cat /proc/uptime`, `/proc/sys` |
| **`/sys`** | **System/Kernel View:** Giao diện xem và tinh chỉnh tham số thiết bị của Kernel | `sysctl`, `/sys/path/to/parameter` |
| **`/lib`, `/lib64`** | **System Libraries:** Thư viện dùng chung (32-bit và 64-bit) cho `/bin` và `/sbin` | `ldconfig` |
| **`/media`** | Điểm mount tự động cho thiết bị gắn ngoài tháo lắp được | USB, CD-ROM |
| **`/mnt`** | Điểm mount tạm thời cho sysadmin gắn ổ đĩa/filesystem thủ công | `mount /dev/sdb1 /mnt` |
| **`/srv`** | **Service Data:** Dữ liệu phục vụ các dịch vụ mạng | `/srv/www`, `/srv/ftp` |
| **`/lost+found`** | Lưu các mảnh file được phục hồi sau khi kiểm tra lỗi filesystem (`fsck`) | Tự tạo ở gốc mỗi phân vùng ext4 |
| *(Bổ sung slide cũ)* | `/cgroup` (Control Groups), `/selinux` (SELinux info), `/export` (Shared FS) | Xuất hiện trong `Linux-Directory-Structure-Slides.pdf` p.9–11 |

![Tổng quan các thư mục gốc trên cây hệ thống Linux](/images/days/day-03/fhs-root-folders.webp)

### 5.2. Phân biệt `/usr/local` vs `/opt` & File ẩn (Dotfiles)
- **Khi nào cài vào `/usr/local` vs `/opt`?** (`02 - Linux Handout.pdf` p.25–26 & `Linux-Directory-Structure-Slides.pdf` p.14–20):
  - `/usr/local`: Dùng cho phần mềm **tách thành phần** vào `bin/`, `etc/`, `lib/` chung (ví dụ `/usr/local/bin/myapp`, `/usr/local/etc/myapp.conf`), hoặc đặt cả gói tại `/usr/local/<app>/`.
  - `/opt`: Dùng cho phần mềm đóng gói **nguyên khối không tách rời** (ví dụ `/opt/avg/`, `/opt/google/chrome`).
- **Hidden Files (Dotfiles):** File có tên bắt đầu bằng dấu chấm `.` (ví dụ `.bashrc`, `.profile`). Mặc định bị ẩn để tránh xóa nhầm cấu hình quan trọng; hiển thị bằng `ls -a`.

---

## 6. Lệnh Điều hướng & Kiểm tra Hệ thống Cơ bản

Tổng hợp nguyên văn từ `Essential-Linux-Commands.pdf`, `Listing-Files-and-Understanding-ls-Output.pdf`, `Working-with-Directories.pdf` và `1. linux commands.txt`:

### 6.1. Lệnh kiểm tra thông tin & trợ giúp
| Lệnh | Chức năng | Ghi chú / Phím tắt |
|---|---|---|
| `whoami` | Hiển thị tên user đang đăng nhập | Dùng kiểm tra đang là user thường hay `root` |
| `pwd` | **Present Working Directory** — in đường dẫn thư mục hiện tại | Luôn kiểm tra trước khi xóa/sửa file |
| `cat /etc/os-release` | Xem thông tin bản phân phối Linux đang chạy | Chuẩn trên Ubuntu, CentOS, Debian |
| `free -m` | Xem dung lượng RAM đã dùng và còn trống theo **MB** | Ngoài ra `uptime` / `cat /proc/uptime` xem thời gian chạy |
| `clear` | Xóa sạch màn hình terminal hiện tại | Không xóa lịch sử lệnh |
| `man <command>` | Mở trang hướng dẫn chi tiết (**online manual**) | Nhấn `Space` sang trang kế, nhấn `q` để thoát |
| `exit` | Thoát khỏi phiên shell hiện tại | Quay về user trước nếu đang `sudo -i` |

### 6.2. Điều hướng thư mục & Biến `$PATH`
- **Các đường dẫn viết tắt (`Working-with-Directories.pdf` Slide 4):**
  - `.` : Thư mục hiện tại (*this directory*).
  - `..` : Thư mục cha (*the parent directory*).
  - `cd [dir]` : Di chuyển tới thư mục `dir`; gõ `cd` không tham số để về ngay thư mục Home (`~`).
  - `cd -` : Quay lại thư mục liền trước đó (*previous directory*).
- **Thực thi lệnh và `$PATH` (`Working-with-Directories.pdf` Slide 6):**
  - Biến `$PATH` quyết định danh sách thư mục mà Shell tìm kiếm khi bạn gõ tên lệnh.
  - Nếu một chương trình/script không nằm trong `$PATH`, bạn phải chỉ định **đường dẫn đầy đủ** (`/full/path/to/command`) hoặc đường dẫn tương đối **`./command`** (chạy file trong thư mục hiện tại).

### 6.3. Liệt kê file với `ls` & `tree` (`Listing-Files-and-Understanding-ls-Output.pdf`)
Khi chạy `ls -l`, mỗi dòng gồm 7 cột thông tin:
```text
-rw-rw-r-- 1 jason users 10400 Sep 27 08:52 sales.data
```
1. **Permissions:** `-rw-rw-r--` (ký tự đầu: `-` file thường, `d` thư mục, `l` symbolic link)
2. **Number of links:** `1`
3. **Owner name:** `jason`
4. **Group name:** `users`
5. **File size (bytes):** `10400`
6. **Last modification time:** `Sep 27 08:52`
7. **File name:** `sales.data`

**Bảng tổng hợp các cờ `ls` và `tree`:**

| Lệnh / Cờ | Tác dụng |
|---|---|
| `ls -a` | Hiển thị tất cả file, bao gồm file ẩn (dotfiles bắt đầu bằng `.`) |
| `ls -l` | Hiển thị dạng danh sách chi tiết (Long listing format) |
| `ls -la` / `ls -al` | Kết hợp `-l` và `-a` |
| `ls -F` | Gắn ký hiệu phân loại: `/` (Directory), `@` (Symbolic link), `*` (Executable) |
| `ls -t` | Sắp xếp theo thời gian chỉnh sửa, mới nhất ở trên cùng |
| `ls -r` | Đảo ngược thứ tự sắp xếp |
| `ls -latr` | Liệt kê chi tiết cả file ẩn, xếp theo thời gian đảo ngược (file mới nhất ở cuối) |
| `ls -R` | Liệt kê đệ quy toàn bộ thư mục con bên trong |
| `ls -d` | Chỉ liệt kê tên bản thân thư mục đó, không liệt kê nội dung bên trong |
| `ls --color` | Tô màu phân biệt file/thư mục |
| `tree -d` / `tree -C` | Hiển thị cây thư mục trực quan (`-d` chỉ hiện thư mục, `-C` tô màu) |

### 6.4. Tạo/xóa thư mục & Quy tắc tên có khoảng trắng
- `mkdir [-p] directory` : Tạo thư mục mới (cờ `-p` tự tạo các thư mục cha còn thiếu). Có thể tạo nhiều thư mục cùng lúc: `mkdir Europe Africa America`.
- `rmdir [-p] directory` : Xóa thư mục **rỗng**.
- `rm -rf directory` : Xóa đệ quy toàn bộ thư mục và file bên trong (cẩn thận khi dùng).
- **Xử lý khoảng trắng trong tên file/thư mục (`Listing-Files` Slides 12–13):**
  - *Khuyến nghị:* Hạn chế tối đa dấu cách; thay bằng gạch ngang `-`, gạch dưới `_` hoặc `CamelCase`.
  - Nếu bắt buộc có dấu cách: bọc toàn bộ tên trong ngoặc kép (`"My Folder"`) hoặc escape bằng dấu gạch chéo ngược (`My\ Folder`).

---

## 7. Lỗi thường gặp & Cách khắc phục (Troubleshooting)

> **Bổ sung (ngoài tài liệu gốc):** Tổng hợp các lỗi thực hành CLI phổ biến ở Ngày 3 khi mới làm quen Linux.

| Lỗi gặp phải | Nguyên nhân | Cách khắc phục |
|---|---|---|
| `command not found` khi chạy script vừa tạo | Thư mục hiện tại `.` không nằm trong `$PATH` | Chạy với tiền tố `./ten_script` hoặc đường dẫn đầy đủ |
| `cd: too many arguments` | Tên thư mục có khoảng trắng nhưng không bọc ngoặc kép | Bọc `"My Project"` hoặc dùng `My\ Project` |
| `mkdir: cannot create directory ...: No such file or directory` | Tạo nhiều tầng thư mục con khi thư mục cha chưa tồn tại | Thêm cờ `-p`: `mkdir -p a/b/c` |
| `rmdir: failed to remove ...: Directory not empty` | Thư mục còn chứa file hoặc file ẩn (`.`) bên trong | Kiểm tra bằng `ls -la`, dọn file hoặc dùng `rm -rf` cẩn thận |
| `Permission denied` | Đang chạy bằng user thường (`$`) trên thư mục hệ thống (`/etc`, `/root`) | Kiểm tra bằng `whoami`, dùng `sudo` nếu có quyền quản trị |

---

## 8. Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

### Tóm tắt nhanh
- Linux vận hành theo **5 nguyên tắc** (mọi thứ là file, chương trình nhỏ đơn mục đích, nối qua pipe, tránh GUI gò bó, cấu hình bằng text file).
- Kiến trúc gồm **Hardware → Kernel → Application Layer**; Boot Sequence qua **4 bước (BIOS POST → GRUB2 → Kernel → `systemd` PID 1)**.
- Shell là trình thông dịch lệnh (`$` cho user thường, `#` cho `root`), dùng `type` để phân biệt built-in vs external command.
- Hệ thống file Linux có **1 gốc duy nhất `/`** với 18 thư mục FHS tiêu chuẩn; nắm chắc `/etc`, `/var/log`, `/opt` vs `/usr/local`, `/proc`, `/dev`, `/tmp`.

### Checklist tự đánh giá
- [ ] Giải thích được sự khác nhau giữa **Linux Kernel** và một **Linux Distro** (Ubuntu, CentOS).
- [ ] Kể được 4 bước trong **Boot Sequence** và phân biệt `multi-user.target` vs `graphical.target`.
- [ ] Phân biệt được công dụng của `/etc`, `/var`, `/opt`, `/usr/local`, `/proc`, `/dev`, `/tmp`.
- [ ] Dùng thành thạo `pwd`, `cd -`, `ls -latr`, `ls -F`, `mkdir -p`, `type`, `man`, `uname -r`.
