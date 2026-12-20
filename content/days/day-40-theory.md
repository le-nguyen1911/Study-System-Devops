## Bảng nguồn tài liệu cho Ngày 40

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Cloud Computing, IaaS/PaaS/SaaS/Serverless & DigitalOcean** | `NEW handouts + checklists/05 - Cloud & IaaS Basics Handout.pdf` | Slides 2–14 | Droplet, SSH port 22, Inbound/Outbound Rules, Security Best Practice không dùng `root`. |
| **2. AWS Scope, IAM (User/Group/Policy/Role)** | `NEW handouts + checklists/09 - AWS Handout.pdf` | Slides 3–10 | Global/Region/AZ, Root user vs Admin user, Human vs System user, IAM Role. |
| **3. Regions, AZ, VPC, Subnets, IGW, NACL vs SG & CIDR** | `09 - AWS Handout.pdf` | Slides 11–17 | Kiến trúc mạng AWS, `NACL` (subnet) vs `Security Group` (instance). |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Phân biệt **IaaS / PaaS / SaaS / Serverless** và best practice bảo mật server cloud (tạo user riêng, không dùng `root`).
- Hiểu **3 scope của AWS** (`Global`, `Region`, `Availability Zone`) và mô hình **IAM** (`User`, `Group`, `Policy`, `Role`).
- Thiết kế khái niệm mạng **VPC**, **Public vs Private Subnet**, **Internet Gateway (IGW)**, **CIDR Block**, **`NACL`** vs **`Security Group`**.

---

## 1. Cloud & IaaS Basics (`05 - Cloud & IaaS Basics Handout.pdf` Slides 2–14)

- **Cloud Computing:** cung cấp dịch vụ tính toán (server, storage, DB, networking, software…) qua Internet.
- **4 loại dịch vụ Cloud:** **IaaS** (thuê compute/storage/network theo nhu cầu), **PaaS**, **SaaS**, **Serverless**.
- **Security Best Practice (Slide 14):**
  - Không làm việc bằng tài khoản **`root`** mặc định.
  - Tạo user **`admin`** riêng, rồi tạo user riêng cho từng ứng dụng (`nexus`, `jenkins`, `my-app`) với quyền tối thiểu.
  - *Cảnh báo chi phí:* Droplet/VM trên cloud tính phí theo giờ/tháng — **xóa ngay sau khi thực hành xong**.

---

## 2. AWS IAM (`09 - AWS Handout.pdf` Slides 4–10)

> **Cảnh báo chi phí AWS (Slide 6):** Free Tier năm đầu chỉ áp dụng một số tài nguyên cơ bản; **nhiều dịch vụ KHÔNG nằm trong Free Tier**. Luôn xóa tài nguyên không còn dùng.

- **3 Scope của AWS:** `Global`, `Region`, `Availability Zone (AZ)`.
- **IAM Components:** `User`, `Group`, `Policy` (tập quyền), `Role`.
- **Root user** có toàn quyền vô hạn → **Best Practice:** tạo `admin` user ít quyền hơn để quản trị hàng ngày.
- **2 loại IAM User:** *Human Users* (con người) và *System Users* (ví dụ Jenkins).
- **IAM Role:** không gắn cố định 1 người; dùng để **cấp quyền cho dịch vụ AWS truy cập dịch vụ AWS khác**.

---

## 3. VPC, Subnets, IGW, NACL vs Security Group (Slides 11–17)

```mermaid
flowchart TB
  R["AWS Region"] --> VPC["VPC (CIDR Block)"]
  VPC --> AZ1["AZ 1 — Subnet (Public/Private)"]
  VPC --> AZ2["AZ 2 — Subnet (Public/Private)"]
  VPC --- IGW["Internet Gateway"]
  AZ1 --- NACL["NACL (cấp Subnet)"]
  AZ1 --- SG["Security Group (cấp Instance)"]
```

| Thành phần | Phạm vi kiểm soát |
|---|---|
| **Region** | Vị trí địa lý gồm cụm nhiều data centers |
| **Availability Zone (AZ)** | Một hoặc nhiều data centers tách biệt trong Region |
| **VPC** | Mạng cô lập trên cloud (mỗi Region có VPC bao phủ các AZ) |
| **Subnet** | Dải IP (CIDR con của VPC) — phân loại Public/Private |
| **Internet Gateway** | Kết nối VPC/subnet ra ngoài Internet |
| **NACL** | Kiểm soát truy cập ở **cấp Subnet** |
| **Security Group** | Kiểm soát truy cập ở **cấp Instance** |

---

## 4. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - Giao diện AWS Console và chính sách Free Tier đã thay đổi nhiều theo thời gian so với lúc biên soạn `09 - AWS Handout.pdf`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Phân biệt `IaaS`, `PaaS`, `SaaS`, `Serverless` và nhớ không dùng `root` trên server.
- [ ] Phân biệt **IAM User vs Group vs Policy vs Role**.
- [ ] Phân biệt **VPC**, **Subnet**, **IGW**, **CIDR**, **`NACL`** (subnet) vs **`Security Group`** (instance).
