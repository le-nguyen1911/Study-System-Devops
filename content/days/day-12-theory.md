## Bảng nguồn tài liệu cho Ngày 12

Ngày 12 tổng hợp kiến thức từ **`Lesson 4. Vagrant/Vagrant.pdf`** và **3 file zip chứa `Vagrantfile` thực tế** trong `Lesson 5. Ansible/code/`:

| Mục kiến thức trên Web | Nguồn chính được chọn | Trang / File | Ghi chú |
|---|---|---|---|
| **1. Working with Multiple VMs, Provisioning & Packaging Boxes** | `Lesson 4. Vagrant/Vagrant.pdf` | Slides 28–30, 35–47 | PDF dạng ảnh; trích minh họa `vagrant-multi-vm.webp` (Slide 29). |
| **2. Provisioning `Vagrantfile` mẫu** | `Lesson 5. Ansible/code/3.Provisioning.zip` | `MacM1M2/Vagrantfile`, `WindowsAndMacIntel/Vagrantfile` | Giữ nguyên 100% box & IP gốc. |
| **3. Website Setup Manual `Vagrantfile`** | `Lesson 5. Ansible/code/4.WebsiteSetupManual.zip` | `MacM1M2/Vagrantfile`, `WindowsAndMacIntel/Vagrantfile` | Giữ nguyên 100% box `fedora35-arm64` / `centos-stream-9` và IP `192.168.56.22`. |
| **4. Multi-VM Topology (`web01`, `web02`, `web03`, `db01`) & Mini-Project M03** | `Lesson 5. Ansible/code/8.MultiVM.zip` | `MacM1M2/Vagrantfile`, `WindowsAndMacIntel/Vagrantfile` | Giữ nguyên 100% file gốc — **phát hiện trùng IP `192.168.56.41`** giữa `web01` và `web02` (đã ghi rõ `CẦN KIỂM TRA`, không tự sửa). |

---

## Mục tiêu buổi học

Sau khi hoàn thành bài học hôm nay, bạn sẽ nắm vững:
- Cấu trúc **`config.vm.provision "shell"`** trong `Vagrantfile`.
- Cách tái cấu trúc **`Vagrantfile`** sang mô hình **Multi-VM** bằng `config.vm.define`.
- Đọc hiểu **3 bộ `Vagrantfile` mẫu** từ `Lesson 5. Ansible/code/` (`3.Provisioning.zip`, `4.WebsiteSetupManual.zip`, `8.MultiVM.zip`).
- Nắm đề bài **Mini-Project Module 3** bám sát mô hình Multi-VM (`web` + `db`) trong tài liệu gốc.

---

## 1. Provisioning với Vagrant (`3.Provisioning.zip` & `4.WebsiteSetupManual.zip`)

### 1.1. `3.Provisioning.zip` — Windows & Mac Intel
```ruby
Vagrant.configure("2") do |config|
  config.vm.box = "eurolinux-vagrant/centos-stream-9"
  config.vm.network "private_network", ip: "192.168.56.16"
  config.vm.network "public_network"
  config.vm.provision "shell", inline: <<-SHELL
  SHELL
end
```

### 1.2. `3.Provisioning.zip` — Mac M1/M2
```ruby
Vagrant.configure("2") do |config|
  config.vm.box = "jacobw/fedora35-arm64"
  config.vm.network "private_network", ip: "192.168.56.88"
  config.vm.network "public_network"
  config.vm.provider "vmware_desktop" do |vb|
    vb.gui = true
    vb.memory = "1024"
  end
  config.vm.provision "shell", inline: <<-SHELL
  SHELL
end
```

### 1.3. `4.WebsiteSetupManual.zip` (IP `192.168.56.22`)
- **Windows/Mac Intel:** `config.vm.box = "eurolinux-vagrant/centos-stream-9"`, `private_network` IP `192.168.56.22`, `public_network`, `virtualbox` memory `"1024"`.
- **Mac M1/M2:** `config.vm.box = "jacobw/fedora35-arm64"`, `private_network` IP `192.168.56.22`, `vmware_desktop` gui `true`, memory `"1024"`.

---

## 2. Multi-VM Vagrantfile (`Vagrant.pdf` Slide 29 & `8.MultiVM.zip`)

![Ví dụ tái cấu trúc Vagrantfile cho nhiều máy ảo bằng config.vm.define từ Vagrant.pdf Slide 29](/images/days/day-12/vagrant-multi-vm.webp)

### 2.1. `8.MultiVM.zip` — Windows & Mac Intel (trích nguyên gốc)
> **CẢNH BÁO TRÙNG IP (trong file gốc):** Trong cả bản Windows/Mac Intel và bản Mac M1/M2 của `8.MultiVM.zip`, hai máy **`web01` và `web02` đều khai báo cùng IP `192.168.56.41`**. Code dưới đây giữ nguyên 100% theo tài liệu gốc; khi chạy thực tế bạn **bắt buộc đổi IP của `web02`** (ví dụ sang `192.168.56.43`) để tránh xung đột mạng.

```ruby
Vagrant.configure("2") do |config|
  config.vm.define "web01" do |web01|
    web01.vm.box = "ubuntu/focal64"
    web01.vm.network "private_network", ip: "192.168.56.41"
  end
  config.vm.define "web02" do |web02|
    web02.vm.box = "ubuntu/focal64"
    web02.vm.network "private_network", ip: "192.168.56.41"
  end
  config.vm.define "web03" do |web03|
    web03.vm.box = "ubuntu/focal64"
    web03.vm.network "private_network", ip: "192.168.56.44"
  end
  config.vm.define "db01" do |db01|
    db01.vm.box = "centos/7"
    db01.vm.network "private_network", ip: "192.168.56.42"
  end
end
```

### 2.2. `8.MultiVM.zip` — Mac M1/M2 (trích nguyên gốc)
- `web01` (`spox/ubuntu-arm` `1.0.0`, IP `192.168.56.41`)
- `web02` (`spox/ubuntu-arm` `1.0.0`, IP `192.168.56.41`)
- `db01` (`jacobw/fedora35-arm64`, IP `192.168.56.42`, có khối `db01.vm.provision "shell"`)

```mermaid
flowchart TB
  Host["Host Machine"] --> Net["private_network: 192.168.56.0/24"]
  Net --> W1["web01 (.41)"]
  Net --> W2["web02 (.41 - TRÙNG IP!)"]
  Net --> W3["web03 (.44)"]
  Net --> DB["db01 (.42)"]
```

---

## 3. Mini-Project Module 3 (theo tài liệu gốc)

Bám sát `8.MultiVM.zip` và `Lesson 4. Vagrant/Vagrant.pdf` (Slides 28–30, 35–47):
- Dựng môi trường Multi-VM gồm nhóm máy **Web (`web01`, `web02`, `web03`)** và **Database (`db01`)** giao tiếp qua `private_network`.
- Tích hợp **Shell provisioning** để tự động cài dịch vụ khi khởi tạo VM.
- *(Tham khảo thêm phần Packaging Existing VM & Create from base box ở Slides 46–47 của `Vagrant.pdf`.)*

---

## 4. Ghi chú CẦN KIỂM TRA & Bổ sung ngoài tài liệu

- **CẦN KIỂM TRA:**
  - **Phương pháp đọc `Lesson 4. Vagrant/Vagrant.pdf` (47 slide dạng ảnh):** Không chạy OCR toàn bộ 47 slide; chỉ trích tiêu đề text và **xem ảnh trực tiếp 2 slide** (Slide 20 → `vagrant-synced-folder.webp` ở Ngày 11; Slide 29 → `vagrant-multi-vm.webp` ở Ngày 12). Các `Vagrantfile` đầy đủ ở Ngày 11–12 được lấy trực tiếp từ text gốc trong `Lesson 5. Ansible/code/*.zip`. Các slide ảnh còn lại (đặc biệt Slides 46–47 *Packaging Existing VM*, *Create from base box*) chưa được đọc chữ bên trong ảnh — **CẦN KIỂM TRA** nếu cần đối chiếu từng lệnh.
  - **Lỗi trùng IP trong file gốc `8.MultiVM.zip`:** cả `web01` lẫn `web02` đều khai báo `ip: "192.168.56.41"` ở cả bản Windows/Mac Intel và bản Mac M1/M2 (đã đặt cảnh báo ngay trên code block mục 2.1).
  - **Lỗi dư `end` trong `8.MultiVM.zip` (`MacM1M2/Vagrantfile`):** các khối `web01`, `web02`, `db01` có dòng `end` dư ngay trong đoạn trích gốc (khi chạy cần kiểm tra cú pháp Ruby).
  - Các box gốc **`centos/7`** (EOL), **`ubuntu/focal64`**, **`jacobw/fedora35-arm64`**, **`spox/ubuntu-arm` (1.0.0)** đã cũ; giữ nguyên theo tài liệu gốc, không tự đổi phiên bản.
- **Bổ sung (ngoài tài liệu gốc):** Ghi chú hướng dẫn sửa IP `web02` tránh trùng `192.168.56.41` khi chạy thực tế.

---

## Tóm tắt nhanh & Checklist tự kiểm tra cuối buổi

- [ ] Hiểu cấu trúc `config.vm.provision "shell", inline: <<-SHELL`.
- [ ] Biết dùng `config.vm.define "<ten-vm>"` để tách nhiều VM trong cùng 1 `Vagrantfile`.
- [ ] Phát hiện được lỗi **trùng IP `192.168.56.41`** giữa `web01` và `web02` trong `8.MultiVM.zip`.
- [ ] Hoàn thành thiết kế Mini-Project Multi-VM (`web` + `db`) trong `day-12.json`.
