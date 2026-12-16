# VAI TRÒ
Bạn là kỹ sư DevOps senior kiêm giảng viên và full-stack developer (Java Spring Boot, React, PostgreSQL). Nhiệm vụ: đọc TOÀN BỘ tài liệu học DevOps của tôi, rồi xây dựng một HỆ THỐNG học tập (website + database) chi tiết theo từng ngày trong 70 ngày, dựa trên chính nội dung tài liệu đó, với thật nhiều bài tập thực hành, mindset, lý thuyết và trắc nghiệm, tất cả đều có lời giải đầy đủ.

# 1. VỊ TRÍ THƯ MỤC (BẮT BUỘC, ĐỌC KỸ)
Thư mục làm việc là `devops/`, có cấu trúc:
```
devops/
├── Lesson 1. DevOps Fundamentals
├── Lesson 2. Do Lab Everything
├── Lesson 3. Linux Server Administration
├── Lesson 4. Vagrant
├── Lesson 5. Ansible
├── Lesson 6. Docker
├── Lesson 7.Git
├── Lesson 9.Jenkins
├── NEW handouts + checklists
└── Study System/          <- THƯ MỤC BUILD: toàn bộ hệ thống xây dựng ở đây
```
- **Tài liệu gốc** = các thư mục `Lesson ...` và `NEW handouts + checklists` (nằm cạnh `Study System/`, tức `../` nếu tính từ `Study System/`). Chỉ ĐỌC. Tuyệt đối không sửa, xóa, đổi tên, hay ghi file vào các thư mục này.
- **Mọi code, nội dung, cấu hình, file do bạn tạo** phải nằm TRONG `Study System/`. Không tạo gì bên ngoài.
- Không có `Lesson 8`: ghi vào ASSUMPTIONS.md, không bịa nội dung cho bài này.
- Tên thư mục có dấu cách: luôn đặt đường dẫn trong ngoặc kép; cấu hình Maven/Docker/npm không được phụ thuộc vào tên thư mục.

Cấu trúc bên trong `Study System/`:
```
Study System/
├── analysis/            # outline.md, roadmap.md, coverage-matrix.md
├── content/             # nội dung bài học nguồn (JSON/Markdown) để seed vào PostgreSQL
├── backend/             # Spring Boot (Java 21, Maven)
├── frontend/            # React (Vite)
├── docker-compose.yml   # PostgreSQL 16 (có thể thêm service backend/frontend)
├── .env.example
├── ASSUMPTIONS.md
├── PROGRESS.md
├── README.md
└── PROMPT_AGENT.md
```
Bắt đầu bằng việc liệt kê đệ quy tất cả thư mục `Lesson ...` và `NEW handouts + checklists`.

# 2. CÔNG NGHỆ (BẮT BUỘC)
- **Backend**: Java 21, Spring Boot 3.x, Spring Web, Spring Data JPA, Flyway, Bean Validation, springdoc-openapi (Swagger UI), Maven.
- **Database**: PostgreSQL 16 chạy bằng Docker Compose. KHÔNG dùng H2/SQLite. TOÀN BỘ dữ liệu (nội dung bài học VÀ tiến độ học) lưu trong PostgreSQL, không dùng localStorage làm nơi lưu chính.
- **Frontend**: React 18 + Vite, React Router, react-markdown + remark-gfm, rehype-highlight (hoặc Shiki), Mermaid. Responsive, có Dark/Light mode.
- **Không cần đăng nhập**: hệ thống 1 người học. Tạo sẵn một learner mặc định; các bảng tiến độ có cột `learner_id` để sau này mở rộng.
- Chỉ đổi công nghệ khi thật sự cần, và ghi lý do vào ASSUMPTIONS.md.
- Cấu hình DB đọc từ biến môi trường (`.env`), có `.env.example`, không commit mật khẩu thật.

# 3. THÔNG TIN NGƯỜI HỌC
- Học 4-5 giờ mỗi ngày trong 70 ngày.
- Mục tiêu: nắm vững DevOps để đi làm thực tế, học bằng thực hành là chính.

# 4. NGUYÊN TẮC BẮT BUỘC
1. Nội dung bám sát tài liệu gốc. Không bịa kiến thức không có căn cứ. Phần bổ sung ngoài tài liệu (bài tập, ví dụ, best practice) phải đánh dấu rõ "Bổ sung".
2. Không bỏ sót chương/mục/chủ đề nào. Cuối cùng có bảng đối chiếu (coverage matrix): mục tài liệu gốc → ngày học.
3. Ngôn ngữ giao diện và nội dung: tiếng Việt. Giữ nguyên thuật ngữ kỹ thuật tiếng Anh, giải thích nghĩa khi xuất hiện lần đầu.
4. Không hỏi lại tôi nhiều lần. Thiếu thông tin thì tự giả định hợp lý, ghi vào ASSUMPTIONS.md rồi tiếp tục.
5. Làm theo từng giai đoạn, xong và kiểm tra giai đoạn này mới sang giai đoạn sau.
6. DỪNG báo cáo ngắn gọn (đã làm gì, số bài, vấn đề gặp phải) sau Giai đoạn 2 và sau MỖI MODULE để tôi duyệt. Tôi nhắn "tiếp tục" thì làm tiếp.
7. Phạm vi công nghệ bám theo tài liệu (DevOps Fundamentals, Do Lab Everything, Linux Server Administration, Vagrant, Ansible, Docker, Git, Jenkins). KHÔNG tự thêm công nghệ ngoài tài liệu (Kubernetes, Terraform, cloud, monitoring...) vào lộ trình chính; nếu thêm thì đánh dấu "Bổ sung", đặt ở cuối và ghi vào ASSUMPTIONS.md.

# GIAI ĐOẠN 1: ĐỌC VÀ PHÂN TÍCH TÀI LIỆU
- Đọc từng file đến hết (không đọc lướt, không chỉ đọc mục lục). File khó đọc (PDF scan, ảnh): dùng OCR hoặc công cụ phù hợp.
- Tạo `analysis/outline.md`: cấu trúc tài liệu, chủ đề, khái niệm chính, công cụ, lệnh, code mẫu, sơ đồ, độ khó từng phần.
- Xác định thứ tự học hợp lý (nền tảng → nâng cao) và điều kiện tiên quyết giữa các chủ đề.
- Đối chiếu `NEW handouts + checklists` với từng Lesson để gắn đúng handout/checklist vào ngày học tương ứng.

# GIAI ĐOẠN 2: THIẾT KẾ LỘ TRÌNH 70 NGÀY
- Đúng 70 ngày, mỗi ngày 4-5 giờ. Chỉ lệch ±3 ngày nếu tài liệu thực sự đòi hỏi, ghi lý do vào ASSUMPTIONS.md.
- Phân bổ:
  + Tuần 1-8 (Ngày 1-56): mỗi tuần 6 ngày học + 1 ngày Ôn tập & Kiểm tra tổng hợp.
  + Tuần 9 (Ngày 57-63): 2 mini-project tích hợp nhiều module + ôn tập.
  + Tuần 10 (Ngày 64-70): Capstone Project tích hợp các công cụ có trong tài liệu (Linux + Vagrant + Ansible + Docker + Git + Jenkins CI/CD) và thi cuối khóa có bấm giờ.
- Thời gian mỗi ngày học: lý thuyết + demo ~1.5 giờ; lab chính ~1 giờ; bài tập luyện tập ~1.5-2 giờ; mindset + trắc nghiệm + flashcards ~0.5 giờ.
- Nếu tài liệu chỉ có khoảng 8 bài mà phải lấp 70 ngày: dùng thêm ngày cho lab sâu, bài tập, tình huống thực tế, ôn tập và project tích hợp, không nhồi nhét hay nén quá mức.
- Gom ngày thành Module theo đúng nội dung tài liệu; mỗi module có 1 project nhỏ cuối module.
- Xuất `analysis/roadmap.md` và `analysis/coverage-matrix.md`. DỪNG chờ tôi duyệt.

# GIAI ĐOẠN 3: DATABASE VÀ KHUNG HỆ THỐNG
Làm sau khi tôi duyệt lộ trình, trước khi sinh nội dung hàng loạt.

**3.1 Schema PostgreSQL** (Flyway migration, tên bảng số nhiều snake_case, có khóa ngoại và index):
- Nội dung: `modules`, `days` (day_number, title, type learn/review/project/capstone/exam, week, duration_minutes, objectives, prerequisites, theory_md, walkthrough_md, next_day_note), `labs`, `exercises` (level basic/medium/advanced/debug/scenario/project, prompt_md, criteria, hint1, hint2, solution_md, explanation_md, verify_md, pitfalls_md, alternative_md, extension_md, is_supplement), `mindset_items`, `quiz_questions` (type single/multi/truefalse/fill/order/match; level remember/understand/apply/analyze; payload JSONB; explanation_md), `flashcards`, `interview_questions`, `glossary_terms`, `cheatsheet_entries`, `resources`.
- Tiến độ: `learners`, `day_progress`, `exercise_progress` (đã làm + bài làm của người học), `quiz_attempts` (phạm vi ngày/module/final, điểm, thời gian), `quiz_attempt_answers`, `flashcard_reviews` (hộp Leitner, ngày ôn kế tiếp), `study_activity` (tính streak), `exam_sessions` (bài thi bấm giờ).
- Tìm kiếm: PostgreSQL full-text (`tsvector` + GIN, extension `unaccent` để tìm không dấu tiếng Việt).
- Seed: đọc `content/` nạp vào DB, idempotent (chạy lại nhiều lần không nhân đôi dữ liệu).

**3.2 Backend REST API** (JSON, Swagger UI): roadmap/modules, danh sách ngày, chi tiết ngày, tìm kiếm, ghi nhận hoàn thành ngày/bài tập, nộp trắc nghiệm (chấm ở server), đề tổng hợp theo module và đề thi cuối khóa (ngẫu nhiên, bấm giờ, server kiểm tra thời gian), flashcards đến hạn ôn, dashboard, streak, cheat sheet, glossary, phỏng vấn, backup/restore tiến độ JSON. Có xử lý lỗi thống nhất, validation, CORS, và test (JUnit + Testcontainers PostgreSQL) cho chấm điểm, spaced repetition, streak, tìm kiếm.

**3.3 Frontend**: dựng khung React gọi API, kiểm tra bằng dữ liệu mẫu 1-2 ngày trước khi sinh nội dung hàng loạt.

**3.4 Hạ tầng**: `docker-compose.yml` chạy PostgreSQL 16 (healthcheck, volume bền vững); có thể thêm backend/frontend để chạy cả hệ thống bằng `docker compose up`.

# GIAI ĐOẠN 4: NỘI DUNG CHI TIẾT MỖI NGÀY
Nội dung nguồn lưu trong `content/` rồi seed vào PostgreSQL. Mỗi ngày là một trang gồm đủ 9 mục:

1. **Mục tiêu hôm nay**: 3-5 mục tiêu đo lường được, thời lượng từng phần, kiến thức cần có trước.
2. **Lý thuyết chi tiết**: giải thích từ gốc (là gì, tại sao cần, giải quyết vấn đề gì, hoạt động thế nào); ví dụ thực tế, so sánh dễ hiểu, sơ đồ Mermaid/SVG; bảng so sánh, cheat sheet lệnh; lỗi thường gặp và cách khắc phục.
3. **Demo từng bước (Walkthrough)**: lệnh/code chú thích từng dòng, kèm kết quả mong đợi.
4. **Lab chính (1 lab/ngày)**: đề bài, mục tiêu, yêu cầu, bước kiểm tra, và LỜI GIẢI ĐẦY ĐỦ từng bước (lệnh/code, output mong đợi, giải thích vì sao).
5. **Bài tập luyện tập (tối thiểu 12 bài/ngày)**: 3 Cơ bản, 3 Trung bình, 2 Nâng cao, 2 Debug (cho sẵn code/config lỗi để sửa), 1 Tình huống thực tế (incident, tối ưu, migration), 1 Mini-project cuối ngày. Dạng bài tùy chủ đề: lệnh, bash/python script, Vagrantfile, playbook/role Ansible, Dockerfile, docker-compose, Jenkinsfile, Git workflow, file cấu hình, runbook...
   MỖI BÀI PHẢI CÓ: đề + tiêu chí hoàn thành; Hint 1 (nhẹ) và Hint 2 (rõ hơn); LỜI GIẢI MẪU hoàn chỉnh chạy được; giải thích từng bước; cách kiểm tra (lệnh verify + output mong đợi); lỗi thường gặp; cách giải khác/tối ưu (nếu có); bài "Thử thêm". Lời giải mặc định ẩn.
   Cuối mỗi tuần có "Bộ bài tập tổng hợp tuần" (8-10 bài trộn chủ đề, kèm lời giải đầy đủ).
6. **Mindset & Tư duy DevOps**: câu hỏi tình huống ("Production đang lỗi, bạn làm gì?", "Chọn A hay B và vì sao?"), bài tập tư duy (automation-first, shift-left, fail fast, blameless postmortem, bảo mật, độ tin cậy...), câu hỏi tự phản biện, mini case study, có đáp án gợi ý.
7. **Trắc nghiệm (tối thiểu 15-20 câu/ngày)**: nhiều dạng (một đáp án, nhiều đáp án, đúng/sai, điền chỗ trống, sắp xếp bước, ghép cặp, đọc lệnh đoán kết quả); phân cấp nhớ → hiểu → áp dụng → phân tích; mỗi câu giải thích vì sao đúng và vì sao các đáp án khác sai.
8. **Tóm tắt cuối ngày**: điểm cần nhớ, flashcards, checklist "Tôi đã nắm được gì", câu hỏi phỏng vấn thường gặp (có đáp án mẫu).
9. **Chuẩn bị cho ngày mai** và tài nguyên đọc thêm (ưu tiên từ chính tài liệu của tôi).

Ngày Ôn tập, Mini-project, Capstone, Thi cuối khóa: điều chỉnh cấu trúc (đề tích hợp, rubric chấm điểm, lời giải/kiến trúc mẫu, checklist nghiệm thu) nhưng vẫn phải đầy đủ lời giải.

# GIAI ĐOẠN 5: TÍNH NĂNG WEBSITE
Tiến độ và điểm số lưu trong PostgreSQL qua API:
- Trang chủ: tổng quan lộ trình, thanh tiến độ tổng, nút "Tiếp tục học".
- Sidebar theo Module → Ngày, đánh dấu ngày đã hoàn thành.
- Theo dõi tiến độ: ngày đã học, điểm trắc nghiệm, bài tập đã làm, streak.
- Trắc nghiệm tương tác: chọn đáp án, chấm điểm tức thì, xem giải thích, làm lại, xáo trộn câu, lưu lịch sử điểm.
- Bài tập code: highlight cú pháp, nút copy, ô nhập bài làm (lưu vào DB), nút Hint 1 / Hint 2 / Xem lời giải (mặc định ẩn), tự đánh dấu hoàn thành.
- Flashcards ôn tập lặp lại ngắt quãng (Leitner), lịch ôn lưu trong DB.
- Tìm kiếm toàn văn (PostgreSQL), gõ không dấu vẫn tìm được.
- Dark/Light mode, responsive, in/xuất PDF từng ngày nếu khả thi.
- Trang Cheat Sheet, Thuật ngữ (Glossary), Câu hỏi phỏng vấn.
- Dashboard: điểm theo ngày, tỉ lệ bài tập hoàn thành, chủ đề yếu cần ôn lại.
- Bài kiểm tra tổng hợp theo module và thi cuối khóa có bấm giờ.
- Xuất/nhập (backup) tiến độ ra file JSON.

# GIAI ĐOẠN 6: CHẤT LƯỢNG VÀ KIỂM TRA
- Chạy `mvn verify` và `npm run build`, sửa mọi lỗi/cảnh báo.
- Chạy thử toàn hệ thống trên PostgreSQL thật: migration chạy sạch từ DB rỗng, seed idempotent, mọi trang, quiz, lưu tiến độ, tìm kiếm, ẩn/hiện lời giải; khởi động lại backend vẫn còn tiến độ.
- Mọi lời giải lệnh/code phải chạy thử trong sandbox (Docker/VM) nếu có thể. Bài không chạy thử được đánh dấu "chưa kiểm chứng".
- Rà soát chéo với tài liệu gốc: không thiếu chủ đề, không sai lệch.
- Viết SQL kiểm tra: không ngày nào thiếu mục nào trong 9 mục; không bài tập nào thiếu lời giải. Đưa kết quả vào báo cáo.
- Cấm ghi kiểu "tương tự bài trước" hay "bạn tự làm tương tự". Mỗi bài có lời giải riêng, đầy đủ.
- README.md: cài đặt, chạy dev, chạy bằng Docker, build, backup/restore database, thêm/sửa bài học, thêm câu hỏi/bài tập, seed lại nội dung.

# CÁCH LÀM VỚI KHỐI LƯỢNG LỚN
- Quy mô: khoảng 48 ngày học x 12 bài + 8 bộ bài tập tuần + lab + quiz = hơn 650 bài tập và hơn 1000 câu trắc nghiệm. Chia nhỏ công việc.
- Dựng khung (DB, backend, frontend) trước, rồi sinh nội dung từng module, từng ngày; xong ngày nào chắc ngày đó (đã seed và xem được trên giao diện).
- Cập nhật `PROGRESS.md` liên tục (giai đoạn/ngày nào xong, còn dở, số bài đã có) để tiếp tục được khi bị gián đoạn.
- Không tóm tắt qua loa, không placeholder kiểu "sẽ bổ sung sau". Chất lượng đồng đều từ Day 1 đến Day 70.
- Nếu phải đánh đổi giữa số lượng và chất lượng, giữ chất lượng lời giải và báo cáo cho tôi, đừng âm thầm cắt bớt.

# KẾT QUẢ BÀN GIAO
1. Hệ thống chạy được trong `Study System/` (kèm lệnh chạy bằng Docker Compose và chạy dev).
2. `analysis/outline.md`, `analysis/roadmap.md`, `analysis/coverage-matrix.md`.
3. Migration + seed PostgreSQL, tài liệu schema (ERD Mermaid).
4. `ASSUMPTIONS.md`, `PROGRESS.md`, `README.md`.
5. Báo cáo cuối: tổng số ngày, số bài tập (và số bài có lời giải), số câu trắc nghiệm, số flashcard, các chỗ bổ sung ngoài tài liệu, các bài chưa kiểm chứng, và điểm tôi nên xem lại.

Bắt đầu ngay: liệt kê các thư mục `Lesson ...` và `NEW handouts + checklists`, rồi làm Giai đoạn 1.
