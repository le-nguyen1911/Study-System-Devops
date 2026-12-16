# Ghi chú phân tích: Lesson 9 — Jenkins, Build Tools & Nexus

## Nguồn tài liệu
- `Lesson 9.Jenkins/DevOps_Introduction_Gradle_Jenkins.pdf` (62 slides)
- Đối chiếu `NEW handouts + checklists`:
  - `04 - Build Tools Handout.pdf` (31 slides) & `04 - Build Tools Checklist.pdf` (6 trang)
  - `06 - Nexus Handout.pdf` (20 slides) & `06 - Nexus Checklist.pdf` (5 trang)
  - `08 - Jenkins Handout.pdf` (43 slides) & `08 -Jenkins Checklist.pdf` (9 trang)

## Cấu trúc & Chủ đề chính
1. **Build Tools & Package Managers (`04 - Build Tools Handout/Checklist`, `DevOps_Introduction_Gradle_Jenkins` slides 3–15)**:
   - Artifact là gì (JAR, WAR, ZIP, TAR); Build = compile + compress + package; Artifact Repository.
   - Java: **Maven** (`pom.xml`, `target/`, `mvn test`, `mvn install`, `mvn package`, Maven Central) & **Gradle** (`build.gradle`, `build/`, Gradle Wrapper `gradlew`, `gradle init`, tasks, `dependsOn`, plugins).
   - JavaScript: **npm / yarn** (`package.json`, `npm install/start/stop/test/publish`, `npm run build`), **webpack** (transpile, minify, bundle React/JSX).
   - Ngôn ngữ khác: Python (`pip`), C/C++ (`conan`), C# (`NuGet`), Go (`dep`), Ruby (`RubyGems`).
   - Automated Testing: Unit Tests, Integration Tests, Smoke/Sanity Tests (`build.dependsOn test`).
   - Build Tools + Docker: Docker Image như một artifact thống nhất thay thế JAR/WAR/ZIP riêng lẻ.
2. **Artifact Repository Manager với Sonatype Nexus (`06 - Nexus Handout/Checklist`)**:
   - Public vs Private Repository Manager; Nexus OSS/Pro.
   - Cài đặt & chạy Nexus trên Ubuntu Droplet (min 4GB RAM, 2 CPU, Java 8, user `nexus` riêng, `nexus.rc` `run_as_user="nexus"`, mở port `8081`).
   - Repository Types: **Hosted** (nội bộ), **Proxy** (trung gian tới repo ngoài), **Group** (gom nhiều repo).
   - Repository Formats: `maven2`, `nuget`, `docker`, `npm`, v.v.
   - Publish artifact từ Maven/Gradle lên Nexus; **Nexus REST API** (query repositories/components/assets qua `curl`/`wget`); **Blob Store**; **Component vs Asset**; **Cleanup Policies & Scheduled Tasks**.
3. **CI/CD với Jenkins (`08 - Jenkins Handout/Checklist`, `DevOps_Introduction_Gradle_Jenkins` slides 16–47)**:
   - Build Automation & CI/CD ("release early and often"); vai trò Jenkins Admin vs Jenkins User.
   - 2 cách cài đặt: Docker container (`jenkins/jenkins:lts`, mount volume `jenkins_home`, `initialAdminPassword`) hoặc trực tiếp trên OS (`yum install jenkins` trên CentOS).
   - Cài Build Tools trong Jenkins: qua Jenkins Plugins (Maven) hoặc cài trực tiếp trong container (`nodejs`/`npm`).
   - **Docker in Jenkins**: mount `/var/run/docker.sock` và binary `docker`, `chmod 666 /var/run/docker.sock`, cấu hình `insecure-registries` trong `/etc/docker/daemon.json` cho Nexus.
   - **3 loại Jenkins Job**: Freestyle, Pipeline (Pipeline as Code — `Jenkinsfile` Declarative vs Scripted), Multibranch Pipeline.
   - **Jenkinsfile Syntax**: `pipeline`, `agent`, `stages`, `stage`, `steps`, `post` (`always`/`success`/`failure`), `when` conditions, `environment` (`/env-vars.html`), `tools`, `parameters` (`string`, `choice`, `booleanParam`), external Groovy scripts, `input` (kèm `timeout`).
   - **Credentials** (System vs Global; Secret text, Username/password, Secret file, SSH key, Certificate).
   - **Jenkins Shared Library**: tách logic Groovy dùng chung sang Git repo riêng (`vars/`, `src/`), cấu hình global hoặc per-project.
   - **Triggers & Webhooks**: GitHub/GitLab Webhooks (`GitHub hook trigger for GITScm polling`), Manual, Scheduling (cron).
   - **Software Versioning**: Semantic Versioning (`Major.Minor.Patch-SNAPSHOT`), tự động tăng version bằng Maven `build-helper-maven-plugin` hoặc `npm`, commit lại lên Git và bỏ qua Jenkins commit để tránh vòng lặp trigger.
4. **Mở rộng trong `DevOps_Introduction_Gradle_Jenkins.pdf` (slides 48–62)**:
   - Giới thiệu CD deploy Docker container lên Production (`--restart always`), Orchestration với Kubernetes (`kubeadm`, `kubectl apply -f`, `kubernetes-cd` plugin), Monitoring với Prometheus + Grafana + Helm (`prom-client`, `/metrics`, Grafana dashboard 3131, Alerting).

## Độ khó & Điều kiện tiên quyết
- **Độ khó**: Khá → Nâng cao.
- **Tiên quyết**: Lesson 2, 3 (Linux), Lesson 6 (Docker), Lesson 7 (Git).
