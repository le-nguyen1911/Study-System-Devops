## Bảng nguồn tài liệu cho Ngày 42 (Ôn tập Tuần 6)

Ngày 42 **không bổ sung kiến thức mới**, chỉ tổng hợp lại từ **Ngày 36–41**:

| Khối ôn tập | Ngày gốc tương ứng | File tổng hợp nguồn |
|---|---|---|
| **1. Jenkins Architecture, Plugins, Cài đặt & Job Types** | Ngày 36 | `day-36-theory.md` |
| **2. `Jenkinsfile` Declarative/Scripted & Best Practices** | Ngày 37 | `day-37-theory.md` |
| **3. Multibranch Pipeline, Credentials, Shared Library & Webhooks** | Ngày 38 | `day-38-theory.md` |
| **4. Semantic Versioning & Dynamic Increment** | Ngày 39 | `day-39-theory.md` |
| **5. Cloud/IaaS, AWS IAM, VPC, Subnets, NACL vs SG** | Ngày 40 | `day-40-theory.md` |
| **6. EC2 Compute, `.pem` Security & Jenkins CD → EC2** | Ngày 41 | `day-41-theory.md` |

---

## 1. Tổng hợp kiến thức Tuần 6 (Ngày 36–41)

- **Jenkins CI/CD (M10):**
  - 5 thuật ngữ (`Job`/`Project`, `Build`, `Pipeline`, `Plugin`), Admin vs User, Docker-in-Jenkins, Freestyle vs Pipeline vs Multibranch Pipeline.
  - `Jenkinsfile`: `pipeline`/`agent`/`stages`/`stage`/`steps`, `post` (`always`/`success`/`failure`), `tools`, `parameters` (`string`/`choice`/`booleanParam`), `#!/usr/bin/env groovy`, `input` ngoài `node` kèm `timeout`.
  - Credentials (2 scopes `System`/`Global`, 6 types), Shared Library (3 bước), 3 triggers & Webhook.
  - Semantic Versioning `Major.Minor.Patch-SNAPSHOT` & dynamic version increment.
- **Cloud & AWS (M11 phần 1):**
  - `IaaS`/`PaaS`/`SaaS`/`Serverless`; không dùng `root` trên server cloud.
  - `Global` / `Region` / `AZ`; IAM `User` / `Group` / `Policy` / `Role`; VPC / Subnet / IGW / CIDR / `NACL` (subnet) vs `Security Group` (instance).
  - EC2 6 bước launch, 5 bước Docker deploy, `.pem` đặt ở `~/.ssh/` quyền `400`, Jenkins CD qua `SSH Agent Plugin`.

---

## 2. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:** Không có nội dung mới; xem lại mục `CẦN KIỂM TRA` ở `day-36` đến `day-41`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới trong ngày ôn tập.

---

## Checklist tự kiểm tra Tuần 6

- [ ] Giải thích được Pipeline as Code, Multibranch Pipeline, Shared Library, Credentials và Semantic Versioning.
- [ ] Thiết kế được sơ đồ mạng AWS cơ bản (`Region` → `VPC` → `Subnet` → `IGW`, `NACL` vs `SG`).
- [ ] Nhớ quy tắc dọn tài nguyên cloud và bảo mật file `.pem`.
- [ ] Hoàn thành bài kiểm tra tổng hợp Tuần 6 trong `day-42.json`.
