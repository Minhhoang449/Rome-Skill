# Thư viện 200 cảnh lịch sử và thần thoại

**Đã duyệt · 13/13 đợt hoàn thành · 130/130 cảnh mới · QC 0 lỗi**

Danh sách chính có **150 mục** gồm **130 cảnh đề xuất** và **20 cảnh đã chạy trên máy**. Phụ lục ghi riêng **50 cảnh gốc** trong Git. Nếu giữ cả 70 cảnh hiện có và làm đủ 13 đợt mới, thư viện đạt 200 cảnh. Mỗi góc máy, kiểu thời tiết hoặc phiên bản có thêm diễn viên vẫn thuộc cùng một cảnh.

Ảnh ghép và báo cáo QC nằm trong thư mục .cache/batch-NN/out của từng đợt. Mã Xong là cảnh đã qua kiểm tra hình ảnh. Các tiếng động có dấu cộng vẫn là đề xuất riêng.

## Cách đọc

| Kênh | Nội dung | Cảnh mới có thể dùng |
|---|---|---:|
| 1 | Lịch sử hài, nghề tệ, luật dị | 100 |
| 2 | Thảm họa quân sự và chuyện chiến tranh khó tin | 58 |
| 3 | Xuyên không và sinh tồn lịch sử | 104 |
| 4 | Thần thoại thế giới | 30 |
| 5 | Giải oan lịch sử và đời sống thực | 111 |
| 6 | Vua chúa kỳ dị, vệ sinh hoàng gia và thời chưa có công nghệ hiện đại | 65 |

Một cảnh có thể phục vụ nhiều kênh. Cột kênh cho biết khả năng tái sử dụng hình ảnh, không xác nhận một sự kiện lịch sử. Khi dùng cho kênh 5, cần phân biệt truyền thuyết, trò đùa và thực hành có tư liệu. Chẳng hạn, cảnh cà chua bay là một màn hài.

- **NV** là bối cảnh chừa chỗ đặt nhân vật. **BR** là cảnh phụ không có người. **Cả hai** là cảnh có sẵn đã hỗ trợ hai cách dùng.
- **Mới** là đề xuất chưa làm. **Máy** là cảnh đã có trong thư mục làm việc, chưa nằm trong commit gốc. **Git** là cảnh có trong bản `1d1882f`. Trạng thái sẵn có chưa bảo đảm đủ mọi tổ hợp thời tiết và ánh sáng.
- **P1** dành cho 40 cảnh đầu, ưu tiên nơi sinh hoạt chung, hậu cần và đạo cụ có thể dùng lại. **P2** dành cho 50 cảnh tiếp theo, mở rộng nghề nghiệp, quân sự và thần thoại. **P3** dành cho 40 cảnh chuyên biệt. Trong mỗi mức, làm theo số đợt rồi theo thứ tự từ trái qua phải. Cảnh hiện có được ưu tiên tái sử dụng, không chiếm suất sản xuất.
- Mã dạng `greece.agora` định danh cảnh theo thời kỳ. Mã mới là tên dự kiến. Với các cảnh **Máy**, dùng tiền tố `BROLL.` cho cảnh phụ hoặc truyền phần tên sau dấu chấm vào `ERA.history` cho bối cảnh có nhân vật. Riêng `ww2.nightRaid` chỉ là BR.
- Mã tiếng động không có dấu cộng đã có công thức trong `assets/sfx/recipes/`. Dấu **+** chỉ tiếng cần tổng hợp thêm. Đây là gợi ý phối âm, không bắt buộc phát đủ mọi tiếng mỗi lần dùng.

## Lịch 13 đợt

Đợt 01 bắt đầu từ vòi nước, trạm thu phí, chợ, kho lúa và hai loại bếp. Bốn cảnh phụ mô tả đường cống, trục xe, cần trục và guồng xay. Các đạo cụ này dùng tiếp được trong cảnh cung điện, hành quân hoặc sinh tồn.

| Đợt | Ưu tiên | NV / BR | 10 mã theo thứ tự thực hiện | Tiến độ |
|---|---|---:|---|---|
| 01 | P1 | 6 / 4 | `rome.waterCourt` · `medieval.tollGate` · `greece.agora` · `egypt.grainStore` · `france.palaceKitchen` · `ww1.fieldKitchen` · `victoria.streetDrain` · `napoleon.wagonAxle` · `greece.harborCrane` · `medieval.millGears` | 10/10 |
| 02 | P1 | 6 / 4 | `greece.symposium` · `rome.bathHall` · `victoria.lodgingHouse` · `ww2.rationQueue` · `viking.boatYard` · `renaissance.printShop` · `france.washStand` · `egypt.canalGate` · `ww1.bootMud` · `greece.stormCape` | 10/10 |
| 03 | P1 | 6 / 4 | `medieval.forge` · `rome.insula` · `greece.shrine` · `napoleon.aidTent` · `wildwest.waterStop` · `japan.fishAuction` · `victoria.pumpHandle` · `rome.sewerMouth` · `greece.styxFerry` · `ww2.supplyDrop` | 10/10 |
| 04 | P1 | 6 / 4 | `france.dressingRoom` · `egypt.scribeBench` · `ww1.railPlatform` · `medieval.townCourt` · `greece.delphi` · `viking.smokeHouse` · `napoleon.bridgeJam` · `renaissance.waxSeal` · `japan.fireWatch` · `greece.prometheusFire` | 10/10 |
| 05 | P2 | 6 / 4 | `victoria.laundry` · `rome.latrine` · `greece.gymnasium` · `egypt.quarry` · `ww2.blackoutCellar` · `medieval.apothecary` · `wildwest.telegraphKey` · `france.perfumeBench` · `greece.pandoraJar` · `ww1.messageWire` | 10/10 |
| 06 | P2 | 6 / 4 | `japan.checkpoint` · `renaissance.anatomyHall` · `viking.assembly` · `napoleon.bivouac` · `ww2.fieldHospital` · `greece.minosHall` · `egypt.tombLatch` · `medieval.drawbridge` · `victoria.gasLamp` · `greece.icarusWings` | 10/10 |
| 07 | P2 | 6 / 4 | `wildwest.jail` · `france.petitionLine` · `renaissance.bankDesk` · `victoria.factoryFloor` · `rome.barracks` · `greece.cyclopsCave` · `ww2.decoyTank` · `viking.ravenPost` · `napoleon.frozenRoad` · `japan.waterClock` | 10/10 |
| 08 | P2 | 6 / 4 | `medieval.nightSoil` · `victoria.chimneySweep` · `ww1.dugout` · `france.wigShop` · `greece.forgeOfGods` · `egypt.ferryLanding` · `rome.oilLamp` · `viking.runestone` · `renaissance.clockTower` · `ww2.blackoutStreet` | 10/10 |
| 09 | P2 | 5 / 5 | `napoleon.courierDesk` · `renaissance.shipyard` · `wildwest.claimOffice` · `japan.bathHouse` · `viking.feastHall` · `greece.sirenRocks` · `ww1.noMansLand` · `egypt.sunBoat` · `france.fountainPump` · `victoria.iceDelivery` | 10/10 |
| 10 | P3 | 5 / 5 | `egypt.palaceAudience` · `greece.theater` · `rome.bathFurnace` · `victoria.sewerWalk` · `ww2.radarHut` · `viking.worldTree` · `medieval.siegePantry` · `wildwest.runawayCart` · `napoleon.signalFlags` · `renaissance.lensBench` | 10/10 |
| 11 | P3 | 6 / 4 | `renaissance.dyeVat` · `france.royalBed` · `medieval.falconYard` · `ww1.pigeonLoft` · `greece.hadesGate` · `viking.lokiNet` · `egypt.scarabDawn` · `japan.riceHuller` · `victoria.mailChute` · `ww2.floatingHarbor` | 10/10 |
| 12 | P3 | 6 / 4 | `napoleon.hatRoom` · `japan.courierInn` · `wildwest.barberChair` · `victoria.photoStudio` · `france.chamberPot` · `ww1.craterStretcher` · `viking.frostHammer` · `greece.goldenFleece` · `rome.arenaLift` · `renaissance.siegeSketch` | 10/10 |
| 13 | P3 | 6 / 4 | `egypt.reedWorkshop` · `greece.olivePress` · `rome.fishSauce` · `ww1.listeningPost` · `ww2.parachuteLoft` · `japan.sandalShop` · `greece.oracleSmoke` · `viking.frozenKeel` · `napoleon.abandonedDrum` · `france.candleGallery` | 10/10 |

Tổng cộng **76 NV và 54 BR**. Khi dựng phim, giữ khoảng 35–50% cú máy B-roll và tối đa ba cú máy nhân vật liên tiếp.

## Phân bổ theo thời kỳ

| Nhóm | Đề xuất | Có trên máy | Có trong Git | Đích |
|---|---:|---:|---:|---:|
| [Ai Cập](#egypt) | 8 | 2 | 5 | 15 |
| [Hy Lạp cổ](#greece) | 10 | 2 | 0 | 12 |
| [La Mã](#rome) | 10 | 2 | 5 | 17 |
| [Viking](#viking) | 6 | 1 | 6 | 13 |
| [Trung cổ](#medieval) | 9 | 5 | 8 | 22 |
| [Nhật Bản](#japan) | 8 | 1 | 7 | 16 |
| [Phục Hưng](#renaissance) | 9 | 0 | 0 | 9 |
| [Cung đình Pháp](#france) | 10 | 0 | 0 | 10 |
| [Thời Napoleon](#napoleon) | 9 | 0 | 0 | 9 |
| [Miền Tây Hoa Kỳ](#wildwest) | 6 | 0 | 7 | 13 |
| [Thời Victoria](#victoria) | 11 | 0 | 0 | 11 |
| [Thế chiến 1](#ww1) | 9 | 0 | 0 | 9 |
| [Thế chiến 2](#ww2) | 9 | 2 | 12 | 23 |
| [Thần thoại](#myth) | 16 | 5 | 0 | 21 |
| **Tổng** | **130** | **20** | **50** | **200** |

## Danh sách chính · 150 mục

Các hàng cùng nhóm được xếp theo đợt. Cảnh có trên máy nằm cuối nhóm để dễ tra trước khi giao việc. Mỗi mã chỉ xuất hiện một lần trong các bảng chi tiết.

<a id="egypt"></a>

### Ai Cập · 10 mục

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `egypt.grainStore` | Kho lúa có thang, đấu đong và cửa xả bị kẹt | NV | 1, 2, 3, 5, 6 | `crowd_heave` `+grain_pour` | P1 · 01 | Xong |
| `egypt.canalGate` | Mực nước tăng, cánh cống nâng dần giữa hai bờ đất | BR | 2, 3, 5, 6 | `river` `rope_creak` | P1 · 02 | Xong |
| `egypt.scribeBench` | Thư lại đếm hàng, bút sậy chấm mực cạnh cuộn giấy | NV | 1, 2, 5, 6 | `quill_scratch` `paper_rustle` | P1 · 04 | Xong |
| `egypt.quarry` | Thợ đục đá dưới mái che, nêm gỗ và dây đo trải dài | NV | 1, 2, 3, 5, 6 | `chisel_stone` `crowd_heave` | P2 · 05 | Xong |
| `egypt.tombLatch` | Chốt cửa mộ trượt, bụi đá rơi xuống bậc thềm | BR | 1, 3, 4, 5 | `stone_drag` `sand_wind` | P2 · 06 | Xong |
| `egypt.ferryLanding` | Bến đò sông Nile, khách bước lên ván giữa các giỏ lau | NV | 2, 3, 4, 5 | `oars` `river` | P2 · 08 | Xong |
| `egypt.palaceAudience` | Sân thiết triều có mái che, người trình lễ vật đứng trước bệ cao | NV | 1, 3, 4, 6 | `crowd_murmur` `footsteps_march` | P3 · 10 | Xong |
| `egypt.reedWorkshop` | Thợ ép dải cói thành tấm trên bàn đá cạnh bờ sông | NV | 1, 3, 5 | `+wood_knock` `river` | P3 · 13 | Xong |
| `egypt.desertWell` | Giếng kéo bằng dây giữa sa mạc | Cả hai | 1, 3, 4, 5 | `rope_creak` `splash` | Dùng ngay | Máy |
| `egypt.brewery` | Giỏ ngũ cốc và bồn ủ sủi bọt | Cả hai | 1, 3, 5, 6 | `+pot_bubble` | Dùng ngay | Máy |

<a id="greece"></a>

### Hy Lạp cổ · 12 mục

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `greece.agora` | Chợ dưới hàng cột, người mua mặc cả bên cân và giỏ ô liu | NV | 1, 3, 4, 5, 6 | `market_bustle` `coin_drop` | P1 · 01 | Xong |
| `greece.harborCrane` | Cần trục bến cảng nâng lưới vò gốm chao sát mặt nước | BR | 1, 2, 3, 4, 5 | `rope_creak` `sea_waves` | P1 · 01 | Xong |
| `greece.symposium` | Tiệc nằm quanh bàn thấp, người rót lỡ nghiêng bình pha rượu | NV | 1, 3, 4, 5, 6 | `crowd_murmur` `gulp` | P1 · 02 | Xong |
| `greece.stormCape` | Sóng trùm mũi đá, cột buồm gãy dạt vào bờ | BR | 2, 3, 4, 5 | `sea_waves` `thunder` | P1 · 02 | Xong |
| `greece.shrine` | Sân đền, người dâng lễ đứng giữa bàn đá và vòng lá | NV | 1, 3, 4, 5, 6 | `torch_ignite` `wind` | P1 · 03 | Xong |
| `greece.delphi` | Bậc đá dẫn vào điện sấm, khách đợi bên chân kiềng | NV | 1, 3, 4, 5 | `wind` `fire_crackle` | P1 · 04 | Xong |
| `greece.gymnasium` | Sân tập, vận động viên mặc áo thử nhấc tạ đá | NV | 1, 3, 5 | `grunts` `crowd_cheer` | P2 · 05 | Xong |
| `greece.minosHall` | Đại sảnh đảo Crete, sứ giả đứng giữa cột đỏ và họa tiết bò | NV | 1, 3, 4, 6 | `footsteps_march` `crowd_murmur` | P2 · 06 | Xong |
| `greece.theater` | Khán đài đá vòng cung, diễn viên đổi mặt nạ bên cánh gà | NV | 1, 4, 5 | `crowd_cheer` `+cloth_rustle` | P3 · 10 | Xong |
| `greece.olivePress` | Đòn ép hạ chậm, người hứng dầu thay bình quá muộn | NV | 1, 3, 5 | `rope_creak` `+water_drip` | P3 · 13 | Xong |
| `greece.court` | Cán cân và bình bỏ phiếu ở tòa | Cả hai | 1, 3, 5, 6 | `crowd_murmur` `coin_drop` | Dùng ngay | Máy |
| `greece.pottery` | Xưởng gốm với bàn xoay và bình vẽ | Cả hai | 1, 3, 5 | `+ceramic_clink` | Dùng ngay | Máy |

<a id="rome"></a>

### La Mã · 12 mục

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `rome.waterCourt` | Sân vòi nước công cộng, người gánh nước chen nhau bên máng | NV | 1, 3, 5, 6 | `splash` `crowd_murmur` | P1 · 01 | Xong |
| `rome.bathHall` | Nhà tắm có mái vòm, khăn quấn và bể nước bốc hơi | NV | 1, 3, 5, 6 | `splash` `+water_drip` | P1 · 02 | Xong |
| `rome.insula` | Phòng thuê trên lầu, bếp than nhỏ cạnh cầu thang hẹp | NV | 1, 3, 5, 6 | `door_creak` `crowd_murmur` | P1 · 03 | Xong |
| `rome.sewerMouth` | Dòng thải từ vòm cống gạch đổ vào sông | BR | 1, 3, 5, 6 | `river` `+water_drip` | P1 · 03 | Xong |
| `rome.latrine` | Nhà vệ sinh công cộng trống, khách đứng cạnh dãy ghế đá | NV | 1, 3, 5, 6 | `river` `+water_drip` | P2 · 05 | Xong |
| `rome.barracks` | Phòng lính, tân binh tìm dép giữa các giường gỗ | NV | 1, 2, 3, 5 | `footsteps_march` `sword_draw` | P2 · 07 | Xong |
| `rome.oilLamp` | Bấc đèn dầu tàn, giọt dầu cuối cùng chảy qua miệng bình | BR | 1, 3, 5, 6 | `fire_crackle` `+water_drip` | P2 · 08 | Xong |
| `rome.bathFurnace` | Thợ lò tiếp củi dưới sàn gạch nâng của nhà tắm | NV | 1, 3, 5, 6 | `fire_crackle` `shovel_dig` | P3 · 10 | Xong |
| `rome.arenaLift` | Tời dây nâng sàn gỗ qua cửa sập đấu trường | BR | 1, 2, 5 | `rope_creak` `chains` | P3 · 12 | Xong |
| `rome.fishSauce` | Thợ mở nắp chum cá muối giữa sân phơi ven biển | NV | 1, 3, 5 | `+ceramic_clink` `sea_waves` | P3 · 13 | Xong |
| `rome.fullery` | Xưởng giặt có bồn và dây phơi | Cả hai | 1, 3, 5, 6 | `splash` `+cloth_rustle` | Dùng ngay | Máy |
| `rome.bakery` | Lò vòm và bánh mì có khía | Cả hai | 1, 3, 5, 6 | `fire_crackle` | Dùng ngay | Máy |

<a id="viking"></a>

### Viking · 7 mục

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `viking.boatYard` | Thợ đóng tàu thử tấm ván cong trên sườn thuyền | NV | 1, 2, 3, 4, 5 | `hammer_anvil` `rope_creak` | P1 · 02 | Xong |
| `viking.smokeHouse` | Nhà hun cá, người treo mẻ mới trên giàn ám khói | NV | 1, 3, 5, 6 | `fire_crackle` `+cloth_rustle` | P1 · 04 | Xong |
| `viking.assembly` | Hội nghị ngoài trời, người tranh chấp bước lên tảng đá | NV | 1, 2, 3, 5 | `crowd_murmur` `wind` | P2 · 06 | Xong |
| `viking.ravenPost` | Quạ đậu trên cọc bến, đôi cánh mở về phía biển | BR | 2, 3, 4 | `+raven_call` `sea_waves` | P2 · 07 | Xong |
| `viking.runestone` | Cận đường khắc trên đá, ánh sáng lướt qua rãnh đục | BR | 3, 4, 5 | `chisel_stone` `wind` | P2 · 08 | Xong |
| `viking.frozenKeel` | Băng rạn dọc sống thuyền mắc cạn bên vịnh | BR | 2, 3, 5 | `+ice_crack` `rope_creak` | P3 · 13 | Xong |
| `viking.winterCamp` | Lều và lửa trại giữa tuyết | Cả hai | 1, 2, 3, 5 | `campfire` `wind` | Dùng ngay | Máy |

<a id="medieval"></a>

### Trung cổ · 14 mục

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `medieval.tollGate` | Trạm thu phí có thanh chắn, cân hàng và túi tiền rơi | NV | 1, 2, 3, 5, 6 | `coin_drop` `horse_neigh` | P1 · 01 | Xong |
| `medieval.millGears` | Dòng nước quay guồng, bánh răng kéo cối xay bột | BR | 1, 3, 5, 6 | `river` `+mill_gears` | P1 · 01 | Xong |
| `medieval.forge` | Lò rèn sửa móng ngựa và giáp, bễ ép than đỏ | NV | 1, 2, 3, 5, 6 | `hammer_anvil` `fire_crackle` | P1 · 03 | Xong |
| `medieval.townCourt` | Phòng xử địa phương, thư ký mở sổ trước nguyên đơn | NV | 1, 3, 5, 6 | `paper_rustle` `crowd_murmur` | P1 · 04 | Xong |
| `medieval.apothecary` | Quầy bào chế, người bán giã lá và cân lọ thuốc | NV | 1, 3, 5, 6 | `+mortar_grind` `coin_drop` | P2 · 05 | Xong |
| `medieval.drawbridge` | Xích nâng cầu, bánh xe cuối cùng suýt mắc khe sàn | BR | 1, 2, 3, 5, 6 | `chains` `rope_creak` | P2 · 06 | Xong |
| `medieval.nightSoil` | Người dọn chất thải kéo thùng kín qua ngõ hẹp | NV | 1, 3, 5, 6 | `+cart_rattle` `+mud_squelch` | P2 · 08 | Xong |
| `medieval.siegePantry` | Chuột kéo vụn bánh giữa các giá lương trống trong thành | BR | 2, 3, 5 | `+mouse_squeak` `door_creak` | P3 · 10 | Xong |
| `medieval.falconYard` | Người giữ chim đưa găng tay khi chim đáp nhầm giá | NV | 1, 3, 6 | `+wing_flap` `wind` | P3 · 11 | Xong |
| `medieval.pillory` | Cùm gỗ và cà chua bay, chỉ dùng như trò đùa | Cả hai | 1, 5 | `pop` `crowd_murmur` | Dùng ngay | Máy |
| `medieval.siegeFail` | Cần máy công thành gãy, bánh rời trục | Cả hai | 1, 2, 3 | `catapult` `+wood_snap` | Dùng ngay | Máy |
| `medieval.royalBath` | Bồn tắm bốc hơi bên bình nước và vương miện | Cả hai | 1, 3, 5, 6 | `splash` `+water_drip` | Dùng ngay | Máy |
| `medieval.throne` | Ngai bọc nhung, vương miện nghiêng | Cả hai | 1, 2, 4, 6 | `crowd_murmur` | Dùng ngay | Máy |
| `medieval.icehouse` | Ròng rọc nâng băng trong hầm đá | Cả hai | 1, 3, 5, 6 | `rope_creak` `+ice_crack` | Dùng ngay | Máy |

<a id="japan"></a>

### Nhật Bản · 9 mục

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `japan.fishAuction` | Quầy cá, người bán giơ giỏ cạnh thuyền vừa cập bến | NV | 1, 3, 5 | `market_bustle` `splash` | P1 · 03 | Xong |
| `japan.fireWatch` | Tháp canh nổi giữa mái gỗ, khói luồn qua phố | BR | 1, 2, 3, 5 | `gong` `fire_crackle` | P1 · 04 | Xong |
| `japan.checkpoint` | Cổng kiểm soát đường bộ, lính gác đối chiếu giấy thông hành | NV | 1, 2, 3, 5, 6 | `paper_rustle` `footsteps_march` | P2 · 06 | Xong |
| `japan.waterClock` | Nước chuyển giữa các bình chia tầng cạnh đèn dầu | BR | 1, 5, 6 | `+water_drip` `temple_bell` | P2 · 07 | Xong |
| `japan.bathHouse` | Khách mặc áo choàng chờ cạnh tủ đồ và xô gỗ | NV | 1, 3, 5, 6 | `splash` `crowd_murmur` | P2 · 09 | Xong |
| `japan.riceHuller` | Búa gỗ chạy bằng nước giã gạo theo nhịp | BR | 1, 3, 5 | `river` `+wood_knock` | P3 · 11 | Xong |
| `japan.courierInn` | Người chạy trạm thay dép cạnh mành tre và túi thư | NV | 1, 3, 5 | `door_creak` `heavy_breathing` | P3 · 12 | Xong |
| `japan.sandalShop` | Thợ buộc quai dép rơm, khách thử đôi lệch cỡ | NV | 1, 3, 5 | `+brush_scrape` `market_bustle` | P3 · 13 | Xong |
| `japan.floodBridge` | Cầu gãy giữa dòng lũ | Cả hai | 1, 2, 3, 5 | `rain` `river` | Dùng ngay | Máy |

<a id="renaissance"></a>

### Phục Hưng · 9 mục

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `renaissance.printShop` | Thợ xếp chữ và kéo cần máy in cạnh giàn phơi giấy | NV | 1, 2, 5, 6 | `paper_rustle` `+press_thump` | P1 · 02 | Xong |
| `renaissance.waxSeal` | Sáp nóng nhỏ lên thư gấp, ấn đồng hạ xuống | BR | 1, 2, 5, 6 | `paper_rustle` `+seal_press` | P1 · 04 | Xong |
| `renaissance.anatomyHall` | Giảng đường vòng cung, thầy chỉ mô hình xương trên bàn | NV | 1, 3, 5, 6 | `crowd_murmur` `quill_scratch` | P2 · 06 | Xong |
| `renaissance.bankDesk` | Bàn đổi tiền, chủ quầy cân xu và phát hiện đồng nhẹ | NV | 1, 2, 5, 6 | `coin_drop` `quill_scratch` | P2 · 07 | Xong |
| `renaissance.clockTower` | Bánh răng đồng kéo búa chuông phía trên mái ngói | BR | 1, 3, 5, 6 | `clock_tick` `+bell_toll` | P2 · 08 | Xong |
| `renaissance.shipyard` | Thợ trét khe gỗ dưới thân tàu kê trên giá | NV | 2, 3, 5, 6 | `hammer_anvil` `rope_creak` | P2 · 09 | Xong |
| `renaissance.lensBench` | Qua thấu kính, vết xước nhỏ trên đồng xu hiện rõ | BR | 1, 5, 6 | `coin_drop` `+glass_clink` | P3 · 10 | Xong |
| `renaissance.dyeVat` | Thợ nhuộm kéo dải vải hai màu khỏi vạc nóng | NV | 1, 3, 5 | `splash` `+cloth_rustle` | P3 · 11 | Xong |
| `renaissance.siegeSketch` | Bản vẽ máy công thành trên giấy cạnh mô hình bung lò xo | BR | 1, 2, 5, 6 | `paper_rustle` `boing` | P3 · 12 | Xong |

<a id="france"></a>

### Cung đình Pháp · 10 mục

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `france.palaceKitchen` | Bếp cung điện, đầu bếp xoay xiên quay cạnh nồi sôi | NV | 1, 3, 5, 6 | `fire_crackle` `+pot_bubble` | P1 · 01 | Xong |
| `france.washStand` | Cận chậu rửa, khăn gấp và bình nước có quai nghiêng đổ | BR | 1, 3, 5, 6 | `splash` `+ceramic_clink` | P1 · 02 | Xong |
| `france.dressingRoom` | Phòng thay lễ phục, hầu cận xoay xở với nhiều lớp áo | NV | 1, 3, 5, 6 | `+cloth_rustle` `crowd_murmur` | P1 · 04 | Xong |
| `france.perfumeBench` | Ống chưng cất nhỏ giọt vào lọ nước hoa có nút mài | BR | 1, 5, 6 | `+water_drip` `+glass_clink` | P2 · 05 | Xong |
| `france.petitionLine` | Hành lang chờ yết kiến, người ôm đơn lách qua hàng dài | NV | 1, 5, 6 | `paper_rustle` `crowd_murmur` | P2 · 07 | Xong |
| `france.wigShop` | Thợ tóc phủ phấn lên bộ tóc giả cao quá đầu | NV | 1, 5, 6 | `+brush_scrape` `pop` | P2 · 08 | Xong |
| `france.fountainPump` | Nước phun hụt nhịp ở bể tượng khi guồng bơm dừng | BR | 1, 5, 6 | `splash` `+mill_gears` | P2 · 09 | Xong |
| `france.royalBed` | Nghi thức thức dậy, cận thần chen quanh màn giường | NV | 1, 5, 6 | `+cloth_rustle` `crowd_murmur` | P3 · 11 | Xong |
| `france.chamberPot` | Người hầu tìm dụng cụ vệ sinh sau bình phong gấp | NV | 1, 5, 6 | `+ceramic_clink` `door_creak` | P3 · 12 | Xong |
| `france.candleGallery` | Ánh nến tắt dần dọc dãy gương, sáp đọng thành tầng | BR | 1, 5, 6 | `wind` `fire_crackle` | P3 · 13 | Xong |

<a id="napoleon"></a>

### Thời Napoleon · 9 mục

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `napoleon.wagonAxle` | Trục xe tiếp tế gãy, bánh lăn xuống dốc và bao hàng đổ | BR | 1, 2, 3, 5 | `rope_creak` `+wood_snap` | P1 · 01 | Xong |
| `napoleon.aidTent` | Lều quân y, cáng trống và bàn cuộn băng vải | NV | 2, 3, 5, 6 | `heavy_breathing` `artillery_distant` | P1 · 03 | Xong |
| `napoleon.bridgeJam` | Xe hàng kẹt trên cầu phao, hai đầu cầu nhấp nhô | BR | 1, 2, 3, 5 | `river` `rope_creak` | P1 · 04 | Xong |
| `napoleon.bivouac` | Lính vá áo cạnh lửa trại, nồi nhỏ treo trên súng kê chéo | NV | 1, 2, 3, 5 | `campfire` `horse_neigh` | P2 · 06 | Xong |
| `napoleon.frozenRoad` | Vết bánh xe trên đường băng, khăn choàng vướng cành trụi | BR | 2, 3, 5 | `wind` `horse_gallop` | P2 · 07 | Xong |
| `napoleon.courierDesk` | Người đưa tin mở túi thư bên bản đồ và nến sắp tắt | NV | 1, 2, 5, 6 | `paper_rustle` `horse_neigh` | P2 · 09 | Xong |
| `napoleon.signalFlags` | Cờ hiệu đổi hướng trong khói, cột thứ hai khuất dần | BR | 2, 3, 5 | `wind` `musket_volley` | P3 · 10 | Xong |
| `napoleon.hatRoom` | Sĩ quan thử nhầm mũ trong phòng quân phục trước lễ duyệt binh | NV | 1, 2, 6 | `+cloth_rustle` `footsteps_march` | P3 · 12 | Xong |
| `napoleon.abandonedDrum` | Trống trận lăn xuống rãnh, mặt da rung khi pháo vọng | BR | 2, 3, 5 | `war_drums` `artillery_distant` | P3 · 13 | Xong |

<a id="wildwest"></a>

### Miền Tây Hoa Kỳ · 6 mục

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `wildwest.waterStop` | Trạm đổi ngựa, hành khách vét nước trong máng | NV | 1, 2, 3, 5 | `horse_neigh` `splash` | P1 · 03 | Xong |
| `wildwest.telegraphKey` | Cần điện báo gõ, dải giấy chạy cạnh cuộn dây | BR | 1, 2, 5, 6 | `morse` `paper_rustle` | P2 · 05 | Xong |
| `wildwest.jail` | Phòng giam thị trấn, cai ngục mò chùm chìa khóa sau song sắt | NV | 1, 2, 3, 5 | `chains` `door_creak` | P2 · 07 | Xong |
| `wildwest.claimOffice` | Người đào vàng đổ túi cát lên cân trước viên chức | NV | 1, 3, 5 | `coin_drop` `quill_scratch` | P2 · 09 | Xong |
| `wildwest.runawayCart` | Xe mỏ không người lao qua đường ray cong rồi mất hút | BR | 1, 2, 3, 5 | `+rail_clatter` `+wood_snap` | P3 · 10 | Xong |
| `wildwest.barberChair` | Khách ngồi ghế cắt tóc, khăn nóng che kín mắt | NV | 1, 3, 5, 6 | `+scissor_snip` `+cloth_rustle` | P3 · 12 | Xong |

<a id="victoria"></a>

### Thời Victoria · 11 mục

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `victoria.streetDrain` | Nước rửa đường cuốn rác qua song cống tắc | BR | 1, 3, 5, 6 | `rain` `splash` | P1 · 01 | Xong |
| `victoria.lodgingHouse` | Nhà trọ chật, người thuê giành góc giường cạnh lò sưởi | NV | 1, 3, 5, 6 | `door_creak` `fire_crackle` | P1 · 02 | Xong |
| `victoria.pumpHandle` | Tay bơm giật từng nhịp, nước đục nhỏ vào xô | BR | 1, 3, 5, 6 | `+pump_squeak` `splash` | P1 · 03 | Xong |
| `victoria.laundry` | Xưởng giặt, thợ quay trục ép khiến tấm khăn cuộn ngược | NV | 1, 3, 5, 6 | `splash` `+roller_creak` | P2 · 05 | Xong |
| `victoria.gasLamp` | Dãy đèn khí sáng dần trong sương phố | BR | 1, 3, 5, 6 | `torch_ignite` `wind` | P2 · 06 | Xong |
| `victoria.factoryFloor` | Công nhân né cuộn chỉ tuột dưới dãy trục truyền động | NV | 1, 3, 5, 6 | `+mill_gears` `+loom_clack` | P2 · 07 | Xong |
| `victoria.chimneySweep` | Thợ quét ống khói kéo chổi, muội than phủ tấm trải | NV | 1, 3, 5, 6 | `+brush_scrape` `heavy_breathing` | P2 · 08 | Xong |
| `victoria.iceDelivery` | Tảng băng trượt khỏi xe, tan thành vệt trước bậc cửa | BR | 1, 3, 5, 6 | `+cart_rattle` `+ice_crack` | P2 · 09 | Xong |
| `victoria.sewerWalk` | Người kiểm tra giơ đèn dưới đường hầm gạch ngập mắt cá | NV | 1, 3, 5 | `river` `+water_drip` | P3 · 10 | Xong |
| `victoria.mailChute` | Thư dồn ở máng phân loại rồi tràn khỏi túi vải | BR | 1, 5, 6 | `paper_rustle` `+cloth_rustle` | P3 · 11 | Xong |
| `victoria.photoStudio` | Người chụp cố giữ dáng khi chân giá đỡ tụt xuống | NV | 1, 5, 6 | `+wood_knock` `+cloth_rustle` | P3 · 12 | Xong |

<a id="ww1"></a>

### Thế chiến 1 · 9 mục

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `ww1.fieldKitchen` | Bếp dã chiến, lính chìa bát trước nồi súp cạn | NV | 1, 2, 3, 5 | `crowd_murmur` `+tin_clink` | P1 · 01 | Xong |
| `ww1.bootMud` | Một chiếc ủng rỗng từ từ chìm trong hố bùn | BR | 1, 2, 3, 5 | `rain` `+mud_squelch` | P1 · 02 | Xong |
| `ww1.railPlatform` | Sân ga tiễn quân, hành lý chất chồng cạnh toa tàu | NV | 2, 3, 5, 6 | `+steam_whistle` `crowd_murmur` | P1 · 04 | Xong |
| `ww1.messageWire` | Dây liên lạc đứt bên vũng nước, đầu dây đung đưa | BR | 2, 3, 5 | `artillery_distant` `wind` | P2 · 05 | Xong |
| `ww1.dugout` | Hầm ngủ, lính chia giường tầng bên vách thấm nước | NV | 1, 2, 3, 5 | `+water_drip` `artillery_distant` | P2 · 08 | Xong |
| `ww1.noMansLand` | Dây thép và hố pháo ngập nước dưới pháo sáng | BR | 2, 3, 5 | `artillery_distant` `wind` | P2 · 09 | Xong |
| `ww1.pigeonLoft` | Lính liên lạc tìm ống thư giữa dãy ô nuôi bồ câu | NV | 1, 2, 5 | `+wing_flap` `paper_rustle` | P3 · 11 | Xong |
| `ww1.craterStretcher` | Hai người khiêng cáng trống bị kẹt ở khúc ngoặt hào | NV | 2, 3, 5 | `grunts` `+mud_squelch` | P3 · 12 | Xong |
| `ww1.listeningPost` | Người gác áp tai vào thiết bị nghe cạnh cửa hầm | NV | 2, 3, 5 | `heartbeat` `artillery_distant` | P3 · 13 | Xong |

<a id="ww2"></a>

### Thế chiến 2 · 11 mục

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `ww2.rationQueue` | Quầy phân phối, người giữ phiếu đối diện kệ hàng thưa | NV | 1, 2, 3, 5 | `paper_rustle` `crowd_murmur` | P1 · 02 | Xong |
| `ww2.supplyDrop` | Dù chở hàng vướng ngọn cây, kiện treo đung đưa | BR | 1, 2, 3, 5 | `plane_pass` `rope_creak` | P1 · 03 | Xong |
| `ww2.blackoutCellar` | Gia đình trú trong hầm, đèn dầu rung và vữa rơi | NV | 1, 2, 3, 5 | `siren_air_raid` `explosion_far` | P2 · 05 | Xong |
| `ww2.fieldHospital` | Y tá chuyển băng vải qua dãy giường dã chiến | NV | 2, 3, 5 | `heavy_breathing` `plane_pass` | P2 · 06 | Xong |
| `ww2.decoyTank` | Mô hình xe tăng bơm hơi xẹp dần giữa bãi cỏ | BR | 1, 2, 5 | `+air_hiss` `wind` | P2 · 07 | Xong |
| `ww2.blackoutStreet` | Cửa chớp lần lượt khép, phố tối dần khi còi vang | BR | 2, 3, 5 | `siren_air_raid` `door_creak` | P2 · 08 | Xong |
| `ww2.radarHut` | Nhân viên trực theo dõi vệt sáng quét màn hiện sóng | NV | 2, 3, 5 | `radio_static` `morse` | P3 · 10 | Xong |
| `ww2.floatingHarbor` | Sóng nâng hạ đoạn cầu nổi cạnh tàu tiếp tế | BR | 2, 3, 5 | `ship_horn` `sea_waves` | P3 · 11 | Xong |
| `ww2.parachuteLoft` | Thợ kiểm tra dây dù giữa các bàn gấp vải dài | NV | 1, 2, 5 | `+cloth_rustle` `rope_creak` | P3 · 13 | Xong |
| `ww2.mudJeep` | Jeep sa lầy, bùn văng quanh bánh | Cả hai | 1, 2, 3, 5 | `+mud_squelch` `+engine_rev` | Dùng ngay | Máy |
| `ww2.nightRaid` | Phi đội qua tháp đồng hồ, đèn pha và lửa trên phố | BR | 2, 3, 5 | `bomber_flyover` `explosion_far` | Dùng ngay | Máy |

<a id="myth"></a>

### Thần thoại · 21 mục

Ưu tiên thần thoại Hy Lạp (10 mới), rồi Bắc Âu (4 mới), sau đó Ai Cập (2 mới). Xếp ngựa gỗ thành Troy vào nhóm truyền thuyết. Sảnh Minos được tính một lần trong nhóm Hy Lạp cổ vì dùng được như bối cảnh cung điện.

#### Hy Lạp cổ

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `greece.styxFerry` | Thuyền trống rẽ sương trên sông Styx, đồng xu trong lòng thuyền | BR | 3, 4 | `oars` `coin_drop` | P1 · 03 | Xong |
| `greece.prometheusFire` | Tàn lửa trong thân cây bén vào đống củi đầu tiên | BR | 3, 4, 5, 6 | `torch_ignite` `fire_crackle` | P1 · 04 | Xong |
| `greece.pandoraJar` | Nắp chum nhấc lên, bóng khói thoát ra qua khe | BR | 1, 3, 4 | `+ceramic_clink` `wind` | P2 · 05 | Xong |
| `greece.icarusWings` | Sáp chảy khỏi đôi cánh đặt trên gờ đá, lông bay ra biển | BR | 1, 3, 4, 5 | `wind` `sea_waves` | P2 · 06 | Xong |
| `greece.cyclopsCave` | Hang khổng lồ, người lữ hành núp sau bánh phô mai và vò sữa | NV | 1, 3, 4 | `stone_drag` `+sheep_bleat` | P2 · 07 | Xong |
| `greece.forgeOfGods` | Lò rèn thần linh, thợ thử khiên đồng dưới búa tự động | NV | 1, 2, 4, 6 | `hammer_anvil` `thunder` | P2 · 08 | Xong |
| `greece.sirenRocks` | Buồm rách mắc trên đá, dây trói căng quanh cột buồm | BR | 2, 3, 4 | `sea_waves` `rope_creak` | P2 · 09 | Xong |
| `greece.hadesGate` | Khách lạc đường đối diện ba bóng đầu chó sau cổng đồng | NV | 3, 4 | `chains` `+dog_growl` | P3 · 11 | Xong |
| `greece.goldenFleece` | Bộ lông cừu vàng lay trên cành phía trên vệt vảy rồng | BR | 3, 4 | `wind` `+cloth_rustle` | P3 · 12 | Xong |
| `greece.oracleSmoke` | Khói từ kiềng đồng cuộn thành bóng chim rồi tan | BR | 3, 4 | `fire_crackle` `wind` | P3 · 13 | Xong |
| `greece.woodenHorse` | Ngựa gỗ trước thành Troy trong truyền thuyết | Cả hai | 1, 2, 4 | `rope_creak` `+cart_rattle` | Dùng ngay | Máy |
| `greece.olympus` | Đền trên mây, sét lóe bên sườn núi | Cả hai | 4, 6 | `thunder` `wind` | Dùng ngay | Máy |
| `greece.labyrinth` | Cuộn chỉ ở cổng mê cung | Cả hai | 1, 3, 4 | `heartbeat` `wind` | Dùng ngay | Máy |

#### Bắc Âu

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `viking.feastHall` | Đại sảnh Valhalla, ghế dài bên khiên vàng và cốc sừng | NV | 1, 3, 4, 6 | `crowd_cheer` `+cup_clink` | P2 · 09 | Xong |
| `viking.worldTree` | Ba rễ cây thế giới bắc qua giếng, lá sáng rơi chậm | BR | 3, 4 | `wind` `+water_drip` | P3 · 10 | Xong |
| `viking.lokiNet` | Bờ thác trong chuyện Loki, tấm lưới kéo lên chỉ còn rong | NV | 1, 3, 4 | `river` `splash` | P3 · 11 | Xong |
| `viking.frostHammer` | Búa thần đóng băng trên bàn tiệc, cốc rung theo tiếng sấm | BR | 1, 2, 4 | `thunder` `+ice_crack` | P3 · 12 | Xong |
| `viking.bifrost` | Cầu vồng dẫn tới Asgard | Cả hai | 3, 4 | `wind` `thunder` | Dùng ngay | Máy |

#### Ai Cập

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `egypt.sunBoat` | Thuyền mặt trời trôi giữa cổng đêm, đĩa sáng sau mũi thuyền | BR | 3, 4 | `oars` `fire_crackle` | P2 · 09 | Xong |
| `egypt.scarabDawn` | Bọ hung đẩy đĩa sáng qua cồn cát trong tích Khepri | BR | 3, 4 | `sand_wind` `stone_drag` | P3 · 11 | Xong |
| `egypt.duat` | Cân trái tim và lông vũ trong cõi âm | Cả hai | 4, 6 | `chains` `fire_crackle` | Dùng ngay | Máy |

## Phụ lục · 50 cảnh gốc trong Git

Đối chiếu các bối cảnh ở `engine/web/sets.js`, `era_worlds.js`, `ww2_world.js` và cảnh phụ ở `broll.js`. Tên dưới đây là tên gọi trong mã dựng phim. Hai phiên bản phố miền Tây có cách dựng riêng, một cho nhân vật và một cho cảnh phụ. Không cộng thêm các công cụ chung như bản đồ, cận vật thể, hiệu ứng thời tiết, cảnh ngắt lời hay bối cảnh riêng trong demo.

Có thể tham khảo riêng `gizaVillage`, `gizaRamp` và `gizaBakery` trong `examples/egypt/src/05_world.js`. Ba cảnh mẫu này chưa được tính thành mục dùng chung.

### Ai Cập · 5 cảnh gốc

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `SET.egypt` | Cao nguyên Giza với ba kim tự tháp | NV | 3, 4, 5, 6 | `sand_wind` | Dùng ngay | Git |
| `BROLL.egypt.pyramidsDawn` | Bình minh trên các mặt đá và tầng cát | BR | 3, 4, 5, 6 | `sand_wind` `wind` | Dùng ngay | Git |
| `BROLL.egypt.nileBoats` | Thuyền buồm qua bãi sậy sông Nile | BR | 2, 3, 4, 5 | `river` `oars` | Dùng ngay | Git |
| `BROLL.egypt.templePillars` | Hàng cột đền trong ánh xiên | BR | 3, 4, 5, 6 | `wind` | Dùng ngay | Git |
| `BROLL.egypt.desertDunes` | Cát lượn qua đường chân trời | BR | 2, 3, 4, 5 | `sand_wind` | Dùng ngay | Git |

### La Mã · 5 cảnh gốc

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `SET.rome` | Phố lát đá trước cửa nhà La Mã | NV | 1, 2, 3, 5, 6 | `market_bustle` `crowd_murmur` | Dùng ngay | Git |
| `BROLL.rome.aqueductPan` | Cầu dẫn nước qua thung lũng | BR | 2, 3, 5, 6 | `birds_morning` `wind` | Dùng ngay | Git |
| `BROLL.rome.forumColumns` | Hàng cột cẩm thạch và cờ rủ | BR | 1, 2, 5, 6 | `crowd_murmur` `wind` | Dùng ngay | Git |
| `BROLL.rome.galleysAtSea` | Đoàn thuyền chèo trên biển | BR | 2, 3, 4, 5 | `oars` `sea_waves` | Dùng ngay | Git |
| `BROLL.rome.romanRoad` | Đường đá giữa hai hàng thông | BR | 2, 3, 5 | `marching_legion` | Dùng ngay | Git |

### Viking · 6 cảnh gốc

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `VIKING.fjordShore` | Bờ vịnh bên núi và nước lạnh | NV | 2, 3, 4, 5 | `sea_waves` `wind` | Dùng ngay | Git |
| `VIKING.longhouse` | Gian nhà dài quanh bếp lửa | NV | 1, 3, 4, 5, 6 | `campfire` `crowd_murmur` | Dùng ngay | Git |
| `VIKING.raidBeach` | Bãi đổ bộ sát mép nước | NV | 2, 3, 4 | `war_horn` `sea_waves` | Dùng ngay | Git |
| `BROLL.viking.longshipsFjord` | Thuyền dài chở khiên qua vịnh | BR | 2, 3, 4, 5 | `oars` `sea_waves` | Dùng ngay | Git |
| `BROLL.viking.snowyMountains` | Đỉnh núi bị tuyết che mờ | BR | 2, 3, 4 | `wind` | Dùng ngay | Git |
| `BROLL.viking.meadHallFire` | Cận thanh kiếm trên bàn gỗ hắt ánh lửa | BR | 1, 2, 4 | `fire_crackle` | Dùng ngay | Git |

### Trung cổ · 8 cảnh gốc

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `MEDIEVAL.castleCourtyard` | Sân thành có cổng và cờ hiệu | NV | 1, 2, 3, 5, 6 | `footsteps_march` `wind` | Dùng ngay | Git |
| `MEDIEVAL.tavern` | Quán trọ bên lò sưởi | NV | 1, 2, 3, 5 | `crowd_murmur` `fire_crackle` | Dùng ngay | Git |
| `MEDIEVAL.villageSquare` | Quảng trường làng và dãy nhà gỗ | NV | 1, 2, 3, 5, 6 | `market_bustle` | Dùng ngay | Git |
| `MEDIEVAL.battlefieldCamp` | Trại quân giữa các lều vải | NV | 1, 2, 3, 5 | `war_drums` `campfire` | Dùng ngay | Git |
| `BROLL.medieval.castleFog` | Tường thành hiện trong sương | BR | 2, 3, 4, 6 | `wind` | Dùng ngay | Git |
| `BROLL.medieval.torchWall` | Đuốc cháy dọc tường đá | BR | 2, 3, 4, 6 | `fire_crackle` | Dùng ngay | Git |
| `BROLL.medieval.marketDistance` | Mái quầy chợ trước dãy nhà | BR | 1, 3, 5, 6 | `market_bustle` | Dùng ngay | Git |
| `BROLL.medieval.rainyFields` | Cánh đồng mờ trong mưa | BR | 2, 3, 5 | `rain` `wind` | Dùng ngay | Git |

### Nhật Bản · 7 cảnh gốc

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `JAPAN.castleGate` | Cửa thành và lối vào | NV | 1, 2, 3, 5, 6 | `footsteps_march` | Dùng ngay | Git |
| `JAPAN.tatamiHall` | Phòng tatami với vách trượt | NV | 1, 3, 5, 6 | `+cloth_rustle` | Dùng ngay | Git |
| `JAPAN.bambooPath` | Đường xuyên rừng trúc | NV | 2, 3, 4, 5 | `wind` | Dùng ngay | Git |
| `JAPAN.villageBridge` | Cầu làng bắc qua nước | NV | 1, 2, 3, 5 | `river` | Dùng ngay | Git |
| `BROLL.japan.toriiMist` | Cổng torii trong sương | BR | 3, 4, 5 | `wind` | Dùng ngay | Git |
| `BROLL.japan.pagodaBlossoms` | Mái tháp giữa cánh hoa rơi | BR | 3, 4, 5 | `birds_morning` `wind` | Dùng ngay | Git |
| `BROLL.japan.bambooWind` | Bụi trúc nghiêng theo gió | BR | 2, 3, 4 | `wind` | Dùng ngay | Git |

### Miền Tây Hoa Kỳ · 7 cảnh gốc

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `WILDWEST.dustyMainStreet` | Phố chính miền biên viễn | NV | 1, 2, 3, 5 | `horse_gallop` `wind` | Dùng ngay | Git |
| `WILDWEST.saloonInterior` | Quầy rượu và cửa ra vào | NV | 1, 2, 3, 5 | `door_creak` `crowd_murmur` | Dùng ngay | Git |
| `WILDWEST.canyonTrail` | Lối mòn qua hẻm đá | NV | 2, 3, 5 | `wind` `horse_neigh` | Dùng ngay | Git |
| `WILDWEST.railroadDepot` | Nhà ga và tháp nước | NV | 1, 2, 3, 5, 6 | `+steam_whistle` | Dùng ngay | Git |
| `BROLL.wildwest.canyonHorizon` | Đường chân trời trên hẻm núi | BR | 2, 3, 5 | `wind` | Dùng ngay | Git |
| `BROLL.wildwest.dustyMainStreet` | Dãy mặt tiền cửa hiệu qua bụi | BR | 1, 2, 3, 5 | `wind` | Dùng ngay | Git |
| `BROLL.wildwest.desertSunset` | Mặt trời lặn sau bụi sa mạc | BR | 2, 3, 5 | `wind` `crickets` | Dùng ngay | Git |

### Thế chiến 2 · 12 cảnh gốc

| Mã cảnh | Mô tả hình ảnh | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `WW2.trench` | Lòng chiến hào có bao cát | NV | 1, 2, 3, 5 | `artillery_distant` | Dùng ngay | Git |
| `WW2.bombedVillage` | Phố làng đổ nát sau trận đánh | NV | 2, 3, 5 | `explosion_far` `wind` | Dùng ngay | Git |
| `WW2.beachLanding` | Bãi đổ bộ có chướng ngại | NV | 2, 3, 5 | `sea_waves` `artillery_distant` | Dùng ngay | Git |
| `WW2.armyCamp` | Dãy lều và khu hậu cần | NV | 1, 2, 3, 5 | `footsteps_march` | Dùng ngay | Git |
| `WW2.homeFront` | Bếp gia đình bên radio | NV | 1, 2, 3, 5, 6 | `radio_static` `clock_tick` | Dùng ngay | Git |
| `WW2.mapRoom` | Bàn bản đồ và thông tin liên lạc | NV | 1, 2, 5 | `morse` `paper_rustle` | Dùng ngay | Git |
| `BROLL.ww2.trenchTrack` | Máy quay lướt qua dây thép và bao cát | BR | 2, 3, 5 | `wind` `artillery_distant` | Dùng ngay | Git |
| `BROLL.ww2.planesFormation` | Phi đội bay giữa các cụm khói | BR | 2, 3, 5 | `plane_pass` | Dùng ngay | Git |
| `BROLL.ww2.shipsAtSea` | Tàu và xuồng đổ bộ nhấp nhô trên sóng | BR | 2, 3, 5 | `sea_waves` `boat_engine` | Dùng ngay | Git |
| `BROLL.ww2.artilleryHorizon` | Chớp pháo trên đường chân trời | BR | 2, 3, 5 | `artillery_distant` | Dùng ngay | Git |
| `BROLL.ww2.ruinedStreet` | Phố vỡ gạch có tùy chọn xe chạy ngang | BR | 2, 3, 5 | `wind` `explosion_far` | Dùng ngay | Git |
| `BROLL.ww2.searchlightsSky` | Đèn pha quét trên mái nhà tối | BR | 2, 3, 5 | `wind` `plane_pass` | Dùng ngay | Git |

## Quy trình sau khi duyệt

1. Làm 10 cảnh theo đợt. Với thời kỳ mới, bổ sung mục thời kỳ và lệnh tạo dự án khi triển khai cảnh đầu tiên. Đăng ký từ khóa B-roll và bối cảnh trong bộ lập cảnh, kèm mô tả ngắn.
2. Dùng phong cách hoạt hình 2.5D, nét viền đậm và năm lớp parallax ở 0,2 / 0,45 / 0,88 / 1 / 1,25. Giữ nguyên preset máy quay và thẻ địa danh. Không bật SwiftShader, thêm bảng chữ hoặc dùng nhiều hạt hiệu ứng.
3. Mỗi cảnh mới nhận `tod` gồm `dawn`, `day`, `dusk`, `night` và `weather` gồm `none`, `rain`, `snow`, `fog`. Kiểm tra cả 16 tổ hợp. Với nội thất, cho thấy thời tiết qua cửa, ánh sáng hoặc sân ngoài. Chọn biến thể phù hợp địa lý và câu chuyện khi dựng phim.
4. Tạo dự án thử, trộn tiếng nếu có lời, chạy QC và đọc `out/qc_report.txt`. Chỉ đánh dấu hoàn thành khi `errors=0`. Ghi lại cảnh báo. Render đoạn ngắn, dùng `--silent` nếu chưa có bản trộn. Không suy ra kết quả QC chỉ từ mã thoát.
5. Xuất một ảnh ghép 5 × 2 theo đúng thứ tự đợt, kèm 2–3 khung hình tiêu biểu để xem trước commit. Chỉ đưa tên mã vào chú thích ngoài hình phim. Không đưa ảnh, video, khung hình hoặc dự án tạm vào Git.
6. Đổi trạng thái từng hàng đã đạt thành **Xong**, cập nhật tiến độ đợt, ghi chú trong `SKILL.md` và `README_VI.md`, rồi commit riêng đợt đó. Sau lần duyệt danh sách đầu tiên, tiếp tục các đợt kế tiếp và chỉ hỏi khi có lỗi hoặc cảnh khó đạt chất lượng hình ảnh.
