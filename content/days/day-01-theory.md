## Bảng nguồn tài liệu cho Ngày 1

Ngày 1 tổng hợp kiến thức từ **4 file PDF** và **1 file ảnh sơ đồ** trong bộ tài liệu gốc (bỏ qua các trang bìa/trang trống/mục lục không chứa nội dung ở `Buoi 01_Lesson 1. DevOps Fundamentals_DevOps_Introduction.pdf` p.1–2; `DevOps roadmap.pdf` p.1, 10, 20; `01 - Intro to DevOps Handout.pdf` p.1; `Devops Online-Class_Minh_buoi02.pdf` p.1–2, 5, 28–29, 31–32, 36–37 chỉ chứa tiêu đề hoặc dẫn link ngoài):

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Tài liệu trùng lặp & Lý do chọn nguồn chính |
|---|---|---|---|
| **1. Định nghĩa DevOps & 4 điều KHÔNG PHẢI là** | `Lesson 1. DevOps Fundamentals/Buoi 01_Lesson 1. DevOps Fundamentals_DevOps_Introduction.pdf` | Slides 3–5 | `01 - Intro to DevOps Handout.pdf` (p.6) và `DevOps roadmap.pdf` (p.3) có nêu định nghĩa ngắn gọn; chọn `Buoi 01` làm nguồn chính vì trích định nghĩa chuẩn Wikipedia và liệt kê rõ 4 điều DevOps KHÔNG PHẢI là. |
| **2. Lịch sử hình thành DevOps (2007–2009)** | `Lesson 1. DevOps Fundamentals/Buoi 01_Lesson 1. DevOps Fundamentals_DevOps_Introduction.pdf` | Slides 6–9 | Chỉ có chi tiết trong `Buoi 01` (Agile2008, Flickr *10+ Deploy Per Day*, DevOpsDays Ghent). |
| **3. Vai trò IT truyền thống & Traditional Silos vs DevOps** | `Buoi 01` & `NEW handouts + checklists/01 - Intro to DevOps Handout.pdf` | `Buoi 01` Slides 10–23 & Handout p.2–5 | `DevOps roadmap.pdf` (p.4) có nhắc Silos ngắn gọn; chọn kết hợp `Buoi 01` (câu chuyện đoạn code, xung đột KPI, lợi ích) với `Handout` (bảng vai trò Dev/QA/Release/Ops và kiến thức/toolset khác biệt). |
| **4. Nguyên tắc, Lợi ích & Vòng lặp liên tục** | `Lesson 2. Do Lab Everything/Devops Online-Class_Minh_buoi02.pdf` | Slides 3–4, 6 | `Handout` (p.6) cũng vẽ vòng lặp 6 pha; dùng `buoi02` làm nguồn chính cho 4 nguyên tắc (Culture, Automation, Measurement, Sharing) và 6 lợi ích, kết hợp sơ đồ vòng đời liên tục. *(Ghi chú: file `buoi02` dù nằm trong thư mục `Lesson 2` nhưng nội dung hoàn toàn là DevOps Fundamentals.)* |
| **5. Mối quan hệ Agile – DevOps – SRE** | `Lesson 2. Do Lab Everything/Devops Online-Class_Minh_buoi02.pdf` | Slides 7–16, 35 | `Buoi 01` (p.6) chỉ giới thiệu ngắn Agile; chọn `buoi02` làm nguồn chính vì giải thích trực quan khoảng cách Customer–Dev vs Dev–Ops và phép so sánh `interface DevOps` vs `class SRE`. |
| **6. 8 Mẫu thực hành cốt lõi & Tổng quan công cụ** | `01 - Intro to DevOps Handout.pdf` & `Lesson 1. DevOps Fundamentals/DevOps roadmap.pdf` | Handout p.7–11 & Roadmap p.8, 11–19 | Chỉ giới thiệu **bức tranh tổng quan** trong Ngày 1; phần phân tích sâu Build Automation, CI, Continuous Delivery vs Deployment, IaC, CM, Orchestration, Microservices và cài đặt môi trường Lab được giữ đúng phạm vi cho **Ngày 2**. |
| **7. Vai trò, Kỹ năng, Cơ hội – Thách thức & Phỏng vấn** | `Lesson 1. DevOps Fundamentals/DevOps roadmap.pdf`, `DevOps RoadMap.jpg` & `buoi02` | Roadmap p.5–7, 9; ảnh `.jpg`; `buoi02` p.33–34, 38 | Kết hợp 3 nguồn không trùng lặp: `buoi02` (bảng vai trò & skillset), `DevOps roadmap.pdf` (cơ hội/thách thức & vòng phỏng vấn), `DevOps RoadMap.jpg` (lộ trình học Beginner → Advanced). |

> **Phạm vi Ngày 1:** Không lấn sang kiến thức kỹ thuật chi tiết của Ngày 2 (`Buoi 02_Lesson 1...Build_Automation.pdf`, `Buoi 03_...Introduction_Tools.pdf`, `0 - Tools Installation.pdf`, Hypervisor/VirtualBox).

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích được chính xác **DevOps là gì** (`Culture` + `Practices`) và liệt kê kèm giải thích **4 điều DevOps KHÔNG PHẢI là** (`Tools`, `Standard`, `Product`, `Job title`).
- Trình bày được **4 cột mốc lịch sử hình thành DevOps (2007–2009)** từ Agile2008 đến DevOpsDays đầu tiên tại Ghent, Bỉ.
- Phân tích được nguyên nhân gốc rễ của xung đột trong **Traditional Silos** (black box, xung đột KPI Speed vs Stability, thao tác thủ công) và cách DevOps hợp nhất mục tiêu, rút ngắn **Time-to-Market (TTM)**.
- Phân biệt được mối quan hệ giữa **Agile – DevOps – SRE** và **4 nguyên tắc nền tảng** (Culture, Automation, Measurement, Sharing).
- Nắm được **8 mẫu thực hành cốt lõi**, vai trò/kỹ năng, cơ hội – thách thức, quy trình phỏng vấn và bản đồ lộ trình nghề nghiệp **DevOps Engineer**.

---

## 1. DevOps là gì? (Định nghĩa gốc & 4 điều DevOps KHÔNG PHẢI là)

Theo `Buoi 01_Lesson 1. DevOps Fundamentals_DevOps_Introduction.pdf` (Slides 3–5):

`DevOps = Dev (Development) + Ops (Operations)`

### 1.1. Định nghĩa chuẩn trong tài liệu gốc
Tài liệu trích dẫn định nghĩa từ Wikipedia như điểm khởi đầu:

> *"DevOps is a software engineering culture and practice that aims at unifying software development (Dev) and software operation (Ops)… DevOps aims at shorter development cycles, increased development frequency, more dependable releases, in close alignment with business objectives."*
>
> *(Tạm dịch: DevOps là một văn hóa kỹ nghệ phần mềm và tập hợp các thực hành nhằm thống nhất phát triển phần mềm (Dev) và vận hành hệ thống (Ops)… hướng tới chu kỳ phát triển ngắn hơn, tần suất phát hành cao hơn, các bản phát hành đáng tin cậy hơn và gắn chặt với mục tiêu kinh doanh.)*

Ở góc độ thực tiễn, `01 - Intro to DevOps Handout.pdf` (p.6) bổ sung 2 cách nhìn:
- **Định nghĩa đơn giản nhất:** Giao điểm (intersection) giữa Development và Operations — ngôn ngữ chung để hai đội giao tiếp.
- **Định nghĩa tốt hơn:** Làm cho quy trình **continuous delivery** (phân phối liên tục) diễn ra **nhanh** và **ít lỗi nhất**.

### 1.2. DevOps LÀ gì vs KHÔNG PHẢI là gì

| DevOps LÀ (`Buoi 01` Slide 4) | DevOps KHÔNG PHẢI LÀ (`Buoi 01` Slide 5) | Giải thích thực tế |
|---|---|---|
| **Văn hóa (Culture)** hợp tác giữa người làm Dev và người làm Ops | **KHÔNG phải Tools (Công cụ)** | Công cụ rất thiết yếu để thành công, nhưng mua tool không đồng nghĩa đã có DevOps. |
| **Tập hợp các Thực hành (Practices)** sinh ra từ văn hóa hợp tác đó | **KHÔNG phải một Chuẩn (Standard)** | Không có một bộ quy tắc cứng nhắc duy nhất cho mọi công ty; mỗi tổ chức triển khai theo cách phù hợp. |
| **Phong trào từ thực tiễn (Grassroots movement)** — do người làm kỹ thuật tạo ra cho người làm kỹ thuật | **KHÔNG phải một Sản phẩm (Product)** | Không thể mua "phần mềm DevOps" đóng hộp về cài đặt là xong. |
| Mục tiêu chung: cùng ưu tiên **Speed + Stability** | **KHÔNG chỉ là một Chức danh (Job title)** | Dù thực tế có vị trí *DevOps Engineer* (`Handout` p.8), bản chất DevOps vẫn là trách nhiệm chung của cả đội. |

---

## 2. Lịch sử hình thành DevOps (2007–2009)

Theo `Buoi 01_Lesson 1. DevOps Fundamentals_DevOps_Introduction.pdf` (Slides 6–9), DevOps phát triển trực tiếp từ phong trào **Agile software development** (phát triển phần mềm theo chu kỳ nhỏ, thường xuyên để phản hồi nhanh nhu cầu kinh doanh):

```mermaid
flowchart LR
  M1["2007<br/>Patrick Debois<br/>nhận ra hố sâu Dev–Ops"] --> M2["2008<br/>Agile2008 (Toronto)<br/>Debois & Andrew Shafer"]
  M2 --> M3["24/06/2009<br/>Velocity Conference<br/>Flickr: 10+ Deploy Per Day"]
  M3 --> M4["30–31/10/2009<br/>DevOpsDays đầu tiên<br/>Ghent, Bỉ (#devops)"]
  M4 --> M5["Ngày nay<br/>Trở thành xu hướng chính<br/>của ngành IT"]
```

| Mốc thời gian | Sự kiện chính trong tài liệu gốc | Ý nghĩa |
|---|---|---|
| **2007** | Agile phổ biến nhưng làm lộ rõ khoảng cách ngày càng lớn giữa Dev và Ops. **Patrick Debois** (kỹ sư có kinh nghiệm cả Dev lẫn Ops) cảm thấy bức xúc khi làm kiểm thử vì sự chia cắt này. | Hình thành vấn đề thực tế cần giải quyết. |
| **2008** | **Patrick Debois** và **Andrew Shafer** gặp nhau tại hội nghị **Agile2008** (Toronto, Canada), bắt đầu thảo luận và tìm người cùng quan tâm đến việc thu hẹp khoảng cách Dev–Ops. | Khởi phát cộng đồng thảo luận đầu tiên. |
| **24/06/2009** | **John Allspaw** và **Paul Hammond** thuyết trình tại **Velocity Conference**: *"10+ Deploy Per Day: Dev and Ops Cooperation at Flickr"*. Patrick xem qua livestream; cộng đồng thảo luận sôi nổi trên Twitter. | Chứng minh Dev & Ops hợp tác có thể deploy >10 lần/ngày. |
| **30–31/10/2009** | Patrick Debois tổ chức hội nghị **DevOpsDays** đầu tiên tại **Ghent, Bỉ** cho cả kỹ sư Dev và Ops. Cuộc trò chuyện tiếp tục lan tỏa qua hashtag **`#devops`**. | Đánh dấu sự ra đời chính thức của tên gọi **DevOps**. |
| **Sau 2009 → Nay** | Không còn là phong trào nhỏ lẻ; DevOps trở thành **mainstream**, sản sinh hệ sinh thái công cụ khổng lồ và thay đổi hoàn toàn ngành IT. | Nền tảng vận hành phần mềm hiện đại. |

---

## 3. Vai trò IT truyền thống & Traditional Silos vs DevOps

### 3.1. Các vai trò IT trong quy trình phát triển & phát hành truyền thống
Theo `01 - Intro to DevOps Handout.pdf` (p.2 & p.4):

| Vai trò | Nhiệm vụ chính | Kiến thức & Bộ công cụ đặc trưng |
|---|---|---|
| **Development (Dev)** | Viết code bằng Java, Python, JavaScript…; thêm tính năng mới & sửa lỗi (`bugfixes`). | Ngôn ngữ lập trình, test frameworks, databases, version control. |
| **Software Testing (QA)** | Kiểm thử tính năng mới và kiểm thử hồi quy tính năng cũ (thủ công & tự động). | Tester chuyên trách hoặc do chính Dev thực hiện. |
| **Release & Operations (Ops)** | Build ứng dụng, triển khai lên server, nâng cấp phần mềm và vận hành ở production. | Hệ điều hành (đa phần Linux), command-line, scripting, công cụ giám sát (monitoring). |

### 3.2. Mô hình Traditional Silos — "Bức tường" & "Hộp đen"

![Mô hình Traditional Silos với các bức tường ngăn cách giữa Developers, QA Team và Operations](/images/days/day-01/traditional-silos-walls.webp)

Theo `Buoi 01` (Slides 14–17) và `01 - Intro to DevOps Handout.pdf` (p.3, p.5):
1. Dev viết code rồi **"ném qua tường" (throw it over the wall)** cho QA.
2. Code bật qua bật lại giữa Dev và QA khi QA phát hiện lỗi và Dev sửa.
3. QA/Dev tiếp tục **"ném code qua tường"** cho Operations.
4. Khi production gặp sự cố, Ops ném trả lại cho Dev. Mỗi nhóm là một **"black box" (hộp đen)** với nhóm còn lại:
   - *"Our systems are fine; it's my code!"* *(Hệ thống chúng tôi ổn!)*
   - *"But the code works on my machine!"* *(Nhưng code chạy ngon trên máy tôi mà!)*

**3 nguyên nhân gốc rễ khiến mô hình truyền thống thất bại (`Handout` p.5 & `Buoi 01` p.16–17):**
- **Thiếu giao tiếp & Hợp tác (Miscommunication & Silos):** Triển khai đòi hỏi chuẩn bị cấu hình và môi trường, nhưng hai phòng ban hoạt động tách biệt nên mất niềm tin và đổ lỗi lẫn nhau (*finger pointing*).
- **Xung đột lợi ích / Xung đột KPI (Conflict of Interest):**
  - **Dev** được đo bằng **ra tính năng mới nhanh** (đồng nghĩa phải thay đổi thường xuyên).
  - **Ops** được đo bằng **uptime & giữ hệ thống ổn định** (mà thay đổi lại dễ gây mất ổn định).
  - Hệ quả: Ops xem Dev là người *phá hỏng sự ổn định*; Dev xem Ops là *rào cản* cản đường đưa code ra production.
- **Công việc & checklist thủ công (Manual Work & Checklists):** Kiểm tra thủ công xem thay đổi có ảnh hưởng bảo mật/ổn định không, deploy thủ công, cấu hình môi trường thủ công → **làm chậm toàn bộ quy trình phát hành**.

### 3.3. Mô hình DevOps — Câu chuyện của một đoạn code mới

![Mô hình DevOps kết nối Developers, QA và Operations trong một quy trình Build, Integrate, Test, Deploy liền mạch](/images/days/day-01/devops-collaboration-flow.webp)

Theo `Buoi 01` (Slides 12–13, 18–23):
1. Devs viết code.
2. Khi commit code, hệ thống **tự động build, tích hợp (integrate) và kiểm thử (test)**.
3. QA có thể kiểm tra bản dựng gần như **tức thì**.
4. Khi sẵn sàng, kích hoạt **triển khai tự động (automated deployment)** lên production.
5. Nếu bản deploy mới gây lỗi trên production:
   - **Automated monitoring** cảnh báo đội ngũ ngay lập tức.
   - Đội ngũ **rollback** về phiên bản ổn định trước đó, khắc phục sự cố cực nhanh — đôi khi **trước cả khi người dùng kịp nhận ra** (little or no downtime).

**3 mục tiêu chung của Dev và Ops trong văn hóa DevOps (`Buoi 01` Slide 12):**
- **Fast time-to-market (TTM):** Đưa tính năng ra thị trường nhanh.
- **Few production failures:** Ít lỗi phát sinh trên môi trường production.
- **Immediate recovery from failures:** Khôi phục tức thì khi có sự cố.

| Khía cạnh | Traditional Silos | DevOps Culture |
|---|---|---|
| **Mục tiêu Dev vs Ops** | Đối lập: Speed vs Stability | Hợp nhất: **Dev quan tâm cả Stability, Ops quan tâm cả Speed** |
| **Cách phối hợp** | "Ném code qua tường", black box | Cùng một đội; ranh giới vai trò có thể giao thoa |
| **Build / Test / Deploy** | Thủ công, không nhất quán | **Tự động hóa → Nhất quán**, nhanh và thường xuyên hơn |
| **Khi có sự cố** | Đổ lỗi, chậm tìm nguyên nhân | Monitoring báo ngay → **Rollback nhanh** |
| **Kết quả nhân sự & khách hàng** | Mệt mỏi vì chữa cháy, phát hành chậm | **Happier teams** (nhiều thời gian đổi mới hơn) & **Happier customers** (tính năng nhanh mà vẫn ổn định) |

---

## 4. Nguyên tắc, Lợi ích & Vòng đời liên tục của DevOps

Theo `Devops Online-Class_Minh_buoi02.pdf` (Slides 3–4, 6) và `01 - Intro to DevOps Handout.pdf` (p.6):

### 4.1. 4 Nguyên tắc nền tảng của DevOps (`buoi02` Slide 3)
1. **Culture (Văn hóa):** Thể hiện qua giao tiếp giữa con người, quy trình kỹ thuật và công cụ.
2. **Automation (Tự động hóa):** Tự động hóa các quy trình lặp đi lặp lại để giảm lỗi và tăng tốc.
3. **Measurement (Đo lường):** Đo lường các chỉ số KPI để biết hiệu quả thực tế.
4. **Sharing (Chia sẻ):** Chia sẻ phản hồi (feedback), kinh nghiệm tốt nhất (best practices) và kiến thức.

> **Bổ sung (ngoài tài liệu gốc):** Trong thực tế, 4 nguyên tắc trên thường được gọi tắt bằng mô hình **CAMS** (**C**ulture, **A**utomation, **M**easurement, **S**haring) — khớp đúng 4 yếu tố có trong slide gốc.

### 4.2. 6 Lợi ích chính của DevOps (`buoi02` Slide 4)
1. **Speed** (Tốc độ phát triển & thích ứng)
2. **Rapid Delivery** (Phát hành thường xuyên, nhanh chóng)
3. **Reliability** (Độ tin cậy cao)
4. **Security** (Bảo mật tích hợp sớm)
5. **Improved Collaboration** (Cải thiện hợp tác giữa các đội)
6. **Scale** (Khả năng mở rộng hạ tầng & quy trình)

### 4.3. Vòng đời liên tục (Continuous Process)

![Vòng lặp liên tục của DevOps gồm 8 pha: Plan, Code, Build, Test, Package, Release, Operate, Monitor](/images/days/day-01/devops-lifecycle-wheel.webp)

Tài liệu `buoi02` (Slide 6) nhấn mạnh *"It's all about a continuous process"* với vòng lặp 8 pha:
**PLAN → CODE → BUILD → TEST → PACKAGE → RELEASE → OPERATE → MONITOR** → (phản hồi quay lại **PLAN**).

Trong `01 - Intro to DevOps Handout.pdf` (p.6), vòng lặp này cũng được rút gọn thành 6 bước:
`Idea → Implement → Test → Build → Deploy → Observe`.

---

## 5. Mối quan hệ Agile – DevOps – SRE

Theo `Devops Online-Class_Minh_buoi02.pdf` (Slides 7–16, 35):

### 5.1. Agile vs DevOps — Giải quyết 2 khoảng trống khác nhau

| Khoảng trống giao tiếp | Giải pháp |
|---|---|
| **Customer + Software Requirement ↔ Developer + Tester** | **Agile** thu hẹp khoảng cách giữa Khách hàng và Đội phát triển. |
| **Developer + Tester ↔ Operations + IT Infrastructure** | **DevOps** thu hẹp khoảng cách giữa Đội phát triển và Vận hành. |

![Agile thu hẹp khoảng cách giao tiếp giữa Khách hàng và Lập trình viên](/images/days/day-01/agile-gap.webp)

![DevOps thu hẹp khoảng cách giao tiếp giữa Lập trình viên và Vận hành hạ tầng](/images/days/day-01/devops-gap.webp)

Các phương pháp Agile được liệt kê trong `buoi02` (Slide 16):
- **Scrum**, **Kanban**, **Lean**, **Extreme Programming** *(trong slide gốc ghi "Extreme Programing")*, **Bimodal Development**, **Hybrid**.

### 5.2. DevOps vs SRE (Site Reliability Engineering)
Slide 35 của `buoi02` đưa ra câu ví von rất nổi tiếng để phân biệt hai khái niệm:

> *"If you think of DevOps like an `interface` in a programming language, `class SRE implements DevOps`."*
>
> *(Tạm dịch: Nếu xem DevOps giống như một `interface` trong lập trình, thì `class SRE implements DevOps` — tức SRE là một cách triển khai cụ thể các nguyên tắc DevOps.)*

```mermaid
flowchart TB
  I["interface DevOps<br/>(Văn hóa & Nguyên tắc chung)"]
  C["class SRE implements DevOps<br/>(Cách hiện thực hóa cụ thể)"]
  I --> C
```

---

## 6. 8 Mẫu thực hành cốt lõi & Tổng quan công cụ DevOps

Theo `01 - Intro to DevOps Handout.pdf` (p.7, p.10) và `DevOps roadmap.pdf` (p.8, p.11), khi nhiều công ty triển khai DevOps theo các cách khác nhau, dần dần hình thành **8 mẫu thực hành phổ biến (common patterns)** với các nhóm công cụ đại diện:

| STT | Mẫu thực hành cốt lõi | Công cụ tiêu biểu trong tài liệu | Học sâu ở |
|---|---|---|---|
| 1 | **Planning & Collaboration** | Agile, Scrum, Git wiki, Git issue, Confluence, Markdown | Ngày 1 (tổng quan) |
| 2 | **Source Code Management** | **Git**, GitLab (`Handout` p.10); GitHub, Bitbucket (`DevOps RoadMap.jpg`) | Module M04 |
| 3 | **Package Management** | *(Handout p.7/p.10 chỉ ghi nhóm "Package Management" gắn gần `Docker`, chưa liệt kê công cụ riêng bằng chữ — **CẦN KIỂM TRA**)* | Module M09 |
| 4 | **Continuous Integration / Delivery (CI/CD)** | **Jenkins**, GitLab | Ngày 2 (khái niệm) → M10 |
| 5 | **Infrastructure as Code (IaC)** | **Terraform** (provisioning), **Ansible** (configuration management), Puppet, Chef | Ngày 2 → M05, M13 |
| 6 | **Container & Orchestration** | **Docker**, **Kubernetes** (K8s) | Ngày 2 → M08, M12 |
| 7 | **Cloud Infrastructure** | **AWS**, Azure, Google Cloud (GCP) | Module M11 |
| 8 | **Continuous Monitoring & Logging** | **Prometheus**, Grafana, Zabbix, ELK | Module M14 |

> **Lưu ý phạm vi:** Theo `01 - Intro to DevOps Handout.pdf` (p.10), trung tâm của quy trình DevOps tự động hóa là **CI/CD Pipeline** (`Commit Code → Build → Test → Push → Deploy`). Ngày hôm nay chỉ dừng ở **bức tranh tổng quan**; định nghĩa chi tiết của Build Automation, CI, Continuous Delivery vs Continuous Deployment, IaC, CM, Orchestration, Microservices và cài đặt bộ công cụ Lab sẽ học ở **Ngày 2**.

---

## 7. Vai trò, Kỹ năng, Cơ hội – Thách thức & Phỏng vấn DevOps Engineer

Theo `01 - Intro to DevOps Handout.pdf` (p.8–9), `DevOps roadmap.pdf` (p.5–9), `Devops Online-Class_Minh_buoi02.pdf` (p.33–34, 38) và `DevOps RoadMap.jpg`:

### 7.1. Sự ra đời của vai trò "DevOps Engineer"
Tài liệu `Handout` (p.8) chỉ ra 3 mô hình tổ chức thường gặp:
- **Developers doing DevOps** (Dev kiêm nhiệm vận hành)
- **Operations doing DevOps** (Ops kiêm nhiệm tự động hóa & phát triển)
- **Doing only DevOps — DevOps Engineer** (Vai trò chuyên trách xây dựng quy trình phát hành tự động hóa liền mạch)

![Tổng quan vai trò, kinh nghiệm, kỹ năng và phẩm chất cá nhân của một DevOps Engineer](/images/days/day-01/devops-engineer-role.webp)

### 7.2. Công việc hàng ngày & Bộ kỹ năng cần thiết
Theo `DevOps roadmap.pdf` (p.5–6):
- **Công việc hàng ngày:**
  - **Documentation:** `git wiki`, `git issue`, `markdown`, `confluence`, `quip`…
  - **System analysis** (phân tích hệ thống)
  - **Development** (lập trình/scripting tự động hóa)
  - **Project planning** (lập kế hoạch dự án)
  - **Testing** (kiểm thử)
  - **Deployment** (triển khai)
  - **Monitoring** (giám sát)
  - **Maintenance & troubleshooting** (bảo trì & xử lý sự cố)
- **6 nhóm kỹ năng cốt lõi:** Communication, Problem-solving & troubleshooting, Software development, Agile experience, IT best practices, System administration (cộng thêm kiến thức database theo `buoi02` p.34).

### 7.3. Cơ hội & Thách thức nghề nghiệp (`DevOps roadmap.pdf` p.7)

| Cơ hội | Thách thức |
|---|---|
| Công việc thú vị | Mạo hiểm (liên quan trực tiếp hệ thống production) |
| Thu nhập cao, nhiều cơ hội thăng tiến | Áp lực lớn |
| Làm việc với nhiều người giỏi | Dễ bị tụt hậu nếu ngừng cập nhật |
| Học thứ mới mỗi ngày, được coi trọng | Cạnh tranh cao |

### 7.4. Quy trình phỏng vấn DevOps (`DevOps roadmap.pdf` p.9)
Một quy trình phỏng vấn thường gồm 6 phần:
1. **Coding challenge** (bài kiểm tra lập trình/scripting)
2. **Homework** (bài tập thực hành về nhà)
3. **Technical design** (thiết kế kiến trúc/hệ thống)
4. **Q/A** (hỏi đáp chuyên môn)
5. **English skill** (kỹ năng tiếng Anh)
6. **Salary negotiation** (đàm phán lương)

### 7.5. Bản đồ lộ trình học DevOps (`DevOps RoadMap.jpg`)

![Bản đồ lộ trình học DevOps từ Beginner đến Intermediate và Advanced](/images/days/day-01/devops-roadmap.webp)

Tài liệu `buoi02` (Slide 38) tóm gọn **Keys for take-aways** khi bắt đầu theo đuổi nghề DevOps:
1. Học một ngôn ngữ lập trình (`Python`, `Java`, …)
2. Hiểu các khái niệm Hệ điều hành (OS — đặc biệt Linux)
3. Học quản trị server (server management)
4. Networking & Security
5. Học Infrastructure as Code (`Terraform`, `Ansible`)
6. Học CI/CD tools (`Jenkins`, `GitLab`)
7. Cách giám sát phần mềm và hạ tầng (`Prometheus`, `Grafana`, `ELK`)
8. Học một Cloud Provider (`AWS`, `Azure`, `GCP`)

---

## 8. Lỗi nhận thức thường gặp (Troubleshooting tư duy)

| Hiểu lầm phổ biến | Thực tế đúng theo tài liệu gốc |
|---|---|
| *"Mua Jenkins + Docker là công ty đã làm DevOps"* | Công cụ chỉ hỗ trợ (`Buoi 01` p.5); thiếu văn hóa hợp tác và quy trình tự động thì vẫn là Silos dùng tool mới. |
| *"DevOps nghĩa là Dev tự làm hết việc của Ops"* | Cốt lõi là **chia sẻ mục tiêu chung** (Speed + Stability); có thể tổ chức 3 kiểu (Dev doing DevOps, Ops doing DevOps, hoặc DevOps Engineer chuyên trách). |
| *"DevOps là một phiên bản nâng cấp của Sysadmin hoặc chỉ là CI/CD"* | Slide 3 của `DevOps roadmap.pdf` nêu đây là các câu hỏi dễ nhầm lẫn — DevOps rộng hơn: gồm cả văn hóa, lập trình, phân tích hệ thống, giám sát và phối hợp liên phòng ban. |
| *"Deploy càng nhiều càng dễ sập hệ thống"* | Trong mô hình DevOps (thay đổi nhỏ + test tự động + monitoring + rollback tức thì), rủi ro thấp hơn nhiều so với dồn nhiều tuần mới phát hành một lần. |

---

## 9. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `Buoi 01_Lesson 1. DevOps Fundamentals_DevOps_Introduction.pdf` Slide 2 (Agenda) chỉ trích được các dấu bullet rỗng (text có thể nằm trong ảnh hoặc hiệu ứng xuất PDF); không tự suy đoán nội dung slide này.
  - `Devops Online-Class_Minh_buoi02.pdf` Slide 31 và Slide 37 dẫn link ngoài (*"See here for a bigger picture"*), text chỉ trích được dòng tiêu đề; đã dùng sơ đồ `DevOps RoadMap.jpg` gốc thay thế.
  - `DevOps roadmap.pdf` Slide 12–19 chứa các logo/ảnh minh họa công cụ không kèm chữ chi tiết; đã tóm tắt danh sách công cụ theo Slide 11 của chính PDF này.
- **Bổ sung (ngoài tài liệu gốc):**
  - Cách gọi tắt **CAMS** ở mục 4.1 (tài liệu gốc nêu đủ 4 ý Culture, Automation, Measurement, Sharing nhưng không ghi chữ viết tắt CAMS).
  - Các ví dụ lệnh mô phỏng DORA metrics và Blameless Postmortem ở phần Walkthrough (đã đánh dấu *Bổ sung (ngoài tài liệu gốc)* trong `day-01.json`).

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

### Điểm cần nhớ
1. **DevOps = Culture + Practices**, hướng tới thống nhất Dev và Ops; **KHÔNG phải** Tools, Standard, Product hay chỉ là Job title.
2. **Lịch sử 2007–2009:** Patrick Debois (2007) → Agile2008 Toronto với Andrew Shafer (2008) → Flickr *10+ Deploy Per Day* (24/06/2009) → DevOpsDays Ghent, Bỉ & `#devops` (30–31/10/2009).
3. **Traditional Silos** thất bại vì black box, đổ lỗi, xung đột KPI (Speed vs Stability) và thao tác thủ công. **DevOps** hợp nhất mục tiêu: Fast TTM, ít lỗi production, khôi phục tức thì.
4. **4 nguyên tắc nền tảng:** Culture, Automation, Measurement, Sharing; vòng đời liên tục **Plan → Code → Build → Test → Package → Release → Operate → Monitor**.
5. **Agile** kết nối Customer ↔ Dev; **DevOps** kết nối Dev ↔ Ops; **SRE** là một cách hiện thực hóa (`implements`) DevOps.

### Checklist tự kiểm tra cuối buổi
- [ ] Giải thích được DevOps là gì trong 1 phút mà không chỉ liệt kê tên công cụ.
- [ ] Nêu đủ **4 điều DevOps KHÔNG PHẢI là** và ý nghĩa từng điều.
- [ ] Kể đúng **4 mốc lịch sử 2007–2009** (đúng người, sự kiện, địa điểm).
- [ ] Phân tích được vì sao KPI của Dev và Ops xung đột trong Traditional Silos.
- [ ] Phân biệt được phạm vi của **Agile**, **DevOps** và **SRE**.
- [ ] Kể được **8 mẫu thực hành cốt lõi** và hình dung được lộ trình học 70 ngày sắp tới.
