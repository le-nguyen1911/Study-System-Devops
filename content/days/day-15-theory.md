## Bảng nguồn tài liệu cho Ngày 15

Ngày 15 tổng hợp kiến thức từ **2 file PDF**, **1 checklist** và **1 hướng dẫn cài đặt GitLab CE thực tế** trong bộ tài liệu gốc:

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Tags, Rebase, Revert & Garbage Collection** | `Lesson 7.Git/Introduction_Source_Version_Control.pdf` | Slides 17, 20–21, 24 | Giữ nguyên lệnh `git tag -a/-d`, `git rebase`, `git revert`, `git gc --prune`. |
| **2. Remote Workflow (`clone`, `remote`, `fetch`, `push`)** | `Introduction_Source_Version_Control.pdf` | Slides 26–29 | Đầy đủ clone local/remote, `git remote -v`, `git fetch`, `git push -u`. |
| **3. Merge Request / Pull Request & Vai trò Git trong DevOps** | `NEW handouts + checklists/03 - Git Handout.pdf` & `03 - Git Checklist.pdf` | Slides 14–16, 19–20 & p.4–5 | 3 use case DevOps (IaC, Automation Scripts, CI/CD Pipeline) và best practices (`--force`, code review, commit nhỏ). |
| **4. Tự host GitLab CE + SSL trên CentOS 7** | `Introduction_Source_Version_Control.pdf` (Slide 30) & `Lesson 7.Git/8. GitLab-InstallationManual.md` | Toàn bộ (122 dòng) | Giữ nguyên 100% lệnh cài `postfix`, `gitlab-ce`, tạo SSL self-signed trong `/etc/gitlab/ssl`, chỉnh `/etc/gitlab/gitlab.rb` và chạy `gitlab-ctl reconfigure`. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Sử dụng **`git tag`** (lightweight & annotated), **`git rebase`**, **`git revert`** và **`git gc`**.
- Quản lý Remote Repository qua **`git clone`**, **`git remote -v`**, **`git fetch`**, **`git push -u`** và quy trình **Merge/Pull Request**.
- Hiểu **3 lý do cốt lõi DevOps Engineer phải thành thạo Git** (`IaC`, `Automation Scripts`, `CI/CD Pipeline`) cùng bộ Best Practices từ `03 - Git Handout.pdf`.
- Nắm quy trình **cài đặt & cấu hình HTTPS self-signed cho GitLab CE trên CentOS 7**.

---

## 1. Tags, Rebase, Revert & Garbage Collection

Theo `Introduction_Source_Version_Control.pdf` (Slides 17, 20–21, 24):

| Lệnh | Công dụng theo tài liệu gốc |
|---|---|
| `git tag -a <tagname> -m <message>` | Tạo **annotated tag** |
| `git tag <tagname> -m <message>` | Tạo **lightweight tag** *(trích nguyên gốc)* |
| `git tag` | Liệt kê tất cả tags trong repo |
| `git tag -d <tagname>` | Xóa một tag cụ thể |
| `git rebase` | Chạy lại (*replay*) các commit của một nhánh lên trên đỉnh nhánh khác |
| `git revert` | Hoàn tác thay đổi của một commit trong dự án (tạo commit mới) |
| `git gc` | Dọn các object không còn được tham chiếu và nén nội dung trong `.git/` |
| `git gc --prune` | Mặc định dọn các object cũ hơn **2 tuần** |

> **Lưu ý:** Tài liệu gốc (`Introduction_Source_Version_Control.pdf` Slide 17) ghi `git tag <tagname> -m <message>` là *"lightweight tag"*, thực tế trong Git khi truyền **`-m`** sẽ tạo **annotated tag**; lightweight tag đúng cú pháp là `git tag <tagname>` (không dùng `-a` hay `-m`).

---

## 2. Remote Workflow & Merge/Pull Request

Theo `Introduction_Source_Version_Control.pdf` (Slides 26–29) và `03 - Git Handout.pdf` (Slide 14):

```bash
git clone <local repo> <new repo>     # Clone repo cục bộ
git clone <remote URL>                # Clone repo từ remote server
git remote -v                         # Xem danh sách remote server đang theo dõi
git fetch                             # Tải thông tin commit mới về nhưng chưa merge vào nhánh local
git push -u <remote> <local branch>   # Đẩy nhánh local lên upstream remote repo
```

- **Merge Request (GitLab) / Pull Request (GitHub):** yêu cầu gộp một nhánh vào nhánh khác (thường là `main`). **Best Practice:** có ít nhất một người khác **review code** (approve hoặc decline) trước khi merge.

---

## 3. Git cho DevOps & Best Practices (`03 - Git Handout.pdf`)

### 3.1. 3 Use Case chính của Git trong DevOps (Slides 15–16)
1. **Infrastructure as Code (IaC):** file cấu hình/cấp phát hạ tầng cần được track lịch sử, lưu tập trung an toàn và chia sẻ làm việc nhóm qua Git.
2. **Automation Scripts:** quản lý phiên bản cho các script tự động hóa (ví dụ Python, Bash).
3. **CI/CD Pipeline & Build Automation:** tích hợp công cụ build/CI với Git repo để checkout code mỗi khi merge, lấy **commit hash** cụ thể, hoặc kiểm tra thay đổi nằm ở frontend hay backend.

### 3.2. Best Practices bắt buộc nhớ (Slides 19–20)
- Viết commit message rõ nghĩa; commit thành từng phần nhỏ, chỉ gom các thay đổi liên quan.
- Cấu hình đúng `user.name` và `user.email` bằng `git config`.
- **Không `git push` thẳng vào `main`**.
- **Dùng `--force` push thật cẩn thận** — tuyệt đối tránh force push vào `master`/`develop` (chỉ cân nhắc khi làm một mình trên nhánh riêng).
- Pull thường xuyên để nhánh `feature/xx` hoặc `bugfix/xxx` không bị lệch xa nhánh chính.
- Dùng `.gitignore` loại bỏ file editor, thư mục build; review code qua Merge Request.

---

## 4. Tự host GitLab CE trên CentOS 7 (`8. GitLab-InstallationManual.md`)

Theo `Introduction_Source_Version_Control.pdf` (Slide 30): GitLab có 2 bản **Enterprise Edition (EE)** và **Community Edition (CE — miễn phí)**; các thành phần tích hợp gồm `Git`, `PostgreSQL`, `Redis`, `NGINX`, `Chef`.

> **CẢNH BÁO MÔI TRƯỜNG LAB:** Hướng dẫn gốc chạy trên **CentOS 7 (đã EOL — không còn bản vá bảo mật)** và nêu đăng nhập mặc định **`root` / `admin`**. Chỉ dùng thông tin này cho mục đích học/đối chiếu tài liệu lab — **TUYỆT ĐỐI KHÔNG dùng cho production** (trên GitLab bản mới, mật khẩu root khởi tạo nằm ở `/etc/gitlab/initial_root_password`).

```bash
# 1. Cài gói phụ thuộc & mở firewall HTTP/HTTPS
sudo yum install -y curl policycoreutils-python openssh-server openssh-clients
sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --permanent --add-service=http

# 2. Cài và bật Postfix (gửi mail)
sudo yum install postfix
sudo systemctl enable postfix
sudo systemctl start postfix
sudo systemctl status postfix

# 3. Thêm repo & cài GitLab CE
curl -sS https://packages.gitlab.com/install/repositories/gitlab/gitlab-ce/script.rpm.sh | sudo bash
sudo yum install -y gitlab-ce

# 4. Tạo chứng chỉ SSL self-signed (nếu dùng HTTPS)
mkdir -p /etc/gitlab/ssl && cd /etc/gitlab/ssl
openssl genrsa -out key.pem 2048
openssl req -out crs.csr -key key.pem -new
openssl req -x509 -sha256 -days 356 -key key.pem -in crs.csr -out certificate.pem
chmod 700 /etc/gitlab/ssl

# 5. Chỉnh /etc/gitlab/gitlab.rb (external_url & /ssl_certificate), sau đó:
sudo gitlab-ctl reconfigure
```

> **Lưu ý:** Tài liệu gốc (`8. GitLab-InstallationManual.md`) ghi tên file **`crs.csr`** (thực tế thường đặt **`csr.csr`**) và **`-days 356`** (thực tế một năm là **`-days 365`**). Hai lệnh trên vẫn chạy được vì tên file khớp nhau và số ngày hợp lệ, nhưng nên dùng `csr.csr` và `365` khi làm thật.

---

## 5. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - Các chủ đề `git stash`, `git reset (--soft/--mixed/--hard)`, `git commit --amend`, `git cherry-pick` xuất hiện trong `03 - Git Checklist.pdf` và `Linux Command.pdf` (nhưng slide text `Introduction_Source_Version_Control.pdf` không có trang hướng dẫn chi tiết riêng — xem lab/bài tập trong `day-15.json`).
- **Bổ sung (ngoài tài liệu gốc):**
  - Ghi chú đính chính `git tag -m` tạo **annotated tag** (không phải lightweight tag như Slide 17 ghi).
  - Cảnh báo **CentOS 7 đã EOL**, mật khẩu `root`/`admin` chỉ dùng cho lab (bản mới dùng `/etc/gitlab/initial_root_password`).
  - Ghi chú lỗi gõ/số liệu trong `8. GitLab-InstallationManual.md`: `crs.csr` (thường dùng `csr.csr`) và `-days 356` (1 năm là `-days 365`).

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Phân biệt được `git fetch` vs `git pull`, `git revert` vs `git rebase`, annotated tag vs lightweight tag.
- [ ] Nắm 3 use case của Git cho DevOps (`IaC`, `Automation Scripts`, `CI/CD Pipeline`) và các best practices (không push thẳng `main`, hạn chế `--force`, review qua Merge Request).
- [ ] Nắm quy trình cài **GitLab CE + SSL** trên CentOS 7 (`/etc/gitlab/ssl`, `/etc/gitlab/gitlab.rb`, `gitlab-ctl reconfigure`).
