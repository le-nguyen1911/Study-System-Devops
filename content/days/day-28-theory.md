## Bảng nguồn tài liệu cho Ngày 28 (Ôn tập Tuần 4)

Ngày 28 **không bổ sung kiến thức mới**, chỉ tổng hợp lại từ **Ngày 22–27**:

| Khối ôn tập | Ngày gốc tương ứng | File tổng hợp nguồn |
|---|---|---|
| **1. Python Core & OOP / PEP 8** | Ngày 22 | `day-22-theory.md` |
| **2. Modules, `pip`, REST APIs (`requests`), Boto3 & TF vs Python** | Ngày 23 | `day-23-theory.md` |
| **3. AWS Automation Scenarios & Error Handling** | Ngày 24 | `day-24-theory.md` |
| **4. Databases: CRUD, Externalize Config & Production** | Ngày 25 | `day-25-theory.md` |
| **5. 6 loại Database, ACID & Polyglot Persistence** | Ngày 26 | `day-26-theory.md` |
| **6. Docker Core, Architecture, Image vs Container vs VM & CLI** | Ngày 27 | `day-27-theory.md` |

---

## 1. Tổng hợp kiến thức Tuần 4 (Ngày 22–27)

- **Python & Automation (M06):**
  - `list` (ordered, duplicates, `[0]`), `set` (unique, unindexed, `{}` — xem cảnh báo lỗi gốc Slide 10), `dictionary` (`key:value`).
  - OOP (`class`, `__init__()`), PEP 8 (`snake_case`, `PascalCase`, `UPPER_CASE`, DRY).
  - Modules (`.py`), Packages (`__init__.py`), PyPI/`pip`, `requests`/`.json()`, Boto3 (imperative, không state) vs Terraform (declarative, stateful, idempotent).
  - 7 demo automation (EC2 status/tag, EKS cluster info, EBS backup/cleanup/restore, website monitoring); luôn log lỗi & rollback/cleanup tài nguyên tạo dở.
- **Databases (M07):**
  - CRUD, Local vs Shared DB (lý tưởng: cả hai), không hardcode/commit credentials, tách config `DEV`/`TEST`/`PROD`.
  - Production: DB sẵn sàng trước app, replication, regular backups, chịu tải cao.
  - 6 loại DB: Key-Value (`Redis`, `Memcached`, `etcd`), Wide Column, Document (`MongoDB`, `DynamoDB`, `CouchDB`), Relational (`ACID`), Graph (`Neo4j`, `Dgraph`), Search-Engine (`ElasticSearch`, `Solr`).
- **Docker Core (M08 phần 1):**
  - Image (nhiều layers, không chạy) vs Container (runtime, virtual FS, port binding).
  - Container (chia sẻ OS kernel, nhẹ & nhanh) vs VM (chứa full OS).
  - Lệnh: `pull`, `run` (`-d`, `-p`), `start`, `stop`, `images`, `ps` (`-a`), `logs`, `exec -it`.

---

## 2. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:** Không có nội dung mới; xem lại mục `CẦN KIỂM TRA` ở `day-22` đến `day-27`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới trong ngày ôn tập.

---

## Checklist tự kiểm tra Tuần 4

- [ ] Phân biệt được `list`/`set`/`dict`, `Terraform` vs `Python/Boto3` và nguyên tắc rollback khi lỗi.
- [ ] Kể được 6 loại Database, ý nghĩa ACID và quy tắc externalize DB credentials.
- [ ] Giải thích được Image vs Container vs VM và dùng thành thạo bộ lệnh Docker cơ bản & debug.
- [ ] Hoàn thành bài kiểm tra tổng hợp Tuần 4 trong `day-28.json`.
