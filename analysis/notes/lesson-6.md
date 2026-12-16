# Ghi chú phân tích: Lesson 6 — Docker & Containerization

## Nguồn tài liệu
- `Lesson 6. Docker/Docker+for+Beginners-Mumshad+Mannambeth.pdf` (138 slides, KodeKloud)
- `Lesson 6. Docker/diagrams/01..19/diagrams.xml` & `diagrams.zip` (18 sơ đồ draw.io minh họa Docker architecture, kernel, namespaces, cgroups, container-to-image, stack)
- `Lesson 6. Docker/diagram.docx` (file diagram phụ)
- Đối chiếu `NEW handouts + checklists`:
  - `07 - Docker Handout.pdf` (33 slides, TechWorld with Nana)
  - `07 -Docker Checklist.pdf` (9 trang, TechWorld with Nana)

## Cấu trúc & Chủ đề chính
1. **Tổng quan & Khái niệm Container (`Mumshad` slides 1–19, `07 - Docker Handout` slides 1–14)**:
   - Vấn đề "Matrix from Hell": tương thích thư viện, dependency conflicts, khác biệt môi trường Dev/Test/Prod.
   - Container vs Image (Image = package/template read-only nhiều layer; Container = instance đang chạy với layer Read-Write).
   - Container vs Virtual Machine: Container chia sẻ OS Kernel của host (nhẹ MB, boot nhanh giây); VM có cả Guest OS + Hypervisor (nặng GB, boot phút).
   - Kiến trúc Docker: Docker CLI, Docker Daemon (REST API), Container Runtime, Docker Registry (DockerHub công khai, AWS ECR/Nexus riêng tư).
2. **Các lệnh Docker cơ bản & Debug (`Mumshad` slides 20–49, `07 - Docker Handout` slides 15–18)**:
   - Lifecycle: `docker pull`, `docker run` (`-d`, `-it`, `-p host:container`, `-v`, `-e`, `--name`), `docker ps` (`-a`), `docker start`, `docker stop`, `docker rm`, `docker images`, `docker rmi`, `docker attach`.
   - Debug & Kiểm tra: `docker exec -it <container> ...`, `docker logs`, `docker inspect`.
   - Biến môi trường (`-e APP_COLOR=blue`).
3. **Tạo Docker Image & Dockerfile (`Mumshad` slides 50–68, `07 - Docker Handout` slides 21–23, 31–32)**:
   - `FROM`, `RUN`, `COPY`, `ENTRYPOINT`, `CMD`, `docker build -t ... .`, `docker push`.
   - Kiến trúc phân lớp (Layered Architecture) & Build Cache.
   - **`CMD` vs `ENTRYPOINT`**: `CMD` định nghĩa lệnh/tham số mặc định có thể bị ghi đè qua `docker run <img > <cmd>`; `ENTRYPOINT` cố định executable, kết hợp `ENTRYPOINT ["sleep"]` + `CMD ["5"]`, ghi đè bằng `--entrypoint`.
   - Best Practices (`07 - Docker Handout` & `Checklist`): official/trusted base image, pin version, minimal image (`alpine`), tối ưu cache layer, `.dockerignore`, multi-stage builds, least-privileged user, scan lỗ hổng, không leak secret, `hadolint`.
4. **Networking trong Docker (`Mumshad` slides 69–74, `07 - Docker Checklist`)**:
   - 3 mạng mặc định: `bridge` (`docker0` `172.17.0.x`), `none`, `host`.
   - User-defined network: `docker network create --driver bridge --subnet ...`, `docker network ls`, `docker inspect`.
   - Embedded DNS (`127.0.0.11`): các container trong cùng user-defined network giao tiếp bằng tên container/service.
5. **Storage & Volumes (`Mumshad` slides 75–82, `07 - Docker Handout` slides 27–30)**:
   - `/var/lib/docker/{aufs,containers,image,volumes}`, Copy-on-Write (CoW), Storage Drivers (AUFS, ZFS, BTRFS, Device Mapper, Overlay, Overlay2).
   - 3 loại Volume: Host/Bind Mount (`-v /host:/container` hoặc `--mount type=bind,...`), Anonymous Volume (`-v /container/path`), Named Volume (`docker volume create`, `-v name:/container/path` — khuyến nghị cho production).
6. **Docker Compose (`Mumshad` slides 83–90, `07 - Docker Handout` slides 19–20)**:
   - Quản lý multi-container app bằng `docker-compose.yml` (`services:`, `image:`, `build:`, `ports:`, `links:`, `depends_on:`, `networks:`, `volumes:`), `docker-compose up`.
   - Ví dụ Voting App (Python vote, Redis, .NET worker, PostgreSQL db, Node.js result) và MongoDB + Mongo Express + Node.js (`07 - Docker Checklist`).
7. **Docker Registry & Tích hợp Nexus / ECR (`Mumshad` slides 91–96, `07 - Docker Handout` slides 24–26, `07 -Docker Checklist`)**:
   - Định dạng `registryDomain/imageName:tag`, `docker login`, `docker tag`, `docker push`.
   - Triển khai Private Registry cục bộ (`registry:2` port 5000).
   - **Docker & Nexus** (`07 -Docker Checklist`): chạy `sonatype/nexus3` bằng Docker container + volume, tạo Docker Repository trên Nexus, connector port `8083`, Docker Bearer Token Realm, `insecure-registries`, push/pull từ Nexus; và push/pull AWS ECR.
8. **Docker Engine & Kiến trúc nhân Linux (`Mumshad` slides 97–114)**:
   - Remote Docker Engine (`docker -H=ip:2375`).
   - **Namespaces** (PID, Network, IPC, Mount, UTS) và **cgroups** (`--cpus`, `--memory`).
   - Docker trên Windows/Mac (Docker Toolbox vs Docker Desktop; Windows containers: Windows Server vs Hyper-V isolation).
9. **Giới thiệu Container Orchestration (`Mumshad` slides 115–134)**:
   - Docker Swarm (`docker swarm init`, `docker swarm join --token`, `docker service create --replicas=...`) và tổng quan so sánh Kubernetes (`kubectl`, Master/Worker nodes, `kube-apiserver`, `etcd`, `kubelet`, `CRI-O`). *(Lưu ý: K8s chi tiết nằm trong `NEW handouts 10-11` — sẽ xử lý theo phạm vi ở `ASSUMPTIONS.md`).*

## Độ khó & Điều kiện tiên quyết
- **Độ khó**: Trung bình → Khá.
- **Tiên quyết**: Lesson 2, 3 (Linux CLI, Processes, Networking, Storage).
