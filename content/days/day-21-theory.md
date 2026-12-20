## Bảng nguồn tài liệu cho Ngày 21 (Ôn tập Tuần 3)

Ngày 21 **không bổ sung kiến thức mới**, chỉ tổng hợp hệ thống hóa lại toàn bộ nội dung **M05 — Ansible (Ngày 16–20)**:

| Khối ôn tập | Ngày gốc tương ứng | File tổng hợp nguồn |
|---|---|---|
| **1. Kiến trúc, Static Inventory, `ansible.cfg` & Ad-hoc** | Ngày 16 | `day-16-theory.md` |
| **2. Playbook, Play, Task, Module & Collections (2.9 vs 2.10+)** | Ngày 17 | `day-17-theory.md` |
| **3. Variables (`{{ }}`, `register`), Facts, `when`, Loops & Handlers** | Ngày 18 | `day-18-theory.md` |
| **4. Jinja2 Templates (`.j2`), Filters & Ansible Vault** | Ngày 19 | `day-19-theory.md` |
| **5. Roles, Galaxy, Dynamic Inventory & Terraform + Ansible** | Ngày 20 | `day-20-theory.md` |

---

## 1. Tổng hợp kiến thức cốt lõi Ansible (Ngày 16–20)

| Chủ đề | Điểm cốt lõi cần nhớ |
|---|---|
| **Kiến trúc** | Agentless (SSH + Python), YAML, Control Node không hỗ trợ Windows. |
| **`ansible.cfg` precedence** | `ANSIBLE_CONFIG` → `./ansible.cfg` → `~/.ansible.cfg` → `/etc/ansible/ansible.cfg`. |
| **Inventory** | INI (`:children`, ranges `[01:20]`) & YAML; luôn có `all` và `ungrouped`; check bằng `ansible-inventory -y --list`. |
| **Ad-hoc & CLI flags** | `ansible <pattern> -m <module> -a '<args>'`; cờ `-i`, `-u`, `-b`, `-k`, `-K`, `--become-method`; tra cứu `ansible-doc`; `ping` check Python+SSH (không phải ICMP). |
| **Playbook** | Playbook → Play → Task → Module; `gather_facts`; `Ansible 2.10+` tách `ansible-base` + Collections. |
| **Variables** | `{{ var }}` (bọc ngoặc kép YAML khi bắt đầu bằng `{{`), `register`, ưu tiên external YAML vars file. |
| **Control Flow** | Facts (`ansible_hostname`), `when`, Loops, Handlers (`notify`). |
| **Jinja2 & Vault** | Module `template` (`.j2`), filter (`\| int`), `include_vars` nạp file Vault mã hóa (**không `debug` secret không có `no_log: true`**). |
| **Roles & Tích hợp** | Roles tái sử dụng (`ansible-galaxy`), Dynamic Inventory cho auto-scaling, Terraform (provisioning) + Ansible (configuration). |

---

## 2. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:** Không có nội dung mới; xem lại mục `CẦN KIỂM TRA` (đặc biệt lưu ý tên module ngắn vs FQCN và lỗi gõ `index.htlm` trong file gốc) ở `day-16` đến `day-20`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới trong ngày ôn tập.

---

## Checklist tự kiểm tra Tuần 3 (M05)

- [ ] Thiết kế được Inventory INI/YAML và kiểm tra bằng `ansible-inventory -y --list`.
- [ ] Chạy được Ad-hoc command (`ping`, `user`, `yum`, `service`) và hiểu idempotency.
- [ ] Đọc/viết được Playbook có `become`, `vars`, `register`, `when`, `template` (`.j2`), filter `| int`.
- [ ] Hiểu Vault (`include_vars`), Roles, Dynamic Inventory và phối hợp Terraform + Ansible.
- [ ] Hoàn thành bài kiểm tra tổng hợp Tuần 3 trong `day-21.json`.
