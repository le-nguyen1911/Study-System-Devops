# Ghi chú phân tích: Lesson 5 — Ansible & Linux Basics Study Guide

## Nguồn tài liệu
- `Lesson 5. Ansible/Slide_/1..5.*.pdf` (5 bộ slide Red Hat / Pluralsight, tổng 179 slides)
- `Lesson 5. Ansible/take note lab/5-Ansible+Automation+with+Ad-hoc+Tasks.pdf`, `ad+hoc.pptx`, `color.ppt`
- `Lesson 5. Ansible/Vagrantfile` & `code/*.zip` + `code/Vagrantfile*` (Multi-VM Vagrant lab cho Ansible)
- `Lesson 5. Ansible/playbooks-ansible/devops/*` (cfg, inventory, vault secret, playbooks, host_vars, keys)
- `Lesson 5. Ansible/playbooks_section/*` (templating, filters, variables, precedence)
- `Lesson 5. Ansible/roles_section/including&importing/*`
- `Lesson 5. Ansible/Linux-Basics-Course-Study-Guide-1-1.pdf` (276 trang KodeKloud Linux Basics Study Guide)
- Đối chiếu `NEW handouts + checklists`:
  - `15 - Ansible Checklist.pdf` (15 trang) & `15 -Ansible Handout.pdf` (33 trang)

## Cấu trúc & Chủ đề chính
1. **Kiến trúc & Inventory (`Slide 1`, `15 -Ansible Handout`)**:
   - Agentless (SSH + Python trên Linux, WinRM trên Windows). Control node (Linux/macOS, không hỗ trợ Windows).
   - Static Inventory (INI & YAML), nhóm `all` và `ungrouped`, `[group:children]`, range `[01:20]`, quy tắc đặt tên (tránh `-`, không trùng tên host & group).
   - `ansible.cfg` precedence (`ANSIBLE_CONFIG` > `./ansible.cfg` > `~/.ansible.cfg` > `/etc/ansible/ansible.cfg`), `[defaults]`, `[privilege_escalation]` (`become`).
   - `host_vars` & `group_vars`, `ansible-inventory -y --list`, `ansible --version`.
   - Dynamic Inventory (`aws_ec2` plugin, `keyed_groups`, `ansible-doc -t inventory -l`).
2. **Ad-Hoc Commands & Modules (`Slide 2`, `5-Ansible+Automation...`, `ad+hoc.pptx`)**:
   - Cú pháp `ansible <pattern> -m <module> -a '<args>'`; flags `-i`, `-u`, `-k`, `-b`, `-K`.
   - Tính **idempotent**; `ansible-doc -l`, `ansible-doc <module>`.
   - Các module: `ping`, `file`, `copy`, `lineinfile`, `blockinfile`, `synchronize`, `yum`/`dnf`/`apt`/`package`, `service`/`systemd`, `user`/`group`, `firewalld`, `reboot`, `get_url`, `uri`, `setup`, `stat`, `find`, `unarchive`.
   - `command` vs `shell` vs `raw` (không idempotent).
3. **Playbooks, Variables, Vault, Loops, Conditionals, Handlers, Blocks (`Slide 3`, `playbooks-ansible`, `playbooks_section`)**:
   - Cấu trúc YAML, `--syntax-check`, `-C` (dry-run), `--limit`.
   - Biến, `register`, `set_fact`, `vars_prompt`, `vars_files`, `include_vars`, `-e` (extra-vars), variable precedence & scope.
   - **Ansible Vault**: `create`, `view`, `edit`, `encrypt`, `decrypt`, `rekey`, `--vault-id @prompt`, `no_log: true`.
   - `loop:` (`{{ item }}`), `when:` (`ansible_facts`, `is defined`, `in`, `and/or`), `handlers:` + `notify:`, `block:` / `rescue:` / `always:`.
4. **Jinja2 Templates, Filters & Lookups (`Slide 4`, `templating-I/II`)**:
   - `template` module, `.j2` (`{{ }}`, `{# #}`, `{% for %}`, `{% if %}`), `hostvars`, `groups`.
   - Filters (`capitalize`, `unique`, `sort`, `int`, `reverse`, `dict2items`, `ipaddr`, `regex_replace`).
   - `lookup` vs `query` (`file`, `lines`, `template`, `dig`, `url`, `pipe`).
5. **Roles, Collections & Tích hợp (`Slide 5`, `roles_section`, `15 - Ansible Checklist`)**:
   - `ansible-galaxy init/install/search/list/remove`, cấu trúc role (`defaults`, `vars`, `tasks`, `handlers`, `files`, `templates`, `meta`, `tests`), `requirements.yml`.
   - `roles:` vs `include_role`, `import_playbook`, `include_tasks` (dynamic) vs `import_tasks` (static).
   - Ansible 2.9 vs 2.10+ Collections (`community.general`, `community.docker`, `community.kubernetes`).
   - 5 Project thực tế trong Handout/Checklist: Node App, Nexus, Docker trên EC2, Terraform + Ansible (`null_resource` + `wait_for`), Jenkins + Ansible, K8s trên EKS.
6. **KodeKloud Linux Basics Study Guide (276 trang)**:
   - Bổ sung sâu về Kernel & User Space, `udev`/`dmesg`/`lsblk`/`lscpu`/`lshw`, Boot Sequence (BIOS → GRUB2 → Kernel → `systemd` targets), RPM/YUM/DPKG/APT, Storage nâng cao (MBR vs GPT, `gdisk`, `mkfs.ext4`, `/etc/fstab`, NFS, DAS/NAS/SAN, **LVM**: `pvcreate`/`vgcreate`/`lvcreate`/`lvresize`/`resize2fs`), `systemd` custom unit file & `journalctl`, Networking troubleshooting 5 bước.

## Độ khó & Điều kiện tiên quyết
- **Độ khó**: Trung bình → Khá.
- **Tiên quyết**: Lesson 2, 3, 4 (Linux & Vagrant Multi-VM).
