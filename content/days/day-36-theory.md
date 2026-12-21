## Bảng nguồn tài liệu cho Ngày 36

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Build Automation & CI/CD** | `NEW handouts + checklists/08 - Jenkins Handout.pdf` | Slides 3–5 | Mục tiêu *"release early and often"*, dedicated build server. |
| **2. Giới thiệu Jenkins, Plugins & Vai trò** | `08 - Jenkins Handout.pdf` | Slides 6–9, 12, 26 | Jenkins Administrator vs Jenkins User; thuật ngữ Job/Project, Build, Pipeline, Plugin. |
| **3. Cài đặt Jenkins, Build Tools & Docker-in-Jenkins** | `08 - Jenkins Handout.pdf` | Slides 10–11, 14–15 | 2 cách cài (Docker container vs OS), 2 cách cài build tools (Plugins vs trực tiếp trên server/container), mount Docker từ host. |
| **4. Freestyle vs Pipeline Job** | `08 - Jenkins Handout.pdf` | Slides 16–17 | So sánh Freestyle (UI, đơn giản) vs Pipeline (stages, script, song song). |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích vai trò **Build Automation Server** và **Jenkins Plugins**.
- Phân biệt vai trò **Jenkins Administrator** vs **Jenkins User** và 5 thuật ngữ chuẩn (`Job`/`Project`, `Build`, `Pipeline`, `Plugin`).
- Nắm **2 cách cài Jenkins**, **2 cách tích hợp build tools** và nguyên lý **Docker-in-Jenkins**.
- Phân biệt **Freestyle job** vs **Pipeline job**.

---

## 1. Jenkins, Plugins & Thuật ngữ chuẩn (`08 - Jenkins Handout.pdf` Slides 6–12, 26)

- **Plugins:** phần mở rộng chức năng cho Jenkins (kết nối Docker, Build Tools, Repositories, Deployment Servers…).
- **2 Vai trò:**
  - **Jenkins Administrator** (Ops/DevOps): quản trị, cài plugins, cluster, backup dữ liệu Jenkins.
  - **Jenkins User** (Dev/DevOps): tạo các jobs chạy workflows.
- **5 Thuật ngữ (Slide 26):**
  - `Job` = thuật ngữ cũ (deprecated), đồng nghĩa với **`Project`**.
  - `Project` = mô tả công việc do người dùng cấu hình.
  - `Build` = kết quả của một lần chạy Project.
  - `Pipeline` = mô hình CD do người dùng định nghĩa.
  - `Plugin` = phần mở rộng tách biệt khỏi Jenkins Core.

---

## 2. Cài đặt, Build Tools & Freestyle vs Pipeline (Slides 10–11, 14–17)

- **2 cách cài Jenkins:** (1) Chạy như **Docker container**, hoặc (2) Cài trực tiếp lên **OS**.

> **CẢNH BÁO BẢO MẬT:** Mật khẩu khởi tạo lần đầu (Slide 11) nằm trên server/container Jenkins — **chỉ dùng cho môi trường lab**; tuyệt đối không chia sẻ hoặc giữ mật khẩu mặc định khi đưa lên môi trường thật!
- **2 cách cung cấp Build Tools (`Maven`, `npm`, `Gradle`) trong Jenkins:** (1) Cài qua **Jenkins Plugins** trên UI, hoặc (2) Cài trực tiếp trên server/bên trong container Jenkins.
- **Docker trong Jenkins container:** mount Docker từ host vào Jenkins container để chạy lệnh Docker.
- **Freestyle vs Pipeline:**
  - **Freestyle:** cấu hình qua UI, phù hợp tác vụ đơn giản nhưng bị giới hạn.
  - **Pipeline:** chia thành nhiều **stages**, hỗ trợ chạy song song, user input, điều kiện, biến và **Pipeline as Code**.

---

## 3. Bổ sung (ngoài tài liệu gốc) — Chạy Jenkins bằng Docker (`day-36.json`)

> **Bổ sung (ngoài tài liệu gốc):** Ví dụ khởi chạy container `jenkins/jenkins:lts-jdk17` có mount Docker socket từ host trích từ `day-36.json`. Mount `/var/run/docker.sock` cấp quyền rất lớn trong lab — không dùng cấu hình này nguyên xi cho môi trường production đa người dùng.

```bash
docker volume create jenkins_home
docker run -d --name jenkins-lab \
  -p 8089:8080 -p 50000:50000 \
  -v jenkins_home:/var/jenkins_home \
  -v /var/run/docker.sock:/var/run/docker.sock \
  jenkins/jenkins:lts-jdk17

# Lấy mật khẩu admin khởi tạo lần đầu (CHỈ dùng cho lab)
docker exec jenkins-lab cat /var/jenkins_home/secrets/initialAdminPassword
```

---

## 4. Ghi chú CẦN KIỂM TRA

- Mật khẩu khởi tạo lần đầu (Slide 11) nằm trong container/server Jenkins — chỉ dùng để thiết lập lab, **không chia sẻ hoặc giữ mật khẩu mặc định**.
- `DevOps_Introduction_Gradle_Jenkins.pdf` slides 16–24 là slide dạng ảnh; chi tiết Freestyle lab nằm trong `day-36.json`.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Giải thích được vai trò Plugins, Admin vs User, và 5 thuật ngữ chuẩn Jenkins.
- [ ] Phân biệt 2 cách cài Jenkins, 2 cách cài Build Tools, và lý do cần Docker-in-Jenkins.
- [ ] Phân biệt **Freestyle** vs **Pipeline** job.
