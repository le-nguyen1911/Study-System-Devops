## Bảng nguồn tài liệu cho Ngày 13

Ngày 13 tổng hợp kiến thức từ **3 file PDF** và **1 file checklist** trong bộ tài liệu gốc (bỏ qua trang bìa/mục lục rỗng; bỏ qua **trang 25–38 trắng** của `Git.pdf`):

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Tài liệu trùng lặp & Lý do chọn nguồn chính |
|---|---|---|---|
| **1. Version Control, Git Local/Remote & Merge Conflict** | `NEW handouts + checklists/03 - Git Handout.pdf` | Slides 2–7, 19–20 | Giải thích trực quan `Remote` vs `Local`, `Working Directory → Staging Area → Local Repo`, kèm ảnh `git-local-remote.webp` (p.4). |
| **2. Cài đặt Git & Cấu trúc thư mục `.git/`** | `Lesson 7.Git/Introduction_Source_Version_Control.pdf` | Slides 3–10 | Đầy đủ lệnh cài trên Debian (`apt-get`) & Red Hat (`yum`, `dnf`) cùng giải thích 10 mục bên trong `.git/`. |
| **3. Lệnh Git cốt lõi (`init`, `config`, `add`, `status`, `commit`, `.gitignore`, `diff`, `log`)** | `Introduction_Source_Version_Control.pdf` & `03 - Git Handout.pdf` | Slides 11–16, 22–25 & Handout p.17–18 | Giữ nguyên 100% cờ và lệnh gốc (`git init --bare`, `git status -s/-v`, `git commit -a -m`, `git gc`, `.git/info/exclude`), kèm ảnh `git-basics-cheatsheet.webp` (p.17). |
| **4. Branching & Merging** | `03 - Git Handout.pdf` & `Introduction_Source_Version_Control.pdf` | Handout p.12–13 & Slides 18–19 | Giải thích `main`/`master`, `HEAD`, `git branch -d`, `git checkout`, `git merge`. |
| **5. Slide minh họa bổ sung** | `Lesson 7.Git/Git.pdf` | Slides 1–13 (24 trang nội dung) | `Git.pdf` là PDF dạng ảnh; bỏ qua hoàn toàn **trang 25–38 trắng**. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Hiểu mô hình **Version Control (Git)**, **Remote vs Local Repository** và 3 vùng làm việc (`Working Directory` → `Staging Area / Index` → `Local Repository`).
- Nắm chức năng **10 thành phần bên trong thư mục `.git/`** (`COMMIT_EDITMSG`, `HEAD`, `config`, `description`, `hooks`, `index`, `info`, `logs`, `objects`, `refs`).
- Sử dụng thành thạo `git init` (`--bare`), `git config`, `git add`, `git rm`, `git status` (`-s`, `-v`), `git commit` (`-m`, `-a -m`), `.gitignore` / `.git/info/exclude`, `git diff`, `git log` (`--graph`, `--stat`, `--pretty=format:`).
- Tạo, chuyển đổi, gộp nhánh (`git branch`, `git checkout`, `git merge`, `git branch -d`) và hiểu bản chất **Merge Conflict**.

---

## 1. Version Control & Mô hình Local / Remote

Theo `03 - Git Handout.pdf` (Slides 2–5):

![Khái niệm cơ bản của Git: Remote Git Repository trên server và Local Git Repository trên máy lập trình viên](/images/days/day-13/git-local-remote.webp)

- **Version Control (source control):** Thực hành theo dõi và quản lý thay đổi mã nguồn; giúp nhiều người làm việc đồng thời trên cùng một dự án, lưu lịch sử thay đổi và có thể quay lại (*revert*) commit cũ.
- **3 thành phần cốt lõi:**
  - **Remote Git Repository:** nơi mã nguồn được lưu tập trung (ví dụ: GitLab, GitHub).
  - **Local Git Repository:** bản sao đầy đủ của mã nguồn trên máy bạn.
  - **Git Client:** công cụ CLI hoặc UI để chạy lệnh Git.

```mermaid
flowchart LR
  WD["Working Directory<br/>(File đang sửa)"] -->|"git add"| ST["Staging Area (Index)"]
  ST -->|"git commit"| LR["Local Repository<br/>(.git/objects)"]
  LR -->|"git push"| RR["Remote Repository<br/>(GitLab / GitHub)"]
  RR -->|"git pull / fetch"| LR
```

---

## 2. Cài đặt Git & Cấu trúc bên trong `.git/`

### 2.1. Cài đặt Git (`Introduction_Source_Version_Control.pdf` Slide 3)
```bash
# Debian / Ubuntu
apt-get install git
git --version
man git

# Red Hat / CentOS / Fedora
yum install git
dnf install git      # Fedora
git --version
```

### 2.2. 10 thành phần trong `.git/` (Slides 9–10)

| File / Thư mục | Chức năng theo tài liệu gốc |
|---|---|
| `COMMIT_EDITMSG` | File text lưu message của commit |
| `HEAD` | File text trỏ tới nhánh hiện tại đang làm việc |
| `config` | Cấu hình repo (username, email…) |
| `description` | Tên repo (thường dùng cho GitWeb) |
| `hooks/` | Chứa các script tự động chạy ở các giai đoạn của Git |
| `index` | Theo dõi các mục trong **staging area** sẵn sàng commit |
| `info/` | Chứa file `exclude` quy định các mẫu file Git sẽ bỏ qua |
| `logs/` | Chứa lịch sử hoạt động (commits, thay đổi trong repo) |
| `objects/` | Cơ sở dữ liệu các file nén được băm (hash) của nội dung đã commit |
| `refs/` | Chứa file tham chiếu cho **branches** và **tags** |

---

## 3. Các lệnh Git cơ bản

![Bảng tóm tắt lệnh Git cơ bản trích từ 03 - Git Handout.pdf Slide 17](/images/days/day-13/git-basics-cheatsheet.webp)

| Lệnh | Công dụng theo tài liệu gốc |
|---|---|
| `git init /path/to/directory` | Khởi tạo local Git repo mới (hoặc trên thư mục sẵn có) |
| `git init --bare /path/to/directory` | Khởi tạo bare repo (không có working area) |
| `git config` / `git config --list` | Cấu hình / xem cấu hình môi trường Git |
| `git add <file>` | Đưa thay đổi từ Working Directory vào Staging Area (`index`) |
| `git rm <file>` | Xóa file khỏi dự án |
| `git status` / `-s` / `-v` | Xem trạng thái file staged/unstaged (`-s` rút gọn, `-v` chi tiết thay đổi) |
| `git commit` / `-m "msg"` / `-a -m "msg"` | Lưu thay đổi đã stage vào Local Repo |
| `.gitignore` / `.git/info/exclude` | Bỏ qua file không theo dõi (editor config, thư mục build) |
| `git check-ignore <pattern>` | Debug xem pattern có đang bị ignore hay không *(đã sửa lỗi gõ `git check-ingore` của slide gốc)* |
| `git diff` | Xem khác biệt giữa commits, files, blobs, hoặc working tree vs staging area |
| `git log` / `--graph` / `--stat` / `--pretty=format:` | Xem lịch sử commit, đồ thị nhánh, thống kê file thay đổi |

---

## 4. Branching, Merging & Best Practices cơ bản

Theo `03 - Git Handout.pdf` (Slides 12–13, 19–20) và `Introduction_Source_Version_Control.pdf` (Slides 18–19):

```bash
git branch <branch-name>       # Tạo nhánh mới
git checkout <branch-name>     # Chuyển sang nhánh khác
git merge <branch-name>        # Gộp commit mới nhất của nhánh vào nhánh hiện tại
git branch -d <branch-name>    # Xóa nhánh đã chỉ định
```

- **Nhánh mặc định:** `main` (hoặc `master`).
- **Quy ước đặt tên nhánh (`Handout` p.12, p.20):** 1 nhánh cho mỗi tính năng/bugfix, dùng tiền tố `feature/xx` hoặc `bugfix/xxx` (ví dụ: `bugfix/ticket-2134`).
- **Merge Conflict (`Handout` p.5):** Xảy ra khi hai nhánh sửa cùng một dòng → cần giải quyết thủ công; cách tránh là **push/pull thường xuyên** để luôn đồng bộ.

---

## 5. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `Lesson 7.Git/Git.pdf` là PDF dạng ảnh gồm **24 trang nội dung** (trang 25–38 trắng đã bỏ qua).
- **Bổ sung (ngoài tài liệu gốc):**
  - > **Lưu ý:** Tài liệu gốc (`Introduction_Source_Version_Control.pdf` Slide 16) ghi nhầm `git check-ingore <pattern>`, thực tế lệnh đúng là **`git check-ignore <pattern>`** (bảng lệnh phía trên đã dùng bản đúng chạy được).
  - Chuẩn hóa dấu gạch ngang typographic (`–version`, `–list`, `–m`, `–d`) trong PDF gốc sang `-` / `--` để copy chạy được trên CLI.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Giải thích được 3 vùng: Working Directory → Staging Area (`index`) → Local Repo (`.git/objects`).
- [ ] Kể được chức năng chính của `HEAD`, `config`, `index`, `hooks`, `objects`, `refs`, `info/exclude`.
- [ ] Dùng thành thạo `git init`, `git config`, `git add`, `git status -s/-v`, `git commit -m`, `.gitignore`, `git diff`, `git log --graph --stat`.
- [ ] Tạo, chuyển, gộp, xóa nhánh và giải thích được vì sao xảy ra **Merge Conflict**.
