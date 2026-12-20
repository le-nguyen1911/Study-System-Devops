## Bảng nguồn tài liệu cho Ngày 35 (Ôn tập Tuần 5)

Ngày 35 **không bổ sung kiến thức mới**, chỉ tổng hợp lại từ **Ngày 29–34**:

| Khối ôn tập | Ngày gốc tương ứng | File tổng hợp nguồn |
|---|---|---|
| **1. `Dockerfile`, `CMD` vs `ENTRYPOINT` & Best Practices** | Ngày 29 | `day-29-theory.md` |
| **2. Docker Compose, Networking & Volumes** | Ngày 30 | `day-30-theory.md` |
| **3. Public vs Private Registry (`docker.io`, `ECR`, `registry:2`)** | Ngày 31 | `day-31-theory.md` |
| **4. Java Build Tools (`Maven` vs `Gradle`)** | Ngày 32 | `day-32-theory.md` |
| **5. JS Package Managers (`npm`/`yarn`/`webpack`) & Dockerized Artifacts** | Ngày 33 | `day-33-theory.md` |
| **6. Sonatype Nexus (Hosted/Proxy/Group, Component vs Asset, Cleanup)** | Ngày 34 | `day-34-theory.md` |

---

## 1. Tổng hợp kiến thức Tuần 5 (Ngày 29–34)

- **Docker Nâng cao (M08 phần 2):**
  - `Dockerfile` build context (`.`), layers; `CMD` (bị ghi đè) vs `ENTRYPOINT` (nối tham số, override bằng `--entrypoint`); 9 best practices (`official`, ghim tag, `alpine`, `.dockerignore`, Multi-Stage, non-root, scan lỗ hổng, không leak secret).
  - Compose (`docker-compose.yml`, tự tạo network chung), mạng `bridge`/`host`/`none`/custom/DNS `127.0.0.11`, Volumes (`Host`, `Anonymous`, `Named`).
  - Registry: `login → tag → push`, `registryDomain/imageName:tag`, `registry:2` port `5000`.
- **Build Tools & Nexus (M09):**
  - Maven (`pom.xml`, `target/`) vs Gradle (`build.gradle`, `build/`); `java -jar`.
  - JS: `package.json`, `npm install/start/stop/test/run build/publish`, `webpack`; Docker image là artifact thống nhất nhưng vẫn phải build app.
  - Nexus: `Hosted` (nội bộ), `Proxy` (cache công cộng), `Group` (gom chung); format `maven2`/`nuget`/`docker`; user `nexus` riêng, port `8081`; Component vs Asset; Cleanup Policies.

---

## 2. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:** Không có nội dung mới; xem lại mục `CẦN KIỂM TRA` ở `day-29` đến `day-34`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung kiến thức mới trong ngày ôn tập.

---

## Checklist tự kiểm tra Tuần 5

- [ ] Phân biệt `CMD` vs `ENTRYPOINT` và nhớ 9 Docker Best Practices.
- [ ] Viết được `docker-compose.yml` và phân biệt 3 loại Volume.
- [ ] Phân biệt `Maven` vs `Gradle`, `npm` vs `webpack` và 3 loại repository Nexus.
- [ ] Hoàn thành bài kiểm tra tổng hợp Tuần 5 trong `day-35.json`.
