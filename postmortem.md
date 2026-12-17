[POSTMORTEM] Sự cố: Lỗi cấu hình biến môi trường sau deploy
- Thời gian phát hiện (MTTD): 1 phút (qua Monitoring Alert)
- Thời gian khôi phục (MTTR): 2 phút (Rollback tự động)
- Nguyên nhân gốc: Thiếu kiểm tra tự động biến môi trường ở bước CI
- Hành động khắc phục: Thêm bước validate config vào pipeline
