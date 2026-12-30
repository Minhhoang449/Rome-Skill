# Bộ công cụ làm video lịch sử 2D (Alix 2D)

## Bên trong có gì?
- **engine/**: bộ dựng video 2D lấy từ AlixAutomation/What-If-Skill, đã sửa lỗi mất thân nhân vật và bỏ chế độ swiftshader làm render chậm.
- **examples/egypt/**: video mẫu Ai Cập cổ đại đã duyệt cùng toàn bộ mã nguồn, kịch bản và âm thanh. File `whatif_egypt_alix_preview_720p.mp4` là bản xem trước 720p của bản render Full HD đã duyệt; bản Full HD quá lớn nên không đưa vào repo.
- **examples/rome/**: video mẫu thứ hai, dài khoảng 27 giây, về một ngày ở La Mã cổ đại. Video gồm 5 cảnh mẫu của Alix và 4 cảnh bổ sung để thử các chuyển động máy quay như lia ngang, đẩy máy vào nhân vật và chuyển tiêu điểm. Thư mục có bản xem trước 720p cùng mã nguồn, lời đọc và hướng dẫn render trong `commands.md`. Khi làm video mới, hãy lấy mẫu Ai Cập đã duyệt làm chuẩn.
- **examples/ww2/**: video mẫu thứ ba, dài khoảng 60 giây, về buổi sáng D-Day Thế chiến 2 (26 cảnh), dựng hoàn toàn bằng bộ preset máy quay mới (`camera_presets.js`) và thư viện bối cảnh Thế chiến 2 trung lập (`ww2_world.js`: chiến hào, làng châu Âu đổ nát, bãi biển đổ bộ, doanh trại, bếp hậu phương có radio, phòng bản đồ). Thư mục có bản xem trước 720p `whatif_ww2_alix_preview_720p.mp4`.
- **examples/comedy/**: video mẫu hài có thoại, dài khoảng 60 giây. Thư mục có bản xem trước 720p `whatif_comedy_alix_preview_720p.mp4`.
- **examples/medieval/**: video mẫu thời Trung Cổ. Thư mục có bản xem trước 720p `whatif_medieval_alix_preview_720p.mp4`.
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


## Chế độ hài có thoại (Comedy mode)
Tạo dự án hài: `node "D:\Video\Alix2D-WhatIf-Kit\kit.mjs" new "D:\Video\Comedy Test" --comedy`

- Kịch bản có người dẫn chuyện và các nhân vật đối thoại: mỗi dòng dạng `NARRATOR: ...`, `CENTURION: ...`, `RECRUIT: ...`. Chèn nhịp hài bằng thẻ `[beat]`, `[record-scratch]`, `[reaction]`, `[awkward]`, `[rimshot]`, `[freeze: CHỮ TRÊN THẺ]`.
- Lượng thoại để tự nhiên theo nội dung, KHÔNG ép số câu cố định: topic nào cần nhiều thoại thì nhiều, topic nào ít thì ít. Người dẫn thường kể là chính, nhân vật chỉ nói khi câu thoại hài hoặc tự nhiên hơn lời kể. Chỉ tránh thoại qua lại dồn dập liên tục.
- Nhân vật nói tới lượt nào thì miệng nhân vật đó mấp máy theo dòng thoại của mình. Mặc định, lời thoại hiện trong bong bóng đám mây nhỏ màu trắng bên cạnh đầu người nói, có vài chấm tròn hướng về người đó và không có nhãn tên.
- Chọn kiểu bong bóng bằng mục `style` ở cấp ngoài cùng của `voices.json`, rồi chạy lại `tools/prepare_dialogue.py`: `"cloud"` là đám mây nhỏ (mặc định), `"bubbles"` là bong bóng chữ nhật bo góc cũ có tên người nói, `"none"` là tắt bong bóng, chỉ còn giọng nói và cử động miệng. Dùng `"none"` thì thẻ chữ lúc đứng hình vẫn hiện.
- Có biểu cảm hài (mặt tỉnh bơ, liếc ngang, sốc, tự mãn, giọt mồ hôi), camera giật vào mặt khi phản ứng, giữ khung lúc im lặng khó xử, lia nhanh qua lại giữa hai người nói, cảnh cắt sang chi tiết gây cười, và đứng hình kèm thẻ chữ. Âm thanh hài gồm tiếng xước đĩa, dế kêu, lò xo, trống rimshot, kèn trombone buồn.
- Giọng trong mẫu chỉ là giọng tạm Piper. Khi thu bằng Muse trên Windows (tốc độ mặc định 1x), lưu từng câu đè lên file cùng tên trong `voice/lines/` (ví dụ `03_CENTURION.wav`), rồi chạy `py -3 "<dự án>\tools\prepare_dialogue.py" "<dự án>"` và `node "<dự án>\tools\mix_audio.mjs" "<dự án>"`. Các cảnh bám theo thời điểm từng câu nên tự khớp lại.
- Lưu ý: quy định "không phụ đề" vẫn áp dụng cho video người dẫn chuyện bình thường. Riêng chế độ hài được dùng bong bóng thoại, phụ đề và thẻ chữ.
- Chi tiết bằng tiếng Anh nằm ở mục 11 trong `SKILL.md` và `examples/comedy/commands.md`.

## Cài gói cập nhật chế độ hài
Giải nén `comedy-update.tar.gz` trực tiếp vào thư mục `Alix2D-WhatIf-Kit` (thư mục chứa `SKILL.md`) và ghi đè các file trùng tên:

```powershell
Set-Location "D:\Video\Alix2D-WhatIf-Kit"
tar -xzf "D:\Video\comedy-update.tar.gz"
```


## Nâng cấp 2–6 (Tự tách cảnh, 4 thời kỳ mới, Bóng đổ quần áo, Tự kiểm tra QC, Nhạc nền)

- **2. Tự tách kịch bản thành danh sách cảnh (`node kit.mjs plan <thư mục>`):** Đọc `script.txt` + `voice/words.json`, tự chia câu dài, chọn bối cảnh/trang phục/đạo cụ theo từ khóa, xoay góc camera bằng `createRhythm()` và tự chèn globe intro khi có địa danh. Xuất ra `src/10_film.js` render được ngay không cần sửa tay.
- **3. Thư viện 4 thời kỳ mới (`--era`):** Thêm **Trung Cổ** (`medieval`), **Viking** (`viking`), **Nhật Bản phong kiến** (`japan`), và **Miền Tây hoang dã** (`wildwest`), mỗi thời kỳ gồm 3–4 bối cảnh, 4 trang phục, 4 đạo cụ. Tạo nhanh bằng: `node kit.mjs new <thư mục> --era medieval`.
- **4. Bóng đổ quần áo an toàn (`innerShade`):** Vẽ bóng viền mềm nhiều lớp bên trong `clip()` (không dùng even-odd/destination-out nên không mất thân nhân vật, giữ nguyên tốc độ render). Tắt bằng `SHADE.on = 0` trong code hoặc thêm `--no-shade` khi render.
- **5. Tự kiểm tra lỗi khung hình (`node kit.mjs qc <thư mục>`):** Quét mẫu từng cảnh, kiểm tra cắt đầu, cắt mép nhân vật ở cảnh cận, bong bóng thoại đè mặt/tràn khung, cảnh tĩnh <5% chuyển động camera, khung hình đen/trắng, và lệch thời lượng/clipping âm thanh. Xuất báo cáo `out/qc_report.txt` + ảnh khoanh vùng lỗi `out/qc_sheet.jpg`.
- **6. Thư viện nhạc nền 7 tâm trạng + tự giảm âm lượng (auto-ducking):** Có sẵn 7 mood tự tổng hợp bằng code (không bản quyền): `epic`, `tense`, `sad`, `comedic`, `mysterious`, `triumphant`, `ambient`. Chỉnh theo từng đoạn trong `sound.json` (`music.sections`), tự hạ nhạc khi có giọng đọc (`duckDb: -9`). Muốn dùng nhạc riêng của anh, chỉ cần chép file WAV/MP3 vào thư mục dự án (ví dụ `music/nhac.mp3`) rồi đặt `"music": "music/nhac.mp3"` trong `sound.json`.
