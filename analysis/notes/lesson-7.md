# Ghi chú phân tích: Lesson 7 — Git & Source Version Control

## Nguồn tài liệu
- `Lesson 7.Git/Git.pdf` (38 slides — 24 slides nội dung hình ảnh, slides 25–38 trắng)
- `Lesson 7.Git/Introduction_Source_Version_Control.pdf` (30 slides)
- `Lesson 7.Git/8. GitLab-InstallationManual.md` (hướng dẫn cài đặt GitLab CE trên CentOS 7)
- Đối chiếu `NEW handouts + checklists`:
  - `03 - Git Handout.pdf` (20 slides, TechWorld with Nana)
  - `03 - Git Checklist.pdf` (5 trang, TechWorld with Nana)

## Cấu trúc & Chủ đề chính
1. **Khái niệm Version Control & Git (`Git.pdf`, `03 - Git Handout`)**:
   - "Git" (hệ thống/công nghệ) vs "git" (lệnh CLI); Giao diện: Terminal, VSCode, GitHub, GitLab.
   - Git vs GitHub vs GitLab (Public/Private repo, Backup, Documentation, Bug-Tracker, QA).
   - Quy trình 3 vùng: Working Directory → `git add` / `git stage` → Staging/Index Area → `git commit` → Local Repository (`.git/`) → `git push` / `git pull` → Remote Repository.
2. **Cài đặt & Cấu trúc `.git/` (`Introduction_Source_Version_Control.pdf`)**:
   - Cài đặt trên Debian/Ubuntu (`apt-get install git`) và Red Hat/CentOS/Fedora (`yum install git`, `dnf install git`), `git --version`, `man git`.
   - Cấu trúc bên trong `.git/`: `COMMIT_EDITMSG`, `HEAD`, `config`, `description`, `hooks/`, `index`, `info/exclude`, `logs/`, `objects/`, `refs/`.
3. **Các lệnh Git cốt lõi (`Git.pdf`, `Introduction_Source_Version_Control.pdf`, `03 - Git Checklist`)**:
   - Khởi tạo & Clone: `git init`, `git init --bare`, `git clone <url>`, `git remote add origin <url>`, `git remote -v`.
   - Cấu hình: `git config --global user.name/user.email`, `git config --list`.
   - Làm việc với thay đổi: `git status` (`-s`, `-v`), `git add`, `git commit -m`, `git commit -a -m`, `git commit --amend`, `git rm`, `git diff`.
   - Bỏ qua file: `.gitignore`, `.git/info/exclude`, `git check-ignore`.
   - Lịch sử & Garbage Collection: `git log` (`--graph`, `--stat`, `--pretty=format:`), `git gc` (`--prune`).
4. **Branching, Merging, Rebasing & Undoing (`Git.pdf`, `Introduction_Source_Version_Control.pdf`, `03 - Git Checklist`)**:
   - `master` vs `main`; `HEAD` (nhánh đang active) vs `Head` (nhánh khác).
   - `git branch`, `git checkout`, `git checkout -b`, `git push -u origin <branch>`, `git branch -d`.
   - `git merge`, xử lý Merge Conflict thủ công; Merge Request / Pull Request + Code Review.
   - `git rebase` (tránh merge commit), `git cherry-pick <hash>`.
   - Hoàn tác & Lưu tạm: `git stash` / `git stash apply`, `git reset`, `git revert`, `git tag -a <tag> -m <msg>` / `git tag -d`.
5. **Git cho DevOps & Tự host GitLab (`03 - Git Handout`, `8. GitLab-InstallationManual.md`)**:
   - 3 Use cases cho DevOps: lưu trữ IaC, lưu trữ Automation Scripts, tích hợp CI/CD Pipeline (lấy commit hash, kiểm tra thay đổi frontend/backend).
   - Best practices: không push thẳng lên `main`, cẩn trọng `--force`, đặt tên nhánh `feature/xx`, `bugfix/xxx`, commit nhỏ và rõ nghĩa, pull/push thường xuyên.
   - Cài đặt **GitLab CE** trên CentOS 7: cài dependencies (`curl`, `policycoreutils-python`, `openssh-server`, `postfix`), mở firewall (`http`/`https`), `gitlab-ce` RPM, tạo chứng chỉ SSL tự ký (`/etc/gitlab/ssl`), cấu hình `/etc/gitlab/gitlab.rb` (`external_url`, `ssl_certificate`), `gitlab-ctl reconfigure`.

## Độ khó & Điều kiện tiên quyết
- **Độ khó**: Cơ bản → Trung bình.
- **Tiên quyết**: Lesson 2, 3 (Linux CLI cơ bản, SSH key pair).
