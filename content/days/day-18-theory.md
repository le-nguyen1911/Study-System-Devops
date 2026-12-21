## Bảng nguồn tài liệu cho Ngày 18

Ngày 18 tổng hợp kiến thức từ **`15 -Ansible Handout.pdf`**, **`3.writing-ansible-playbooks-slides.pdf`** và các file YAML mẫu trong `playbooks_section/variables-*` & `variable_precedence/`:

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / File | Ghi chú |
|---|---|---|---|
| **1. Quy tắc đặt tên, `{{ }}`, `register` & Nguồn khai báo biến** | `NEW handouts + checklists/15 -Ansible Handout.pdf` | Slides 20–22 | Giữ nguyên quy tắc quoting YAML khi mở đầu bằng `{{ }}` và 3 cách set giá trị biến. |
| **2. Conditionals (`when`), Loops & Handlers** | `Lesson 5. Ansible/Slide_/3.writing-ansible-playbooks-slides.pdf` & `playbooks_section/` | Slides 35–68 | Đối chiếu với `variables-II/*`, `variables-III/*`, `variable_precedence/*`. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Quy tắc đặt tên biến, cú pháp **`{{ value }}`** và lý do phải đặt trong dấu ngoặc kép YAML.
- Sử dụng **`register`** để lưu output của task làm biến cho task sau.
- Phân biệt 3 nơi gán giá trị biến (trong Playbook, trên CLI, file YAML ngoài) và hiểu mục đích của **Facts**, **Conditionals (`when`)**, **Loops**, **Handlers (`notify`)**.

---

## 1. Ansible Variables (`15 -Ansible Handout.pdf` Slides 20–22)

### 1.1. Mục đích & Quy tắc đặt tên
- Biến giúp tham số hóa (*parameterize*) Playbook để tái sử dụng cùng một file cho nhiều môi trường (`TEST`, `PROD`).
- **Hợp lệ:** chữ cái, số và dấu gạch dưới (`_`), **luôn bắt đầu bằng chữ cái** (ví dụ: `linux_name`).
- **Sai:** từ khóa Playbook (`environment`), có dấu `-`, khoảng trắng, dấu `.`, hoặc bắt đầu bằng số (`linux-name`, `linux name`, `linux.name`, `12`).

### 1.2. Tham chiếu biến `{{ }}` & `register`
- Dùng ngoặc nhọn kép: `{{ value }}`.
- **Quy tắc YAML bắt buộc (Slide 21):** nếu giá trị ngay sau thuộc tính bắt đầu bằng `{{ value }}`, bạn **phải bọc toàn bộ biểu thức trong dấu ngoặc kép** (ví dụ: `name: "{{ var_name }}"`).
- **`register`:** lưu kết quả trả về (output) của một task vào một biến để dùng lại ở các task phía sau trong cùng play.

### 1.3. 3 cách gán giá trị biến (Slide 22)
1. Đặt trực tiếp trong Playbook (`vars:`) — kém linh hoạt khi nhiều môi trường.
2. Truyền qua dòng lệnh (`-e` / extra vars) — bất tiện khi có nhiều biến.
3. **File cấu hình biến bên ngoài (`vars file` dạng YAML)** — tài liệu gốc đánh dấu **Best way!!**.

---

## 2. Facts, Conditionals (`when`), Loops & Handlers (`3.writing-ansible-playbooks-slides.pdf`)

| Khái niệm | Vai trò trong Playbook |
|---|---|
| **Facts** | Biến hệ thống do Ansible tự thu thập về từng managed host (qua module `setup` khi `gather_facts` bật — xem ví dụ `ansible_hostname == "node1"` ở `web-server-install.yml` Ngày 17). |
| **Conditionals (`when`)** | Chỉ chạy task khi điều kiện đúng (ví dụ phân biệt `node1` vs `node2`, hệ điều hành CentOS vs Ubuntu). |
| **Loops** | Lặp lại một task trên danh sách phần tử thay vì copy-paste nhiều task giống nhau. |
| **Handlers (`notify`)** | Task đặc biệt chỉ chạy **một lần ở cuối play** nếu có task trước đó báo `changed` và gọi `notify` (thường dùng restart/reload service sau khi đổi config). |

---

## 3. Bổ sung (ngoài tài liệu gốc) — Ví dụ Playbook hoàn chỉnh (`day-18.json`)

> **Bổ sung (ngoài tài liệu gốc):** Ví dụ dưới đây kết hợp `group_vars`, `loop`, `when` (Facts) và `handlers`/`notify` trích từ `day-18.json` để bạn xem trọn vẹn cú pháp ngay trong bài.

```yaml
# group_vars/all.yml
web_port: 80
web_users:
  - webadmin
  - deployer
```

```yaml
# site.yml
---
- name: Cross-OS Web Setup
  hosts: webservers
  become: true
  tasks:
    - name: Ensure operational users exist
      ansible.builtin.user:
        name: "{{ item }}"
        state: present
      loop: "{{ web_users }}"

    - name: Install Nginx on Debian/Ubuntu
      ansible.builtin.apt:
        name: nginx
        state: present
        update_cache: true
      when: ansible_facts['os_family'] == "Debian"

    - name: Install Nginx on RedHat/Rocky
      ansible.builtin.dnf:
        name: nginx
        state: present
      when: ansible_facts['os_family'] == "RedHat"

    - name: Update Nginx index page with host IP fact
      ansible.builtin.copy:
        content: "<h1>Host: {{ ansible_facts['hostname'] }} | IP: {{ ansible_facts['default_ipv4']['address'] }}</h1>\n"
        dest: /usr/share/nginx/html/index.html
      notify: Restart Nginx

  handlers:
    - name: Restart Nginx
      ansible.builtin.systemd:
        name: nginx
        state: restarted
        enabled: true
```

---

## 4. Ghi chú CẦN KIỂM TRA

- Bộ slide `3.writing-ansible-playbooks-slides.pdf` (68 slide) có đầy đủ ví dụ chi tiết cho `loop`, `when`, `handlers`, `block/rescue/always`, và `variable_precedence/*` trong thư mục `playbooks_section/`.
- Slide Red Hat dùng short module names (`yum`, `service`, `debug`, `set_fact`); giữ nguyên trong ghi chú gốc. Ví dụ mục 3 ở trên dùng FQCN (`ansible.builtin.*`).

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Nhớ quy tắc đặt tên biến (`linux_name` đúng; `linux-name` / `environment` sai) và quoting `"{{ var }}"`.
- [ ] Hiểu `register` và 3 cách gán biến (ưu tiên external YAML vars file).
- [ ] Phân biệt vai trò của **Facts**, **`when`**, **Loops** và **Handlers (`notify`)**.
