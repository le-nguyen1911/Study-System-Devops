# Giả định (`ASSUMPTIONS.md`)

1. **Xác nhận phạm vi tài liệu gốc (`NEW handouts + checklists`)**:
   - Toàn bộ 17 bộ tài liệu trong `NEW handouts + checklists` (`0 - Tools Installation`, `01 - Intro to DevOps` đến `16 - Prometheus`, và `Bonus - Databases`) là **tài liệu gốc chính thức của người học**, không phải phần bổ sung ngoài tài liệu.
   - Do đó, tất cả các chủ đề này được đưa vào lộ trình chính 70 ngày như các module thực thụ (tổng cộng 14 Module trong 48 ngày học của Tuần 1–8, cộng Tuần 9 Mini-projects và Tuần 10 Capstone + Thi cuối khóa).

2. **Không có `Lesson 8` trong tài liệu gốc**:
   - Thư mục gốc chỉ có `Lesson 1`, `2`, `3`, `4`, `5`, `6`, `7.Git`, `9.Jenkins` và `NEW handouts + checklists`.
   - Không bịa nội dung cho Lesson 8; lộ trình 70 ngày được xây dựng hoàn toàn từ các tài liệu thực có.

3. **Thứ tự các Module và lý do điều kiện tiên quyết**:
   - Thứ tự học được sắp xếp:
     1. **DevOps Fundamentals & Lab Setup** (Module 1, 2 ngày): Nền tảng văn hóa, quy trình CI/CD và chuẩn bị máy ảo/công cụ.
     2. **Linux Server Administration & Shell Scripting** (Module 2, 7 ngày): Nền tảng hệ điều hành, quyền, mạng, storage/LVM, systemd, bash cho mọi công cụ phía sau.
     3. **Vagrant & Multi-VM Lab** (Module 3, 2 ngày): Tự động hóa tạo nhiều VM để thực hành Linux và làm hạ tầng lab cho Ansible.
     4. **Git & Source Version Control** (Module 4, 2 ngày): Học sớm ngay sau Vagrant để quản lý mã nguồn `Vagrantfile`, playbook Ansible, script Python, `Dockerfile` và `Jenkinsfile` bằng Git xuyên suốt khóa học.
     5. **Ansible** (Module 5, 5 ngày): Thực hành trực tiếp trên cụm Multi-VM Vagrant đã dựng ở Module 3, quản lý playbook bằng Git từ Module 4.
     6. **Python Programming & Automation** (Module 6, 3 ngày): Học lập trình Python và tự động hóa (`requests`, `smtplib`, `paramiko`, `boto3` giới thiệu) sau khi đã vững Linux/SSH/Ansible. *(Lưu ý: phần lab `boto3` trên AWS sẽ được nhắc lại/thực hành sâu thêm sau Module 11 khi học viên đã có tài khoản AWS & VPC/EC2).*
     7. **Databases Fundamentals** (Module 7, 2 ngày): Đặt **trước Docker** để học viên hiểu rõ kết nối DB, externalize config, SQL vs NoSQL (MongoDB, Redis, MySQL/PostgreSQL) trước khi chạy DB trong container Docker & Kubernetes.
     8. **Docker & Containerization** (Module 8, 4 ngày): Đóng gói ứng dụng và chạy stack multi-container (MongoDB + Mongo Express + Node.js).
     9. **Build Tools & Nexus** (Module 9, 3 ngày): Đóng gói artifact (Maven/Gradle/npm) và lưu trữ trên Nexus (cả JAR/WAR lẫn Docker image) trước khi tự động hóa bằng Jenkins.
     10. **CI/CD with Jenkins** (Module 10, 4 ngày): Kết hợp Git + Build Tools + Nexus + Docker vào pipeline tự động.
     11. **Cloud & IaaS Basics + AWS** (Module 11, 3 ngày): Chuyển từ môi trường local/VM sang Cloud (DigitalOcean, AWS IAM, VPC, EC2, ECR, AWS CLI) và nối Jenkins deploy lên EC2.
     12. **Kubernetes & K8s on AWS (EKS)** (Module 12, 5 ngày): Điều phối container trên Minikube/LKE/EKS và nối Jenkins CD deploy lên EKS.
     13. **Terraform (IaC)** (Module 13, 3 ngày): Tự động hóa cấp phát hạ tầng AWS VPC/EC2/EKS đã học ở Module 11–12 bằng declarative IaC và tích hợp Ansible/Jenkins.
     14. **Prometheus & Grafana Monitoring** (Module 14, 3 ngày): Giám sát cụm Kubernetes/EKS, ứng dụng Node.js/Redis và thiết lập cảnh báo Alertmanager trên nền tảng đã dựng ở Module 12–13.

4. **Tài liệu trùng lặp / không đưa vào ngày học riêng**:
   - Các file trùng lặp hoàn toàn (như `Lesson 2/.../Working-with-Files (1).pdf`, `Lesson 3/.../03.VmSetup/*`, `Lesson 3/.../vmOnMacOS.rtf`, `Lesson 7.Git/diagrams.zip`) và các trang trắng (trang 25–38 của `Lesson 7.Git/Git.pdf`) hoặc file slide chỉ có tiêu đề (`Lesson 5/take note lab/color.ppt`) được ghi rõ trong `analysis/coverage-matrix.md` lý do gộp/không tách ngày riêng.

5. **Phân bổ thời gian chuẩn mỗi ngày học**:
   - Tổng 4–5 giờ/ngày (240–300 phút): Lý thuyết + Demo (~90 phút), Lab chính (~60 phút), Bài tập luyện tập ≥12 bài (~90–120 phút), Mindset + Trắc nghiệm (15–20 câu) + Flashcards (~30 phút).

6. **Nguyên tắc an toàn chi phí cho các bài Lab Cloud (AWS, EKS, Terraform, Capstone)**:
   - Ưu tiên phương án miễn phí/rẻ trước khi dùng tài nguyên trả phí: dùng `minikube` / `kind` cho Kubernetes cục bộ, `LocalStack` cho mô phỏng dịch vụ AWS khi thực hành cơ bản, hoặc `AWS Free Tier` (ví dụ EC2 `t2.micro`/`t3.micro`) nếu khả thi.
   - Mọi bài học/lab có sử dụng dịch vụ tính phí (như DigitalOcean Droplet, AWS EKS Control Plane ~$0.10/giờ, NAT Gateway, EBS, LoadBalancer) **BẮT BUỘC** phải:
     1. Đặt **cảnh báo chi phí rõ ràng ở đầu bài**.
     2. Ghi **chi phí ước tính** theo giờ/ngày.
     3. Cung cấp **bước dọn tài nguyên (cleanup)** đầy đủ ở cuối bài (`terraform destroy`, `eksctl delete cluster`, xóa Droplet/EBS/ELB).
