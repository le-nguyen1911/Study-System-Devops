## Bảng nguồn tài liệu cho Ngày 10

Ngày 10 tổng hợp kiến thức từ **1 cheat sheet lệnh**, **1 bộ slide tổng kết Linux** và **1 checklist hoàn thành module** trong bộ tài liệu gốc:

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Tài liệu trùng lặp & Lý do chọn nguồn chính |
|---|---|---|---|
| **1. Environment Variables & `$PATH`** | `Lesson 3. Linux Server Administration/Linux Command.pdf` | Mục 13 (p.6) | Giữ nguyên toàn bộ lệnh `env`, `echo $VARIABLE`, `export VARIABLE=value`, `echo $PATH`, `export PATH=$PATH:/new/path`. |
| **2. Bash Shell Scripting cơ bản** | `Lesson 3. Linux Server Administration/Linux Command.pdf` | Mục 11 & Mục 16 (p.5, 7) | Giữ nguyên toán tử nối lệnh (`;`, `&&`, `||`, `&`), shebang `#!/bin/bash`, tham số `$0..${11}`, cấu trúc `if`, `for`, `while`, `function`. |
| **3. Quy trình thực hành SSH Key & SCP** | `NEW handouts + checklists/02 - Linux Checklist.pdf` | p.6 (*Check your progress 4/4*) | Đúng 5 bước thực hành gốc: tạo server, tạo SSH Key pair, copy Bash script qua SCP, thực thi trên remote server và xóa tài nguyên sau khi xong. |
| **4. Mini-Project Module 2 (Web Stack)** | `Lesson 3. Linux Server Administration/LinuxSlides.pdf` | Slide 13 | Hai bài capstone gốc: Website tĩnh trên **CentOS 7 (`httpd` + HTML templates)** và **WordPress trên Ubuntu 18 (`apache2`, `mysql`, `PHP`)**. |
| **5. Rà soát toàn bộ năng lực M02** | `NEW handouts + checklists/02 - Linux Checklist.pdf` | p.2–6 | Checklist 16 chủ đề Linux cốt lõi trước khi sang Module M03 (Vagrant). |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Quản lý biến môi trường (`env`, `export`, `$PATH`) và các toán tử nối lệnh (`;`, `&&`, `||`, `&`).
- Viết **Bash shell script** cơ bản (`#!/bin/bash`, tham số `$0..$9`, `if`, `for`, `while`, `function`).
- Nắm quy trình dùng **SSH Key Pair** kết hợp **`scp`** để triển khai và chạy Bash script trên server từ xa (nhớ dọn tài nguyên cloud sau khi lab xong).
- Hiểu đề bài **Mini-Project cuối M02** từ `LinuxSlides.pdf` Slide 13 (Static website trên CentOS 7 / WordPress trên Ubuntu).

---

## 1. Environment Variables & `$PATH`

Theo `Linux Command.pdf` (Mục 13, p.6):

| Lệnh | Công dụng |
|---|---|
| `env` | Hiển thị toàn bộ biến môi trường |
| `echo $VARIABLE` | In giá trị của biến môi trường `VARIABLE` |
| `export VARIABLE=value` | Gán và xuất biến môi trường cho các tiến trình con |
| `echo $PATH` | In biến môi trường `$PATH` |
| `export PATH=$PATH:/new/path` | Thêm `/new/path` vào cuối `$PATH` |

---

## 2. Toán tử nối lệnh & Bash Shell Scripting

### 2.1. Toán tử nối lệnh trong script (`Linux Command.pdf` Mục 11, p.5)

| Cú pháp | Ý nghĩa |
|---|---|
| `command1 ; command2` | Chạy `command1`, xong rồi chạy `command2` (bất kể thành công hay thất bại) |
| `command1 && command2` | Chỉ chạy `command2` **nếu `command1` thành công** |
| `command1 || command2` | Chỉ chạy `command2` **nếu `command1` thất bại** |
| `command &` | Chạy `command` ở chế độ nền (background) |

### 2.2. Cú pháp Bash Shell Scripting (`Linux Command.pdf` Mục 16, p.7)

```bash
#!/bin/bash                              # Shebang chỉ định trình thông dịch script
# $0, $1, ..., $9, ${10}, ${11}          # Các tham số dòng lệnh truyền vào script

if [condition]; then
  ...
fi

for i in {1..10}; do
  ...
done

while [condition]; do
  ...
done

function name() {
  ...
}
```

> **Lưu ý cú pháp Bash thực tế:** Khi viết thật trên terminal, bắt buộc phải có **dấu cách** bên trong `[ condition ]` (ví dụ `if [ -f "$1" ]; then`).

---

## 3. Quy trình SSH Key Pair & Thực thi Script từ xa

Theo `02 - Linux Checklist.pdf` (Trang 6 — *SSH - Secure Shell*):

```mermaid
flowchart LR
  S1["1. Tạo remote server"] --> S2["2. Tạo SSH Key Pair<br/>trên máy cá nhân"]
  S2 --> S3["3. Copy Bash script<br/>qua SCP"]
  S3 --> S4["4. Thực thi Bash script<br/>trên remote server"]
  S4 --> S5["5. Xóa server/Droplet<br/>khi hoàn tất lab!"]
```

> **Cảnh báo chi phí (từ `02 - Linux Checklist.pdf` p.6):** Nếu thực hành bằng server cloud trả phí (như Droplet trên DigitalOcean hoặc EC2), **đừng quên xóa server ngay sau khi hoàn thành** (*"Don't forget to delete Droplet when you are done!"*).

---

## 4. Mini-Project Module 2 (`LinuxSlides.pdf` Slide 13)

Slide 13 của `LinuxSlides.pdf` đưa ra hai bài thực hành tổng hợp kết thúc phần Linux:

| Dự án | Hệ điều hành | Stack kỹ thuật theo slide gốc |
|---|---|---|
| **Website tĩnh** | **CentOS 7** | `httpd` service & HTML Templates |
| **WordPress** | **Ubuntu 18** | `Apache2`, `MySQL` & `PHP` + WordPress Template |
| **Tự động hóa (bước tiếp theo ở M03)** | Vagrant | Vagrant provisioning (*Practice Linux & Vagrant*) |

*Phần lời giải mẫu đầy đủ từng bước và script tự động hóa nằm trong tab **Lab chính** của Ngày 10 (`day-10.json`).*

---

## 5. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `Linux Command.pdf` viết minh họa `if [condition]; then ... fi` và `while [condition]; do ... done` không có dấu cách sau `[` và trước `]` (giữ nguyên trích dẫn ở mục 2.2 và đã lưu ý phải thêm khoảng trắng khi chạy thật).
  - Các phiên bản OS trong `LinuxSlides.pdf` Slide 13 (**CentOS 7**, **Ubuntu 18**) là phiên bản cũ tại thời điểm soạn khóa học.
  - Phần chi tiết hardening `/etc/ssh/sshd_config` và `trap`/`set -euo pipefail` được mở rộng thêm trong `day-10.json` và Chương 2 & 5 của `Linux-Basics-Course-Study-Guide-1-1.pdf` (không nằm trong 3 file PDF ngắn trích ở trên).
- **Bổ sung (ngoài tài liệu gốc):**
  - Nhắc lại cảnh báo khoảng trắng trong `[ condition ]` để tránh lỗi cú pháp `command not found` khi mới viết Bash script.

---

## Tóm tắt nhanh & Checklist hoàn thành Module M02 (`02 - Linux Checklist.pdf`)

- [ ] Setup Linux VM / VirtualBox & hiểu Linux File System.
- [ ] Thành thạo lệnh CLI cơ bản, `vi`/`vim`, Users & Permissions, Pipes & Redirects.
- [ ] Quản lý gói phần mềm (`rpm`/`yum` hoặc `dpkg`/`apt`), dịch vụ (`systemctl`), tiến trình (`ps`/`top`/`kill`).
- [ ] Hiểu Environment Variables (`export`, `$PATH`), viết và chạy được Bash script (`#!/bin/bash`, `if`, `for`, `while`, `function`).
- [ ] Hiểu Networking cơ bản và thực hiện được quy trình SSH Key Pair + `scp` chạy script từ xa.
- [ ] Sẵn sàng bước sang **Module M03: Vagrant & Multi-VM**!
