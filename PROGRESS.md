# Tiến độ xây dựng (`PROGRESS.md`)

## Giai đoạn 1: Đọc và phân tích tài liệu — HOÀN THÀNH (100%)
- [x] Liệt kê toàn bộ 187 tệp trong `D:\devops\` và đọc toàn bộ tài liệu gốc + `NEW handouts + checklists`.
- [x] Lưu ghi chú từng Lesson vào `analysis/notes/` và gộp thành `analysis/outline.md`.

## Giai đoạn 2: Thiết kế lộ trình 70 ngày — HOÀN THÀNH (100%, đã duyệt)
- [x] Cập nhật `ASSUMPTIONS.md` (xác nhận `NEW handouts + checklists` là tài liệu gốc chính thức, thứ tự 14 Module, thiếu `Lesson 8`, file trùng lặp, nguyên tắc chi phí Cloud Lab).
- [x] Thiết kế lộ trình 70 ngày (`analysis/roadmap.md`) và bảng đối chiếu 187 file (`analysis/coverage-matrix.md`).

## Giai đoạn 3: Database và khung hệ thống — HOÀN THÀNH (100%, đã build & test khung; chờ chạy thử trên PostgreSQL thật)
- [x] Schema PostgreSQL 16 (`backend/src/main/resources/db/migration/V1__init_schema.sql`, full-text search `unaccent` + `tsvector` + GIN, `docs/schema-erd.md`)
- [x] Backend Spring Boot 3.4.3 (Java 21, Maven, REST API, Swagger UI, `ContentSeeder` idempotent từ `content/`, `QuizServiceTest` & `FlashcardServiceTest` pass, `mvn verify` BUILD SUCCESS; `StudyIntegrationTest` sẵn sàng chạy khi bật Docker)
- [x] Frontend React 18 + Vite (Router, Markdown + Mermaid + Highlight, Quiz 6 dạng, Exercise Editor lưu DB, Flashcards Leitner, Search không dấu, Dashboard, Timed Exam, JSON Backup/Restore, Dark/Light mode; `npm run build` thành công)
- [x] `docker-compose.yml` & `.env.example` (PostgreSQL 16 + profile `full` cho backend & frontend)
- [x] Dữ liệu mẫu Ngày 1–2 (`content/modules.json`, `glossary.json`, `cheatsheet.json`, `days/day-01.json`, `days/day-02.json`)

## Giai đoạn 4: Sinh nội dung chi tiết 70 ngày — ĐANG LÀM
- [x] **M01 — DevOps Fundamentals & Lab Setup** (Ngày 1, 2): **HOÀN THÀNH (2/2 ngày)** — 24 bài tập (24 lời giải), 2 lab, 32 câu trắc nghiệm, 14 flashcards, 6 câu phỏng vấn, đã seed & kiểm tra SQL.
- [x] **M02 — Linux Server Administration & Shell Scripting** (Ngày 3, 4, 5, 6, 8, 9, 10 + Ôn Tuần 1 Ngày 7): **HOÀN THÀNH NỘI DUNG JSON (8/8 ngày)** — 94 bài tập (94 lời giải), 8 lab, 129 câu trắc nghiệm, 46 flashcards, 23 câu phỏng vấn (chờ seed DB khi Docker chạy).
- [x] **M03 — Vagrant & Multi-VM Lab Automation** (Ngày 11, 12): **HOÀN THÀNH NỘI DUNG JSON (2/2 ngày)** — 24 bài tập (24 lời giải), 2 lab, 30 câu trắc nghiệm, 10 flashcards, 6 câu phỏng vấn (chờ seed DB khi Docker chạy).
- [x] **M04 — Git & Source Version Control** (Ngày 13, 15 + Ôn Tuần 2 Ngày 14): **HOÀN THÀNH NỘI DUNG JSON (3/3 ngày)** — 32 bài tập (32 lời giải), 3 lab, 48 câu trắc nghiệm, 14 flashcards, 8 câu phỏng vấn (chờ seed DB khi Docker chạy).
- [x] **M05 — Configuration Management with Ansible** (Ngày 16, 17, 18, 19, 20 + Ôn Tuần 3 Ngày 21): **HOÀN THÀNH NỘI DUNG JSON (6/6 ngày)** — 68 bài tập (68 lời giải), 6 lab, 93 câu trắc nghiệm, 29 flashcards, 17 câu phỏng vấn (chờ seed DB khi Docker chạy).
  - *Kiểm tra JSON M02–M05 (`day-03`..`day-21`, `glossary.json`, `cheatsheet.json`):* **PASS (`ERRORS: NONE`)** — Tổng M02–M05: **19 ngày**, **218 bài tập (218/218 có lời giải đầy đủ)**, **19 lab**, **300 câu trắc nghiệm**, **99 flashcards**, **54 câu phỏng vấn**. Chờ bật Docker Desktop để chạy `POST http://localhost:3005/api/admin/reseed` và SQL check.
- [x] **M06 — Python Programming & Automation** (Ngày 22, 23, 24): **HOÀN THÀNH (3/3 ngày)** — 36 bài tập (36 lời giải), 3 lab, 45 câu trắc nghiệm, 15 flashcards, 9 câu phỏng vấn, đã seed & kiểm tra SQL (12 bài tập + 1 lab đã kiểm chứng trong Docker `python:3.11-slim`).
- [x] **M07 — Databases Fundamentals for DevOps** (Ngày 25, 26): **HOÀN THÀNH (2/2 ngày)** — 24 bài tập (24 lời giải), 2 lab, 30 câu trắc nghiệm, 10 flashcards, 6 câu phỏng vấn, đã seed & kiểm tra SQL.
- [x] **M08 — Docker & Containerization** (Ngày 27, 29, 30, 31 + Ôn Tuần 4 Ngày 28): **HOÀN THÀNH (5/5 ngày)** — 56 bài tập (56 lời giải), 5 lab, 78 câu trắc nghiệm, 24 flashcards, 14 câu phỏng vấn, đã seed & kiểm tra SQL.
- [x] **M09 — Build Tools & Artifact Repository (Nexus)** (Ngày 32, 33, 34 + Ôn Tuần 5 Ngày 35): **HOÀN THÀNH (4/4 ngày)** — 44 bài tập (44 lời giải), 4 lab, 63 câu trắc nghiệm, 19 flashcards, 11 câu phỏng vấn, đã seed & kiểm tra SQL.
- [x] **M10 — CI/CD with Jenkins** (Ngày 36, 37, 38, 39): xong 4/4 ngày (Day 36: 12 bài, 15 quiz, 5 fc; Day 37: 12 bài, 15 quiz, 5 fc; Day 38: 12 bài, 15 quiz, 5 fc; Day 39: 12 bài, 15 quiz, 5 fc). Chưa kiểm chứng thực tế trên Jenkins server (0/48 verified). Đã seed & SQL check OK.
- [x] **M11 — Cloud & IaaS Basics + AWS Services** (Ngày 40, 41, 43 + Ôn Tuần 6 Ngày 42): **HOÀN THÀNH (4/4 ngày)** — 44 bài tập (44/44 có lời giải đầy đủ, 6 bài `isVerified`), 4 lab, 63 câu trắc nghiệm, 19 flashcards, 11 câu phỏng vấn; đã chạy `validate_content.mjs` (0 lỗi), seed DB & SQL check OK.
- [x] **M12 — Kubernetes & K8s on AWS (EKS)** (Ngày 44, 45, 46, 47, 48 + Ôn Tuần 7 Ngày 49): **HOÀN THÀNH (6/6 ngày)** — 68 bài tập (68/68 có lời giải đầy đủ, 2 bài `isVerified`), 6 lab, 93 câu trắc nghiệm, 29 flashcards, 17 câu phỏng vấn; đã chạy `validate_content.mjs` (0 lỗi), seed DB & SQL check OK.
- [x] **M13 — Infrastructure as Code with Terraform** (Ngày 50, 51, 52): **HOÀN THÀNH (3/3 ngày)** — 36 bài tập (36/36 có lời giải đầy đủ, 11 bài `isVerified` đã kiểm chứng với `hashicorp/terraform:1.9` trong Docker), 3 lab (3/3 `isVerified`), 45 câu trắc nghiệm, 15 flashcards, 9 câu phỏng vấn; đã chạy `validate_content.mjs` (0 lỗi), seed DB & SQL check OK.
- [x] **M14 — Monitoring & Observability (Prometheus & Grafana)** (Ngày 53, 54, 55 + Ôn Tuần 8 Ngày 56): **HOÀN THÀNH (4/4 ngày)** — 44 bài tập (44/44 có lời giải đầy đủ, 19 bài `isVerified` đã chạy kiểm chứng trực tiếp trên Docker Compose stack: Prometheus v2.54.1, Grafana 11.2.0, Alertmanager v0.27.0, node-exporter v1.8.2, redis-exporter v1.62.0), 4 lab (4/4 `isVerified`), 63 câu trắc nghiệm, 19 flashcards, 11 câu phỏng vấn; đã chạy `validate_content.mjs` (0 lỗi), seed DB & SQL check OK.
- [x] **Tuần 9 — 2 Mini-Project tích hợp & Ôn tập** (Ngày 57, 58, 59, 60, 61, 62, 63 — Module `M15`): **HOÀN THÀNH (7/7 ngày)** — 80 bài tập (80/80 có lời giải đầy đủ, 18 bài `isVerified`), 7 lab (6/7 `isVerified` đã chạy kiểm chứng qua Docker Compose PostgreSQL, `hashicorp/terraform:1.9`, `alpine/helm:3.16.2`, Prometheus/Alertmanager/Grafana/Redis Exporter và Python `unittest`), 108 câu trắc nghiệm, 34 flashcards, 20 câu phỏng vấn; đã chạy `validate_content.mjs` (0 lỗi), seed DB & SQL check OK.
- [ ] **Tuần 10 — Capstone Project & Thi cuối khóa bấm giờ** (Ngày 64, 65, 66, 67, 68, 69, 70): chưa làm (0/7 ngày)

## Giai đoạn 5–6: Tính năng nâng cao & Kiểm tra chất lượng — CHƯA BẮT ĐẦU
