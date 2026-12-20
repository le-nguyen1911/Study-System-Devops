## Bảng nguồn tổng hợp cho Ngày 65 (Capstone — Phần 2/6)

Ngày 65 **không có PDF riêng**, chỉ tổng hợp và liên kết kiến thức đã học từ **Ngày 13–20 và Ngày 41**:

| Bước / Thành phần Capstone | Ngày nguồn | Module gốc |
|---|---|---|
| **1. Git Workflow, branching, `.gitignore` & PR/MR** | Ngày 13, 15 | M04 (`Git.pdf`, `03 - Git Handout.pdf`) |
| **2. Ansible Inventory (từ Terraform), `ansible.cfg`, Roles** | Ngày 16, 20 | M05 (`15 -Ansible Handout.pdf`) |
| **3. Ansible Vault mã hóa secrets** | Ngày 19 | M05 (`create_user_with_vault.yml`) |
| **4. Cài Docker, Compose, CLI & Jenkins Controller trên EC2** | Ngày 27, 36, 41 | M08, M10, M11 |
| **5. Role `jenkins_ci`, Pre-commit hook & hướng dẫn tích hợp** | `day-65.json` | **Bổ sung (ngoài tài liệu gốc)** |

---

## Mục tiêu buổi học

- Kết nối đầu ra của Terraform (Ngày 64) sang **Ansible Inventory** để cấu hình máy chủ phụ trợ `ci-server` bằng **Roles** và **Vault**.
- Thiết lập **Git Workflow** chuẩn cho Capstone để chặn commit secret lên repository.

---

## 1. Luồng tự động hóa Server phụ trợ (liên kết Ngày 15–20, 41, 52)

```mermaid
flowchart LR
  TF["Terraform Output<br/>(inventory.ini — Ngày 52)"] --> ANS["Ansible Roles<br/>(Ngày 20)"]
  Vault["Ansible Vault<br/>(Secrets — Ngày 19)"] --> ANS
  ANS --> EC2["EC2 ci-server<br/>(Docker + Jenkins + CLI — Ngày 36 & 41)"]
```

---

## 2. Lộ trình thực hiện & Ngày nguồn từng bước

1. **Đầu nối Terraform → Ansible** — dựa trên **Ngày 20** (tổng quan Terraform + Ansible) và **Ngày 52** (`local_file` sinh `inventory.ini`).
2. **Viết Ansible Role `jenkins_ci`** — dựa trên **Ngày 16–20** (Roles, idempotency, handlers).
   - *Cảnh báo từ Ngày 19:* mật khẩu Vault mẫu chỉ dùng cho lab; luôn dùng `no_log: true` cho tác vụ chứa secret và **không** commit file Vault password lên Git.
   - *Cảnh báo từ Ngày 36:* đổi mật khẩu admin Jenkins ngay sau lần cài đặt đầu.
3. **Git Workflow & `.gitignore`** — dựa trên **Ngày 13 & 15** (nhánh tính năng, Merge/Pull Request, chặn file `.pem`, `.tfstate`, secrets).

---

## 3. Bổ sung (ngoài tài liệu gốc)

> **Bổ sung (ngoài tài liệu gốc):** Cấu trúc Role `jenkins_ci` tích hợp Docker/AWS CLI v2/`kubectl`/`helm` với `--group-add` cho `docker.sock` trong `day-65.json` là phần tự soạn nhằm liên kết M04, M05, M10, M11 (không có PDF riêng).
> - **`pre-commit hook`:** script Git chạy tự động trước mỗi lệnh `git commit` nhằm chặn sớm việc commit nhầm secret, access key hoặc file `.pem`.

---

## Tóm tắt & Checklist nghiệm thu Ngày 65

- [ ] Role `jenkins_ci` chạy lại lần 2 không lỗi (idempotent).
- [ ] Secrets được mã hóa bằng **Ansible Vault** và không lộ trong log (`no_log: true`).
- [ ] `.gitignore` chặn sạch `.pem`, `.tfstate`, `*.tfvars` chứa secret và file mật khẩu Vault.
