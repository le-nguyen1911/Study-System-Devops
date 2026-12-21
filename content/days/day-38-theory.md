## Bảng nguồn tài liệu cho Ngày 38

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Multibranch Pipeline & Tổng hợp 3 loại Job** | `NEW handouts + checklists/08 - Jenkins Handout.pdf` | Slides 24–25 | Tự phát hiện & chạy nhánh có `Jenkinsfile`. |
| **2. Credentials (2 Scopes & 6 Types)** | `08 - Jenkins Handout.pdf` | Slides 27–28 | `System` vs `Global`; 6 loại credentials gốc. |
| **3. Jenkins Shared Library (3 bước)** | `08 - Jenkins Handout.pdf` | Slides 29–33 | Tái sử dụng logic Groovy giữa nhiều microservices/dự án. |
| **4. 3 cách Trigger Job & Git Webhook** | `08 - Jenkins Handout.pdf` | Slides 34–35 | Automatically (Webhook), Manually, Scheduling. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Phân biệt **3 loại Job Jenkins**: `Freestyle`, `Pipeline`, **`Multibranch Pipeline`**.
- Quản lý **Credentials** an toàn theo đúng Scope (`System` vs `Global`) và Type (6 loại).
- Hiểu **3 bước thiết lập Jenkins Shared Library** để loại bỏ lặp code pipeline.
- Nắm **3 cách kích hoạt Jenkins job** và cơ chế **Git Webhook**.

---

## 1. 3 Loại Job & Multibranch Pipeline (`08 - Jenkins Handout.pdf` Slides 24–25)

- **Freestyle:** chạy 1 tác vụ đơn giản.
- **Pipeline:** tối ưu cho CI/CD (1 branch).
- **Multibranch Pipeline:** *Parent của các Pipeline Jobs* — Jenkins tự động khám phá, quản lý và chạy pipeline cho **mọi nhánh có chứa `Jenkinsfile`** trong Git repo.

---

## 2. Credentials: 2 Scopes & 6 Types (Slides 27–28)

- **2 Scopes:**
  - **`System`:** chỉ dùng cho chính Jenkins server, **KHÔNG** dùng được trong Jenkins jobs.
  - **`Global`:** truy cập được ở mọi nơi.
- **6 Credential Types:**
  1. `Secret text` (API token…)
  2. `Username and password`
  3. `Secret file`
  4. `SSH Username with private key`
  5. `Certificate` (PKCS#12)
  6. `Docker Host Certificate Authentication`

---

## 3. Shared Library & Webhooks (Slides 29–35)

**3 bước dùng Shared Library (Slides 30–33):**
1. Tạo Git repository riêng và viết code Groovy.
2. Cấu hình Shared Library globally (hoặc theo project) trong Jenkins.
3. Gọi thư viện đã cấu hình trong `Jenkinsfile` của bất kỳ pipeline nào.

**3 cách Trigger Jenkins Job (Slides 34–35):**
1. **Automatically (Webhook):** Git repo (GitLab/GitHub) gửi sự kiện khi push commit → tự kích hoạt build.
2. **Manually:** kích hoạt thủ công (thường dùng cho production pipelines).
3. **Scheduling:** chạy theo lịch định kỳ (test dài, tác vụ hàng tuần/tháng).

---

## 4. Bổ sung (ngoài tài liệu gốc) — Ví dụ Shared Library & `withCredentials` (`day-38.json`)

> **Bổ sung (ngoài tài liệu gốc):** Slides 31–33 & 35 là ảnh giao diện cũ; hai ví dụ Groovy trích từ `day-38.json` giúp bạn thấy cách viết `vars/*.groovy` và đăng nhập Registry an toàn bằng `withCredentials` (`--password-stdin`).

```groovy
// vars/notifyStatus.groovy
def call(String status, String appName) {
    echo "[${status}] Application: ${appName} | Build #${env.BUILD_NUMBER}"
}
```

```groovy
pipeline {
    agent any
    stages {
        stage('Login Registry') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'nexus-docker-creds',
                    usernameVariable: 'REG_USER',
                    passwordVariable: 'REG_PASS'
                )]) {
                    sh 'echo "$REG_PASS" | docker login localhost:5050 -u "$REG_USER" --password-stdin'
                }
            }
        }
    }
}
```

---

## 5. Ghi chú CẦN KIỂM TRA

- Slides 31–33 (Shared Library) và Slide 35 (Webhook) chứa ảnh chụp giao diện Jenkins cũ; cấu trúc lớp `src/com/example/Docker.groovy` chi tiết nằm trong `day-38.json`.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Phân biệt `Freestyle`, `Pipeline`, và `Multibranch Pipeline`.
- [ ] Phân biệt scope `System` vs `Global` và 6 loại Credentials.
- [ ] Trình bày được 3 bước tạo Shared Library và cơ chế Git Webhook.
