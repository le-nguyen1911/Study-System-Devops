## Bảng nguồn tài liệu cho Ngày 33

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Package Managers JS (`npm`, `yarn`, `webpack`)** | `NEW handouts + checklists/04 - Build Tools Handout.pdf` | Slides 16–23 | `package.json`, lệnh `npm`, khác biệt Zip/Tar JS (không kèm dependencies), bundling frontend React. |
| **2. Build Tools đa ngôn ngữ & Pattern chung** | `04 - Build Tools Handout.pdf` | Slides 24–26 | Java, JS, Python, C/C++, C#, Golang, Ruby; publish artifact. |
| **3. Build Tools & Docker Images** | `04 - Build Tools Handout.pdf` | Slides 27–31 | Vì sao Docker Image đơn giản hóa artifact nhưng **vẫn cần build app bên trong**. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Sử dụng và hiểu 5 lệnh **`npm`** cơ bản (`install`, `start`, `stop`, `test`, `publish`) cùng vai trò **`webpack`**.
- Nắm **pattern chung** của build tools/package managers ở **7 ngôn ngữ** (Java, JS, Python, C/C++, C#, Golang, Ruby).
- Hiểu mối liên hệ giữa **Build Tools và Docker Images** trong CI/CD.

---

## 1. JavaScript Package Managers & Webpack (`04 - Build Tools Handout.pdf` Slides 16–23)

- **Đặc thù JS:** dùng *package managers* (`npm`, `yarn`) với file **`package.json`**; artifact thường là `zip`/`tar` chỉ chứa code ứng dụng (**không gồm dependencies**) nên khi lên server cần: (1) copy zip/tar → (2) giải nén → (3) cài dependencies → (4) chạy app.

```bash
npm install     # cài đặt dependencies
npm start       # khởi động ứng dụng
npm stop        # dừng ứng dụng
npm test        # chạy tests
npm run build   # build / bundle app (Slide 31)
npm publish     # đẩy artifact lên repository
```

- **Webpack (Frontend Bundler):** *transpile* (JS mới/JSX), *minify*, *bundle* và *compress* code chạy trên trình duyệt.

---

## 2. Build Tools đa ngôn ngữ & Pattern chung (Slides 24–25)

| Ngôn ngữ | Công cụ được liệt kê trong tài liệu |
|---|---|
| **Java** | `maven`, `gradle` |
| **JavaScript** | `npm`, `yarn`, `webpack` |
| **Python** | `pip` |
| **C/C++** | `conan` |
| **C#** | `NuGet` |
| **Golang** | `dep` *(xem ghi chú `CẦN KIỂM TRA`)* |
| **Ruby** | `RubyGems` |

**Pattern chung ở mọi công cụ:** (1) Dependency file → (2) Repository → (3) CLI tool để `test`, `start`, `build`, `publish`.

---

## 3. Build Tools kết hợp với Docker (Slides 27–31)

- Thay vì quản lý nhiều định dạng (`JAR`, `WAR`, `Zip`, `Tar`) và cài `java`/`npm` trực tiếp lên server, **Docker Image trở thành artifact thống nhất duy nhất**.
- **Lưu ý quan trọng (Slide 30):** Dù dùng Docker, bạn **vẫn phải chạy bước build ứng dụng** (chạy bên trong image hoặc trong CI/CD pipeline: `install → test → build → docker build → docker push`).

---

## 4. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - Slide 24 liệt kê **`dep`** cho Golang (công cụ cũ đã ngừng phát triển; Go hiện đại dùng **Go Modules**). Giữ nguyên theo tài liệu gốc.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Hiểu 5 lệnh `npm` cơ bản và vai trò `webpack` cho frontend.
- [ ] Nắm pattern chung của build tools/package managers ở 7 ngôn ngữ.
- [ ] Giải thích được vì sao dùng Docker vẫn phải chạy build tool.
