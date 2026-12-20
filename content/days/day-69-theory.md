## Bảng nguồn tổng hợp cho Ngày 69 (Capstone — Phần 6/6)

Ngày 69 **không có PDF riêng**, chỉ tổng hợp và liên kết kiến thức đã học từ **Ngày 1–68** để diễn tập vận hành và nghiệm thu Capstone:

| Bước / Thành phần nghiệm thu | Ngày nguồn | Module gốc |
|---|---|---|
| **1. Tư duy vận hành & Blameless Postmortem (CAMS)** | Ngày 1 | M01 |
| **2. Chẩn đoán Linux/Network/Process/Logs** | Ngày 6, 9–10 | M02 |
| **3. Troubleshooting Docker & Compose** | Ngày 29–30 | M08 |
| **4. Troubleshooting Kubernetes/Helm & Rollback** | Ngày 44–48 | M12 |
| **5. Quan sát metrics & alert trên Prometheus/Grafana** | Ngày 53–55 | M14 |
| **6. Dọn tài nguyên hạ tầng (`terraform destroy`, `eksctl delete`)** | Ngày 48, 50–52 | M12, M13 |
| **7. Stress Test, Chaos Simulation, Runbook SOP & MTTR** | `day-69.json` | **Bổ sung (ngoài tài liệu gốc)** |

---

## Mục tiêu buổi học

- Hoàn tất diễn tập vận hành hệ thống Capstone (Stress Test, Chaos Simulation, viết Runbook SOP) trên môi trường lab.
- Thực hiện nghiệm thu tổng thể Capstone theo Rubric 100 điểm và **dọn sạch tài nguyên cloud** sau khi hoàn thành.

> **CẢNH BÁO AN TOÀN & CHI PHÍ:** Chỉ chạy **Stress Test** và **Chaos Simulation** (xóa Pod, ngắt Service tạm thời) trên **cụm lab** (`kind`/`minikube`/staging) — **KHÔNG** chạy trên production thật! **NAT Gateway** và **Elastic IP** vẫn tính phí theo giờ dù không dùng — sau khi nghiệm thu xong trên AWS, dọn **đúng thứ tự**:
> 1. Xóa toàn bộ **workload** & `Service` type **`LoadBalancer`** / `Ingress`.
> 2. Xóa **cluster / RDS** (chạy **`terraform destroy`** hoặc `eksctl delete cluster --name <CLUSTER_NAME> --region <REGION>`).
> 3. Xóa **NAT Gateway** & **Elastic IP** còn sót, cùng S3 backend bucket, DynamoDB lock table và EBS snapshot lab.

---

## 1. Quy trình diễn tập & Nghiệm thu Capstone

1. **Stress Test & Quan sát metrics** — dùng dashboard Grafana (Ngày 54) và PromQL (Ngày 53) để theo dõi CPU/RAM/Latency/5xx.
2. **Chaos Simulation & Rollback** — xóa Pod để kiểm chứng khả năng tự phục hồi của Kubernetes Deployment (Ngày 44) và diễn tập `helm rollback` (Ngày 46).
3. **Viết Runbook vận hành** — tổng hợp từ ma trận troubleshooting (Ngày 63) cho các sự cố thường gặp (`OOMKill`, `CrashLoopBackOff`, lỗi kết nối DB, rollback khẩn cấp).

---

## 2. Bổ sung (ngoài tài liệu gốc)

> **Bổ sung (ngoài tài liệu gốc):** Kịch bản nghiệm thu và tài liệu vận hành trong `day-69.json` là phần hướng dẫn thực chiến tự soạn (không có PDF riêng cho Ngày 69):
> - **Stress Test:** bơm tải giả lập để kiểm tra giới hạn CPU/RAM và khả năng scale của hệ thống.
> - **Chaos Simulation:** chủ động gây lỗi nhỏ trên môi trường lab (như xóa Pod) để kiểm chứng tự phục hồi.
> - **`MTTR` (Mean Time to Recovery):** thời gian trung bình từ lúc xảy ra sự cố đến khi hệ thống phục hồi.
> - **Runbook SOP:** tài liệu quy trình từng bước để xử lý nhanh sự cố quen thuộc (`OOMKill`, `CrashLoopBackOff`, rollback).

---

## Tóm tắt & Checklist nghiệm thu cuối Capstone

- [ ] Hoàn tất kiểm thử chịu tải & diễn tập phục hồi trên môi trường lab.
- [ ] Đã viết Runbook xử lý sự cố và tổng hợp bảng tự chấm điểm theo Rubric 100 điểm.
- [ ] **Đã dọn sạch toàn bộ tài nguyên cloud / VM lab** sau khi nghiệm thu.
