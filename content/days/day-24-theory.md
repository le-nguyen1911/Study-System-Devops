## Bảng nguồn tài liệu cho Ngày 24

Ngày 24 tổng hợp kiến thức từ **`14 - Automation Handout.pdf`** (Slides 2, 5–11) và **`14 - Automation Checklist.pdf`**:

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Các bài toán Automation thực tế trên AWS** | `NEW handouts + checklists/14 - Automation Handout.pdf` | Slides 2, 5–8 | EC2 Status Checks, Scheduling, Tagging, Cluster Info, EBS Snapshots (backup/cleanup/restore). |
| **2. Website Monitoring & Auto-remediation** | `14 - Automation Handout.pdf` | Slide 9 | Kiểm tra app → gửi email khi down → restart Docker container / restart server. |
| **3. Error Handling & Rollback trong Python Scripts** | `14 - Automation Handout.pdf` | Slides 10–11 | Xử lý lỗi cụ thể, logging, dọn dẹp tài nguyên tạo dở (half-created resources), retry. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Liệt kê và thiết kế được luồng cho **7 kịch bản tự động hóa DevOps/AWS** tiêu biểu trong `14 - Automation Handout.pdf`.
- Áp dụng tư duy **error handling, logging, rollback/cleanup và retry** khi viết script Python quản trị hạ tầng (do Python không tự quản lý state như Terraform).

---

## 1. Các kịch bản Automation thực tế (`14 - Automation Handout.pdf` Slides 2, 5–9)

| Demo Project | Mục tiêu tự động hóa |
|---|---|
| **EC2 Status Checks & Scheduling** | Kiểm tra trạng thái hàng trăm EC2 instance và lập lịch chạy tự động để cập nhật liên tục. |
| **Add Tags to EC2 Instances** | Tự động gắn environment tag cho hàng loạt server. |
| **Cluster Information** | Thu thập thông tin của hàng chục/hàng trăm EKS cluster. |
| **Automate Data Backup** | Lập lịch tạo **volume snapshots** định kỳ để phòng hỏng/mất dữ liệu. |
| **Automate Snapshot Cleanup** | Dọn dẹp snapshot cũ (ví dụ: *xóa hết, chỉ giữ lại 2 snapshot gần nhất*). |
| **Automate Restoring EC2 Volumes** | (1) Tạo volume mới từ snapshot → (2) Attach volume mới vào EC2 instance. |
| **Website Monitoring & Auto-fix** | (1) Kiểm tra app → (2) Gửi email khi web down → (3) Restart Docker container → (4) Restart server. |

---

## 2. Error Handling trong Automation Scripts (Slides 10–11)

Các lỗi thường gặp cần chủ động bắt trong script AWS/Boto3:
- Snapshot creation failed
- Volume attachment failed
- Volume creation from snapshot failed

**Nguyên tắc xử lý lỗi đúng theo tài liệu gốc:**
- **Giải pháp tốt** (khi tạo snapshot lỗi): **xóa snapshot lỗi và thử lại (*retry*)** — không giữ lại snapshot hỏng.
- **Xử lý theo đúng tác vụ** và **ghi log lỗi** để dễ debug.
- **Best practice chung:** **rollback và dọn sạch hoàn toàn tài nguyên tạo dở (*half-created resources*)**, vì khác với Terraform, **Python không có state** nên script phải tự quản lý trạng thái và dọn dẹp.

---

## 3. Bổ sung (ngoài tài liệu gốc) — Ví dụ Boto3 EBS Snapshot Cleanup (`day-24.json`)

> **Bổ sung (ngoài tài liệu gốc) & CẢNH BÁO AN TOÀN:** `14 - Automation Handout.pdf` chỉ trình bày luồng ở mức khái niệm. Đoạn mã Python Boto3 dưới đây trích từ `day-24.json` — lệnh `delete_snapshot` **XÓA THẬT** nếu chạy trên tài khoản AWS thật; **chỉ chạy với `--dry-run`, trên LocalStack (`AWS_ENDPOINT_URL`) hoặc tài khoản lab**.

```python
from operator import itemgetter
import boto3

def cleanup_old_snapshots(ec2_client, volume_id: str, keep: int = 2) -> list[str]:
    snaps = ec2_client.describe_snapshots(
        OwnerIds=["self"],
        Filters=[{"Name": "volume-id", "Values": [volume_id]}],
    )["Snapshots"]

    sorted_snaps = sorted(snaps, key=itemgetter("StartTime"), reverse=True)
    deleted = []
    for snap in sorted_snaps[keep:]:
        ec2_client.delete_snapshot(SnapshotId=snap["SnapshotId"])
        deleted.append(snap["SnapshotId"])
    return deleted
```

---

## 4. Ghi chú CẦN KIỂM TRA

- `14 - Automation Handout.pdf` trình bày kiến trúc/luồng 7 demo project ở mức khái niệm; đầy đủ script CLI có `--dry-run` và `paramiko` nằm trong `day-24.json`.
- **Cảnh báo chi phí:** Khi thực hành thật trên AWS (EC2/EBS Snapshot/EKS), nhớ xóa tài nguyên ngay sau khi hoàn tất để tránh phát sinh phí.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Trình bày được luồng hoạt động của Backup, Snapshot Cleanup, Restore Volume và Website Monitoring.
- [ ] Giải thích được vì sao phải **rollback/cleanup tài nguyên tạo dở** và log lỗi khi dùng Python thay cho Terraform.
- [ ] Hoàn thành bài Lab/Mini-Project M06 trong `day-24.json`.
