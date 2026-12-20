## Bảng nguồn tài liệu cho Ngày 22

Ngày 22 tổng hợp kiến thức từ **`13 - Programming Handout.pdf`** và **`13 - Programming Checklist.pdf`**:

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Vì sao DevOps cần Python & Ứng dụng** | `NEW handouts + checklists/13 - Programming Handout.pdf` | Slides 2–4 | Health checks, monitoring, backups, custom Ansible modules, CI/CD, cron, cleanup. |
| **2. Cú pháp cốt lõi (Variables, Functions, `if`/`else`, Input, Error Handling)** | `13 - Programming Handout.pdf` | Slides 5–8 | Kiểu dữ liệu, comments `#`, `def`, boolean, `input`, xử lý lỗi cơ bản. |
| **3. Collections & Loops (`list`, `set`, `dict`, `for`, `while`)** | `13 - Programming Handout.pdf` | Slides 9–10 | Đặc điểm có thứ tự/trùng lặp/index của list vs set vs dictionary. |
| **4. OOP & Best Practices (PEP 8, DRY)** | `13 - Programming Handout.pdf` | Slides 14–15, 19–20 | Class/Object/`__init__()`, quy tắc đặt tên, indentation bằng spaces, DRY, link PEP 8 gốc. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích được **8 tác vụ DevOps** tự động hóa tốt bằng Python.
- Thành thạo cú pháp nền tảng: **Variables, Data Types, Comments, Functions (`def`), `if`/`else`, Boolean, Error Handling**.
- Phân biệt rõ **`list`** vs **`set`** vs **`dictionary`**, cùng vòng lặp **`for`** / **`while`**.
- Hiểu **OOP cơ bản** (`class`, object, `__init__()`) và **Best Practices / PEP 8** (`snake_case`, `PascalCase`, `UPPER_CASE`, DRY).

---

## 1. Python cho DevOps (`13 - Programming Handout.pdf` Slides 2–4)

- **Lợi ích Python:** cú pháp đơn giản, dễ cài đặt, hệ sinh thái thư viện & cộng đồng lớn, linh hoạt. *(Tài liệu gốc ghi Mobile/Game/Desktop có lựa chọn khác phù hợp hơn.)*
- **8 tác vụ DevOps tiêu biểu tự động hóa bằng Python (Slide 3):**
  1. System Health Checks
  2. Monitoring Tasks
  3. Backup Tasks
  4. Custom Ansible Modules
  5. Data Visualization
  6. Managing Cron
  7. CI/CD related tasks (cập nhật Jira sau Jenkins build, trigger Jenkins job…)
  8. Cleanup Tasks

---

## 2. Cú pháp cốt lõi, Collections & Loops (Slides 5–10)

```python
score = 5
name = "James"
friends = ["tim", "sara", "john"]
studentIds = [3441, 1661, 7845]
```

> **Lưu ý:** Tài liệu gốc (`13 - Programming Handout.pdf` Slide 10) ghi ví dụ `studentIds = [3441, 1661, 7845]` bằng ngoặc vuông `[]` trong mục **Sets**; thực tế trong Python `[]` là **`list`**, còn **`set`** dùng ngoặc nhọn **`{}`**. Ví dụ đúng nằm trong khối **Bổ sung** bên dưới.

| Kiểu dữ liệu | Đặc điểm theo tài liệu gốc |
|---|---|
| **`list`** | Chứa nhiều phần tử (có thể khác kiểu), có thứ tự, đánh chỉ mục từ `[0]`, **cho phép trùng lặp**. |
| **`set`** | Không đánh index, **không cho phép trùng lặp** (phù hợp giá trị duy nhất). |
| **`dictionary`** | Lưu cặp **`key:value`**, không cho phép key trùng lặp. |

- **Function:** định nghĩa bằng từ khóa `def`, chỉ chạy khi được gọi, có thể nhận tham số và trả về giá trị.
- **Error Handling:** chủ động bắt lỗi (ví dụ nhập sai kiểu số từ `input`) thay vì để chương trình bị crash.
- **Loops:** `for` (lặp số lần xác định / duyệt tập giá trị) vs `while` (lặp khi điều kiện còn đúng).

---

## 3. OOP & Best Practices / PEP 8 (Slides 14–15, 19–20)

- **OOP:** `class` là bản thiết kế (*blueprint*); object là thực thể (*instance*) duy nhất của class. Mọi class đều có hàm `__init__()` tự chạy khi khởi tạo object để gán thuộc tính ban đầu.
- **Quy ước đặt tên (PEP 8):**
  - Biến, hàm, tên file class: chữ thường phân tách bằng `_` (ví dụ: `user.py`).
  - Tên class: viết hoa chữ cái đầu (ví dụ: `class User`).
  - Hằng số mức module: chữ in hoa + `_` (ví dụ: `MAX_OVERFLOW`, `TOTAL`).
- **Nguyên tắc viết code:** dùng **spaces** cho indentation, áp dụng **DRY (*Don't Repeat Yourself*)**, giữ hàm nhỏ làm một việc duy nhất, không lạm dụng comment thừa (`# here I add a plus b`).
- Link tài liệu gốc: `https://www.python.org/dev/peps/pep-0008/`.

---

## 4. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - Phần **Modules, PyPI, `pip`, REST API (`requests`)** nằm ở **Ngày 23** để giữ đúng phạm vi từng ngày.
- **Bổ sung (ngoài tài liệu gốc):**
  - Cú pháp đúng để tạo **`set`** trong Python:
    ```python
    student_ids = {3441, 1661, 7845}  # dùng dấu ngoặc nhọn {}, không phải []
    ```

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Kể được các tác vụ DevOps nên tự động hóa bằng Python.
- [ ] Phân biệt **`list`**, **`set`** và **`dictionary`**, `for` vs `while`.
- [ ] Hiểu vai trò `def`, error handling, `class` và `__init__()`.
- [ ] Áp dụng đúng quy tắc đặt tên PEP 8 và nguyên tắc DRY.
