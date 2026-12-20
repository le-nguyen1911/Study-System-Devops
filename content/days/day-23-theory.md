## Bảng nguồn tài liệu cho Ngày 23

Ngày 23 tổng hợp kiến thức từ **`13 - Programming Handout.pdf`** (phần Modules, PyPI, `pip`, APIs) và **`14 - Automation Handout.pdf`** (phần Boto3 & Terraform vs Python):

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Modules, Packages, PyPI & `pip`** | `NEW handouts + checklists/13 - Programming Handout.pdf` | Slides 11–13 | Phân biệt `.py` module, package có `__init__.py`, built-in (`datetime`) vs third-party. |
| **2. REST APIs, `requests`, `json()` & Authentication** | `13 - Programming Handout.pdf` | Slides 16–18 | Luồng HTTP Request/Response, JSON, Basic Authentication. |
| **3. Boto3 (AWS SDK) & So sánh Terraform vs Python** | `NEW handouts + checklists/14 - Automation Handout.pdf` | Slides 3–4 | Boto3 object-oriented vs low-level API; Terraform declarative/state/idempotent vs Python imperative/không state. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Tổ chức code bằng **Modules (`.py`)**, **Packages (`__init__.py`)**, hiểu **PyPI** và dùng **`pip`**.
- Gửi HTTP API request bằng thư viện **`requests`**, chuyển đổi JSON qua **`json()`** và hiểu xác thực API.
- Hiểu vai trò **Boto3** (AWS SDK cho Python) và phân biệt khi nào dùng **Terraform** vs **Python**.

---

## 1. Modules, Packages, PyPI & `pip` (`13 - Programming Handout.pdf` Slides 11–13)

- **Module:** bất kỳ file `.py` nào (ví dụ `helper.py`), dùng `import` để gọi lại.
- **Built-in vs Third-party:** Python có sẵn một số module (như `datetime`); thư viện bên thứ ba cần cài từ ngoài.
- **Package:** tập hợp nhiều modules, chứa file **`__init__.py`** để phân biệt với thư mục thường.
- **PyPI:** kho lưu trữ các package Python bên thứ ba.
- **`pip`:** trình cài đặt package Python từ PyPI (hoặc index khác).

---

## 2. REST APIs, `requests` & JSON (Slides 16–18)

```mermaid
flowchart LR
  App["Python App<br/>(requests + auth)"] -->|"HTTP Request (JSON)"| API["API Server<br/>(ví dụ GitLab)"]
  API -->|"HTTP Response (JSON)<br/>-> .json() sang Python dict/list"| App
```

- **`requests`:** thư viện HTTP đơn giản cho Python.
- **JSON:** định dạng nhẹ truyền dữ liệu qua web; hàm **`json()`** chuyển dữ liệu JSON thành kiểu dữ liệu Python.
- **Authentication:** các dịch vụ như GitLab yêu cầu gửi kèm thông tin xác thực (ví dụ *Basic Authentication*) khi truy cập tài nguyên riêng tư.

---

## 3. Boto3 & So sánh Terraform vs Python (`14 - Automation Handout.pdf` Slides 3–4)

- **Boto3:** AWS SDK cho Python giúp tạo, cấu hình, quản lý dịch vụ AWS (EC2, S3…). Cần cấu hình AWS credentials trước khi dùng; cung cấp cả **object-oriented API** lẫn **low-level access**.

| Tiêu chí | Terraform | Python (Boto3) |
|---|---|---|
| **Phong cách** | **Declarative** (khai báo trạng thái mong muốn) | **Imperative** (viết rõ từng bước thực hiện) |
| **Quản lý State** | **Có state** — biết trạng thái hiện tại vs mong muốn | **Không có state** |
| **Idempotency** | **Idempotent** (chạy lại luôn cho cùng kết quả) | **Không mặc định idempotent** |
| **Dùng khi nào?** | Tốt hơn nhiều cho **cấp phát hạ tầng (provisioning)** | Linh hoạt hơn cho **logic phức tạp, bảo trì, tự động hóa tác vụ** |

---

## 4. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `13 - Programming Handout.pdf` không nhắc chi tiết lệnh `venv` (virtual environment); phần thực hành `venv` và code mẫu `requests` đầy đủ nằm trong `day-23.json`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Phân biệt được **Module**, **Package (`__init__.py`)**, **PyPI** và **`pip`**.
- [ ] Hiểu luồng gọi API bằng `requests` → `.json()` → Authentication.
- [ ] Phân biệt rạch ròi **Terraform** (stateful, declarative, idempotent) vs **Python/Boto3** (imperative, linh hoạt cho automation).
