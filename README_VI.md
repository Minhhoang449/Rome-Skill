# Bộ công cụ làm video lịch sử 2D (Alix 2D)

## Bên trong có gì?
- **engine/**: bộ dựng video 2D lấy từ AlixAutomation/What-If-Skill, đã sửa lỗi mất thân nhân vật và bỏ chế độ swiftshader làm render chậm.
- **examples/egypt/**: video mẫu Ai Cập cổ đại đã duyệt cùng toàn bộ mã nguồn, kịch bản và âm thanh. File `whatif_egypt_alix_preview_720p.mp4` là bản xem trước 720p của bản render Full HD đã duyệt; bản Full HD quá lớn nên không đưa vào repo.
- **examples/rome/**: video mẫu thứ hai, dài khoảng 27 giây, về một ngày ở La Mã cổ đại. Video gồm 5 cảnh mẫu của Alix và 4 cảnh bổ sung để thử các chuyển động máy quay như lia ngang, đẩy máy vào nhân vật và chuyển tiêu điểm. Thư mục có bản xem trước 720p cùng mã nguồn, lời đọc và hướng dẫn render trong `commands.md`. Khi làm video mới, hãy lấy mẫu Ai Cập đã duyệt làm chuẩn.
- **examples/ww2/**: video mẫu thứ ba, dài khoảng 60 giây, về buổi sáng D-Day Thế chiến 2 (26 cảnh), dựng hoàn toàn bằng bộ preset máy quay mới (`camera_presets.js`) và thư viện bối cảnh Thế chiến 2 trung lập (`ww2_world.js`: chiến hào, làng châu Âu đổ nát, bãi biển đổ bộ, doanh trại, bếp hậu phương có radio, phòng bản đồ). Thư mục có bản xem trước 720p `whatif_ww2_alix_preview_720p.mp4`.
- **SKILL.md**: hướng dẫn chi tiết từng bước dành cho Muse, kèm công thức preset máy quay chuẩn điện ảnh như mẫu La Mã.
- **kit.mjs**: lệnh tạo dự án, xem trước và render video, chạy được trên Windows PowerShell.

## Cách dùng với Muse
1. Giải nén file zip, ví dụ vào `D:\Video\Alix2D-WhatIf-Kit`. Giữ nguyên cấu trúc thư mục.
2. Gửi cho Muse câu sau (thay đường dẫn bằng đường dẫn thật trên máy):

> Hãy đọc file `D:\Video\Alix2D-WhatIf-Kit\SKILL.md` và làm một video lịch sử What If mới theo đúng phong cách và các bước trong đó. Xem cả hai video mẫu trong `examples/egypt/` và `examples/rome/` trước khi làm, lấy mẫu Ai Cập làm chuẩn. Dùng giọng đọc Muse TTS ở tốc độ mặc định 1x.

3. Lần đầu, Muse sẽ cài Node.js, Google Chrome, FFmpeg và các thư viện cần thiết theo SKILL.md nếu máy chưa có.
4. Nên để Muse tạo dự án mới cho mỗi video, không sửa trực tiếp thư mục gốc của bộ công cụ.

Muse có thể tạo dự án riêng để xem và render lại từng mẫu:

- Tạo dự án từ mẫu Ai Cập: `node "D:\Video\Alix2D-WhatIf-Kit\kit.mjs" new "D:\Video\Egypt Test" --egypt`
- Tạo dự án từ mẫu Thế chiến 2: `node "D:\Video\Alix2D-WhatIf-Kit\kit.mjs" new "D:\Video\WW2 Test" --ww2`
- Tạo dự án từ mẫu La Mã: `node "D:\Video\Alix2D-WhatIf-Kit\kit.mjs" new "D:\Video\Rome Test" --rome`

Video mẫu 55 giây render hết khoảng 4,4 phút cho mỗi phút video trên máy chủ thử nghiệm (8 nhân CPU, 4 tiến trình song song). Máy của bạn yếu hơn thì có thể chậm hơn; hãy giảm xuống 2 tiến trình nếu máy thiếu RAM.

## Cài gói bổ sung La Mã vào bộ công cụ đã có
Giải nén `rome-addon.tar.gz` trực tiếp vào thư mục `Alix2D-WhatIf-Kit` (thư mục chứa `SKILL.md`) và ghi đè các file trùng tên. Trong PowerShell:

```powershell
Set-Location "D:\Video\Alix2D-WhatIf-Kit"
tar -xzf "D:\Video\rome-addon.tar.gz"
```

## Cài gói cập nhật máy quay & Thế chiến 2
Giải nén `ww2-camera-update.tar.gz` trực tiếp vào thư mục `Alix2D-WhatIf-Kit` (thư mục chứa `SKILL.md`) và ghi đè các file trùng tên:

```powershell
Set-Location "D:\Video\Alix2D-WhatIf-Kit"
tar -xzf "D:\Video\ww2-camera-update.tar.gz"
```
