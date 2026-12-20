## Bảng nguồn tài liệu cho Ngày 16

Ngày 16 tổng hợp kiến thức từ **2 bộ slide Red Hat/Pluralsight**, **1 handout**, **1 checklist** và **2 file cấu hình gốc** (`ansible.cfg`, `inventory`):

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Tổng quan, Kiến trúc Agentless & So sánh Puppet/Chef** | `NEW handouts + checklists/15 -Ansible Handout.pdf` | Slides 3–4, 9–10, 12 | Giữ nguyên lý do dùng YAML, SSH agentless, control node không hỗ trợ Windows, cần Python. |
| **2. Static Inventory (INI/YAML), Ranges & `ansible-inventory`** | `Lesson 5. Ansible/Slide_/1.managing-the-inventory-slides.pdf` & `playbooks-ansible/devops/inventory` | Slides 5–17 & file `inventory` | Giữ nguyên ví dụ INI, `:children`, ranges `[01:20]`, YAML và `ansible-inventory -y --list`. |
| **3. `ansible.cfg` (thứ tự ưu tiên)** | `playbooks-ansible/devops/ansible.cfg` & `15 -Ansible Handout.pdf` | Header + `[defaults]` & Slide 23 | Thứ tự đọc: `ANSIBLE_CONFIG` → `./ansible.cfg` → `~/.ansible.cfg` → `/etc/ansible/ansible.cfg`. |
| **4. Ad-hoc Commands, Idempotency & `ansible-doc`** | `Lesson 5. Ansible/Slide_/2.running-a-one-off-task-with-ad-hoc-commands-slides.pdf` | Slides 4–17 | Giữ nguyên `ansible-doc -l`, `ansible-doc ping`, các cờ `-i/-u/-b/-k/-K` và module ngắn cũ. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích được kiến trúc **Agentless** của Ansible (Control Node → SSH + Python → Managed Hosts), **YAML** và điểm khác biệt so với Puppet/Chef.
- Thiết kế **Static Inventory** dạng INI và YAML (`all`, `ungrouped`, `:children`, ranges `[01:20]`) và kiểm tra bằng `ansible-inventory -y --list`.
- Hiểu thứ tự ưu tiên đọc **`ansible.cfg`** và các cờ CLI ghi đè (`-i`, `-u`, `-b`, `-k`, `-K`, `--become-method`).
- Chạy **Ad-hoc commands** (`ansible <pattern> -m <module> -a '<args>'`), hiểu **idempotency** và tra cứu tài liệu bằng **`ansible-doc`**.

---

## 1. Kiến trúc Ansible & So sánh công cụ (`15 -Ansible Handout.pdf`)

- **Ansible** là công cụ tự động hóa IT (cấu hình hệ thống, triển khai phần mềm, điều phối tác vụ lặp đi lặp lại).
- **Agentless:** kết nối tới managed hosts qua **SSH** (không cần cài agent riêng trên target server); **Control Node** cần **Python** và **không hỗ trợ Windows** làm control node.
- **YAML:** cú pháp dễ đọc/viết hơn so với DSL/Ruby.
- **Ansible Tower:** giải pháp giao diện web giúp lưu trữ tập trung tác vụ, phân quyền, quản lý inventory.

| Tiêu chí | Ansible | Puppet & Chef |
|---|---|---|
| **Ngôn ngữ** | **YAML** đơn giản | Ruby khó học hơn |
| **Kiến trúc** | **Agentless** (SSH) | Cần cài & cập nhật agent trên target servers |

```mermaid
flowchart LR
  CN["Control Node (Linux/macOS + Python)<br/>ansible.cfg + inventory"] -->|"SSH (Agentless)"| W["web_server (node1, node3)"]
  CN -->|"SSH (Agentless)"| D["db_server (node2)"]
```

---

## 2. Static Inventory & `ansible.cfg`

### 2.1. Thứ tự ưu tiên đọc `ansible.cfg` (`playbooks-ansible/devops/ansible.cfg`)
1. Biến môi trường `ANSIBLE_CONFIG`
2. `./ansible.cfg` trong thư mục hiện tại
3. `~/.ansible.cfg` trong thư mục home
4. `/etc/ansible/ansible.cfg`

Kiểm tra file cấu hình đang dùng bằng `ansible --version`. Mặc định nếu không set `inventory`, Ansible dùng `/etc/ansible/hosts`. Trong file gốc `playbooks-ansible/devops/ansible.cfg`:
```ini
[defaults]
inventory      = /home/ansible/ansible/devops/inventory
```

### 2.2. Static Inventory dạng INI (`playbooks-ansible/devops/inventory` & Slide 12–13)
```ini
[web_server]
node1
node3

[db_server]
node2

[data_center:children]
web_server
db_server
```
- **2 nhóm luôn tồn tại:** `all` (mọi host) và `ungrouped` (host không thuộc nhóm nào khác).
- **Nested groups:** dùng hậu tố `:children`.
- **Ranges (`[START:END]`):**
  - `192.168.[4:7].[0:255]`
  - `server[01:20].example.com` (giữ số `0` đứng đầu — `ontario01` khớp, `ontario1` không khớp)
  - `[a:c].dns.example.com`
- **Lưu ý đặt tên:** không dùng dấu gạch ngang (`-`) cho tên nhóm (dùng `_`); không đặt tên nhóm trùng tên host.

### 2.3. Static Inventory dạng YAML (Slide 15)
```yaml
all:
  children:
    north_america:
      children:
        canada:
          hosts:
            ontario01.example.com: {}
            ontario02.example.com: {}
        usa:
          hosts:
            washington1.example.com: {}
            washington2.example.com: {}
```

Kiểm tra inventory:
```bash
ansible-inventory -y --list
```

---

## 3. Ad-hoc Commands, Cờ CLI & `ansible-doc`

Theo `2.running-a-one-off-task-with-ad-hoc-commands-slides.pdf` (Slides 4–17):
- **Ad-hoc command:** lệnh một dòng chạy 1 module nhanh mà không cần viết playbook.
- **Idempotency:** phần lớn module chỉ thay đổi hệ thống khi cần thiết — chạy lại nhiều lần vẫn an toàn.
- **Module `ping`:** **KHÔNG phải ICMP ping**; dùng để kiểm tra đăng nhập SSH và Python chạy được trên managed host (trả về `pong`).

| Chỉ thị `ansible.cfg` | Cờ CLI ghi đè |
|---|---|
| `inventory` | `--inventory`, `--inventory-file`, `-i` |
| `remote_user` | `--user`, `-u` |
| `become` | `--become`, `-b` |
| `become_method` | `--become-method` *(mặc định `sudo`; xem bằng `ansible-doc -t become -l`)* |
| `become_user` | `--become-user` |
| `become_ask_pass` | `--ask-become-pass`, `-K` |
| *(password kết nối)* | `-k` hoặc `--ask-pass` |

```bash
ansible-doc -l
ansible-doc ping
ansible all -m user -a 'name=newbie uid=4000 state=present'
```

**Các module tiêu biểu trên slide gốc (Slides 14–15):**
- **File:** `copy`, `file`, `lineinfile`, `synchronize`
- **Package:** `yum`, `dnf`, `gem`
- **System:** `firewalld`, `reboot`, `service`, `user`
- **Net Tools:** `get_url`, `nmcli`, `uri`

---

## 4. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - Tài liệu slide Red Hat (©2020) dùng tên module ngắn không có **FQCN** (ví dụ `ping`, `user`, `yum`, `service`, `firewalld`). Trên Ansible 2.10+ vẫn chạy được nhưng khuyến nghị/một số collection yêu cầu FQCN (`ansible.builtin.*`, `ansible.posix.firewalld`, `ansible.posix.synchronize`). Giữ nguyên theo slide gốc, không tự đổi.
  - Slide `1.managing-the-inventory-slides.pdf` p.14 nhắc `ontario01.example.com` và p.16 dùng `ansible-doc` đường dẫn `python3.7` — phiên bản cũ theo thời điểm biên soạn slide.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung lệnh ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Giải thích được vì sao Ansible agentless (SSH + Python) và Control Node không chạy trên Windows.
- [ ] Viết được Static Inventory INI (`:children`, ranges) và YAML, verify bằng `ansible-inventory -y --list`.
- [ ] Nhớ thứ tự ưu tiên đọc `ansible.cfg` và các cờ `-i`, `-u`, `-b`, `-k`, `-K`.
- [ ] Giải thích được idempotency, khác biệt `ansible ping` vs ICMP `ping`, và tra cứu module bằng `ansible-doc`.
