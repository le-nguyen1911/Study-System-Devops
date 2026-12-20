## Bảng nguồn tài liệu cho Ngày 11

Ngày 11 tổng hợp kiến thức từ **2 bộ slide Vagrant** và **2 file `Vagrantfile` mẫu** (chỉ dùng bản `Lesson 2.../VmSetup/`, bỏ qua bản sao trùng 100% ở `Lesson 3/03.VmSetup/`):

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / Slide | Tài liệu trùng lặp & Lý do chọn nguồn chính |
|---|---|---|---|
| **1. Vì sao cần Vagrant, Kiến trúc & Cài đặt** | `Lesson 2. Do Lab Everything/VmSetup/Vagrant.pdf` | Slides 3–9 | Bản `Lesson 3/03.VmSetup/Vagrant.pdf` trùng 100%, bỏ qua. Giải thích vấn đề quản lý VM thủ công, tiền điều kiện VT/Hypervisor/CLI và luồng tạo VM. |
| **2. Setup, Plugins, Boxes, `Vagrantfile`, Synced Folders & Networking** | `Lesson 4. Vagrant/Vagrant.pdf` | Slides 4–27, 31–34 | PDF dạng ảnh (47 slide); đã đọc tiêu đề và trích minh họa `vagrant-synced-folder.webp` (Slide 20). |
| **3. `Vagrantfile` thực tế (Windows/Mac Intel & Mac M1/M2)** | `Lesson 5. Ansible/code/2.SyncDirectories.zip` | `Vagrantfile` | Giữ nguyên 100% box, IP, RAM/CPU, provider từ file zip gốc (không tự sửa box/version). |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Giải thích được vấn đề quản lý VM thủ công và cách **Vagrant** tự động hóa vòng đời máy ảo thông qua **Vagrant Box** và **`Vagrantfile`**.
- Nắm tiền điều kiện cài đặt Vagrant (`VT` trong BIOS, Hypervisor như VirtualBox/VMware, CLI).
- Hiểu cấu hình **`Vagrantfile`** gốc cho `box`, `network` (`forwarded_port`, `private_network`, `public_network`), `synced_folder` và `provider` (RAM/CPU).

---

## 1. Tại sao cần Vagrant & Kiến trúc tổng quan

Theo `Lesson 2. Do Lab Everything/VmSetup/Vagrant.pdf` (Slides 3–9):

| Vấn đề quản lý VM thủ công (Slide 4) | Giải pháp với Vagrant (Slides 5–6) |
|---|---|
| Phải cài đặt OS thủ công | **Không cần cài OS tay** — dùng image sẵn (*vagrant boxes*) |
| Tốn thời gian, thiết lập thủ công | Quản lý máy ảo bằng 1 file cấu hình (**`Vagrantfile`**) |
| Khó tái tạo & viết tài liệu cho Multi-VM | Box có sẵn trên Vagrant Cloud; thay đổi VM tự động qua `Vagrantfile` |

```mermaid
flowchart LR
  CLI["CLI (Git Bash / Terminal)"] --> V["Vagrant Tool + Vagrantfile"]
  V --> Box["Vagrant Box<br/>(app.vagrantup.com/boxes/search)"]
  V --> Hyp["Hypervisor<br/>(VirtualBox / VMware)"]
  Hyp --> VM["Guest VM<br/>(vagrant ssh)"]
```

**Tiền điều kiện cài đặt Vagrant (Slide 8):**
1. Bật **VT (Virtualization Technology)** trong BIOS.
2. Cài **Vagrant tool**.
3. Cài **Hypervisor** (ví dụ: Oracle VirtualBox).
4. **CLI** (Git Bash, Cygwin, Command Prompt…).

**Quy trình cơ bản dựng VM với Vagrant (Slide 9):**
1. Tìm **Vagrant Box Name** tại `https://app.vagrantup.com/boxes/search`.
2. Tạo **Project Directory**.
3. Đặt **`Vagrantfile`** trong thư mục dự án.
4. Chạy **`vagrant up`**.
5. Đăng nhập VM Linux bằng **`vagrant ssh`**.

---

## 2. Cấu hình `Vagrantfile` thực tế (`2.SyncDirectories.zip` & `Vagrant.pdf` Slide 20)

### 2.1. `Vagrantfile` gốc — Windows & Mac Intel (`virtualbox`)
Giữ nguyên 100% từ `Lesson 5. Ansible/code/2.SyncDirectories.zip` (`WindowsAndMacIntel/Vagrantfile`):

```ruby
Vagrant.configure("2") do |config|
  config.vm.box = "ubuntu/jammy64"
  config.vm.network "private_network", ip: "192.168.56.14"
  config.vm.network "public_network"
  config.vm.provider "virtualbox" do |vb|
    vb.memory = "1600"
    vb.cpus = "2"
  end
  config.vm.provision "shell", inline: <<-SHELL
  SHELL
end
```

### 2.2. `Vagrantfile` gốc — Mac M1/M2 (`vmware_desktop`)
Giữ nguyên 100% từ `Lesson 5. Ansible/code/2.SyncDirectories.zip` (`MacM1M2/Vagrantfile`):

```ruby
Vagrant.configure("2") do |config|
  config.vm.box = "spox/ubuntu-arm"
  config.vm.box_version = "1.0.0"
  config.vm.network "private_network", ip: "192.168.56.19"
  config.vm.network "public_network"
  config.vm.provider "vmware_desktop" do |vb|
    vb.ssh_info_public = true
    vb.gui = true
    vb.memory = "1600"
    vb.cpus = "2"
  end
end
```

### 2.3. Đồng bộ thư mục (`config.vm.synced_folder`)

![Ví dụ cấu hình config.vm.synced_folder trong webapp/Vagrantfile từ Vagrant.pdf Slide 20](/images/days/day-11/vagrant-synced-folder.webp)

Giữ nguyên ví dụ gốc từ `Lesson 4. Vagrant/Vagrant.pdf` Slide 20:
```ruby
Vagrant.configure("2") do |config|
  config.vm.box = "ubuntu/bionic64"
  config.vm.synced_folder "app/", "/var/www/app",
    create: true, group: "vagrant",
    owner: "vagrant", id: "app"
end
```

### 2.4. 3 kiểu Networking trong `Vagrantfile`
| Kiểu mạng | Cú pháp mẫu trong file gốc | Ý nghĩa |
|---|---|---|
| **Forwarded Port** | `config.vm.network "forwarded_port", guest: 80, host: 8080` *(hoặc thêm `host_ip: "127.0.0.1"`)* | Chuyển cổng từ máy host vào cổng của guest VM |
| **Private Network** | `config.vm.network "private_network", ip: "192.168.56.14"` | Mạng host-only với IP tĩnh để host/VM giao tiếp nội bộ |
| **Public Network** | `config.vm.network "public_network"` | Bridged network — VM xuất hiện như một thiết bị riêng trên mạng LAN |

---

## 3. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - `Lesson 4. Vagrant/Vagrant.pdf` (47 slide) là **PDF dạng ảnh**: chỉ trích được tiêu đề slide bằng text (`Setup`, `Plugin Overview`, `Boxes`, `Vagrantfile`, `Access VM`, `VM Management`, `Basic Syncing`, `Networking`, `Port Management`, `Private Networking`, `Public Networking`), không trích tự động toàn bộ nội dung chữ trong ảnh.
  - Các box gốc **`ubuntu/bionic64`** (Ubuntu 18.04 EOL), **`ubuntu/jammy64`**, **`spox/ubuntu-arm` (1.0.0)** và đường dẫn `https://app.vagrantup.com/boxes/search` được giữ nguyên 100% theo tài liệu gốc; box cũ có thể đã ngừng bảo trì hoặc đổi registry (HashiCorp Cloud Platform).
  - Trong `MacM1M2/Vagrantfile` của `2.SyncDirectories.zip`, comment mẫu vẫn ghi ví dụ VirtualBox nhưng block dùng `config.vm.provider "vmware_desktop"`.
- **Bổ sung (ngoài tài liệu gốc):** Không bổ sung lệnh ngoài tài liệu; các lệnh vòng đời đầy đủ (`vagrant init`, `status`, `halt`, `reload`, `suspend`, `destroy`, `box list`) nằm trong tab Demo/Lab của `day-11.json`.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Giải thích được vai trò của **Vagrant**, **Vagrant Box**, **`Vagrantfile`** và **Hypervisor**.
- [ ] Phân biệt được 3 kiểu mạng: `forwarded_port`, `private_network`, `public_network`.
- [ ] Đọc hiểu và viết được `config.vm.synced_folder` kèm `create`, `owner`, `group`, `id`.
- [ ] Thực hiện được quy trình `vagrant up` → `vagrant ssh` trên máy cá nhân.
