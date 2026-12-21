## Bảng nguồn tài liệu cho Ngày 34

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Ghi chú |
|---|---|---|---|
| **1. Artifact Repository Manager & Nexus** | `NEW handouts + checklists/06 - Nexus Handout.pdf` | Slides 3–7 | Public vs Private, Proxy, LDAP, REST API, Backup/Restore, Cleanup Policies, Multi-Format. |
| **2. Cài đặt & Vận hành Nexus trên Server** | `06 - Nexus Handout.pdf` | Slides 9–15 | Min 4GB RAM / 2 CPUs, Java 8, user riêng `nexus`, port `8081`, đăng nhập mặc định `admin`. |
| **3. Repository Types, Formats, Publish & REST API** | `06 - Nexus Handout.pdf` | Slides 16–20 | `Proxy`/`Group`/`Hosted`; `maven2`/`nuget`/`docker`; Component vs Asset; Cleanup Policies. |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích vai trò **Sonatype Nexus** (quản lý đa định dạng artifact trong một kho tập trung).
- Phân biệt **3 Repository Types** (`Proxy`, `Group`, `Hosted`) và **3 Formats** (`maven2`, `nuget`, `docker`).
- Nắm quy trình cài đặt an toàn (chạy bằng user riêng **`nexus`**, mở port **`8081`**), **Component vs Asset**, **REST API** (`curl`/`wget`) và **Cleanup Policies**.

---

## 1. Nexus & Tính năng cốt lõi (`06 - Nexus Handout.pdf` Slides 3–7)

- **Artifact Repository Manager:** một kho trung tâm duy nhất quản lý **nhiều định dạng artifact khác nhau** (`JAR`, `WAR`, `ZIP`, `TAR`, `docker`…).
- **Tính năng nổi bật:** tích hợp **LDAP**, **REST API**, **Backup & Restore**, **Multi-Format Support**, **Metadata Tagging**, **Cleanup Policies**, **Search**, và **User Token authentication**.

---

## 2. Cài đặt & Vận hành an toàn trên Server (Slides 9–15)

1. Tạo server Ubuntu (**tối thiểu 4GB RAM & 2 CPUs**), mở SSH port `22`.
2. Cài **Java 8** *(xem ghi chú `CẦN KIỂM TRA`)*.
3. Tải và cài Nexus.
4. Tạo **user & group `nexus` riêng** (best practice: **không chạy dịch vụ bằng `root`**), phân quyền sở hữu thư mục cho `nexus`.
5. Khởi chạy bằng user `nexus`, mở firewall port **`8081`**, truy cập qua trình duyệt.

> **CẢNH BÁO BẢO MẬT:** Tài liệu gốc dùng tài khoản mặc định **`admin`** được tạo sẵn khi cài Nexus — **CHỈ dùng để khởi tạo lab**; bắt buộc đổi mật khẩu ngay sau lần đăng nhập đầu tiên trên môi trường thật!

---

## 3. Repository Types, Formats, Publish & API (Slides 16–20)

| Repository Type | Chức năng | Format chính (Slide 16) |
|---|---|---|
| **Hosted** | Lưu trữ artifacts **nội bộ của công ty** | `maven2` (Java JAR), `nuget` (.NET), `docker` (Docker images) |
| **Proxy** | Đóng vai trò **trung gian (cache)** tới repository công cộng bên ngoài | |
| **Group** | Gom **nhiều repositories** lại dưới 1 URL truy cập chung | |

- **Publish artifact:** dùng lệnh tích hợp của build tool (ví dụ trong slide 17: `mvn publish ...` — xem ghi chú `CẦN KIỂM TRA`).
- **Nexus REST API:** dùng `curl`/`wget` kèm credentials để tải/upload artifact, liệt kê repositories & components *(luôn tra tài liệu API thay vì học thuộc)*.
- **Component vs Asset (Slide 19):** `Component` là khái niệm trừu tượng (thứ bạn upload); `Asset` là file vật lý thực tế (**1 component = 1 hoặc nhiều assets**).
- **Cleanup Policies (Slide 20):** đặt lịch tự động xóa artifacts cũ (VD: *cũ hơn 30 ngày* hoặc *không được tải trong >10 ngày*).

---

## 4. Bổ sung (ngoài tài liệu gốc) — Chạy Nexus bằng Docker & Cấu hình Maven (`day-34.json`)

> **Bổ sung (ngoài tài liệu gốc):** Ví dụ chạy nhanh `sonatype/nexus3` trên máy local và cấu hình `distributionManagement` trong `pom.xml` trích từ `day-34.json`. Nhớ đổi mật khẩu `admin` ngay sau lần đăng nhập đầu tiên!

```bash
docker volume create nexus-data
docker run -d --name nexus -p 8081:8081 -v nexus-data:/nexus-data sonatype/nexus3
# Đợi 1-2 phút cho Nexus khởi động xong, lấy mật khẩu admin ban đầu:
docker exec nexus cat /nexus-data/admin.password
```

```xml
<!-- pom.xml -->
<distributionManagement>
  <repository>
    <id>nexus-releases</id>
    <url>http://localhost:8081/repository/maven-releases/</url>
  </repository>
  <snapshotRepository>
    <id>nexus-snapshots</id>
    <url>http://localhost:8081/repository/maven-snapshots/</url>
  </snapshotRepository>
</distributionManagement>
```

---

## 5. Ghi chú CẦN KIỂM TRA

- Slide 9 yêu cầu **Java 8** (bản Nexus Repository 3 mới đã yêu cầu **Java 11/17**). Giữ nguyên theo tài liệu gốc.
- Slide 17 ghi minh họa **`mvn publish ...`** (trong Maven lệnh đẩy lên repo là **`mvn deploy`**; `npm publish` mới dùng `publish`).
- Chi tiết cấu hình Nexus Docker Repository (`8083`, Docker Bearer Token Realm) và `~/.m2/settings.xml` nằm trong `day-34.json`.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi (Kết thúc M09)

- [ ] Phân biệt được **Hosted**, **Proxy** và **Group** repository.
- [ ] Hiểu vì sao chạy Nexus bằng user riêng `nexus` (không dùng `root`) và port mặc định `8081`.
- [ ] Phân biệt **Component vs Asset** và hiểu cách thiết lập **Cleanup Policies**.
- [ ] Hoàn thành bài Lab/Mini-Project M09 trong `day-34.json`.
