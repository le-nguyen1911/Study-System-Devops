## Bảng nguồn tài liệu cho Ngày 26

Ngày 26 tổng hợp kiến thức từ **`Bonus - Databases Handout.pdf`** (Slides 12–20):

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. 6 loại Database (Key-Value, Wide Column, Document, Relational, Graph, Search-Engine)** | `NEW handouts + checklists/Bonus - Databases Handout.pdf` | Slides 12–19 | Giữ nguyên đặc điểm, ví dụ và use case đúng theo từng slide. |
| **2. ACID & SQL vs NoSQL** | `Bonus - Databases Handout.pdf` | Slides 16–17 | Atomicity, Consistency, Isolation, Durability. |
| **3. Polyglot Persistence (Kết hợp nhiều loại DB)** | `Bonus - Databases Handout.pdf` | Slide 20 | Chọn DB theo nhu cầu ứng dụng hoặc kết hợp Relational + Search Engine + Key-Value. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Phân biệt rõ **6 loại database** (`Key-Value`, `Wide Column`, `Document`, `Relational`, `Graph`, `Search-Engine`).
- Giải thích được **ACID** và sự khác biệt giữa **SQL** vs **NoSQL**.
- Áp dụng tư duy **kết hợp nhiều loại DB (*Wrap Up* Slide 20)** phù hợp với từng bài toán ứng dụng.

---

## 1. So sánh 6 loại Database (`Bonus - Databases Handout.pdf` Slides 12–19)

| Loại DB | Mô hình dữ liệu & Đặc điểm | Ví dụ trong tài liệu | Phù hợp nhất cho |
|---|---|---|---|
| **Key-Value** | Cặp `key-value`, key duy nhất, in-memory, rất nhanh, dung lượng hạn chế, không join, không làm primary DB | `Redis`, `Memcached`, **`etcd`** (Kubernetes) | **Caching**, Message Queue |
| **Wide Column** | Key-value 2 chiều (bảng/dòng/cột), schema-less (cột khác nhau giữa các dòng), truy vấn giống SQL, dễ scale, không join | *(Slide 14 không ghi tên công cụ cụ thể)* | **Time-Series**, IoT-Records |
| **Document** | Dạng JSON-like documents (collection), schema-less, không join, denormalized, đọc nhanh | `MongoDB`, `DynamoDB`, `CouchDB` | Mobile Apps, Game Apps, CMS, hầu hết ứng dụng |
| **Relational (SQL)** | Bảng/dòng/cột, **có schema** khai báo trước, normalized tránh trùng lặp, **ACID**, khó scale ngang | *(phổ biến nhất trong ngành)* | Dữ liệu có cấu trúc (*structured data*), **primary database** |
| **Graph** | **Nodes** & **Relationships** (Edges), kết nối trực tiếp thực thể | `Neo4j`, `Dgraph` | Graphs, Patterns |
| **Search-Engine** | Tối ưu tìm kiếm bằng **indexes**, tương tự document-oriented, **full-text search** rất nhanh | `ElasticSearch`, `Solr` | Tìm kiếm toàn văn (*full-text search*) |

---

## 2. ACID & SQL vs NoSQL (Slide 17)

- **ACID** (tính chất giao dịch của Relational DB — *không áp dụng nửa chừng: hoặc tất cả thành công, hoặc không áp dụng gì*):
  - **A**tomicity
  - **C**onsistency
  - **I**solation
  - **D**urability
- **SQL vs NoSQL:** do Relational/SQL quá phổ biến, người ta thường chia thành **SQL** (có schema) và **NoSQL** (gọi chung tất cả các loại còn lại, schema-less).

---

## 3. Kết hợp nhiều loại DB (Polyglot Persistence — Slide 20)

```mermaid
flowchart LR
  App["Ứng dụng"] --> R["Relational DB<br/>(Phần lớn dữ liệu chính)"]
  App --> S["Search Engine<br/>(Tìm kiếm nhanh / full-text)"]
  App --> KV["Key-Value DB<br/>(Cache)"]
```

---

## 4. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - Slide 14 (*Wide Column*) và Slide 16 (*Relational*) trong bản text PDF không liệt kê tên sản phẩm cụ thể bằng chữ (có thể nằm trong logo/ảnh). Không tự điền ngoài tài liệu gốc.
  - Theo yêu cầu phạm vi, **không mở rộng sang SQL nâng cao**.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Phân biệt được đặc điểm và use case của **6 loại Database**.
- [ ] Giải thích được **ACID** và **SQL vs NoSQL**.
- [ ] Thiết kế được phương án kết hợp nhiều loại DB cho 1 ứng dụng thực tế (Relational + Search Engine + Key-Value).
