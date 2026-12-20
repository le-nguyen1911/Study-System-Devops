> Một số công cụ trong phần này (`Trivy`, `HPA`, `PDB`, `NetworkPolicy`, `helmfile`, probes, `IRSA`) là phần mở rộng ngoài nội dung Ngày 1–56; hãy tra tài liệu chính thức khi cần:
> [Trivy](https://trivy.dev/latest/docs/) · [K8s HPA](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/) · [K8s PDB](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/) · [K8s NetworkPolicy](https://kubernetes.io/docs/concepts/services-networking/network-policies/) · [K8s Probes](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/) · [Helmfile](https://helmfile.readthedocs.io/en/latest/) · [AWS EKS IRSA](https://docs.aws.amazon.com/eks/latest/userguide/iam-roles-for-service-accounts.html)

## Bảng nguồn tổng hợp cho Ngày 57 (Mini-Project 1 — Phần 1/3)

Ngày 57 **không có PDF riêng**, chỉ tổng hợp và liên kết kiến thức đã học từ **Ngày 1–21**:

| Bước / Thành phần trong Mini-Project 1 | Ngày nguồn | Module gốc |
|---|---|---|
| **1. Kiến trúc tổng thể CI/CD On-Prem Multi-VM** | Ngày 1–2, Ngày 12 | M01, M03 |
| **2. Cụm 3 VM bằng Vagrant (`Vagrantfile`, Private Network)** | Ngày 11–12 | M03 (`Vagrant.pdf`, `8.MultiVM.zip`) |
| **3. Quản trị Linux, SSH key, user/quyền & systemd** | Ngày 3–10 | M02 |
| **4. Inventory, `ansible.cfg`, Roles (`common`, `docker`)** | Ngày 16–20 | M05 |
| **5. Khung đề bài, Rubric 100 điểm & hướng dẫn tích hợp** | `day-57.json` | **Bổ sung (ngoài tài liệu gốc)** |

---

## Mục tiêu buổi học

- Kết nối kiến thức **M01–M05** để thiết kế tầng hạ tầng Multi-VM On-Prem cho Mini-Project 1 (miễn phí, chạy hoàn toàn trên máy local).
- Nắm rõ cách ánh xạ từng bước trong `day-57.json` về đúng tài liệu/ngày học gốc.
- Tránh các lỗi đã ghi nhận ở tài liệu gốc (ví dụ lỗi trùng IP `192.168.56.41` trong `8.MultiVM.zip` ở Ngày 12).

---

## 1. Kiến trúc tổng thể Mini-Project 1 (liên kết Ngày 1–39)

```mermaid
flowchart LR
  Dev["Developer<br/>(Git Push — Ngày 13/15)"] --> Git["Git / GitLab<br/>(Ngày 15)"]
  Git --> CI["ci-node<br/>(Jenkins + Maven — Ngày 32/36–39)"]
  CI -->|"Push JAR / Image"| NX["nexus-node<br/>(Nexus — Ngày 34)"]
  CI -->|"SSH Deploy"| APP["app-node<br/>(Docker Compose — Ngày 29–30)"]
```

*(Toàn bộ 3 VM chạy trên máy local qua Vagrant/VirtualBox — **không phát sinh chi phí cloud**.)*

---

## 2. Lộ trình thực hiện & Ngày nguồn từng bước

1. **Dựng cụm 3 VM (`ci-node`, `nexus-node`, `app-node`)** — dựa trên **Ngày 11–12 (`Vagrantfile` multi-VM, Private Network, synced folder)**.
   - *Lưu ý từ Ngày 12:* đảm bảo 3 VM có **3 địa chỉ IP Private Network khác nhau** (không lặp lại lỗi trùng IP `192.168.56.41` của bản mẫu `8.MultiVM.zip`).
2. **Kiểm tra nền tảng Linux & SSH** — dựa trên **Ngày 6 (quyền `chmod 600`/`400`), Ngày 9–10 (`systemd`, networking, SSH)**.
3. **Cấu hình tự động bằng Ansible** — dựa trên **Ngày 16 (`ansible.cfg`, Inventory INI), Ngày 17–18 (Playbook, variables, handlers), Ngày 20 (Roles `common`, `docker`)**.

---

## 3. Bổ sung (ngoài tài liệu gốc)

> **Bổ sung (ngoài tài liệu gốc):** Kịch bản **Mini-Project 1**, **Rubric 100 điểm**, checklist nghiệm thu, `Vagrantfile` mẫu 3 VM và các Role Ansible tích hợp trong `day-57.json` là bài tập tổng hợp tự soạn nhằm kết nối các module M01–M05 (không có PDF riêng cho Ngày 57). Hãy xem đề bài và lời giải đầy đủ ở các tab **Walkthrough / Lab** của `day-57.json`.

---

## 4. Ghi chú CẦN KIỂM TRA

- Box Vagrant/VirtualBox và phiên bản Ansible trong tài liệu gốc khá cũ; khi dựng trên máy cá nhân, đối chiếu lại các mục `CẦN KIỂM TRA` ở `day-11-theory.md`, `day-12-theory.md` và `day-16..20-theory.md`.

---

## Tóm tắt & Checklist nghiệm thu Ngày 57

- [ ] Cụm 3 VM có **3 IP Private Network duy nhất**, SSH được từ control node.
- [ ] `ansible.cfg` và `inventory.ini` ping thành công (`ansible all -m ping`).
- [ ] Role `common` và `docker` chạy idempotent khi chạy lại lần 2.
- [ ] Không dùng mật khẩu mặc định yếu cho bất kỳ dịch vụ nào ngoài môi trường lab local.
