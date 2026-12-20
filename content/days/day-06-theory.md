## Bảng nguồn tài liệu cho Ngày 6

Ngày 6 tổng hợp kiến thức từ **1 bộ slide chuyên sâu về phân quyền**, **1 cheat sheet lệnh** và **3 file thực hành** trong bộ tài liệu gốc (bỏ qua 3 trang trống/chỉ chứa ảnh bảng ở p.8, p.12, p.22 của PDF phân quyền — đã trích 2 bảng rõ nét nhất thành ảnh WebP):

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Tài liệu trùng lặp & Lý do chọn nguồn chính |
|---|---|---|---|
| **1. Quyền `rwx`, `u/g/o/a`, File vs Directory & Groups** | `Lesson 2. Do Lab Everything/Linux_Training/03_Permission/File-and-Directory-Permissions-Explained.pdf` | Slides 3–7, 15–16 | Trình bày đầy đủ ý nghĩa khác nhau của `r`, `w`, `x` giữa file và thư mục, cùng quy tắc kiểm tra ngược lên `/` khi lỗi quyền. |
| **2. Chuyển đổi Symbolic ↔ Binary ↔ Octal (`chmod`)** | `.../03_Permission/File-and-Directory-Permissions-Explained.pdf` | Slides 9–14 | Kết hợp bảng ảnh gốc `permissions-octal-table.webp` (trích từ PDF). |
| **3. `chown`, `chgrp` & `chmod` cơ bản** | `Lesson 3. Linux Server Administration/Linux Command.pdf` | Mục 4 (p.2) | Bổ sung cú pháp `chown ownername filename` và `chgrp groupname filename`. |
| **4. File Creation Mask (`umask`) & Special Modes** | `.../03_Permission/File-and-Directory-Permissions-Explained.pdf` | Slides 17–23 | Kết hợp bảng ảnh gốc `umask-table.webp` (trích từ PDF) và lưu ý *"Octal Subtraction Is an Estimation"*. |
| **5. Lab thực hành Users/Groups, `chmod`, `chown`, `sudo`** | `Lesson 4. Vagrant/LinuxCommands/6, 7, 8. linux commands.txt` | Toàn bộ | Tham chiếu cho phần Lab & bài tập Ngày 6 (tài liệu PDF ngắn trong `03_Permission/` chỉ tập trung phân quyền & `groups`/`chgrp`, không đi sâu cú pháp `useradd`/`visudo`). |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Đọc hiểu chính xác chuỗi quyền từ `ls -l` (`-`, `d`, `l`, `rwx` cho `u`/`g`/`o`).
- Phân biệt rõ tác dụng của **`r`, `w`, `x` đối với File vs Directory**.
- Thành thạo cách tính và thiết lập quyền bằng **`chmod`** (cả dạng **Symbolic** lẫn **Octal** 0–7), **`chown`**, **`chgrp`**.
- Hiểu cơ chế **`umask`** (base `777` cho thư mục, `666` cho file) và nắm khái niệm 3 **Special Modes** (`setuid`, `setgid`, `sticky`).

---

## 1. Đọc chuỗi quyền `ls -l` & File vs Directory

Theo `File-and-Directory-Permissions-Explained.pdf` (Slides 3–7):

```text
$ ls -l
-rw-rw-r-- 1 jason users 10400 Sep 27 08:52 sales.data
```

| Ký tự đầu tiên (Loại file) | Ý nghĩa | Ký hiệu quyền | Ý nghĩa |
|---|---|---|---|
| `-` | Regular file (file thường) | `r` | Read (đọc) |
| `d` | Directory (thư mục) | `w` | Write (ghi/sửa) |
| `l` | Symbolic link (liên kết tượng trưng) | `x` | Execute (thực thi) |

### 1.1. Sự khác nhau của `r`, `w`, `x` giữa File và Directory (Slide 5)

| Quyền | Đối với **File** | Đối với **Directory** |
|---|---|---|
| **Read (`r`)** | Cho phép đọc nội dung file | Cho phép đọc danh sách tên file bên trong thư mục |
| **Write (`w`)** | Cho phép chỉnh sửa nội dung file | Cho phép thêm/xóa/đổi tên mục bên trong thư mục |
| **Execute (`x`)** | Cho phép thực thi file | Cho phép truy cập vào nội dung và metadata của các mục bên trong |

> **Quy tắc gỡ lỗi quyền thư mục (Slide 16):** Nếu quyền trên file trông có vẻ đúng nhưng vẫn không truy cập được, hãy bắt đầu **kiểm tra quyền các thư mục cha** và lần ngược dần lên tới gốc **`/`**.

### 1.2. Nhóm đối tượng (`u`, `g`, `o`, `a`) & Groups (Slides 6–7, 15)
- `u` = User (chủ sở hữu), `g` = Group (nhóm), `o` = Other (người khác), `a` = All (tất cả).
- Mỗi user thuộc ít nhất 1 group (và có thể thuộc nhiều group).
- Xem group của user bằng **`groups`** hoặc **`id -Gn`**.
- File mới tạo mặc định thuộc về **primary group** của người tạo; đổi group bằng **`chgrp`**.

---

## 2. Thay đổi quyền: `chmod` (Symbolic & Octal), `chown`, `chgrp`

Theo `File-and-Directory-Permissions-Explained.pdf` (Slides 10–14) và `Linux Command.pdf` (Mục 4):

### 2.1. Dạng Symbolic (`chmod`)
| Thành phần | Ý nghĩa |
|---|---|
| `chmod` | Lệnh thay đổi mode/quyền |
| `ugoa` | Nhóm đối tượng: user, group, other, all |
| `+-=` | Thêm (`+`), bớt (`-`), hoặc gán tuyệt đối (`=`) |
| `rwx` | Quyền Read, Write, Execute |

### 2.2. Dạng Số / Octal (`r=4, w=2, x=1`)

![Bảng chuyển đổi quyền Linux từ Octal sang Binary và chuỗi rwx](/images/days/day-06/permissions-octal-table.webp)

Ví dụ thứ tự `U - G - O` (Slide 13):

| Đối tượng | `U` | `G` | `O` |
|---|---|---|---|
| Symbolic | `rwx` | `r-x` | `r--` |
| Binary | `111` | `101` | `100` |
| Decimal (Octal) | `7` | `5` | `4` |

**Các mức quyền phổ biến nhất (Slide 14):**

| Symbolic | Octal |
|---|---|
| `-rwx------` | `700` |
| `-rwxr-xr-x` | `755` |
| `-rw-rw-r--` | `664` |
| `-rw-rw----` | `660` |
| `-rw-r--r--` | `644` |

```bash
chmod octal filename         # VD: chmod 755 script.sh, chmod 644 config.txt
chown ownername filename     # Đổi chủ sở hữu file
chgrp groupname filename     # Đổi nhóm sở hữu file
```

---

## 3. File Creation Mask (`umask`) & Special Modes

Theo `File-and-Directory-Permissions-Explained.pdf` (Slides 17–23):

```bash
umask [-S] [mode]            # Xem/đặt mask; dùng -S để hiển thị dạng symbolic
```
- Nếu **không** dùng mask, quyền mặc định sẽ là: **`777` cho thư mục** và **`666` cho file**.
- `umask 0022` tương đương `umask 022`; `chmod 0644` tương đương `chmod 644`.
- **Các mode `umask` phổ biến (Slide 21):** `022`, `002`, `077`, `007`.

![Bảng ánh xạ giá trị umask Octal và Binary sang quyền mặc định của thư mục và file](/images/days/day-06/umask-table.webp)

| Ví dụ | Directory (`777 - mask`) | File (`666 - mask`) |
|---|---|---|
| `umask 022` | `777 - 022 = 755` | `666 - 022 = 644` |
| `umask 002` | `777 - 002 = 775` | `666 - 002 = 664` |
| `umask 007` | `777 - 007 = 770` | `666 - 007 = 660 *` |

> **Lưu ý từ Slide 20 (*"Octal Subtraction Is an Estimation"*):** Phép trừ số bát phân chỉ là cách ước lượng nhanh (đặc biệt khi chữ số mask có bit lẻ như `1, 3, 5, 7`, vì file mặc định không có bit thực thi `x`). Cách chính xác là dùng bảng nhị phân/bảng `umask` ở trên (`AND NOT mask`).

**3 Special Modes được giới thiệu ở Slide 23:**
- **`setuid`**
- **`setgid`**
- **`sticky`**

---

## 4. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - Phần mục tiêu của `day-06.json` có nhắc chi tiết `useradd`/`adduser`, `usermod -aG`, `passwd`, `userdel -r`, `/etc/passwd`, `/etc/shadow`, `/etc/group`, `visudo`, `/etc/sudoers.d/` (lấy từ `Study Guide` 276 trang và `LinuxQuickstartV5.pdf`, nhưng file `File-and-Directory-Permissions-Explained.pdf` trích trực tiếp ở trên không chứa các trang đó). Hãy đối chiếu trực tiếp `Linux-Basics-Course-Study-Guide-1-1.pdf` Chương 5 và `LinuxQuickstartV5.pdf` khi cần tra cứu chi tiết lệnh tạo user và `sudo`.
- **Bổ sung (ngoài tài liệu gốc):**
  - Giải thích ngắn: `chmod 0644` tương đương `644` vì chữ số đầu `0` là nơi đặt 3 bit special modes (`setuid=4`, `setgid=2`, `sticky=1`).

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

### Điểm cần nhớ
1. Chuỗi quyền `ls -l`: loại (`-`/`d`/`l`) + `u`/`g`/`o` mỗi nhóm `r(4) w(2) x(1)`.
2. Trên **Directory**: `r` xem tên file, `w` sửa/tạo/xóa mục, `x` đi vào & đọc metadata.
3. Các quyền quen thuộc: `700`, `755`, `664`, `660`, `644`.
4. `umask` phổ biến: `022` (`755`/`644`), `002` (`775`/`664`), `077`, `007`.
5. 3 special modes: `setuid`, `setgid`, `sticky`.

### Checklist tự kiểm tra cuối buổi
- [ ] Đọc hiểu ngay chuỗi quyền `-rwxr-xr-x`, `-rw-r--r--`, `drwxrwx---`.
- [ ] Giải thích được vì sao lỗi *"Permission denied"* có thể do quyền thư mục cha chứ không chỉ quyền file.
- [ ] Dùng thành thạo `chmod` (cả Symbolic & Octal), `chown`, `chgrp`, `groups`, `id -Gn`.
- [ ] Tính đúng quyền file/thư mục mới tạo với `umask 022` và `umask 002`.
