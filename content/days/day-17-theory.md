## Bảng nguồn tài liệu cho Ngày 17

Ngày 17 tổng hợp kiến thức từ **`3.writing-ansible-playbooks-slides.pdf`**, **`15 -Ansible Handout.pdf`** và các file playbook gốc trong `playbooks-ansible/devops/`:

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / File | Ghi chú |
|---|---|---|---|
| **1. Cấu trúc Playbook, Play, Task & YAML** | `NEW handouts + checklists/15 -Ansible Handout.pdf` | Slides 5–7, 15–18 | Phân cấp Playbook → Play → Task → Module; Ansible 2.9 vs 2.10+ Collections. |
| **2. Playbook mẫu cài Web Server & `when`** | `Lesson 5. Ansible/playbooks-ansible/devops/web-server-install.yml` | Toàn bộ (30 dòng) | Giữ nguyên 100% YAML gốc (kể cả lỗi gõ `"index.htlm"` ở `name:`). |
| **3. Check syntax, Dry-run & Ansible Collections** | `Lesson 5. Ansible/Slide_/3.writing-ansible-playbooks-slides.pdf` & `15 -Ansible Handout.pdf` | 68 slides & Slides 17–19 | `ansible-playbook --syntax-check`, `-C` (check mode), Collections & Ansible Galaxy. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Hiểu cấu trúc **Playbook → Play → Task → Module** và thứ tự thực thi từ trên xuống dưới.
- Đọc/viết **Ansible Playbook YAML** chuẩn thụt lề (`hosts`, `become`, `tasks`, `name`, module parameters).
- Phân biệt thay đổi kiến trúc **Ansible ≤ 2.9** (một gói duy nhất) vs **Ansible ≥ 2.10** (`ansible-base` + Collections).
- Biết kiểm tra cú pháp và chạy thử trước khi áp dụng thật (`--syntax-check`, `-C`).

---

## 1. Cấu trúc Playbook (`15 -Ansible Handout.pdf` Slides 6–7, 15)

- **Module:** script độc lập, tái sử dụng (còn gọi là *task plugins*), thực thi một tác vụ cụ thể và trả về kết quả.
- **Play:** gom một nhóm **tasks** có thứ tự, xác định chạy ở đâu (`hosts`) và bằng user nào (`remote_user` / `become`).
- **Playbook:** danh sách có thứ tự gồm 1 hoặc nhiều **plays**, chạy từ trên xuống dưới.
- **Gather Facts:** tự động được gọi khi chạy play để thu thập thông tin/biến hệ thống của remote host.

```mermaid
flowchart TB
  PB["Playbook (.yml)"] --> P1["Play 1 (hosts, become)"]
  PB --> P2["Play 2 (hosts, become)"]
  P1 --> T1["Task 1 -> Module"]
  P1 --> T2["Task 2 -> Module"]
```

---

## 2. Playbook thực tế gốc (`web-server-install.yml`)

Giữ nguyên 100% nội dung và thụt lề từ `Lesson 5. Ansible/playbooks-ansible/devops/web-server-install.yml`:

```yaml
---
- name: This playbook using install webserver
  hosts: all
  become: yes
  tasks: 
    - name: Install httpd
      yum:
        name: httpd
        state: latest
    - name: Start service httpd
      service:
        name: httpd
        state: started
        enabled: yes
    - name: Create file index.htlm
      file:
         path: /var/www/html/index.html
         state: touch
    - name: Input data into index.html
      lineinfile:
         path: /var/www/html/index.html
         line: "I am devops Engineer on Node1"
      when:
        - ansible_hostname == "node1"
    - name: Input data into index.html
      lineinfile:
         path: /var/www/html/index.html
         line: "I am devops Engineer on Node2"
      when:
        - ansible_hostname == "node2"
```

> **Lưu ý:** Dòng 15 trong file gốc gõ nhầm mô tả `- name: Create file index.htlm` (nhưng `path:` bên dưới vẫn đúng là `/var/www/html/index.html`). Không sửa file gốc; chỉ ghi chú lại để bạn chú ý.

---

## 3. Ansible 2.9 vs 2.10+ & Collections (`15 -Ansible Handout.pdf` Slides 17–19)

| Phiên bản | Đặc điểm đóng gói |
|---|---|
| **Ansible 2.9 trở về trước** | Mọi module nằm chung trong một repo `ansible/ansible` và một package `ansible`. |
| **Ansible 2.10 trở đi** | `ansible-base` chứa core; modules và plugins được tách thành các **Collections** phát hành độc lập. |

- **Collection:** định dạng đóng gói chứa modules, plugins… có thể cài độc lập.
- **Ansible Galaxy:** kho cộng đồng trực tuyến (giống Terraform Registry, PyPI) và là công cụ CLI để cài collections.

---

## 4. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `web-server-install.yml` dùng tên module ngắn không có FQCN (`yum`, `service`, `file`, `lineinfile`), thụt lề pha trộn 2 và 3 dấu cách ở `file:`/`lineinfile:` (hợp lệ YAML vì cùng block con) và dùng `ansible_hostname` (tương thích ngược khi `inject_facts_as_vars = True`).
  - Dùng `state: touch` trong module `file` sẽ **cập nhật timestamp mỗi lần chạy** nên báo `changed` liên tục (không idempotent tuyệt đối).
- **Bổ sung (ngoài tài liệu gốc):**
  - Hai cờ kiểm tra an toàn thường dùng khi chạy playbook: `ansible-playbook <file.yml> --syntax-check` và `ansible-playbook <file.yml> -C` (check mode / dry-run).

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Phân biệt rõ **Playbook**, **Play**, **Task** và **Module**.
- [ ] Đọc hiểu từng dòng `web-server-install.yml` (`hosts`, `become`, `yum`, `service`, `file`, `lineinfile`, `when`).
- [ ] Giải thích được thay đổi tách **Collections** từ Ansible 2.10+.
