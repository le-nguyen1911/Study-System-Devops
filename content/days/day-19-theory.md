## Bảng nguồn tài liệu cho Ngày 19

Ngày 19 tổng hợp kiến thức từ **`4.using-jinja2-templates-and-filters-slides.pdf`** và các file YAML/Jinja2 thực tế trong `playbooks_section/templating-*` & `playbooks-ansible/devops/`:

| Mục kiến thức trên Web | Nguồn chính được chọn | File / Trang | Ghi chú |
|---|---|---|---|
| **1. Jinja2 Templates (`.j2` + module `template`)** | `playbooks_section/templating-I-loops_and_conditionals/template1.yml` & `template1.j2` | Toàn bộ | Giữ nguyên 100% YAML và cú pháp Jinja2 gốc. |
| **2. Jinja2 Filters (`\| int`)** | `playbooks_section/templating-II-filters_and_tests/filter1.yml` | Toàn bộ | Giữ nguyên 100% YAML gốc. |
| **3. Ansible Vault (`include_vars` + `secret`)** | `playbooks-ansible/devops/create_user_with_vault.yml` | Toàn bộ (23 dòng) | Giữ nguyên 100% YAML gốc và cảnh báo `debug` in `secret`! |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Viết template **Jinja2 (`.j2`)** với `{{ var }}` và triển khai bằng module **`template`**.
- Áp dụng **Jinja2 filter** (ví dụ `{{ myvariable | int }}`) để biến đổi dữ liệu ngay trong playbook/template.
- Đọc hiểu cách **Ansible Vault** nạp biến mã hóa qua `include_vars` trong `create_user_with_vault.yml` và nhận biết rủi ro khi in mật khẩu bằng `debug` mà không có `no_log: true`.

---

## 1. Jinja2 Templates (`template1.yml` & `template1.j2`)

Giữ nguyên 100% từ `Lesson 5. Ansible/playbooks_section/templating-I-loops_and_conditionals/`:

**`template1.j2`:**
```jinja2
{{ var1 }}
Just a static line
this line includes an inline variable - {{ var2 }} - :)
```

**`template1.yml`:**
```yaml
- hosts: controller
  become: yes
  vars:
    var1: 'Hello Africa'
    var2: 'Hello Asia'
  tasks:
  - name: Ansible Template Example
    template:
      src: template1.j2
      dest: /tmp/output.txt
```

---

## 2. Jinja2 Filters (`filter1.yml`)

Giữ nguyên 100% từ `Lesson 5. Ansible/playbooks_section/templating-II-filters_and_tests/filter1.yml`:

```yaml
- hosts: controller
  vars:
    myvariable: 6.27
  tasks:
  - name: show myvariable
    debug:
      msg:  "{{ myvariable }}"
  - name: Ansible int filter example
    debug:
      msg:  "{{ myvariable | int }}"
```

- Task 1 in giá trị số thực `6.27`; task 2 dùng filter `| int` ép kiểu về số nguyên `6`.

---

## 3. Ansible Vault (`create_user_with_vault.yml`)

Giữ nguyên 100% từ `Lesson 5. Ansible/playbooks-ansible/devops/create_user_with_vault.yml`:

```yaml
--- 
- name: Create new user with password
  hosts: all
  become: yes
  vars: 
    username:
      test:
        uname: test
        description: Test user account
        password: "{{ secret }}"
  tasks:
   - name: Load variable from encrypted variable
     include_vars:
        file: secret
   - name: display the encrypted variable
     debug:
       msg: "{{ secret }}"
   - name: user get created
     user:
       name: "{{ username['test']['uname'] }}"
       comment: "{{ username['test']['description'] }}"
       password: "{{ username['test']['password'] }}"
       state: present
```

> **CẢNH BÁO BẢO MẬT (từ file gốc):** Task `display the encrypted variable` in thẳng giá trị biến `{{ secret }}` ra màn hình mà **không bật `no_log: true`**. Mọi giá trị mật khẩu/vault password trong bài chỉ là **giá trị lab giả** — **TUYỆT ĐỐI KHÔNG dùng `debug` in secret hoặc dùng lại mật khẩu mẫu trên production**! Ngoài ra, module `user` trong Linux yêu cầu `password` đã được băm (password hash), không truyền mật khẩu plain-text khi làm thật.

---

## 4. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `template1.yml`, `filter1.yml` và `create_user_with_vault.yml` dùng tên module ngắn không có FQCN (`template`, `debug`, `include_vars`, `user`). Giữ nguyên theo file gốc.
  - Phần chi tiết `block`/`rescue`/`always`, `tags` và vòng lặp/điều kiện trong `template2..4.j2`, `filter2.yml` có sẵn trong thư mục `playbooks_section/` và slide `4.using-jinja2-templates-and-filters-slides.pdf` (28 slides).
- **Bổ sung (ngoài tài liệu gốc):**
  - Cảnh báo bảo mật về `debug` không có `no_log: true` và yêu cầu hash mật khẩu cho module `user`.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Dùng được module `template` với file `.j2` chứa `{{ var }}`.
- [ ] Áp dụng được Jinja2 filter (như `| int`).
- [ ] Hiểu cách nạp file mã hóa Vault qua `include_vars` và vì sao không được `debug` in secret ở production.
