## Bảng nguồn tài liệu cho Ngày 5

Ngày 5 tổng hợp kiến thức từ **4 file PDF**, **1 cheat sheet lệnh** và **2 file thực hành** trong bộ tài liệu gốc:

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Tài liệu trùng lặp & Lý do chọn nguồn chính |
|---|---|---|---|
| **1. Standard Streams & I/O Redirection** | `Lesson 2. Do Lab Everything/Linux_Training/04_cp_remove/Input-Output-and-Redirection.pdf` | Slides 3–6 | Đủ 3 luồng (`stdin 0`, `stdout 1`, `stderr 2`), toán tử `>`, `>>`, `<`, `2>`, `2>&1`, `/dev/null` kèm ví dụ `ls here not-here`. |
| **2. Tìm kiếm trong file (`grep`, `file`, `strings`) & Pipes (`\|`, `cut`)** | `.../04_cp_remove/Searching-in-Files-and-Pipes.pdf` | Slides 3–13 | Giữ nguyên toàn bộ cờ `grep`, ví dụ `file *`, cú pháp `cut -d -f` và bài toán mẫu lọc user `"bob"` trong `/etc/passwd`. |
| **3. `sed`, `awk`, `wc` & Chuyển hướng `&>`** | `Lesson 3. Linux Server Administration/Linux Command.pdf` | Mục 3 & Mục 7 (p.2–4) | Bổ sung `sed`, `sed -i`, `awk`, `wc`, `grep -r` và `&>filename`, `1>filename`, `2>filename`. |
| **4. So sánh file (`diff`, `sdiff`, `vimdiff`)** | `.../04_cp_remove/Comparing-Files.pdf` | Slides 3–7 | Giữ nguyên output mẫu `3c3`, `<`/`>`/`|`, và phím tắt `vimdiff`. |
| **5. `alias`, `unalias` & Lưu bền vững** | `.../04_cp_remove/Working-with-Aliases.pdf` | Slides 3–7 | Ghi rõ sự khác nhau tên file khởi tạo giữa các tài liệu (`~/.bash_profile` vs `~/.bashrc`). |
| **6. Lab thực hành lọc log & text processing** | `Lesson 4. Vagrant/LinuxCommands/4, 5. linux commands.txt` | Toàn bộ | Tham chiếu trực tiếp cho phần Lab & bài tập Ngày 5. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích và sử dụng chính xác **3 luồng chuẩn** (`stdin` 0, `stdout` 1, `stderr` 2), các toán tử chuyển hướng (`>`, `>>`, `<`, `2>`, `2>&1`, `&>`) và `/dev/null`.
- Kết nối nhiều lệnh bằng **Pipes (`|`)** để xử lý luồng dữ liệu theo triết lý Unix.
- Sử dụng thành thạo **`grep`**, **`file`**, **`strings`**, **`cut`**, **`sed` (`-i`)**, **`awk`**, **`wc`** để tìm kiếm và xử lý log/cấu hình.
- So sánh sự khác biệt giữa hai file bằng **`diff`**, **`sdiff`**, **`vimdiff`** và quản lý phím tắt lệnh với **`alias` / `unalias`**.

---

## 1. 3 Luồng chuẩn (Standard Streams) & I/O Redirection

Theo `Input-Output-and-Redirection.pdf` (Slides 3–6) và `Linux Command.pdf` (Mục 3):

| Tên luồng (I/O Name) | Viết tắt | File Descriptor (FD) |
|---|---|---|
| Standard Input | `stdin` | `0` |
| Standard Output | `stdout` | `1` |
| Standard Error | `stderr` | `2` |

```mermaid
flowchart LR
  In["stdin (0)<br/>Bàn phím hoặc <"] --> Cmd["Lệnh Linux"]
  Cmd --> Out["stdout (1)<br/>Màn hình hoặc > / >>"]
  Cmd --> Err["stderr (2)<br/>Màn hình hoặc 2>"]
  Cmd --> Null["/dev/null<br/>(Thiết bị bỏ dữ liệu)"]
```

| Toán tử | Tác dụng theo tài liệu gốc |
|---|---|
| `>` | Chuyển `stdout` vào file (**ghi đè / truncate** nội dung cũ) |
| `>>` | Chuyển `stdout` vào file (**nối thêm / append** vào cuối) |
| `<` | Đọc `stdin` từ file thay vì bàn phím |
| `1>filename` | Chuyển `stdout` (FD 1) vào `filename` |
| `2>file` | Chuyển `stderr` (FD 2) vào `file` |
| `2>&1` | Gộp `stderr` vào cùng đích với `stdout` (`&` báo hiệu dùng file descriptor) |
| `&>filename` | Chuyển cả `stdout` và `stderr` vào `filename` |
| `>/dev/null` | Đẩy output vào thiết bị rỗng (*nowhere*) |

**Ví dụ gốc từ `Input-Output-and-Redirection.pdf` (Slide 6):**
```bash
$ ls here not-here 2> /dev/null
here
$ ls here not-here > /dev/null 2>&1
$
```

---

## 2. Tìm kiếm trong file (`grep`, `file`, `strings`) & Pipes (`|`)

Theo `Searching-in-Files-and-Pipes.pdf` (Slides 3–13) và `Linux Command.pdf` (Mục 7):

### 2.1. Lệnh `grep`
```bash
grep pattern file          # In các dòng khớp pattern
grep -r pattern dir        # Tìm đệ quy trong thư mục dir
command | grep pattern     # Lọc output của command bằng pipe
```

| Tùy chọn `grep` | Ý nghĩa |
|---|---|
| `-i` | Không phân biệt chữ hoa/thường (*ignore case*) |
| `-c` | Đếm số dòng khớp (*count*) |
| `-n` | Hiển thị kèm số dòng (*line number*) |
| `-v` | Đảo ngược kết quả (*invert match* — in dòng KHÔNG khớp) |
| `-r` | Tìm đệ quy trong các thư mục con |

### 2.2. Xác định loại file (`file`) & Đọc chuỗi trong binary (`strings`)
```bash
$ file sales.data
sales.data: ASCII text
$ file *
bin: directory
jason.tar: POSIX tar archive

strings <binary_file>      # Hiển thị các chuỗi ký tự in được trong file nhị phân
```

### 2.3. Pipes (`|`) & `cut`
Pipe (`|`) lấy output của lệnh bên trái làm input cho lệnh bên phải:
```bash
grep pattern file
cat file | grep pattern
```

Lệnh `cut` cắt phần dữ liệu chọn lọc theo cột (nếu bỏ tên file thì đọc từ `stdin`):
```bash
cut -d':' -f1 /etc/passwd  # Cắt cột thứ 1 của /etc/passwd, phân cách bằng dấu ':'
```
- `-d delimiter`: ký tự phân tách cột.
- `-f N`: hiển thị cột (field) thứ `N`.

**Bài toán mẫu trong `Searching-in-Files-and-Pipes.pdf` (Slide 11):**
- Tìm tất cả user tên `"bob"` trong `/etc/passwd`.
- In tên tài khoản (account name) và tên thật (real name).
- Sắp xếp theo thứ tự bảng chữ cái của account name và trình bày dạng bảng.

**Mở rộng xử lý văn bản từ `Linux Command.pdf` (Mục 7):**
```bash
echo 'text'                               # In văn bản
sed 's/string1/string2/g' filename        # Thay string1 -> string2 (chỉ in ra màn hình)
sed -i 's/string1/string2/g' filename     # Thay thế trực tiếp trong file (in-place)
wc filename                               # Đếm số dòng, từ, ký tự
awk ...                                   # Ngôn ngữ xử lý văn bản/cột mạnh mẽ
```

*Ghi chú: Có thể pipe kết quả dài vào `more` hoặc `less` để xem theo trang (`Searching-in-Files-and-Pipes.pdf` Slide 12).*

---

## 3. So sánh file (`diff`, `sdiff`, `vimdiff`)

Theo `Comparing-Files.pdf` (Slides 3–7):

| Lệnh | Cách hiển thị |
|---|---|
| `diff file1 file2` | In khác biệt dạng `LineNumFile1-Action-LineNumFile2` (`a` = Add, `c` = Change, `d` = Delete) |
| `sdiff file1 file2` | So sánh song song hai cột (*side-by-side*) |
| `vimdiff file1 file2` | Tô sáng khác biệt trực tiếp trong `vim` |

**Output mẫu từ `Comparing-Files.pdf` (Slides 5–6):**
```text
$ diff file1 file2
3c3
< this is a line in a file.
---
> This is a Line in a File!
< Line from file1
> Line from file2

$ sdiff file1 file2
line in file1  |    line in file2
               >    more in file2
```
*(Ký hiệu `sdiff`: `|` dòng khác nhau, `<` chỉ có ở `file1`, `>` chỉ có ở `file2`.)*

**Phím tắt `vimdiff` (Slide 7):**
- `Ctrl-w w`: chuyển sang cửa sổ kế tiếp.
- `:q`: đóng cửa sổ hiện tại.
- `:qa`: đóng tất cả cửa sổ (cả hai file).
- `:qa!`: ép thoát tất cả không lưu.

---

## 4. Làm việc với `alias` & `unalias`

Theo `Working-with-Aliases.pdf` (Slides 3–7):

```bash
alias [name[=value]]       # Liệt kê hoặc tạo alias mới
alias grpe='grep'          # Sửa lỗi gõ phím thường gặp
alias cls='clear'          # Dùng thói quen lệnh từ OS khác
unalias name               # Xóa một alias cụ thể
unalias -a                 # Xóa toàn bộ alias
```

**Lưu bền vững (Persisting Aliases):**
- Thêm định nghĩa `alias` vào file khởi tạo cá nhân như **`.bash_profile`** (`Working-with-Aliases.pdf` Slide 7).

---

## 5. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `Searching-in-Files-and-Pipes.pdf` (Slide 13 Summary) liệt kê cả `tr` và `column`, nhưng các slide trước đó không có cú pháp chi tiết riêng cho hai lệnh này.
  - Vị trí lưu `alias` bền vững: `Working-with-Aliases.pdf` ghi **`.bash_profile`**, trong khi các bài Linux khác thường đặt trong **`~/.bashrc`** (tùy login shell vs interactive non-login shell trên CentOS/Ubuntu).
- **Bổ sung (ngoài tài liệu gốc):**
  - Lệnh giải mẫu gợi ý cho bài toán `"bob"` Slide 11: `grep bob /etc/passwd | cut -d':' -f1,5 | sort | column -t -s':'` (tài liệu gốc chỉ nêu yêu cầu 4 dòng, không in kèm lệnh đáp án).

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

### Điểm cần nhớ
1. Ba luồng chuẩn: `stdin (0)`, `stdout (1)`, `stderr (2)`.
2. `>` ghi đè, `>>` nối thêm, `2>` tách lỗi, `2>&1` gộp lỗi vào output, `>/dev/null` bỏ output.
3. Pipe `|` nối output lệnh trước vào input lệnh sau (`grep`, `cut`, `sed`, `awk`, `wc`, `sort`, `less`).
4. `diff` / `sdiff` / `vimdiff` giúp kiểm tra sai khác cấu hình nhanh chóng.
5. `alias` / `unalias` tạo và gỡ phím tắt lệnh; lưu vào dot file để dùng lâu dài.

### Checklist tự kiểm tra cuối buổi
- [ ] Tách riêng `stdout` và `stderr` hoặc gộp cả hai vào cùng một file log.
- [ ] Kết hợp `grep -i -v -n -c` với `cut -d':' -f1` và `|` để lọc `/etc/passwd`.
- [ ] Phân biệt `sed` (in ra màn hình) với `sed -i` (sửa trực tiếp file).
- [ ] Đọc hiểu ký hiệu `<`, `>`, `|` của `diff` và `sdiff`; thoát được `vimdiff` bằng `:qa`.
- [ ] Tạo và gỡ được `alias` tạm thời cũng như biết nơi lưu bền vững.
