## Bảng nguồn tài liệu cho Ngày 41

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. EC2 Compute & Triển khai Web App Docker lên EC2** | `NEW handouts + checklists/09 - AWS Handout.pdf` | Slides 18, 27 | 6 bước launch EC2, 5 bước deploy Docker container, best practices `.pem` (`chmod 400`). |
| **2. Jenkins CD lên EC2 qua SSH Agent** | `09 - AWS Handout.pdf` | Slides 20–21 | Cài `SSH Agent Plugin`, cấu hình credential, dùng trong `deploy` stage của `Jenkinsfile`. |
| **3. Container Services Preview (`ECR`, `ECS`, `EKS`)** | `09 - AWS Handout.pdf` | Slide 26 | Tổng quan trước khi học sâu ở M12. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Nắm **6 bước tạo EC2 instance** và **5 bước triển khai Docker container lên EC2**.
- Nắm **3 bước tích hợp Jenkins CD deploy lên EC2** qua **SSH Agent Plugin**.
- Áp dụng **best practices bảo mật file `.pem`** (`~/.ssh/`, quyền **`400`**, không chia sẻ private key).

---

## 1. EC2 Instance & Triển khai Docker (`09 - AWS Handout.pdf` Slides 18, 27)

> **CẢNH BÁO CHI PHÍ & DỌN DẸP:** Máy ảo **EC2** (và EBS/Elastic IP đi kèm) **phát sinh phí thực tế** nếu chạy ngoài hạn mức Free Tier. Sau khi hoàn thành lab, hãy **Stop hoặc Terminate EC2 instance** ngay lập tức:
> ```bash
> aws ec2 terminate-instances --instance-ids <INSTANCE_ID> --region <REGION>
> ```

- **6 bước launch EC2 instance:** (1) Choose OS Image → (2) Choose capacity → (3) Network configurations → (4) Add storage → (5) Add tags → (6) Configure Security Group.
- **5 bước deploy Docker web app lên EC2:** (1) Create EC2 → (2) SSH vào EC2 bằng private key → (3) Cài Docker → (4) `docker login`, `pull`, `run` từ private repo → (5) Cấu hình EC2 Security Group (firewall) mở cổng truy cập từ trình duyệt.
- **Bảo mật file `.pem` (Slide 27):**
  - Lưu ở `~/.ssh/` và đặt quyền **`400`**.
  - **Không chia sẻ `.pem` cho đồng nghiệp**; mỗi người tự tạo SSH keypair riêng.

---

## 2. Jenkins CD deploy lên EC2 qua SSH Agent (Slides 20–21)

```mermaid
flowchart LR
  J["Jenkins CI Server"] -->|"SSH Agent Plugin<br/>+ SSH Credential"| EC2["AWS EC2 Instance<br/>(docker run)"]
```

1. Cài **SSH Agent Plugin** trên Jenkins.
2. Cấu hình SSH credential (private key) trong Jenkins Credentials.
3. Dùng credential đó trong stage **`deploy`** của `Jenkinsfile` để chạy `docker run` trên EC2.

---

## 3. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - Giao diện màn hình *Launch EC2 Instance* trên AWS Console hiện tại đã đổi bố cục so với 6 bước rời trong slide cũ.
  - Slide 27 dẫn link tài liệu gốc AWS (`IAM`, `VPC`, `EC2` best practices) — URL có thể thay đổi theo thời gian.
- **Bổ sung (ngoài tài liệu gốc):** Lệnh tham chiếu `aws ec2 terminate-instances --instance-ids <id>` ở cảnh báo dọn tài nguyên.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Nắm 6 bước tạo EC2 và 5 bước chạy Docker container trên EC2.
- [ ] Bảo vệ đúng file `.pem` (`chmod 400`, đặt trong `~/.ssh/`, không chia sẻ).
- [ ] Hiểu 3 bước deploy từ Jenkins lên EC2 bằng **SSH Agent Plugin**.
