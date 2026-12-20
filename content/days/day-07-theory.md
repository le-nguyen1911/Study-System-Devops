## Bảng nguồn tài liệu cho Ngày 7 (Ôn tập Tuần 1)

Ngày 7 **không bổ sung kiến thức mới**, chỉ tổng hợp hệ thống hóa lại toàn bộ kiến thức đã học từ **Ngày 1 đến Ngày 6**:

| Khối ôn tập | Ngày gốc tương ứng | Tài liệu chính đã dùng ở các ngày trước |
|---|---|---|
| **1. Văn hóa DevOps, Lịch sử, CAMS & Traditional Silos** | Ngày 1 | `day-01-theory.md` (`Buoi 01`, `01 - Intro to DevOps Handout.pdf`, `DevOps roadmap.pdf`, `Minh_buoi02.pdf`) |
| **2. Build Automation, CI/CD, IaC, CM, Orchestration, Ảo hóa & Lab** | Ngày 2 | `day-02-theory.md` (`Buoi 02`, `Buoi 03`, `Virtualization.pdf`, `linux-distros.pdf`, `0 - Tools Installation.pdf`, `VirtualBox_Troubleshooting_Tips.pdf`) |
| **3. Kiến trúc Linux, Boot, Shell & FHS** | Ngày 3 | `day-03-theory.md` (`LinuxSlides.pdf`, `02 - Linux Handout.pdf`, `Welcome-to-Shell-Slides.pdf`, `Linux-Directory-Structure-Slides.pdf`) |
| **4. Trình soạn thảo (`vi`/`nano`/`emacs`), File Ops & Tìm kiếm** | Ngày 4 | `day-04-theory.md` (`Editing-Files-with-Vi.pdf`, `Working-with-Files.pdf`, `Finding-Files-and-Directories-Slides.pdf`) |
| **5. I/O Redirection, Pipes, Filters, `diff` & `alias`** | Ngày 5 | `day-05-theory.md` (`Input-Output-and-Redirection.pdf`, `Searching-in-Files-and-Pipes.pdf`, `Comparing-Files.pdf`, `Working-with-Aliases.pdf`) |
| **6. Permissions (`rwx`, `chmod`, `chown`, `chgrp`, `umask`)** | Ngày 6 | `day-06-theory.md` (`File-and-Directory-Permissions-Explained.pdf`, `Linux Command.pdf`) |

---

## Mục tiêu buổi học

- Hệ thống hóa mạch kiến thức xuyên suốt Tuần 1 từ **văn hóa DevOps** → **nền tảng ảo hóa & cài Lab** → **Linux CLI & phân quyền**.
- Tự kiểm tra nhanh các khái niệm dễ nhầm lẫn và cú pháp lệnh hay quên trước khi bước sang **Ngày 8–10**.
- Hoàn thành **bộ bài tập tổng hợp & trắc nghiệm ôn tập** trong `day-07.json` (đạt tối thiểu 80%).

---

## 1. Ôn tập M01 (Ngày 1–2): DevOps Fundamentals & Lab Setup

| Chủ đề | Điểm cốt lõi cần nhớ ngay |
|---|---|
| **DevOps là gì** | `Culture` + `Practices` hợp nhất Dev & Ops. **KHÔNG phải** Tools, Standard, Product hay chỉ là Job title. |
| **Lịch sử 2007–2009** | Patrick Debois (2007) → Agile2008 Toronto với Andrew Shafer (2008) → Flickr *10+ Deploy Per Day* (24/06/2009) → DevOpsDays Ghent, Bỉ `#devops` (30–31/10/2009). |
| **Traditional Silos vs DevOps** | Xóa bỏ "ném code qua tường" & black box; hợp nhất Speed (Dev) + Stability (Ops); 3 mục tiêu: Fast TTM, ít lỗi production, khôi phục tức thì. |
| **Agile – DevOps – SRE** | Agile kết nối Customer ↔ Dev; DevOps kết nối Dev ↔ Ops; `class SRE implements DevOps`. |
| **Build Automation & CI/CD** | Build qua **CLI, độc lập IDE**. **Continuous Delivery** (luôn sẵn sàng deploy) khác **Continuous Deployment** (tự đẩy thẳng production). |
| **IaC / CM / Orchestration** | IaC quản lý hạ tầng bằng code; CM chống **Configuration Drift** (`Ansible` agentless/YAML vs `Puppet`/`Chef`/`Salt`); Orchestration tự scale & self-healing (`Kubernetes`, `Swarm`, `Terraform`). |
| **Hypervisor** | **Type 1** (bare metal, production: ESXi, Hyper-V, Xen) vs **Type 2** (hosted, learn & test: VirtualBox, VMware). |
| **VirtualBox Troubleshooting** | `rc=-19008` (Mac Allow kext), `E_FAIL` (antivirus), `i686` (bật VT-x/64-bit), `pae` (Enable PAE/NX), đọc `VBox.log`. |

---

## 2. Ôn tập Ngày 3: Kiến trúc Linux, Shell & FHS

- **5 Nguyên tắc Linux:** Everything is a file, Small single-purpose programs, Chain programs together (`|`), Avoid captive UI, Config stored in text file.
- **Hai họ Server Linux:** RPM-based (`RHEL`, `CentOS`, `AlmaLinux`, `Oracle Linux`) vs Debian-based (`Ubuntu Server`, `Debian`, `Kali Linux`).
- **4 bước Boot:** BIOS/UEFI → Bootloader (GRUB2) → Kernel → `systemd` (PID 1).
- **Shell & Prompt:** `root` (`#`) vs user thường (`$`), thư mục cá nhân `~`, phân biệt built-in vs external (`type`).
- **Thư mục gốc FHS quan trọng:** `/etc` (config), `/var` (log/dữ liệu thay đổi), `/opt` vs `/usr/local`, `/proc`, `/dev`, `/tmp`, `/home`, `/root`, `/bin`, `/sbin`.

---

## 3. Ôn tập Ngày 4–5: Editors, File Ops, Redirection & Pipes

| Nhóm | Lệnh / Phím tắt cốt lõi |
|---|---|
| **Xem file** | `cat`, `more`, `less`, `head`, `tail -15`, `tail -f` |
| **`vi`/`vim`** | 3 mode (`Esc`, `i/I/a/A/o/O`, `:`); `dd`, `yy`, `p`, `u`, `Ctrl-r`, `:%s/old/new/g`, `:set nu`, `:wq`, `:q!` |
| **`emacs`** | `C-x C-s` (lưu), `C-x C-c` (thoát), `C-k` (cắt), `C-y` (dán), `C-x u` (undo) |
| **Thao tác file & nén** | `rm -r/-f`, `cp -r/-i`, `mv -i`, `sort -k/-r/-u`, `tar -cvf/-xvf`, `gzip`/`gunzip`/`zcat`, `zip`/`unzip`, `du -h` |
| **Tìm kiếm** | `find` (real-time: `-name`, `-iname`, `-mtime`, `-size`, `-exec {} \;`) vs `locate`/`updatedb` (index, nhanh) |
| **I/O Redirection** | `stdin (0)`, `stdout (1)`, `stderr (2)`; `>`, `>>`, `<`, `2>`, `2>&1`, `&>`, `>/dev/null` |
| **Pipes & Lọc text** | `\|`, `grep -i/-v/-n/-c/-r`, `file`, `strings`, `cut -d':' -f1`, `sed -i`, `awk`, `wc` |
| **So sánh & Alias** | `diff` (`a/c/d`), `sdiff`, `vimdiff` (`Ctrl-w w`, `:qa`), `alias`, `unalias -a` |

---

## 4. Ôn tập Ngày 6: Permissions & `umask`

- **Chuỗi quyền `ls -l`:** `-` (file), `d` (dir), `l` (symlink) + `u`/`g`/`o` (`r=4, w=2, x=1`).
- **Directory vs File:** Trên thư mục, `r` xem danh sách tên, `w` sửa/tạo/xóa mục, `x` đi vào & đọc metadata. Nếu quyền file đúng mà vẫn lỗi, kiểm tra ngược các thư mục cha lên tới `/`.
- **Quyền phổ biến:** `700`, `755`, `664`, `660`, `644`.
- **`umask`:** Base `777` (dir) / `666` (file); mode phổ biến `022` (`755`/`644`), `002` (`775`/`664`), `077`, `007`. Lưu ý phép trừ octal chỉ là ước lượng khi gặp bit lẻ.
- **Special modes:** `setuid`, `setgid`, `sticky`.

---

## 5. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:** Không có nội dung mới; nếu phát hiện mục nào chưa chắc, quay lại kiểm tra bảng `CẦN KIỂM TRA` ở ngày gốc tương ứng (`day-01` đến `day-06`).
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới trong ngày ôn tập.

---

## Tóm tắt nhanh & Checklist tự kiểm tra Tuần 1

- [ ] Giải thích mạch lạc DevOps (Culture + Practices, 4 điều KHÔNG PHẢI, CAMS bổ sung, Silos vs DevOps).
- [ ] Phân biệt được CI, Continuous Delivery, Continuous Deployment, IaC, CM, Orchestration, Hypervisor Type 1/2.
- [ ] Điều hướng Linux CLI tự tin và giải thích được chức năng các thư mục chính trong FHS.
- [ ] Dùng được `vi`/`vim`, `find` vs `locate`, `tar`/`gzip`, redirection `2>&1` / `/dev/null`, `grep`/`cut`/`sed`/`diff`.
- [ ] Tính nhẩm đúng quyền Octal (`755`, `644`, `660`, `700`) và `umask` (`022`, `002`).
- [ ] Hoàn thành bài kiểm tra tổng hợp Tuần 1 trong tab Trắc nghiệm / Bài tập của Ngày 7 (≥ 80%).
