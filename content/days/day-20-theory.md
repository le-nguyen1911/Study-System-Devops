## Bảng nguồn tài liệu cho Ngày 20

Ngày 20 tổng hợp kiến thức từ **`5.working-with-roles-for-automation-reuse-slides.pdf`**, **`15 -Ansible Handout.pdf`** và thư mục `roles_section/including&importing/`:

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Ansible Roles & Tái sử dụng Automation** | `Lesson 5. Ansible/Slide_/5.working-with-roles-for-automation-reuse-slides.pdf` & `roles_section/` | 28 slides | Tách playbook lớn thành role tái sử dụng (`ansible-galaxy`, `include_tasks`/`import_tasks`). |
| **2. Dynamic Inventory & Tích hợp Terraform + Ansible** | `NEW handouts + checklists/15 -Ansible Handout.pdf` | Slides 24–26 | Lý do cần Dynamic Inventory khi hạ tầng co giãn (auto-scaling) và luồng Terraform cấp phát → Ansible cấu hình. |
| **3. Mini-Project Module 5** | `15 - Ansible Checklist.pdf` & `Lesson 5. Ansible/code/8.MultiVM.zip` | Toàn bộ | Kết nối Multi-VM (`web`/`db`) với Ansible inventory, playbook/role. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Mục đích của **Ansible Roles** và **Ansible Galaxy** trong việc tái sử dụng tự động hóa.
- Giải thích được vì sao cần **Dynamic Inventory** thay cho static inventory khi số lượng host biến động liên tục.
- Nắm luồng tích hợp **Terraform** (provisioning EC2/hạ tầng) + **Ansible** (configuration management) từ `15 -Ansible Handout.pdf`.

---

## 1. Ansible Roles & Reusability (`5.working-with-roles-for-automation-reuse-slides.pdf`)

- Khi playbook phình to và lặp lại trên nhiều dự án, ta tổ chức thành **Role** để tách bạch: `tasks`, `handlers`, `templates`, `vars`, `defaults`, `files`, `meta`.
- **Ansible Galaxy:** vừa là kho cộng đồng chia sẻ role/collection, vừa là công cụ CLI (`ansible-galaxy`).
- Xem thêm các ví dụ tách task trực tiếp trong `Lesson 5. Ansible/roles_section/including&importing/` (`dummy1.yml`, `dummy2.yml`, `file1.yml`, `file2.yml`, `inclusion.yml`).

---

## 2. Dynamic Inventory & Tích hợp Terraform + Ansible (`15 -Ansible Handout.pdf` Slides 24–26)

### 2.1. Vì sao cần Dynamic Inventory? (Slide 26)
- Trong môi trường thực tế (ví dụ **auto-scaling**), máy chủ được tạo mới và tắt đi liên tục.
- **Static inventory** phải sửa IP bằng tay → dễ lỗi thời.
- **Dynamic inventory** truy vấn trực tiếp cloud/provider để sinh danh sách host mới nhất tự động.

### 2.2. Terraform + Ansible (Slides 24–25)
```mermaid
flowchart LR
  TF["Terraform<br/>(Provisioning: tạo EC2 instance)"] -->|"Truyền IP / biến tự động<br/>(tránh sửa hosts thủ công)"| ANS["Ansible<br/>(Configuration Management:<br/>chờ SSH sẵn sàng & cấu hình)"]
```
- **Terraform:** lo phần *provisioning* (cấp phát server/EC2).
- **Ansible:** lo phần *configuration* (cài đặt phần mềm, cấu hình ứng dụng) sau khi server đã khởi tạo xong.

---

## 3. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - Bộ slide `5.working-with-roles-for-automation-reuse-slides.pdf` (28 slides) và `15 - Ansible Checklist.pdf` có các bài thực hành chi tiết về `requirements.yml`, `defaults` vs `vars`, `include_role`/`import_playbook` — đối chiếu trực tiếp file gốc khi làm Mini-Project trong `day-20.json`.
  - Slide `15 -Ansible Handout.pdf` p.24–26 trình bày kiến trúc tổng quan Terraform + Ansible và Dynamic Inventory ở mức khái niệm, không chứa code plugin `aws_ec2` cụ thể trong phần text trích được.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Hiểu vai trò của **Ansible Roles** và **Ansible Galaxy**.
- [ ] Giải thích được khi nào dùng **Dynamic Inventory** thay cho static inventory.
- [ ] Phân biệt rạch ròi vai trò của **Terraform** (provisioning) vs **Ansible** (configuration).
