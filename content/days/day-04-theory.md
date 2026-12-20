## Bảng nguồn tài liệu cho Ngày 4

Ngày 4 tổng hợp kiến thức từ **8 file PDF** và **3 file lệnh thực hành** trong bộ tài liệu gốc (bỏ qua các trang tiêu đề/trang tóm tắt lặp lại không chứa kiến thức mới):

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Tài liệu trùng lặp & Lý do chọn nguồn chính |
|---|---|---|---|
| **1. Xem nội dung file & Trình soạn thảo `nano`** | `Lesson 2. Do Lab Everything/Linux_Training/03_Permission/Viewing-Files-and-the-Nano-Editor.pdf` | Slides 3–6 | Đầy đủ lệnh `cat`, `more`, `less`, `head`, `tail`, `tail -15`, `tail -f`, `nano`/`pico`. |
| **2. Trình soạn thảo `vi` / `vim` / `view`** | `.../03_Permission/Editing-Files-with-Vi.pdf` & `vi-cheat-sheet.pdf` | Slides 3–16 & 1 trang Cheat Sheet | Hai tài liệu bổ trợ nhau (`Editing-Files-with-Vi.pdf` giải thích 3 chế độ & lệnh dòng `:set nu`; `vi-cheat-sheet.pdf` có thêm `gg`/`G`, `:%s/{old}/{new}/{options}`, `vimtutor`). |
| **3. Trình soạn thảo `emacs`** | `.../03_Permission/Editing-Files-with-Emacs.pdf` & `Emacs-Cheat-Sheet.pdf` | Slides 3–11, 13 & 1 trang Cheat Sheet | Giữ nguyên ký hiệu `C-<char>` và `M-<char>` cùng hướng dẫn `C-h t`. |
| **4. Thao tác file (`rm`, `cp`, `mv`, `sort`, `tar`, `gzip`, `du`)** | `.../03_Permission/Working-with-Files.pdf` | Slides 3–13 | File `04_cp_remove/Working-with-Files (1).pdf` trùng hoàn toàn 100%, bỏ qua để tránh lặp. |
| **5. Tìm kiếm file & thư mục (`find`, `locate`)** | `.../03_Permission/Finding-Files-and-Directories-Slides.pdf` & `Linux Command.pdf` | Slides 3–7 & Mục 1, 2, 10 | Kết hợp cú pháp gốc `find [path…] [expression]` với ví dụ `updatedb`, `whereis`, `which` trong `Linux Command.pdf`. |
| **6. Lab thực hành tạo file, symlink, nén/giải nén** | `Lesson 4. Vagrant/LinuxCommands/2, 3, 12. linux commands.txt` | Toàn bộ | Tham chiếu trực tiếp cho bài thực hành cuối ngày (không đưa phần `grep`/`sed`/`awk` của Ngày 5 vào Ngày 4). |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Sử dụng đúng công cụ xem file (`cat`, `more`, `less`, `head`, `tail -n`, `tail -f`).
- Thành thạo **3 chế độ của `vi`/`vim`** (`Command`, `Insert`, `Line :`) cùng các phím tắt di chuyển, chỉnh sửa, tìm kiếm, thay thế và lưu/thoát.
- Nắm được cách dùng **`nano`** (hoặc `pico`) và các phím tắt cơ bản của **`emacs`** (`C-x C-s`, `C-x C-c`, `C-k`, `C-y`, `C-x u`).
- Thực hiện chính xác thao tác **`rm`, `cp`, `mv`, `sort`, `tar`, `gzip`/`gunzip`/`zcat`, `du`** và tìm kiếm bằng **`find`** vs **`locate`**.

---

## 1. Xem nội dung file & Trình soạn thảo `nano`

Theo `Viewing-Files-and-the-Nano-Editor.pdf` (Slides 3–6):

| Lệnh | Công dụng | Ghi chú từ tài liệu gốc |
|---|---|---|
| `cat file` | Hiển thị toàn bộ nội dung file | Thích hợp file ngắn |
| `more file` | Duyệt từng trang file văn bản | Ít tính năng hơn `less` |
| `less file` | Duyệt file với nhiều tính năng hơn `more` | Khuyên dùng cho file dài |
| `head file` | In phần đầu file | Mặc định **10 dòng** |
| `tail file` | In phần cuối file | Mặc định **10 dòng** |
| `tail -15 file.txt` | In 15 dòng cuối của file | Thay đổi số dòng mặc định bằng `-n` |
| `tail -f file` | Theo dõi file theo thời gian thực (*follow*) | Hiển thị dữ liệu ngay khi được ghi thêm vào file |

**Trình soạn thảo `nano`:**
- Đơn giản, dễ học, ít tính năng nâng cao hơn `vi` hoặc `emacs`.
- Nếu máy không có sẵn `nano`, tài liệu gốc hướng dẫn tìm **`pico`**.

---

## 2. Trình soạn thảo `vi` / `vim` / `view`

Theo `Editing-Files-with-Vi.pdf` (Slides 3–16) và `vi-cheat-sheet.pdf`:

### 2.1. Khởi chạy & 3 chế độ (Modes)

```bash
vi [file]      # Sửa file bằng vi
vim [file]     # Tương tự vi, nhiều tính năng hơn
view [file]    # Mở vim ở chế độ chỉ đọc (read-only)
vimtutor       # Chương trình hướng dẫn thực hành tích hợp sẵn
```

```mermaid
stateDiagram-v2
  [*] --> Command: Mở file (mặc định)
  Command --> Insert: i / I / a / A / o / O
  Insert --> Command: Esc
  Command --> Line: :
  Line --> Command: Enter hoặc Esc
```

| Chế độ (Mode) | Phím chuyển vào | Mục đích |
|---|---|---|
| **Command** | `Esc` | Di chuyển, xóa, copy/paste, undo/redo, tìm kiếm |
| **Insert** | `i`, `I`, `a`, `A`, `o`, `O` | Nhập văn bản trực tiếp |
| **Line** | `:` | Lưu file, thoát, bật số dòng, tìm & thay thế |

### 2.2. Di chuyển & Chèn văn bản

| Di chuyển (Command Mode) | Ý nghĩa | Chèn (Insert Mode) | Ý nghĩa |
|---|---|---|---|
| `h`, `j`, `k`, `l` | Trái, xuống, lên, phải | `i` | Chèn tại vị trí con trỏ |
| `w` / `b` | Tiến 1 từ / Lùi 1 từ | `I` | Chèn ở đầu dòng |
| `^` / `$` | Đầu dòng / Cuối dòng | `a` | Chèn sau vị trí con trỏ |
| `gg` / `G` | Dòng đầu tiên / Dòng cuối cùng | `A` | Chèn ở cuối dòng |
| `:n` / `:$` | Nhảy tới dòng `n` / Dòng cuối | `o` / `O` | Mở dòng mới bên dưới / bên trên |

### 2.3. Lặp lệnh, Xóa, Sửa, Copy/Paste & Undo/Redo

| Thao tác | Phím tắt | Ý nghĩa theo tài liệu gốc |
|---|---|---|
| **Lặp lệnh** | `{num}{command}` | Lặp lệnh `{num}` lần (VD: `5k` lên 5 dòng, `80i_<Esc>` chèn 80 dấu `_`) |
| **Lặp thay đổi trước** | `.` | Lặp lại chỉnh sửa gần nhất |
| **Xóa** | `x` / `dw` / `dd` / `D` / `d{motion}` | Xóa ký tự / xóa từ / xóa dòng / xóa từ con trỏ đến cuối / xóa theo `{motion}` |
| **Sửa (Change)** | `r` / `cw` / `cc` / `c$` (`C`) / `~` | Thay 1 ký tự / sửa từ / sửa dòng / sửa đến cuối dòng / đảo hoa–thường |
| **Copy / Paste** | `yy` / `y{motion}` / `p` / `P` | Copy dòng / copy theo `{motion}` / dán sau con trỏ / dán trước con trỏ |
| **Undo / Redo** | `u` / `Ctrl-r` (`Ctrl-R`) | Hoàn tác / Làm lại |

### 2.4. Tìm kiếm, Thay thế, Số dòng & Lưu/Thoát

| Nhóm | Lệnh | Ý nghĩa |
|---|---|---|
| **Tìm kiếm** | `/{pattern}` / `?{pattern}` | Tìm tiến / Tìm lùi |
| **Lặp tìm kiếm** | `n` / `N` | Lặp cùng chiều / ngược chiều |
| **Thay thế dòng hiện tại** | `:s/{old}/{new}/{options}` | Thay `{old}` bằng `{new}` (`g` để thay tất cả trên dòng, không thì chỉ thay lần đầu) |
| **Thay thế toàn file** | `:%s/{old}/{new}/{options}` | Thay trên toàn bộ tài liệu |
| **Số dòng & Help** | `:set nu` / `:set nonu` / `:help [topic/command]` | Bật số dòng / Tắt số dòng / Mở trợ giúp |
| **Lưu & Thoát** | `:w`, `:w!`, `:q`, `:q!`, `:wq`, `:wq!`, `:x` | Lưu / Ép lưu / Thoát / Thoát không lưu / Lưu & thoát / Ép lưu & thoát / Giống `:wq` |

---

## 3. Trình soạn thảo `emacs`

Theo `Editing-Files-with-Emacs.pdf` (Slides 3–11, 13) và `Emacs-Cheat-Sheet.pdf`:
- `C-<char>`: nhấn giữ `Ctrl` + `<char>`.
- `M-<char>` (*Meta*): nhấn giữ `Alt` + `<char>` (hoặc nhấn thả `Esc` rồi nhấn `<char>`).

| Nhóm | Phím tắt | Ý nghĩa |
|---|---|---|
| **Mở / Trợ giúp** | `emacs [file]`, `C-h`, `C-h t`, `C-h k {key}` | Mở file, trợ giúp, hướng dẫn tích hợp, mô tả phím |
| **Di chuyển** | `C-p`/`C-n`, `C-b`/`C-f`, `M-b`/`M-f` | Lên/xuống dòng, lùi/tiến ký tự, lùi/tiến từ |
| **Đầu / Cuối** | `C-a`/`C-e`, `M-a`/`M-e`, `M-<`/`M->`, `M-g g N` | Đầu/cuối dòng, đầu/cuối câu, đầu/cuối file, tới dòng `N` |
| **Tìm & Thay thế** | `C-s` / `C-r` / `M-% {old} {new} !` | Tìm tiến / Tìm lùi / Thay thế toàn tài liệu |
| **Xóa / Cắt / Dán / Undo** | `C-d`, `M-d`, `C-k`, `C-y`, `C-x u` | Xóa ký tự, xóa từ, Kill (cắt cuối dòng), Yank (dán), Undo |
| **Lặp lệnh** | `C-u {num} {command}` | Lặp lệnh `{num}` lần |
| **Lưu & Thoát** | `C-x C-s` / `C-x C-c` | Lưu file / Thoát Emacs |

---

## 4. Thao tác File, Nén/Lưu trữ & Dung lượng đĩa

Theo `Working-with-Files.pdf` (Slides 3–13) và `Linux Command.pdf` (Mục 6, 11):

### 4.1. Xóa, Sao chép, Di chuyển & Sắp xếp

```bash
rm file                                 # Xóa file
rm -r dir                               # Xóa thư mục và nội dung đệ quy
rm -f file                              # Ép xóa không hỏi xác nhận

cp source_file destination_file         # Sao chép file
cp src_file1 [src_fileN ...] dest_dir   # Sao chép nhiều file vào thư mục
cp -i source destination                # Chế độ hỏi xác nhận (interactive)
cp -r source_directory destination      # Sao chép thư mục đệ quy

mv source destination                   # Di chuyển hoặc đổi tên
mv -i source destination                # Di chuyển/đổi tên có hỏi xác nhận

sort file                               # Sắp xếp dòng trong file
sort -k F file                          # Sắp xếp theo cột (field) thứ F
sort -r file                            # Sắp xếp ngược
sort -u file                            # Sắp xếp và loại bỏ dòng trùng (unique)
```

Ví dụ thực tế từ `Working-with-Files.pdf` (Slide 4) khi dùng wildcard:
```bash
$ ls s*
sales-lecture.mp3 sales.data secret secret.bak
$ rm s*
$ ls -d .*
. .. .profile .bash_history
$ rm .*
rm: cannot remove '.': Is a directory
rm: cannot remove '..': Is a directory
$ ls -d .*
.  ..
$
```

### 4.2. Lưu trữ (`tar`), Nén (`gzip`/`zip`) & Kiểm tra dung lượng (`du`)

| Lệnh / Cờ | Công dụng |
|---|---|
| `tar [-] c\|x\|t f tarfile [pattern]` | Tạo (`c`), giải nén (`x`), xem danh sách (`t`), chi tiết (`v`), nén gzip (`z`), chỉ định file (`f`) |
| `tar -cvf archive.tar dirname/` / `tar -xvf archive.tar` | Tạo / giải nén archive `.tar` |
| `tar -jcvf archive.tar.bz2 dirname/` / `tar -jxvf archive.tar.bz2` | Tạo / giải nén archive `.tar.bz2` |
| `gzip file` / `gunzip file.gz` / `gzip -d file.gz` | Nén thành `file.gz` / giải nén về `file` |
| `gzcat` / `zcat` | Đọc nối tiếp nội dung file nén |
| `zip -r file.zip files` / `unzip file.zip` | Tạo / giải nén file `.zip` |
| `du`, `du -k`, `du -h`, `du -h --max-depth=1`, `du -sh` | Ước tính dung lượng thư mục (KB, dạng người đọc, giới hạn độ sâu 1, tổng) |

---

## 5. Tìm kiếm File & Thư mục (`find` vs `locate`)

Theo `Finding-Files-and-Directories-Slides.pdf` (Slides 3–7) và `Linux Command.pdf` (Mục 1, 2, 10):

```bash
find [path…] [expression]       # Tìm đệ quy theo thời gian thực (real-time)
find / -name filename           # Tìm từ / theo tên file
find / -type d -name dirname    # Tìm thư mục theo tên
locate pattern                  # Tìm nhanh từ chỉ mục (có thể trễ 1 ngày)
updatedb                        # Cập nhật cơ sở dữ liệu cho locate
whereis programname             # Tìm binary, source, man page
which commandname               # Tìm đường dẫn đầy đủ của lệnh
```

| Tùy chọn `find` | Ý nghĩa |
|---|---|
| `-name pattern` | Khớp tên file/thư mục (phân biệt hoa/thường) |
| `-iname pattern` | Giống `-name`, không phân biệt hoa/thường |
| `-ls` | Thực hiện `ls` trên từng kết quả tìm được |
| `-mtime days` | File có thời gian sửa đổi theo số ngày |
| `-size num` | File có kích thước `num` |
| `-newer file` | File mới hơn `file` |
| `-exec command {} \;` | Chạy `command` trên tất cả các file tìm thấy |

| Tiêu chí | `find` | `locate` |
|---|---|---|
| **Tốc độ** | Chậm hơn (quét trực tiếp filesystem) | Rất nhanh (truy vấn index) |
| **Độ mới kết quả** | **Real-time** | Có thể cũ 1 ngày (cần `updatedb`) |
| **Khả năng lọc** | Mạnh (kích thước, thời gian, `-exec`) | Chỉ phù hợp tìm đơn giản |
| **Sẵn có** | Hầu như luôn có | Có thể không bật trên mọi hệ thống |

---

## 6. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `Editing-Files-with-Vi.pdf` Slide 6 (*Vi Navigation Keys*) chỉ có tiêu đề và hình minh họa nên không có text lệnh bổ sung.
  - Slide 10 của `Working-with-Files.pdf` viết cú pháp `tar [-] c|x|t f tarfile [pattern]`; trên Linux hiện đại có thể có hoặc không dấu `-` trước cụm cờ.
  - Trong `Linux Command.pdf`, phần đánh số mục quay lại `10. Search and Find`, `11. Compression / Archives`, `12. Disk Usage`, `13. Others` ở trang 7–8 (đã đối chiếu đúng tên mục).
- **Bổ sung (ngoài tài liệu gốc):**
  - Mẹo an toàn khi dùng `rm -r` / `rm -f`: nên kiểm tra trước bằng `ls` cùng pattern wildcard trước khi xóa.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

### Điểm cần nhớ
1. Xem file nhanh: `cat`, `more`, `less`, `head`, `tail -n`, `tail -f`.
2. **`vi`/`vim`** có 3 chế độ: `Command` (`Esc`), `Insert` (`i/I/a/A/o/O`), `Line` (`:`).
3. **`emacs`** dùng `C-<char>` (Ctrl) và `M-<char>` (Alt/Esc); lưu `C-x C-s`, thoát `C-x C-c`.
4. **`find`** tìm real-time và hỗ trợ lọc nâng cao (`-name`, `-mtime`, `-size`, `-exec`); **`locate`** nhanh nhờ index nhưng có thể trễ.

### Checklist tự kiểm tra cuối buổi
- [ ] Mở, sửa, tìm/thay thế `:%s/old/new/g`, lưu và thoát được trong `vi`/`vim` (cả `:q!` không lưu).
- [ ] Biết dùng `tail -f` để theo dõi log đang ghi.
- [ ] Biết tạo và giải nén `tar`, `gzip`, `zip`.
- [ ] Phân biệt được khi nào dùng `find` vs `locate`.
