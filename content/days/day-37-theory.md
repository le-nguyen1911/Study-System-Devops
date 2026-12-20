## Bảng nguồn tài liệu cho Ngày 37

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Pipeline as Code & `Jenkinsfile` (Declarative vs Scripted)** | `NEW handouts + checklists/08 - Jenkins Handout.pdf` | Slides 18–19 | Check-in vào Git repo; cấu trúc sẵn (Declarative) vs Groovy linh hoạt (Scripted). |
| **2. Cú pháp `Jenkinsfile` (required fields, `post`, `env`, `tools`, `parameters`, Groovy)** | `08 - Jenkins Handout.pdf` | Slides 20–23 | `pipeline`, `agent`, `stages`, `stage`, `steps`, `post` (`always`/`success`/`failure`), `/env-vars.html`, `string`/`choice`/`booleanParam`. |
| **3. Best Practices cho `Jenkinsfile`** | `08 - Jenkins Handout.pdf` | Slides 41–42 | `#!/usr/bin/env groovy`, đặt `input` ngoài `node` kèm `timeout`, `try/catch/finally`. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích **Pipeline as Code** và khác biệt **Declarative** vs **Scripted** Pipeline.
- Nắm đủ **5 block bắt buộc** (`pipeline`, `agent`, `stages`, `stage`, `steps`) và các block mở rộng (`post`, `when`/conditions, `environment`, `tools`, `parameters`, external Groovy script).
- Áp dụng **Jenkinsfile Best Practices** từ tài liệu gốc.

---

## 1. `Jenkinsfile`: Declarative vs Scripted (`08 - Jenkins Handout.pdf` Slides 18–19)

| Loại | Đặc điểm theo tài liệu gốc |
|---|---|
| **Declarative Pipeline** | Dễ bắt đầu, có **cấu trúc định nghĩa sẵn** (*pre-defined structure*), ít linh hoạt hơn Scripted |
| **Scripted Pipeline** | Cú pháp đời đầu trên nền **Groovy engine**, rất linh hoạt cho script nâng cao nhưng khó bắt đầu hơn |

---

## 2. Cấu trúc & Block cốt lõi (Slides 20–23)

- **Bắt buộc:** `pipeline` (top-level), `agent` (nơi thực thi), `stages` (chứa công việc), `stage`, `steps`.
- **`post`:** chạy sau toàn bộ `stages` với điều kiện **`always`**, **`success`**, **`failure`**.
- **Conditions:** điều khiển logic chạy/bỏ qua stage.
- **Environment Variables:** xem danh sách biến môi trường có sẵn của Jenkins tại **`/env-vars.html`**.
- **`tools`:** truy cập công cụ build (`npm`, `gradle`, `maven`).
- **`parameters`:** tham số hóa build với 3 kiểu: **`string`**, **`choice`**, **`booleanParam`**.
- **External Groovy script:** tách logic phức tạp ra file Groovy riêng và nạp vào `Jenkinsfile`.

---

## 3. Ví dụ `Jenkinsfile` Declarative hoàn chỉnh

> **Bổ sung (ngoài tài liệu gốc):** `08 - Jenkins Handout.pdf` chỉ mô tả từng block bằng chữ (không có file `Jenkinsfile` đầy đủ). Ví dụ dưới đây được bổ sung để bạn có mẫu Declarative đầy đủ (`pipeline`, `agent`, `tools`, `parameters`, `stages`, `steps`, `post`) để thực hành:

```groovy
#!/usr/bin/env groovy
pipeline {
    agent any

    tools {
        maven 'Maven-3'
    }

    parameters {
        string(name: 'BRANCH_NAME', defaultValue: 'main', description: 'Nhánh cần build')
        choice(name: 'DEPLOY_ENV', choices: ['dev', 'staging', 'prod'], description: 'Môi trường đích')
        booleanParam(name: 'RUN_TESTS', defaultValue: true, description: 'Chạy unit test')
    }

    stages {
        stage('Build') {
            steps {
                echo "Building branch: ${params.BRANCH_NAME}"
                sh 'mvn -version'
            }
        }
        stage('Test') {
            when {
                expression { return params.RUN_TESTS }
            }
            steps {
                echo "Running tests for ${params.DEPLOY_ENV}"
                sh 'mvn test'
            }
        }
    }

    post {
        always {
            echo 'Pipeline finished'
        }
        success {
            echo 'Build succeeded'
        }
        failure {
            echo 'Build failed'
        }
    }
}
```

## 4. Best Practices cho `Jenkinsfile` (Slides 41–42)
1. Lưu **`Jenkinsfile`** (đúng tên mặc định) trong **Git repository** thay vì viết inline trên UI.
2. Đặt mọi công việc không phải setup bên trong **`stage` block** để dễ trực quan & debug.
3. Đặt dòng **`#!/usr/bin/env groovy`** ở đầu file để IDE/GitHub tô màu cú pháp chuẩn.
4. **Không đặt `input` bên trong `node` block**; luôn kèm **`timeout`** (tránh treo vô hạn) và `try/catch/finally`.

---

## 4. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `DevOps_Introduction_Gradle_Jenkins.pdf` slides 28–35 là slide dạng ảnh; ví dụ code `Jenkinsfile` đầy đủ nằm trong `day-37.json`.
- **Bổ sung (ngoài tài liệu gốc):** Ví dụ `Jenkinsfile` Declarative hoàn chỉnh ở mục 3 (đã kiểm tra cú pháp: ngoặc nhọn cân bằng, nháy đơn/kép khớp cặp, đúng block `pipeline`/`agent`/`tools`/`parameters`/`stages`/`post`).

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Phân biệt **Declarative** vs **Scripted** Pipeline.
- [ ] Nhớ 5 block bắt buộc, `post` (`always`/`success`/`failure`), `tools`, `parameters` (`string`/`choice`/`booleanParam`).
- [ ] Áp dụng `#!/usr/bin/env groovy` và `timeout` cho bước `input`.
