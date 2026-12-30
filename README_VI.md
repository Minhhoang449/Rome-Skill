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


## Nhịp phim tài liệu (B-roll & cảnh môi trường)

Với video lịch sử dài 15–30 phút, nếu cảnh nào cũng quay nhân vật đứng giữa khung thì người xem rất nhanh chán. Bộ kit nay có hệ thống **B-roll / cảnh môi trường không nhân vật** để xen kẽ như phim tài liệu POV:

- **Tỷ lệ mục tiêu:** khoảng **35–50% cảnh môi trường / cận đồ vật** trong chế độ người dẫn chuyện, và **không quá 2–3 cảnh nhân vật liên tiếp**.
- **Thư viện `BROLL` (`engine/web/broll.js`):**
  - *Dùng chung mọi thời kỳ:* `BROLL.landscapePan` (lia phong cảnh nhiều lớp + thời tiết mưa/tuyết/sương mù/khói/bụi), `BROLL.skyPass` (mây trôi, hỗ trợ tua ngày sang đêm `timelapse: true`), `BROLL.mapInsert` (bản đồ chiến dịch có mũi tên chạy, không cần nhân vật đứng chỉ), `BROLL.objectInsert` (cận lá thư, đồng hồ bỏ túi, đài radio phát sáng, mũ sắt trong bùn, cuộn giấy sáp, la bàn, kiếm), kèm thẻ địa danh `BROLL.locationCard`.
  - *Thế chiến 2 (trung lập, không máu me, không biểu tượng phát xít):* `trenchTrack` (lia dọc chiến hào trống), `planesFormation` (đội hình máy bay ngang trời), `shipsAtSea` (tàu chiến và xuồng đổ bộ trên biển), `artilleryHorizon` (chớp pháo chân trời ban đêm), `ruinedStreet` (phố đổ nát), `searchlightsSky` (đèn pha rọi trời đêm).
  - *Các thời kỳ khác:* Rome (`aqueductPan`, `forumColumns`, `galleysAtSea`, `romanRoad`), Ai Cập (`pyramidsDawn`, `nileBoats`, `templePillars`, `desertDunes`), Trung Cổ (`castleFog`, `torchWall`, `marketDistance`, `rainyFields`), cùng Viking, Nhật phong kiến và Miền Tây.
- **5 kiểu camera dành riêng cho B-roll:** `slowLateralTrack`, `skyTilt`, `insertPush`, `horizonHold`, `flyover` — đều có chuyển động camera thật (>12%) nên không bị QC báo cảnh tĩnh.
- **Tự động trong `plan` và `qc`:** `node kit.mjs plan <thư mục>` tự xen kẽ cảnh nhân vật với B-roll theo từ khóa kịch bản; `node kit.mjs qc <thư mục>` tự cảnh báo nếu tỷ lệ B-roll quá thấp (`LOW_BROLL_RATIO`) hoặc có quá 3 cảnh nhân vật nối tiếp nhau (`CONSECUTIVE_CHAR_SHOTS`).


### Chữ thật trên thư, cuộn giấy và giấy tờ
**Quy tắc:** mọi cảnh cận đồ vật và mọi bề mặt có chữ trong cảnh phải ghi **chữ thật, đọc được**, đúng nội dung kịch bản và thời kỳ. Không dùng các dòng xám, thanh ngang hay nét nguệch ngoạc để giả làm chữ viết.

`BROLL.objectInsert` và hàm `insert` của từng thời kỳ (`BROLL.ww2.insert`, `BROLL.rome.insert`, `BROLL.egypt.insert`, `BROLL.medieval.insert`, `BROLL.viking.insert`, `BROLL.japan.insert`, `BROLL.wildwest.insert`) đều nhận tùy chọn `text`.

- Loại giấy tờ: `letter`, `postcard`, `scroll`, `papyrus`, `note`, `typed`, `telegram`, `parchment`.
- `text` (hoặc `label`) nhận một chuỗi, một mảng các dòng, hoặc đối tượng `{ date, title, salutation, body, closing, signature }` (ngày, tiêu đề, lời chào, nội dung, lời kết, chữ ký).
- Thư viết tay dùng font **Caveat** đậm; ghi chú đánh máy và điện tín (`typed: true`, `object: 'typed'` hoặc `'telegram'`) dùng **Special Elite**. Có thể đổi `font`, màu mực `ink`, góc nghiêng `angle` và cỡ chữ `fontSize`.
- Chữ tự xuống dòng và nghiêng theo tờ giấy. Nên viết khoảng 4–6 dòng ngắn để đọc rõ trên điện thoại ở 720p.
- Thêm `writeOn: true` để hiện chữ từng dòng theo thời gian của cảnh; tùy chỉnh bằng `writeOn: { delay: 0.1, duration: 1.5 }` (tính bằng giây từ đầu cảnh).
- Nếu không truyền chữ, tờ giấy để trống và có cảnh báo trong console.

```js
BROLL.ww2.insert({
  object: 'letter',
  text: {
    date: 'June 3, 1944',
    salutation: 'Dear Tom,',
    body: ['We are all thinking of you.', 'Come home safe to us.'],
    signature: 'Love, Mom',
  },
  writeOn: { delay: 0, duration: 0.85 },
});

BROLL.ww2.insert({ object: 'typed', text: { title: 'ORDERS', body: 'Report to the supply depot at dawn.' } });
```

Các đồ vật khác như đài radio sẽ hiện `text` hoặc `label` trên một thẻ ở phía trên. `object: 'crate'` và `object: 'sign'` ghi chữ trực tiếp lên thùng gỗ hoặc biển hiệu.

Lệnh `node kit.mjs plan` tự đưa một đoạn lời thoại vào giấy tờ được tạo tự động. Hãy duyệt lại và viết thành văn bản đúng thời kỳ trước khi render.

### Biển hiệu, cửa hàng, bảng và thùng hàng trong cảnh
Các cảnh B-roll trên đất liền và bối cảnh nhân vật của mọi thời kỳ đều có sẵn biển hiệu hoặc nhãn ngắn bằng chữ thật. Đổi nội dung bằng `text`, `label` hoặc `sign`.

```js
WW2.armyCamp({ text: 'MESS HALL', crate: 'RATIONS' });
WW2.beachLanding({ text: 'DANGER MINES' });
BROLL.ww2.trenchTrack({ label: 'SUPPLY DEPOT', crate: { x: 650, y: 250, text: 'BLANKETS' } });
BROLL.ww2.ruinedStreet({ shopSigns: ['CAFÉ', 'BOULANGERIE', 'ÉPICERIE', 'PHARMACIE'] });
BROLL.rome.romanRoad({ sign: { text: 'VIA APPIA', x: 200, y: 230, height: 230 } });
```

- `sign: false` ẩn biển chính; `signs: false` ẩn toàn bộ biển và thùng được thêm vào cảnh; `crate: false` ẩn thùng hàng.
- Đổi biển cửa hàng bằng `shopSigns`, quầy chợ Trung Cổ bằng `stallSigns`, lều quân đội bằng `tentSigns`. `SET.rome` nhận thêm `shopSign` và `roadSign`.
- Tự đặt biển hoặc thùng: `BROLL.sceneSign(x, y, 'TEXT', { style, w, h, height })` (tọa độ `x, y` là chân cột), `BROLL.sceneCrate(x, y, 'TEXT')`, hoặc `BROLL.drawPlaque(x, y, 'TEXT', { style })` bên trong `back()` / `put()`. Kiểu biển: `wood`, `stone`, `metal`, `danger`, `paper`, `dark`.
- Các hàm này cũng có trong `sets.js` và `ww2_world.js`; thư viện bối cảnh từng thời kỳ có `signboard`, `crate` và `plaque`.
- Đạo vật hiện đại nhận chữ tùy chỉnh: `S.sign`, `S.poster(x, y, w, h, color, kind, { text: 'READ BOOKS' })`, `S.boxes(x, y, 2, { text: 'FILES' })`, `S.building(..., { shop: 'BAKERY' })`. Đồ vật WW2: `WW2.rationTin`, `WW2.letter`.
- Dùng từ ngắn, đúng thời kỳ và trung lập; không dùng phù hiệu quốc gia hay biểu tượng thù địch. Xem ảnh preview để chắc chắn biển không bị nhân vật che hoặc bị camera cắt mất.

Ở cảnh phố đổ nát hoặc chợ Trung Cổ có thẻ `location`, biển đứng mặc định sẽ được bỏ đi để không đè lên thẻ; biển cửa hàng và quầy chợ vẫn giữ nguyên.

### Thẻ địa danh và tiêu đề bản đồ kiểu hoạt hình
`BROLL.locationCard(place, date, options)` vẽ một nhãn giấy màu ấm, cỡ lớn, viền đậm hơi lượn như nét vẽ tay, chữ **Caveat** đậm và dòng ngày nhỏ hơn ở dưới. Nhãn trượt vào và nảy nhẹ, luôn nằm trong vùng an toàn.

```js
BROLL.locationCard('English Channel', 'June 6, 1944');
BROLL.ww2.shipsAtSea({ tod: 'dawn', location: 'English Channel', sub: '05:30 — June 6, 1944' });
BROLL.locationCard('Thebes', '1250 BC', { pos: 'tl', style: 'wood' });
BROLL.mapInsert({ style: 'war', from: 'London', to: 'Normandy', title: 'Operation Overlord', sub: 'June 6, 1944' });
```

- Tùy chọn: `pos` (`bl` mặc định ở góc dưới trái, `tl`, `tr`, `top`, `center`), `style` (`paper` mặc định hoặc `wood`), `size`, `animate: false`, `t0`.
- Tiêu đề `title` và dòng phụ `sub` của `BROLL.mapInsert` dùng cùng kiểu nhãn; chỉnh bằng `titlePos`, `titleSize`, `titleStyle`.
- Mũi tên bản đồ chạy gần suốt cảnh. Nên để cảnh bản đồ dài khoảng 2,5–3 giây trở lên. Có thể chỉnh `arrowDur`, `arrowEnd`, `arrowW` và cỡ chữ từng thành phố, ví dụ `cities: [{ at: 'London', name: 'LONDON', size: 58, dx: 26, dy: -8 }]`.

