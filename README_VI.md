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

## Hồ sơ 6 kênh YouTube
Trước khi viết kịch bản, Muse phải đọc `docs/channels/README.md` và hồ sơ đúng kênh trong `docs/channels/<slug>.md`. Luôn truyền `--channel "<Tên kênh>"` khi chạy `new`, `plan`, `lint-script`, `audit` và `render`. Hồ sơ không ghi giọng đọc; người dùng tự chọn giọng. Liệt kê kênh bằng `node kit.mjs channels`, xem một kênh bằng `node kit.mjs channel <slug>`.

Sáu kênh: Goofball History, Botched Battles, Dropped In Then, Pantheon Loom, Textbook Myths, Throne Oddities.

Các quy tắc cũ vẫn giữ: không thêm biển chữ phủ lên hình; B-roll tài liệu không có nhân vật khoảng 35–50%; khoảng lặng kèm SFX; mở đầu quả địa cầu chậm; thoại hài chỉ khi chủ đề cần, không ép số câu; bong bóng mây nhỏ hoặc không dùng; không đóng khung thiên vị; mọi số liệu phải có nguồn trong `sources.md`.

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
- **5. Tự kiểm tra lỗi khung hình (`node kit.mjs qc <thư mục>`):** Quét mẫu từng cảnh, kiểm tra cắt đầu, cắt mép nhân vật ở cảnh cận, bong bóng thoại đè mặt/tràn khung, cảnh tĩnh <5% chuyển động camera, khung hình đen/trắng, và lệch thời lượng/clipping âm thanh. Xuất báo cáo `out/qc_report.txt` + ảnh khoanh vùng lỗi `out/qc_sheet.jpg`. Mã thoát là 1 khi kết quả `FAIL` (`errors>0`), và 0 khi `PASS` hoặc `PASS_WITH_WARNINGS`.
- **6. Thư viện nhạc nền 7 tâm trạng + tự giảm âm lượng (auto-ducking):** Có sẵn 7 mood tự tổng hợp bằng code (không bản quyền): `epic`, `tense`, `sad`, `comedic`, `mysterious`, `triumphant`, `ambient`. Chỉnh theo từng đoạn trong `sound.json` (`music.sections`), tự hạ nhạc khi có giọng đọc (`duckDb: -9`). Muốn dùng nhạc riêng của anh, chỉ cần chép file WAV/MP3 vào thư mục dự án (ví dụ `music/nhac.mp3`) rồi đặt `"music": "music/nhac.mp3"` trong `sound.json`.


## Hy Lạp cổ và 19 cảnh cho sáu nhóm chủ đề

Tạo dự án thử bằng `node kit.mjs new ".cache/athens-demo" --era greece`. Dự án có kịch bản và thời gian mẫu. Dùng `--silent` nếu chưa có lời thoại. Khi lập kế hoạch lại, nhớ giữ bản sao phần đã sửa tay trong `src/10_film.js`.

| Nhóm | Tên cảnh | Một số từ khóa tiếng Anh |
|---|---|---|
| Nghề khó, luật lạ | medieval.pillory, rome.fullery, greece.court | pillory, laundry, jury |
| Sự cố quân sự và truyền thuyết | ww2.mudJeep, medieval.siegeFail, greece.woodenHorse | stuck jeep, broken catapult, trojan horse |
| Sinh tồn | egypt.desertWell, viking.winterCamp, japan.floodBridge | oasis, frostbite, flood |
| Thần thoại | greece.olympus, greece.labyrinth, egypt.duat, viking.bifrost | Zeus, Ariadne, Anubis, Asgard |
| Đời sống | rome.bakery, greece.pottery, egypt.brewery | bread, kiln, beer |
| Hoàng gia và đời sống trước công nghệ hiện đại | medieval.royalBath, medieval.throne, medieval.icehouse | hygiene, coronation, before refrigeration |

Ví dụ dùng cùng một bối cảnh trong hai cú máy liên tiếp

```js
cshot(0, horizonHold(0, -60), ({ dof }) => {
  BROLL.greece.olympus({ dof });
});
cshot(2, reactionPunch(-170, 165), ({ dof }) => {
  ERA.history('olympus', { dof, x: 325 });
  actor(ERA.GREECE.citizen(1), -170, 165, { expr: 'wow' });
});
```

Xem bộ từ khóa trong `engine/web/history_catalog.js`. Cảnh hài và thần thoại là minh họa sáng tạo. Kiểm chứng riêng các chi tiết trước khi đưa vào video giải oan lịch sử. Các dự án tạo trước đây giữ bản sao engine riêng. Để dùng cảnh mới và chi tiết bổ sung ở cảnh cũ, tạo dự án mới rồi chuyển kịch bản, âm thanh và phần tùy chỉnh sang.

## Nhịp phim tài liệu (B-roll & cảnh môi trường)

Cảnh WW2 không nhân vật `BROLL.ww2.nightRaid({ dof })` dùng với `horizonHold(0, -60)`. Máy bay bay qua tháp đồng hồ giữa đèn pha, pháo phòng không và những mái nhà bốc cháy. Bộ lập cảnh nhận cụm “night raid” hoặc “night bombing”. Cảnh `searchlightsSky` cũng có thêm mái nhà và ống khói.

Với video lịch sử dài 15–30 phút, nếu cảnh nào cũng quay nhân vật đứng giữa khung thì người xem rất nhanh chán. Bộ kit nay có hệ thống **B-roll / cảnh môi trường không nhân vật** để xen kẽ như phim tài liệu POV:

- **Tỷ lệ mục tiêu:** khoảng **35–50% cảnh môi trường / cận đồ vật** trong chế độ người dẫn chuyện, và **không quá 2–3 cảnh nhân vật liên tiếp**.
- **Thư viện `BROLL` (`engine/web/broll.js`):**
  - *Dùng chung mọi thời kỳ:* `BROLL.landscapePan` (lia phong cảnh nhiều lớp + thời tiết mưa/tuyết/sương mù/khói/bụi), `BROLL.skyPass` (mây trôi, hỗ trợ tua ngày sang đêm `timelapse: true`), `BROLL.mapInsert` (bản đồ chiến dịch có mũi tên chạy, không cần nhân vật đứng chỉ), `BROLL.objectInsert` (cận lá thư, đồng hồ bỏ túi, đài radio phát sáng, mũ sắt trong bùn, cuộn giấy sáp, la bàn, kiếm), kèm thẻ địa danh `BROLL.locationCard`.
  - *Thế chiến 2 (trung lập, không máu me, không biểu tượng phát xít):* `trenchTrack` (lia dọc chiến hào trống), `planesFormation` (đội hình máy bay ngang trời), `shipsAtSea` (tàu chiến và xuồng đổ bộ trên biển), `artilleryHorizon` (chớp pháo chân trời ban đêm), `ruinedStreet` (phố đổ nát), `searchlightsSky` (đèn pha rọi trời đêm).
  - *Các thời kỳ khác:* Rome (`aqueductPan`, `forumColumns`, `galleysAtSea`, `romanRoad`), Ai Cập (`pyramidsDawn`, `nileBoats`, `templePillars`, `desertDunes`), Trung Cổ (`castleFog`, `torchWall`, `marketDistance`, `rainyFields`), cùng Viking, Nhật phong kiến và Miền Tây.
- **5 kiểu camera dành riêng cho B-roll:** `slowLateralTrack`, `skyTilt`, `insertPush`, `horizonHold`, `flyover` — đều có chuyển động camera thật (>12%) nên không bị QC báo cảnh tĩnh.
- **Tự động trong `plan` và `qc`:** `node kit.mjs plan <thư mục>` tự xen kẽ cảnh nhân vật với B-roll theo từ khóa kịch bản; `node kit.mjs qc <thư mục>` tự cảnh báo nếu tỷ lệ B-roll quá thấp (`LOW_BROLL_RATIO`) hoặc có quá 3 cảnh nhân vật nối tiếp nhau (`CONSECUTIVE_CHAR_SHOTS`).

### Chữ trong video: giấy tờ, bối cảnh và thẻ địa danh
**Quy tắc:** giữ nguyên các nhãn có sẵn ban đầu trên bối cảnh và phương tiện, chẳng hạn chữ **MESS** trên lều quân đội. Ngoài các nhãn đó, chỉ dùng chữ thật, đọc được trên **cảnh cận giấy tờ nổi bật**, như thư, cuộn giấy, bưu thiếp và ghi chú đánh máy. Nội dung phải khớp lời thoại và đúng thời kỳ; không dùng dòng xám hay thanh ngang để giả làm chữ viết.
- **Không thêm biển hiệu có chữ:** giữ nguyên các nhãn có sẵn ban đầu, nhưng không thêm biển hiệu, biển cửa hàng, bảng chữ, nhãn trên thùng hàng hoặc biển chỉ đường vào bối cảnh và B-roll vì làm khung hình bị rối. Các hàm biển hiệu bổ sung mặc định tắt; bộ lập kế hoạch tự động cũng không thêm biển hiệu.
- **Thẻ địa danh:** giữ `BROLL.locationCard(place, date)` ở kích thước **nhỏ tại góc dưới bên trái**, là vị trí mặc định. Các cảnh B-roll dùng `location` và `sub` để hiện cùng thẻ này. Ở mọi thời kỳ, thẻ mặc định có khung bo tròn vẽ tay, viền đậm, nền nâu sẫm phẳng, vạch nhấn màu vàng và chữ hoạt hình Caveat. Khi xuất hiện chỉ mờ dần hiện ra hoặc phóng nhẹ, không nảy mạnh. Cảnh bản đồ giữ kiểu tiêu đề bản đồ thông thường.

#### Chữ trên giấy tờ
`BROLL.objectInsert` và hàm `insert` của từng thời kỳ (`BROLL.ww2.insert`, `BROLL.rome.insert`, `BROLL.egypt.insert`, `BROLL.medieval.insert`, `BROLL.viking.insert`, `BROLL.japan.insert`, `BROLL.wildwest.insert`) đều nhận tùy chọn `text`.

- Loại giấy tờ: `letter`, `postcard`, `scroll`, `papyrus`, `note`, `typed`, `telegram`, `parchment`.
- `text` nhận một chuỗi, một mảng các dòng hoặc `{ date, title, salutation, body, closing, signature }`.
- Thư viết tay dùng font **Caveat** đậm. Dùng `typed: true` hoặc `object: 'typed'` / `'telegram'` để dùng font **Special Elite**. Có thể chỉnh thêm `font`, `ink`, `angle`, `fontSize`.
- Chữ tự xuống dòng. Nên viết khoảng 4–6 dòng ngắn để đọc rõ trên điện thoại ở 720p.
- `writeOn: true` hiện chữ từng dòng theo thời gian của cảnh; `writeOn: { delay, duration }` chỉnh thời gian bằng giây. Nếu không bật, toàn bộ giấy tờ hiện ngay.
- Lệnh lập kế hoạch tự đưa một đoạn lời thoại vào giấy tờ. Hãy duyệt và viết lại thành văn bản đúng thời kỳ trước khi render.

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

BROLL.ww2.shipsAtSea({ location: 'ENGLISH CHANNEL', sub: 'JUNE 6, 1944' }); // thẻ nhỏ ở góc dưới bên trái
```

Các hàm thủ công `BROLL.sceneSign`, `BROLL.sceneCrate` và `BROLL.drawPlaque` vẫn còn trong engine cho trường hợp ngoại lệ. Chúng chỉ xuất hiện khi được gọi trực tiếp và không được dùng trong video mẫu hay bộ lập kế hoạch tự động.

## Khoảng lặng trong phim tài liệu

Khoảng lặng giúp tạm dừng lời dẫn để khán giả tập trung vào âm thanh và hình ảnh. Nên dùng khoảng 3–6 giây, mỗi 60–90 giây một lần. Video mẫu: `examples/silence/demo_ww2_silence.mp4` và `examples/silence/demo_egypt_silence.mp4`.

Đặt thẻ vào `script.txt` giữa các câu. Cú pháp: `[silence: 5 sfx=name@offset:gain, name@offset:gain]`. Thời lượng và thời điểm bắt đầu (`offset`) tính bằng giây kể từ đầu khoảng lặng; `gain` là độ lớn tính bằng dB. Nếu bỏ thời điểm, một hiệu ứng sẽ bắt đầu ngay, còn nhiều hiệu ứng sẽ được chia đều trong khoảng lặng.

Máy bay ném bom:
```text
[silence: 5 sfx=bomber_flyover@0, bomb_whistle@2.0, explosion_near@3.4]
```
Giao tranh:
```text
[silence: 4 sfx=firefight_ambience@0, rifle_volley@0.8, machine_gun_burst@2.0]
```
Kéo đá:
```text
[silence: 5 sfx=stone_drag@0, rope_creak@0.2, crowd_heave@0.3, heavy_breathing@1.2]
```

Tạo giọng đọc Muse ở tốc độ mặc định 1x, không đọc các thẻ. Chạy `prepare_voice.py` để chèn khoảng lặng vào giọng đọc; chế độ hài dùng `prepare_dialogue.py` và đặt thẻ trên một dòng riêng. Sau đó chạy `node kit.mjs plan <project> --era ww2` (thay thời kỳ phù hợp), trộn âm thanh bằng bộ trộn chung `node <project>/tools/mix_audio.mjs <project>` rồi chạy `node kit.mjs qc <project>`.

**Hình ảnh.** Bộ lập kế hoạch tạo một cảnh riêng cho mỗi khoảng lặng dựa trên hiệu ứng đầu tiên có hình ảnh tương ứng. Có thể chỉ định hình ảnh bằng `visual=`, ví dụ `[silence: 4 sfx=thunder@0 visual=wind]`. Giá trị: `bomber`, `artillery`, `firefight`, `battle`, `stone`, `march`, `gallop`, `sea`, `wind`, `fire`.

**Đề xuất của bộ lập kế hoạch.** Lệnh `plan` nhận ra những đoạn kịch tính và ghi đề xuất vào `out/silence_suggestions.json`, đồng thời ghi chú trong file cảnh. Đề xuất không tự động được thêm. Hãy chọn thẻ phù hợp, thêm vào `script.txt`, rồi chuẩn bị lại giọng đọc và chạy `plan`.

**Thư viện âm thanh (72 công thức).** Chạy `node kit.mjs sfx list` để xem danh sách mới nhất.
- **Thế chiến 2:** `artillery_distant`, `artillery_incoming`, `bomb_whistle`, `bomber_flyover`, `explosion_far`, `explosion_near`, `firefight_ambience`, `grenade`, `machine_gun_burst`, `morse`, `mortar`, `plane_pass`, `radio_static`, `rifle_volley`, `siren_air_raid`, `tank_tracks`
- **Tàu thuyền:** `cannon_ship`, `oars`, `ship_horn`
- **Thời kỳ súng hỏa mai:** `musket_volley`
- **Trung cổ:** `catapult`, `chains`, `gong`, `hammer_anvil`, `sword_draw`
- **Cổ đại:** `arrows_volley`, `chariot`, `chisel_stone`, `horse_neigh`, `marching_legion`, `market_bustle`, `quill_scratch`, `shield_wall_clash`, `temple_bell`, `torch_ignite`, `war_drums`, `war_horn`
- **Thời kỳ công nghiệp:** `clock_tick`, `typewriter`
- **Thiên nhiên:** `birds_morning`, `campfire`, `crickets`, `owl_night`, `rain`, `river`, `sand_wind`, `thunder`
- **Chung:** `boat_engine`, `coin_drop`, `crowd_battle_cry`, `crowd_cheer`, `crowd_heave`, `crowd_murmur`, `door_creak`, `fire_crackle`, `footsteps_march`, `grunts`, `gulp`, `heartbeat`, `heavy_breathing`, `horse_gallop`, `paper_rustle`, `rope_creak`, `sea_waves`, `shovel_dig`, `splash`, `stone_drag`, `sword_clash`, `wind`
- **Hài:** `boing`, `pop`, `slide_whistle`

Tất cả âm thanh đều được tổng hợp nội bộ; xem `assets/sfx/LICENSES.md`.

**Giảm nhạc nền.** Nhạc bắt đầu giảm từ 0,35 giây trước khoảng lặng, giảm 14 dB trong khoảng lặng và trở lại trong 0,9 giây sau đó. Có thể sửa trong `sound.json`:
```json
{ "silence": { "musicDropDb": -14, "fadeIn": 0.35, "swellBack": 0.9, "sfxDb": 0 } }
```
`sfxDb` điều chỉnh chung âm lượng hiệu ứng của các khoảng lặng. Đặt `"sfx": false` bên trong `silence` để tắt các hiệu ứng này.

**Kiểm tra QC.** Kết quả nằm trong `out/qc_report.txt`.
- `SILENCE_SFX_MISSING`: lỗi thiếu âm thanh; thông báo cho biết công thức gần nhất để sao chép.
- Cảnh báo: `SILENCE_TOO_LONG` (dài hơn 6 giây), `SILENCE_TOO_SHORT` (ngắn hơn 1,5 giây), `SILENCE_NO_SFX` (không có hiệu ứng), `SILENCE_SFX_OUTSIDE` (hiệu ứng bắt đầu sau khi khoảng lặng kết thúc), `SILENCE_TOO_FREQUENT` (các khoảng lặng quá dày).

### How to make a new SFX (Cách tạo hiệu ứng âm thanh mới)

Khi `[silence: ... sfx=X]` dùng một âm thanh chưa có, QC sẽ báo `SILENCE_SFX_MISSING` và nêu công thức gần nhất. Muse tự tạo âm thanh mới theo các bước sau, chạy lệnh tại thư mục gốc của bộ công cụ:

1. Sao chép công thức gần nhất và đặt đúng tên còn thiếu:
```powershell
node kit.mjs sfx list
node kit.mjs sfx new wagon_wheels --from chariot
```
2. Mở `assets/sfx/recipes/wagon_wheels.json`, sửa mô tả, thời lượng, các lớp âm thanh, cao độ, thời điểm hoặc `seed`. Lưu dưới dạng JSON UTF-8. Chỉ dùng âm thanh tổng hợp nội bộ, không tải bản ghi âm bên ngoài.
3. Tạo file và kiểm tra âm lượng:
```powershell
node kit.mjs sfx build wagon_wheels
node kit.mjs sfx preview wagon_wheels
node kit.mjs sfx preview wagon_wheels --play
```
Lệnh build ghi file `assets/sfx/<name>.wav`, tự chuẩn hóa âm lượng và đăng ký vào `assets/sfx/index.json` cùng `assets/sfx/LICENSES.md`. Sau đó trộn lại âm thanh và chạy `qc`.

- `node kit.mjs sfx build`: chỉ tạo các file WAV còn thiếu.
- `node kit.mjs sfx build wagon_wheels --seed 123`: tạo biến thể. Lưu `seed` vào công thức nếu muốn tạo lại đúng biến thể đó.
- `node kit.mjs sfx build --all`: tạo lại toàn bộ, kể cả âm thanh gốc đã duyệt. Bình thường chỉ nên tạo lại âm thanh vừa sửa.
- Có thể dùng trực tiếp `py -3 assets/sfx/make_sfx.py list` trên Windows hoặc `python3 assets/sfx/make_sfx.py list` trên Linux/macOS.
- Cần numpy và scipy: `py -3 -m pip install numpy scipy`.

**Mức âm lượng mục tiêu**
| Loại âm thanh | File WAV riêng |
| --- | --- |
| Vụ nổ và va chạm mạnh | −16 đến −18 LUFS |
| Hành động, vũ khí, bước chân, âm thanh hài | −18 đến −22 LUFS (mặc định −20) |
| Âm thanh nền và chi tiết nhỏ | −23 đến −26 LUFS |

Mỗi file WAV phải có true peak không quá −2 dBTP và không bị vỡ tiếng. Khi đưa vào khoảng lặng, công cụ còn áp dụng mức gain của từng hiệu ứng (thường từ −3 đến −9 dB). Bản trộn cuối cần đạt **−14 đến −16 LUFS**, true peak **không quá −1 dBTP**. Kiểm tra cả video đã xuất vì mã hóa có thể làm tăng đỉnh âm thanh:
```powershell
ffmpeg -hide_banner -nostats -i "<project>\out\mix.wav" -af loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json -f null -
```
Nếu âm thanh thưa, nhiều tiếng ngắn bị méo khi chuẩn hóa, giảm `lufs` trong công thức xuống 2–3 LU rồi tạo lại.

**Cấu trúc công thức.** Thời gian tính bằng giây, tần số bằng Hz. Một mảng như `[900, 300, 120]` thay đổi dần trong suốt lớp âm thanh.
- Thông tin chung: `description`, `category`, `duration`, `seed`, `variation` (độ lệch cao độ ngẫu nhiên theo quãng tám, ví dụ 0.02), `lufs`, `visual` (tùy chọn), `layers`, `reverb` gồm `size`, `mix`, `damping`.
- Mỗi lớp có `type`, `at` (thời điểm bắt đầu), `dur`, `gain` (dB), `pitch` (hệ số cao độ), `pan` (−1 trái, 1 phải).
- `noise`: `color` là `white`, `pink`, `brown`, `blue`, `violet`.
- `osc`: `wave` là `sine`, `triangle`, `saw`, `square`, `pulse`; cho `freq` giảm dần để tạo tiếng hạ cao độ. Có thể thêm `vibrato` gồm `rate`, `depth`.
- `fm`: `freq`, `ratio`, `index`, phù hợp với chuông và kim loại. `impulse`: `freqs`, `ring`, tạo một cú gõ.
- `granular` / `debris`: `density`, `range`, `grain`, `tone`, tạo tiếng mảnh vụn, mưa hoặc lách tách.
- `group`: gom các lớp con để lặp lại cùng nhau. `morse`: `text`, `freq`, `unit`. `legacy`: dùng lại âm thanh gốc qua `sound`.
- `env`: `shape` là `exp`, `linear`, `flat`, `swell`; thêm `attack`, `hold`, `decay`, `release`.
- `filter`: `type` là `lowpass`, `highpass`, `bandpass`, `peak`; `freq`, `end` (tần số cuối để quét lọc), `q`.
- `am` điều biến âm lượng bằng `rate`, `depth` và `wave`; `drive` làm âm thanh gắt hơn.
- `doppler`: `center`, `amount`, `width`, `far`. Kết hợp với `pan` thay đổi để tạo cảm giác vật thể đi ngang qua.
- `repeat`: `count`, `interval`, `jitter`, `pitch_var`, `transpose`, `decay_db`, `accents`, `pan_spread`.

**Ví dụ 1: xe ngựa đi qua đường đất**
```json
{
  "description": "Wooden carriage passing on a dirt road",
  "category": "ancient",
  "duration": 3,
  "seed": 12,
  "variation": 0.02,
  "lufs": -21,
  "visual": "gallop",
  "layers": [
    {"type": "noise", "color": "brown", "dur": 3, "filter": [{"type": "lowpass", "freq": [300, 900, 300]}], "env": {"shape": "swell"}, "doppler": {"amount": 0.06}, "pan": [-0.8, 0.8]},
    {"type": "impulse", "dur": 0.15, "freqs": [150, 320, 650], "ring": 0.04, "gain": -5, "pan": [-0.8, 0.8], "repeat": {"count": 12, "interval": 0.23, "jitter": 0.015, "pitch_var": 1}}
  ],
  "reverb": {"size": 0.8, "mix": 0.15}
}
```

**Ví dụ 2: cổng gỗ đóng sầm**
```json
{
  "description": "Heavy wooden gate slam",
  "category": "medieval",
  "duration": 1.8,
  "seed": 21,
  "lufs": -18,
  "layers": [
    {"type": "osc", "wave": "sine", "freq": [130, 65, 40], "dur": 0.6, "env": {"shape": "exp", "attack": 0.002, "decay": 0.15}},
    {"type": "noise", "color": "pink", "dur": 0.4, "filter": [{"type": "bandpass", "freq": 700, "q": 1}], "env": {"shape": "exp", "decay": 0.07}, "gain": -3},
    {"type": "fm", "at": 0.06, "dur": 0.8, "freq": 520, "ratio": 1.41, "index": [2, 0], "env": {"shape": "exp", "decay": 0.2}, "gain": -12},
    {"type": "granular", "at": 0.15, "dur": 0.9, "density": [30, 3], "range": [400, 2500], "grain": 0.025, "gain": -16}
  ],
  "reverb": {"size": 1.2, "mix": 0.25}
}
```

**Ví dụ 3: tiếng côn trùng trên sa mạc**
```json
{
  "description": "Quiet insects in the desert at night",
  "category": "nature",
  "duration": 3,
  "seed": 35,
  "variation": 0.02,
  "lufs": -26,
  "visual": "wind",
  "layers": [
    {"type": "noise", "color": "pink", "dur": 3, "filter": [{"type": "lowpass", "freq": 600}], "env": {"shape": "swell"}, "gain": -12},
    {"type": "osc", "wave": "sine", "freq": 3800, "dur": 0.25, "env": {"shape": "swell"}, "am": {"rate": 35, "depth": 0.9}, "repeat": {"count": 5, "interval": 0.55, "jitter": 0.04, "pan_spread": 0.6}}
  ]
}
```

**Cập nhật dự án đã có.** Dự án chứa bản sao của engine. Sau khi cập nhật bộ công cụ, hãy sao chép các file đã thay đổi trong `engine/tools` vào `tools` của dự án, và sao chép `engine/web/silence.js`, `engine/web/broll.js`, `engine/web/sets.js` vào `web` của dự án, giữ lại những chỉnh sửa riêng nếu có. Cuối cùng chạy `node <kit>/kit.mjs link <project>`.

## Thư viện 13 đợt

Dùng ERA.history với phần tên sau dấu chấm cho bối cảnh nhân vật, hoặc BROLL kèm mã đầy đủ cho cảnh phụ. Mỗi cảnh nhận tod (dawn, day, dusk, night) và weather (none, rain, snow, fog). Xem docs/SCENE_BACKLOG.md để chọn loại. Chạy node engine/tools/review_batch.mjs 01 từ gốc repo để kiểm tra một đợt.

- Đợt 01 — rome.waterCourt, medieval.tollGate, greece.agora, egypt.grainStore, france.palaceKitchen, ww1.fieldKitchen, victoria.streetDrain, napoleon.wagonAxle, greece.harborCrane, medieval.millGears.
- Đợt 02 — greece.symposium, rome.bathHall, victoria.lodgingHouse, ww2.rationQueue, viking.boatYard, renaissance.printShop, france.washStand, egypt.canalGate, ww1.bootMud, greece.stormCape.
- Đợt 03 — medieval.forge, rome.insula, greece.shrine, napoleon.aidTent, wildwest.waterStop, japan.fishAuction, victoria.pumpHandle, rome.sewerMouth, greece.styxFerry, ww2.supplyDrop.
- Đợt 04 — france.dressingRoom, egypt.scribeBench, ww1.railPlatform, medieval.townCourt, greece.delphi, viking.smokeHouse, napoleon.bridgeJam, renaissance.waxSeal, japan.fireWatch, greece.prometheusFire.
- Đợt 05 — victoria.laundry, rome.latrine, greece.gymnasium, egypt.quarry, ww2.blackoutCellar, medieval.apothecary, wildwest.telegraphKey, france.perfumeBench, greece.pandoraJar, ww1.messageWire.
- Đợt 06 — japan.checkpoint, renaissance.anatomyHall, viking.assembly, napoleon.bivouac, ww2.fieldHospital, greece.minosHall, egypt.tombLatch, medieval.drawbridge, victoria.gasLamp, greece.icarusWings.
- Đợt 07 — wildwest.jail, france.petitionLine, renaissance.bankDesk, victoria.factoryFloor, rome.barracks, greece.cyclopsCave, ww2.decoyTank, viking.ravenPost, napoleon.frozenRoad, japan.waterClock.
- Đợt 08 — medieval.nightSoil, victoria.chimneySweep, ww1.dugout, france.wigShop, greece.forgeOfGods, egypt.ferryLanding, rome.oilLamp, viking.runestone, renaissance.clockTower, ww2.blackoutStreet.
- Đợt 09 — napoleon.courierDesk, renaissance.shipyard, wildwest.claimOffice, japan.bathHouse, viking.feastHall, greece.sirenRocks, ww1.noMansLand, egypt.sunBoat, france.fountainPump, victoria.iceDelivery.
- Đợt 10 — egypt.palaceAudience, greece.theater, rome.bathFurnace, victoria.sewerWalk, ww2.radarHut, viking.worldTree, medieval.siegePantry, wildwest.runawayCart, napoleon.signalFlags, renaissance.lensBench.
- Đợt 11 — renaissance.dyeVat, france.royalBed, medieval.falconYard, ww1.pigeonLoft, greece.hadesGate, viking.lokiNet, egypt.scarabDawn, japan.riceHuller, victoria.mailChute, ww2.floatingHarbor.
- Đợt 12 — napoleon.hatRoom, japan.courierInn, wildwest.barberChair, victoria.photoStudio, france.chamberPot, ww1.craterStretcher, viking.frostHammer, greece.goldenFleece, rome.arenaLift, renaissance.siegeSketch.
- Đợt 13 — egypt.reedWorkshop, greece.olivePress, rome.fishSauce, ww1.listeningPost, ww2.parachuteLoft, japan.sandalShop, greece.oracleSmoke, viking.frozenKeel, napoleon.abandonedDrum, france.candleGallery.

## Mở rộng thư viện · Đợt 14–23

Xem docs/SCENE_BACKLOG.md và bản lưu docs/SCENE_BACKLOG_01-13.md. Chạy node engine/tools/review_batch.mjs 14 để thử 16 tổ hợp thời gian và thời tiết cho mỗi cảnh.

- Đợt 14 — medieval.guildScales, rome.streetKitchen, greece.cargoHold, egypt.waterLift, ww2.billetRoom, france.serviceStairs, victoria.meterCoins, napoleon.fordPosts, greece.waxTablet, ww1.soakedRations.
- Đợt 15 — wildwest.stageDepot, japan.ferryToll, viking.repairSail, renaissance.customsShed, medieval.hostelLoft, rome.courierStable, greece.aeolusBag, egypt.sandBurial, ww2.railSwitch, france.luggageLift.
- Đợt 16 — victoria.waterVendor, egypt.linenYard, france.combTable, rome.bathLocker, ww1.delousingLine, medieval.soapBoiler, greece.narcissusPool, renaissance.rainCistern, japan.wellChain, viking.frozenLaundry.
- Đợt 17 — napoleon.messLedger, ww2.wrongCrates, ww1.trenchJunction, greece.oarDeck, medieval.gateWinch, wildwest.wagonCircle, rome.shieldRain, viking.looseMooring, victoria.wrongClock, egypt.cartRut.
- Đợt 18 — greece.heraGarden, greece.midasTable, greece.sisyphusSlope, viking.dwarfWorkshop, egypt.reedFields, renaissance.maskShop, greece.goldenThread, greece.medusaShield, viking.gjallarhorn, egypt.solarEclipse.
- Đợt 19 — france.tastingRoom, medieval.bellowsPit, rome.wineTester, victoria.knockerRoute, japan.paperScreen, wildwest.undertakerShop, renaissance.lostPigment, egypt.reedTrap, ww1.ratRun, greece.crackedLyre.
- Đợt 20 — renaissance.observatory, victoria.dentalPedal, napoleon.balloonGround, ww1.telephoneExchange, ww2.projectionBooth, japan.woodblockPrint, medieval.candleClock, france.mechanicalBird, greece.waterOrgan, wildwest.windPump.
- Đợt 21 — egypt.floodRefuge, viking.turfHouse, ww2.stationShelter, wildwest.dustCellar, rome.fireBucket, greece.shipwreckCove, napoleon.thawingCamp, japan.quakeShelf, ww1.gasGong, medieval.frozenMoat.
- Đợt 22 — france.privateMenagerie, france.gardenMaze, egypt.crownCloset, medieval.royalHunt, renaissance.banquetMachine, victoria.servantsHall, rome.purpleCloth, napoleon.crownCase, greece.laurelWreath, viking.mimirWell.
- Đợt 23 — greece.odysseusBow, greece.persephoneGate, viking.fenrirChain, egypt.osirisChest, ww2.dummyAirfield, ww1.listeningTunnel, greece.achillesArmor, greece.sirenWax, viking.fimbulwinter, egypt.maatFeather.

## Chỉnh sửa hình ảnh
- Đội hình WW2 dùng biến thể bốn động cơ của bomberPlane. Với review_batch, có thể thêm 10 mã cảnh sau số đợt theo thứ tự 6 bối cảnh rồi 4 cảnh phụ.
- Máy bay giả có thân ghép ván, cánh đuôi đứng và cánh quạt gỗ.
- Hầm nghe WW1 có vòm chống gỗ theo phối cảnh và thiết bị nghe địa chấn.
- 18 nội thất có bố cục riêng trong room_layouts.js dùng chung cho bản dựng và ảnh duyệt.
- Bổ sung đạo cụ cho prometheusFire, meadHallFire và ww1.bootMud.
- Bộ lập phim nhớ ba bối cảnh nhân vật và ba cảnh phụ gần nhất. Khi ít lựa chọn, ưu tiên cảnh lâu nhất chưa dùng.

## Cảnh hành động ngoài trời

Dùng [silence: 5 visual=gallop] trong kịch bản, thay gallop bằng mã dưới đây. Chọn 4–8 giây. Thời điểm SFX mặc định co giãn theo độ dài. Có thể ghi đè bằng sfx=. Chạy node engine/tools/review_batch.mjs --actions 1 để tạo sáu MP4 và ảnh ghép trong .cache/action-1/out.

- Đợt 1 · battle_ancient, gallop, sea_storm, naval_battle, arrow_volley, siege.
- Đợt 2 · city_burning, ww1_trench_charge, tank_advance, dogfight, paratroopers, beach_landing.
- Đợt 3 · musket_volley, longship_raid, stagecoach_chase, samurai_duel_wind, chariot_race, volcano_eruption.
- Đợt 4 · flood_rush, plague_street, zeus_lightning, titan_clash, sea_monster, thor_storm.

## Bộ phận cảnh hành động

Thư mục `engine/web/action/` chứa phương tiện, đám đông, vật phóng, hiệu ứng và địa hình. Khi cập nhật dự án cũ, chép cả thư mục này cùng `tools/action_schedule.mjs`. Dùng `BROLL.action('gallop', {u,dof,era:'medieval'})` cho cảnh xen hoặc `[silence: 5 visual=gallop]` để tự phối hiệu ứng trong khoảng lặng.

Planner ưu tiên thẻ đã đặt, chọn cảnh xen trong khoảng 4–8 giây và áp dụng thời gian chờ 180 giây cho từng mã, kể cả bí danh. Thẻ lặp quá sớm giữ âm thanh và dùng hình phong cảnh. Camera có thể lia, đẩy hoặc bám theo quỹ đạo. Mỗi cảnh cần chuyển động độc lập ở ít nhất hai trong năm lớp.

## Thư viện hành động ngoài trời

Dùng [silence: 5 visual=desert_axle] hoặc BROLL.action với ID trong docs/ACTION_BACKLOG.md. Chạy node engine/tools/review_batch.mjs --library NN tại gốc kit với Python, Pillow, NumPy và SciPy để tạo 10 MP4 720p và ảnh ghép trong review/action-NN/. Giữ các thư mục này để so sánh hình tích lũy mỗi 5 đợt.
- 01 · desert_axle, caravan_whiteout, nile_ferry_break, colossus_sled, tomb_threshold, locust_canopy, obelisk_rise, reed_hunt, canal_shaduf, barque_procession
- 02 · phalanx_pivot, trireme_ram, trojan_gate_jam, stadium_torch, marathon_relay, reef_wreck, agora_ballots, delphi_fissure, harbor_amphora, olive_press
- 03 · testudo_roof, circus_turn, arena_net, pompeii_awning, rome_firebreak, galley_cadence, alpine_elephants, aqueduct_breach, velarium_snap, triumph_spill
- 04 · fjord_crosswind, shore_beaching, shield_corridor, funeral_drift, aurora_fjord, portage_rollers, ice_fishing_line, thing_spears, bog_iron, cod_racks
- 05 · counterweight_misfire, gate_ram, joust_splinters, longbow_stakes, ladder_push, quarantine_rope, thatch_bucket, desert_crusade, mill_runaway, drawbridge_cart
- 06 · yabusame_targets, nagashino_screen, keep_embers, fleet_typhoon, moon_rooftops, rice_dike, palanquin_bend, fire_hooks, cormorant_boats, kite_tangle
- 07 · atlantic_reefing, gunport_recoil, square_bonfire, dome_keystone, drydock_launch, mirror_signal, bell_cast, canal_lock, fountain_start, reef_sounding
- 08 · bastille_chains, pike_march, paving_barricade, flight_checkpoint, bread_stampede, versailles_mud, statue_topple, wig_gust, carriage_splash, semaphore_arms
- 09 · square_defense, limber_turn, cuirass_glint, winter_retreat, trafalgar_cut, pontoon_break, powder_rain, courier_swap, eagle_recovery, field_kitchen
- 10 · coach_luggage, train_robbery, cattle_split, high_noon, dust_devil, gold_rush, rope_bridge, water_tower, telegraph_repair, wagon_river
- 11 · night_express, factory_whistle, gaslight_round, liner_list, balloon_wedding, iron_bridge, sewer_flush, penny_farthing, ice_delivery, dock_crane
- 12 · trench_ladder_snap, gas_lowland, mark_trench_span, biplane_spiral, zeppelin_drop, rail_gun, pigeon_release, crater_stretcher, observation_tether, armistice_silence
- 13 · surf_obstacles, parachute_roof, rubble_corner, carrier_launch, torpedo_wake, sub_dive, convoy_ice, blackout_block, flak_crossfire, pontoon_rescue
- 14 · zeus_oak, titan_boulder, kraken_anchor, medusa_frieze, hydra_regrowth, thor_serpent, ra_sun_boat, anubis_balance, icarus_wax, world_tree_bridge
- 15 · fault_market, tsunami_drawback, tornado_roof, wildfire_crown, pyroclastic_front, empty_granary, hail_orchard, avalanche_pass, mudslide_terraces, sinkhole_well

---

## Làm chậm cảnh bản đồ Trái Đất (Globe Intro)

Cảnh mở đầu xoay bản đồ Trái Đất nay mặc định kéo dài **8,0 giây** (thay vì quay nhanh ~1,8 giây như trước) để người xem kịp nhìn rõ vị trí địa lý:

- **0,6 s** mở đầu toàn cầu → **2,6 s** xoay êm (quintic easing, không giật) → **2,3 s** phóng to chậm vào điểm đến → **2,5 s** giữ khung rõ nét cùng thẻ địa danh góc dưới bên trái.
- Bộ lập kế hoạch (`plan_film.mjs`) tự động gộp các nhịp mở đầu đủ 8 giây nên lời đọc và mốc thời gian vẫn khớp tuyệt đối.
- Có thể tùy chỉnh trong `project.json` (`"globe": { "duration": 9.0, "hold": 3.0 }`) hoặc qua lệnh `node kit.mjs plan <thư-mục> --globe-dur 9 --globe-hold 3`.

---

## Lớp bảo vệ chống sản xuất hàng loạt & nội dung chung chung (cho Muse)

Để tránh bị YouTube gắn cờ **Inauthentic Content** (nội dung lặp khuôn / sản xuất hàng loạt) và đảm bảo mỗi video 15–30 phút đều có giá trị thực, bộ công cụ bổ sung 4 lớp kiểm soát tự động:

1. **Kiểm tra độ cụ thể kịch bản (`node kit.mjs lint-script <thư-mục>`)**:
   - Bắt các câu sáo rỗng kiểu AI (*"throughout history"*, *"little did they know"*, *"in this video we will"*, *"let's dive in"*, *"fast forward"*...).
   - Đo mật độ chi tiết cụ thể trên mỗi 150 từ (tên người, địa danh, năm/thế kỷ, con số đo lường, dẫn chứng nguồn gốc — cần ≥ 3,5 chi tiết/150 từ; dưới 2,0 sẽ báo `FAIL`).
   - Bắt mở bài vòng vo (15 giây đầu phải vào thẳng tình huống hoặc sự kiện cụ thể), bắt lặp cấu trúc mở câu, và phát hiện câu bị dùng lại từ các tập trước của cùng kênh.
2. **Sổ lịch sử chống trùng lặp giữa các video (`channel_registry/<tên-kênh>.json`)**:
   - Tự động lưu sau mỗi lần render đầy đủ (hoặc chạy `node kit.mjs record <thư-mục> --channel "<Tên kênh>"`).
   - Cảnh báo khi video mới trùng >40% chuỗi cảnh (lỗi >55%), trùng 3 cảnh mở đầu, trùng biến thể nhạc nền, lặp cùng một cấu trúc kịch bản hoặc công thức tiêu đề 3 tập liên tiếp, hay làm chủ đề quá giống nhau liên tiếp.
   - Khi chạy `node kit.mjs plan <thư-mục> --channel "<Tên kênh>"`, bộ lập kế hoạch ưu tiên **cảnh và B-roll ít dùng nhất gần đây (LRU)** và tự xoay các nút biến thiên theo `seed` (hướng bay quả địa cầu, bộ chuyển động máy quay, tông màu, kiểu chuyển cảnh, biến thể nhạc nền). Nếu không chỉ `--era`, kế hoạch dùng thời đại mặc định của hồ sơ kênh. `audit` cảnh báo nếu thời đại nằm ngoài phạm vi kênh hoặc cấu trúc không nằm trong 6 cấu trúc được phép.
3. **Yêu cầu giá trị con người cho Muse**:
   - Mỗi tập phải có file `sources.md` (ít nhất 2 nguồn lịch sử kiểm chứng được) và `project.json` ghi rõ `channel`, `title`, `angle` (góc nhìn riêng), `structure` (xoay vòng 6 cấu trúc cho từng kênh trong `SKILL.md`, không lặp 3 tập liền).
4. **Kiểm toán tổng hợp & cổng chặn render (`node kit.mjs audit <thư-mục>`)**:
   - In một báo cáo `PASS / WARN / FAIL` gộp kiểm tra kịch bản, độ độc nhất giữa các video, `sources.md`, và kết quả `qc`.
   - Lệnh `node kit.mjs render <thư-mục>` tự chạy `audit` trước khi dựng hình và **từ chối render nếu FAIL** (chỉ bỏ qua khi thêm `--force` cho bản thử nghiệm).

### Xoay vòng cảnh hành động theo từng kênh
Lịch sử kênh lưu các cảnh hành động, gồm cả cảnh xen (`BROLL.action`) và khoảng lặng (`BROLL.silenceBeat`). Khi chạy `plan --channel "<Tên kênh>"`, các cảnh tự chọn và gợi ý khoảng lặng sẽ ưu tiên cảnh hành động phù hợp lâu chưa dùng nhất trên kênh đó. Cảnh chỉ định rõ bằng `[silence: 5 visual=gallop]` được giữ nguyên. Thời gian chờ 180 giây giữa hai lần dùng cùng một cảnh trong một video vẫn được áp dụng trước.

## Chuyển động nhân vật (tự sinh chuyển động cơ bản + kiểm tra QC)

Trước đây `kit.mjs plan` chỉ đặt mỗi nhân vật đứng yên một tư thế, còn QC chỉ đo chuyển động camera, nên video có nhân vật đứng như tượng vẫn báo đạt. Nay:

- **Diễn theo câu kể kiểu Rome.** Planner nhận diện hành động bằng từ khóa tiếng Anh, căn theo thời điểm của từ nếu có. Ví dụ, nhân vật bước tới cuối hàng rồi quan sát, người đang chờ quay lại nhìn sau đó. Khi chưa có hành động cụ thể, tay thả lỏng. Chỉ thêm động tác chỉ tay thủ công khi có vật hoặc người cụ thể trong khung. Xem `out/plan_motion.json` để rà ý định và thời điểm.
- Với cảnh từ 1,9 giây, planner có thể ghép các nhịp nhặt và trao đồng tiền, mở cửa, nâng và vác bao, rèn sắt hoặc nghe báo động rồi chạy. Ví dụ “You pick up a coin and pay the merchant.” Các mốc `marks` tính bằng giây từ đầu cảnh. Với câu có “then” hoặc “but”, xem thêm `response` nếu có phản ứng tiếp theo. B-roll vẫn có thể thay một cảnh diễn.
- Khi dựng tay, `actor` nhận `lookAt:[x,y]`, `gripL` và `gripR` dạng `[x,y,mức_bám]` theo tọa độ sân khấu. Mức bám và độ khuỵu gối `crouch` từ 0 đến 1.
- [100 động tác Muse](docs/MUSE_MOVES.md) có cụm gợi ý tiếng Anh và tiếng Việt. Mỗi cảnh nhân vật từ 1,9 giây chọn một động tác theo cụm khớp đầu tiên. Giữ nguyên phim mẫu cũ khi chỉ render. Chạy lại planner trên bản sao để áp dụng thư viện.
- Với phim cũ đã chỉnh tay, chạy `plan` trên bản sao rồi ghép các đoạn cần vì lệnh này ghi lại danh sách cảnh. Đồng bộ `tools/direct_motion.mjs`, `tools/acting_plan.mjs`, `tools/move_catalog.mjs`, `tools/era_catalog.mjs` cùng planner và `web/acting.js`, `web/moves.js`, `web/rig.js`, `web/action/` từ engine.
- **Muse vẫn phải tự đạo diễn các nhịp chuyển động quan trọng** theo nhận định của mình, thay lời gọi `MOTION.hero(...)` / `MOTION.cast(...)` bằng API thủ công, ví dụ:
  ```javascript
  const w = walkTo(HERO, -540, -140, a, { speed: 170, endView: 0.5 });
  actor(HERO, w.x, 175, { walk: w.walk, view: w.view, expr: 'neutral' });

  actor(HERO, -170, 165, {
    view: 0.35,
    expr: ex([[a, 'neutral'], [a + 1.4, 'wow']]),
    armR: [[a, 'relax'], [a + 1.4, 'point'], [a + 3.0, 'shrug']],
    headTilt: -0.06,
  });
  ```
  Chỉnh tay luôn được ưu tiên.
- **Cảnh đứng yên có chủ ý:** `"motion": "none"` trong `project.json` hoặc `node kit.mjs plan <dir> --motion none` cho cả video; theo từng cảnh: `"scenes": [{ "shot": 4, "motion": "none" }]`, `{ "shot": 4, "static": true }`, `{ "t": 12.5, "static": true }` hoặc `"staticShots": [4]`; trong code gọi `stillShot();` trong cảnh đó. Số thứ tự cảnh tính theo thứ tự render, giống số `S01, S02...` mà QC in ra.
- **QC kiểm tra chuyển động nhân vật:** cảnh có nhân vật (từ 2 giây) bị coi là đứng yên nếu nhân vật chỉ mấp máy miệng. Trên 30% số cảnh nhân vật bị đứng yên thì CẢNH BÁO (`CHARACTER_MOTION_LOW`); trên 60% thì QC **FAIL** (`CHARACTER_MOTION_STATIC`, mã thoát 1). Chỉnh ngưỡng bằng `"qc": { "characterMotion": { "warnShare": 0.3, "failShare": 0.6 } }` hoặc `--motion-warn` / `--motion-fail`. `audit` đọc kết quả QC, nên khi FAIL thì `render` từ chối chạy trừ khi có `--force`.

## Chữ mốc thời gian / sự kiện kiểu Rome

Video mẫu Rome có các thẻ chữ hoạt hình như `hud(['DAWN', 'ROMA · 26 A.D.'], t0, t1)`: khung tối có dấu ngoặc ở góc, chữ hiện dần, đặt ở góc trên bên trái. Nay `node kit.mjs plan <dir>` tự thêm loại chữ này. Kiểu khung tối này dùng cho các cảnh trong câu chuyện và B-roll.

- **Riêng cảnh quả địa cầu / bản đồ thế giới** dùng nhãn trắng ở giữa phía trên như đoạn mở đầu của video mẫu Rome: tên địa danh in hoa, kèm dòng nhỏ cho biết cách đây bao lâu (ví dụ ENGLAND / about 960 years ago). Bản đồ tự tô vàng quốc gia hoặc vùng đến và ghi tên địa danh. Có thể chỉ định địa danh bằng `"place"` trong `project.json`; nếu không có, công cụ lấy từ kịch bản.

- **Tự nhận diện** năm và thời kỳ (`In 80 AD`, `1348`), thế kỷ (`fourteenth-century`), mốc ngày (`Day 3`), ngày tháng (`June 6, 1944`), sự kiện có tên (`The Great Fire`, `Black Death`, `Battle of Hastings`...) và thời điểm trong ngày (`at dusk`). Kết quả ghi ở `out/plan_captions.json`.
- Các mốc cách nhau ít nhất 20 giây và 3 cảnh, không phải cảnh nào cũng có. Được đặt trên cả cảnh B-roll. Vị trí chọn theo seed ở góc trên bên trái hoặc trên bên phải, không bao giờ ở góc dưới bên trái để không đè lên thẻ địa danh. Đây chỉ là chữ tiêu đề trên màn hình, không thêm biển hiệu hay bảng chữ vào bối cảnh.
- Chữ tự động là cụm danh từ ngắn: ưu tiên tên sự kiện có trong câu (ví dụ 1215 / MAGNA CARTA), nếu không có thì dùng địa danh kèm năm (1066 / ENGLAND) hoặc chỉ ghi năm. Bộ công cụ không cắt ngang câu để làm chữ.
- **Muse nên ghi các mốc quan trọng vào danh sách captions trong project.json** và tự thêm hoặc chỉnh các mốc khác theo nhận định của mình bằng `hud([...], t0, t1)`.
- **Tắt hoặc tự chỉ định:** `"captions": "none"` trong `project.json` hoặc `plan --captions none`; danh sách tự chỉ định sẽ thay cho lựa chọn tự động: `"captions": [{ "shot": 3, "text": "DAY 3 | GRAIN FOR THE CAMP" }, { "t": 33, "text": ["1348", "THE BLACK DEATH"] }]`. Số cảnh tính theo thứ tự render.
- **QC** cảnh báo `CAPTIONS_MISSING` nếu kịch bản có mốc thời gian/sự kiện mà phim không có chữ mốc nào (chỉ là cảnh báo).


## Render nhanh cho Muse

Vẫn chạy QC và audit trước khi render. Ví dụ với kênh Goofball History, thay đường dẫn và tên kênh cho đúng dự án.

```powershell
node kit.mjs render <project> --channel "Goofball History" --draft --start 0 --end 89 --workers 2
node kit.mjs render <project> --channel "Goofball History" --fast --workers 2
```

- `--draft` xuất riêng bản nháp 720p, vẽ 15 hình mỗi giây rồi lặp khung để phát 30 fps, giữ tốc độ tiếng và không ghi lịch sử phát hành.
- `kit.mjs render` tự đo tổng RAM vật lý bằng `engine/tools/render_workers.mjs`. Máy tối đa 8 GiB chạy tối đa 2 workers kể cả khi lệnh yêu cầu nhiều hơn. Dùng `--workers 1` nếu đang thiếu RAM. Máy lớn hơn mặc định dùng 4. Kiểm tra `physical_ram_gib` và `workers` trong báo cáo thời gian render.
- `--fast` giữ 1080p và đủ 30 hình mỗi giây. Chất lượng JPEG trung gian giảm từ 0,96 xuống 0,93 và x264 dùng veryfast. Dung lượng và độ nén có thể thay đổi. Bỏ cả hai tùy chọn để dùng chế độ chuẩn.
- Máy ít RAM nên thử 2 rồi 3 worker với cùng đoạn ngắn. Chỉ dùng `--resume` khi giữ nguyên nội dung, chế độ và khoảng khung. Bộ nhớ đệm riêng nằm trong `out/fast-frames` hoặc `out/draft-frames`.
