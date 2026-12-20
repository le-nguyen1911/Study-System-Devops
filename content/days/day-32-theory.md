## Bảng nguồn tài liệu cho Ngày 32

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Build Tool, Artifact & Artifact Repository** | `NEW handouts + checklists/04 - Build Tools Handout.pdf` | Slides 2–4 | Định nghĩa artifact, JAR/WAR/Zip/Tar, Nexus & JFrog Artifactory. |
| **2. Java Build Tools: Maven & Gradle** | `04 - Build Tools Handout.pdf` | Slides 5–15 | XML (`pom.xml`, `target/`), Groovy (`build.gradle`, `build/`), Maven Central, `java -jar`. |
| **3. Đối chiếu `DevOps_Introduction_Gradle_Jenkins.pdf`** | `Lesson 9.Jenkins/DevOps_Introduction_Gradle_Jenkins.pdf` | Slides 1–15 | Slide dạng ảnh (tổng hợp tiêu đề Gradle/Build Automation); đối chiếu cùng `04 - Build Tools Handout.pdf`. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích được **artifact**, *"building the code"*, và vai trò của **artifact repository**.
- Phân biệt **Maven** (`pom.xml` XML, thư mục `target/`) và **Gradle** (`build.gradle` Groovy, thư mục `build/`).
- Hiểu cách tải dependencies từ **Maven Central Repository** và chạy artifact Java bằng **`java -jar <name of jar file>`**.

---

## 1. Artifact & Build Tools (`04 - Build Tools Handout.pdf` Slides 2–4)

- **Artifact:** file duy nhất có thể di chuyển, chứa mã nguồn ứng dụng kèm **mọi dependencies** (ví dụ: `JAR` = Java Archive, `WAR`, hoặc `Zip`/`Tar`).
- **"Building the code":** biên dịch (*compile*), nén (*compress*), đóng gói hàng trăm file thành 1 file artifact duy nhất.
- **Artifact Repository:** kho lưu trữ artifacts để triển khai nhiều lần/backup (ví dụ: **Nexus**, **JFrog Artifactory**).

---

## 2. Maven vs Gradle (Java) (Slides 5–15)

| Tiêu chí | **Maven** | **Gradle** |
|---|---|---|
| **File cấu hình** | `pom.xml` (**XML**) | `build.gradle` (**Groovy**) *(slide 12 gốc gõ nhầm `build.grade`)* |
| **Thư mục xuất artifact** | `target/` | `build/` |
| **Artifact phổ biến** | `JAR` hoặc `WAR` | `JAR` hoặc `WAR` |
| **Kho thư viện chung** | Maven Central Repository | Maven Central Repository |

**Chạy ứng dụng Java đã đóng gói (Slide 15):**
```bash
java -jar <name of jar file>
```

**Lệnh build Maven/Gradle được nêu trong `04 - Build Tools Handout.pdf` (Slide 31):**
```bash
mvn test
mvn install
mvn package
```

---

## 3. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `04 - Build Tools Handout.pdf` Slide 12 gõ nhầm tên file `build.grade` (tên đúng là **`build.gradle`**).
  - `Lesson 9.Jenkins/DevOps_Introduction_Gradle_Jenkins.pdf` slides 1–47 chủ yếu là ảnh/ít text trích được; chi tiết code `pom.xml`/`build.gradle` và `./gradlew build` nằm trong `day-32.json`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới ngoài tài liệu.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Giải thích được **artifact** và *"building the code"*.
- [ ] Phân biệt **`pom.xml` / `target/` (Maven)** vs **`build.gradle` / `build/` (Gradle)**.
- [ ] Chạy được artifact Java bằng `java -jar`.
