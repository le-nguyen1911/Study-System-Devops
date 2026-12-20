# Bảng đối chiếu `Docker+for+Beginners-Mumshad+Mannambeth.pdf` (138 slides) & `diagrams.xml`

> Tài liệu đối chiếu nội bộ (không render trên giao diện web).

| Phạm vi slide | Chủ đề chính | Ngày học / Xử lý |
|---|---|---|
| 1–20 | Giới thiệu, Overview, Matrix from Hell, Container vs VM, Image vs Container, Editions | Ngày 27 (bỏ bìa/ngăn cách) |
| 21–49 | CLI (`run`, `ps`, `stop`, `rm`, `images`, `rmi`, `pull`, `exec`, `attach`, `tag`, `-it`, `-p`, `-v`, `inspect`, `logs`, `-e`) | Ngày 27 |
| 50–68 | `Dockerfile`, Layered Architecture, Build, `CMD` vs `ENTRYPOINT` | Ngày 29 |
| 69–90 | Networking (`bridge`/`host`/`none`/custom/DNS `127.0.0.11`), Storage/CoW/Volumes/Drivers, `docker-compose.yml` (`v1/v2/v3`) | Ngày 30 |
| 91–96 | Image naming, `docker login`, Private Registry, `registry:2` | Ngày 31 |
| 97–102 | Remote Engine (`-H`), Namespaces (5 loại), `cgroups` (`--cpus`, `--memory`) | Ngày 27 |
| 103–115 | Docker Toolbox / Desktop trên Windows & Mac (Windows Server 2016 / macOS 10.8–10.12) | Bỏ chi tiết cũ (chỉ tóm tắt ở Ngày 27) |
| 116–125 | Container Orchestration & **Docker Swarm** (`swarm init`, `swarm join`, `service create --replicas`) | Ngoài phạm vi trọng tâm K8s (chỉ ghi chú ngắn ở Ngày 31) |
| 126–138 | Giới thiệu **Kubernetes** (`kubectl`, Master/Worker, `etcd`) & kết thúc | Học sâu ở **M12 (Ngày 44–49)** |

- **18 diagram (`diagrams.zip` / `diagrams.xml`):** là các sơ đồ draw.io XML trùng chủ đề với slide minh họa của `Docker+for+Beginners` (flow, CLI, kernel, namespaces, Dockerfile, layers).
