# Kế hoạch mở rộng thư viện cảnh · Đợt 14–23

**Đã duyệt · 1/10 đợt hoàn thành · 10/100 cảnh mới · QC 0 lỗi**

Kế hoạch gồm 100 cảnh mới và 50 cảnh dùng lại từ thư viện 200 cảnh ban đầu. Mỗi cảnh chỉ tính một lần, kể cả khi đổi thời tiết, giờ và góc máy. Khi hoàn tất, thư viện có 300 cảnh. Báo cáo QC và ảnh ghép nằm trong .cache/batch-NN/out. Cảnh Xong đã qua QC hình ảnh. Dự án thử không có lời hoặc bản phối âm thanh.

[Tra cứu toàn bộ 200 cảnh và kết quả đợt 01–13](SCENE_BACKLOG_01-13.md) · [Xem 10 đợt sản xuất](#schedule) · [Xem nhóm thần thoại](#myth)

## Phạm vi đã duyệt

1. **Phạm vi** gồm 60 bối cảnh nhân vật và 40 cảnh phụ mới. Mỗi đợt có 6 bối cảnh và 4 cảnh phụ.
2. **Thứ tự** ưu tiên sinh hoạt, giao thương và nhu cầu sinh tồn trước. Những đạo cụ như cân, giỏ, đèn, vải, thùng và xe có thể dùng lại cho nhiều thời kỳ. Cảnh chuyên biệt về thần thoại được dành riêng 20 suất.
3. **Đợt mở đầu** bắt đầu bằng sân kiểm hàng, quầy thức ăn, khoang tàu, cần đưa nước lên ruộng, phòng ở trưng dụng và cầu thang phục vụ. Bốn cảnh phụ là đồng hồ khí trả trước, cọc đường cạn, bảng sáp và khẩu phần ngấm nước.

## Cách đọc

| Kênh | Nội dung | Đề xuất | Dùng lại |
|---|---|---:|---:|
| 1 | Lịch sử hài, nghề tệ và luật dị | 79 | 43 |
| 2 | Thảm họa quân sự và chuyện chiến tranh khó tin | 48 | 28 |
| 3 | Xuyên không và sinh tồn lịch sử | 79 | 43 |
| 4 | Thần thoại thế giới | 35 | 10 |
| 5 | Giải oan lịch sử và đời sống thực | 75 | 46 |
| 6 | Vua chúa kỳ dị và thời chưa có công nghệ hiện đại | 58 | 29 |

Một cảnh có thể phục vụ nhiều kênh. Số kênh cho biết nơi có thể dùng hình ảnh. Khi làm tập giải oan lịch sử, cần kiểm chứng lời kể riêng, nhất là các trò đùa, phong tục và truyền thuyết.

- **NV** là bối cảnh có vị trí cho nhân vật đứng hoặc tương tác. **BR** là cảnh phụ không có nhân vật. Việc chia loại áp dụng cho từng cảnh, không ấn định số câu thoại.
- **Đề xuất** là mã dự kiến. **Có sẵn** là mã đã đối chiếu trong [danh mục engine](../engine/web/collection_catalog.js). Cột ưu tiên ghi đợt gốc cho các cảnh này, không đưa chúng vào hàng chờ sản xuất.
- **P1** gồm đợt 14–16, **P2** gồm đợt 17–20, **P3** gồm đợt 21–23. Số sau dấu chấm là vị trí trong đợt. Ví dụ, **14.03** là cảnh thứ ba của đợt 14.
- Cột tiếng động dùng tên công thức trong [kho SFX](../assets/sfx/recipes/). Dấu `+` chỉ âm thanh cần bổ sung nếu phối đúng đề xuất. Không dùng dấu cộng khi đặt tên tệp hoặc viết thẻ âm thanh.

<a id="schedule"></a>

## Tiến độ sản xuất

| Đợt | Chủ đề | 10 mã theo thứ tự ảnh ghép, từ trái sang phải | Xong |
|---|---|---|---:|
| 14 · P1 | Hàng hóa, ăn uống và nước sạch | `medieval.guildScales` · `rome.streetKitchen` · `greece.cargoHold` · `egypt.waterLift` · `ww2.billetRoom` · `france.serviceStairs` · `victoria.meterCoins` · `napoleon.fordPosts` · `greece.waxTablet` · `ww1.soakedRations` | 10/10 |
| 15 · P1 | Đi lại, giao nhận và vận tải | `wildwest.stageDepot` · `japan.ferryToll` · `viking.repairSail` · `renaissance.customsShed` · `medieval.hostelLoft` · `rome.courierStable` · `greece.aeolusBag` · `egypt.sandBurial` · `ww2.railSwitch` · `france.luggageLift` | 0/10 |
| 16 · P1 | Vệ sinh, giặt giũ và sức khỏe | `victoria.waterVendor` · `egypt.linenYard` · `france.combTable` · `rome.bathLocker` · `ww1.delousingLine` · `medieval.soapBoiler` · `greece.narcissusPool` · `renaissance.rainCistern` · `japan.wellChain` · `viking.frozenLaundry` | 0/10 |
| 17 · P2 | Hậu cần, nhầm lẫn và sự cố | `napoleon.messLedger` · `ww2.wrongCrates` · `ww1.trenchJunction` · `greece.oarDeck` · `medieval.gateWinch` · `wildwest.wagonCircle` · `rome.shieldRain` · `viking.looseMooring` · `victoria.wrongClock` · `egypt.cartRut` | 0/10 |
| 18 · P2 | Thần thoại và nghề thủ công | `greece.heraGarden` · `greece.midasTable` · `greece.sisyphusSlope` · `viking.dwarfWorkshop` · `egypt.reedFields` · `renaissance.maskShop` · `greece.goldenThread` · `greece.medusaShield` · `viking.gjallarhorn` · `egypt.solarEclipse` | 0/10 |
| 19 · P2 | Nghề lạ và chuyện dở khóc dở cười | `france.tastingRoom` · `medieval.bellowsPit` · `rome.wineTester` · `victoria.knockerRoute` · `japan.paperScreen` · `wildwest.undertakerShop` · `renaissance.lostPigment` · `egypt.reedTrap` · `ww1.ratRun` · `greece.crackedLyre` | 0/10 |
| 20 · P2 | Thiết bị trước thời điện tử | `renaissance.observatory` · `victoria.dentalPedal` · `napoleon.balloonGround` · `ww1.telephoneExchange` · `ww2.projectionBooth` · `japan.woodblockPrint` · `medieval.candleClock` · `france.mechanicalBird` · `greece.waterOrgan` · `wildwest.windPump` | 0/10 |
| 21 · P3 | Trú ẩn và thiên tai | `egypt.floodRefuge` · `viking.turfHouse` · `ww2.stationShelter` · `wildwest.dustCellar` · `rome.fireBucket` · `greece.shipwreckCove` · `napoleon.thawingCamp` · `japan.quakeShelf` · `ww1.gasGong` · `medieval.frozenMoat` | 0/10 |
| 22 · P3 | Đời sống cung đình và đặc quyền | `france.privateMenagerie` · `france.gardenMaze` · `egypt.crownCloset` · `medieval.royalHunt` · `renaissance.banquetMachine` · `victoria.servantsHall` · `rome.purpleCloth` · `napoleon.crownCase` · `greece.laurelWreath` · `viking.mimirWell` | 0/10 |
| 23 · P3 | Truyền thuyết và mưu kế thời chiến | `greece.odysseusBow` · `greece.persephoneGate` · `viking.fenrirChain` · `egypt.osirisChest` · `ww2.dummyAirfield` · `ww1.listeningTunnel` · `greece.achillesArmor` · `greece.sirenWax` · `viking.fimbulwinter` · `egypt.maatFeather` | 0/10 |

## Theo thời kỳ

| Nhóm | NV mới | BR mới | Dùng lại | Tổng |
|---|---:|---:|---:|---:|
| [Ai Cập](#egypt) | 4 | 3 | 4 | 11 |
| [Hy Lạp cổ](#greece) | 3 | 4 | 4 | 11 |
| [La Mã](#rome) | 5 | 2 | 4 | 11 |
| [Viking](#viking) | 2 | 2 | 3 | 7 |
| [Trung cổ](#medieval) | 6 | 2 | 4 | 12 |
| [Nhật Bản](#japan) | 3 | 2 | 3 | 8 |
| [Phục Hưng](#renaissance) | 4 | 2 | 3 | 9 |
| [Cung đình Pháp](#france) | 5 | 2 | 4 | 11 |
| [Thời Napoleon](#napoleon) | 2 | 3 | 3 | 8 |
| [Miền Tây Hoa Kỳ](#wildwest) | 4 | 1 | 3 | 8 |
| [Thời Victoria](#victoria) | 4 | 2 | 3 | 9 |
| [Thế chiến 1](#ww1) | 4 | 3 | 3 | 10 |
| [Thế chiến 2](#ww2) | 5 | 1 | 4 | 10 |
| [Thần thoại](#myth) | 9 | 11 | 5 | 25 |
| **Tổng** | **60** | **40** | **50** | **150** |

## Danh mục sản xuất

Các cảnh thần thoại chỉ tính ở mục cuối. Tiền tố mã vẫn theo thời kỳ để tiện tìm trang phục và bối cảnh. Các hàng dùng lại nằm sau cảnh mới trong từng nhóm.

<a id="egypt"></a>

### Ai Cập · 7 mới, 4 có sẵn

| Mã cảnh | Hình ảnh và chuyển động chính | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `egypt.waterLift` | Người kéo cần đối trọng đưa nước từ sông lên ruộng khô | NV | 1, 3, 5, 6 | `river` `splash` | P1 · 14.04 | Xong |
| `egypt.sandBurial` | Gió lấp dần dấu chân và vành giỏ cạnh cột mốc | BR | 2, 3, 4, 5 | `sand_wind` | P1 · 15.08 | Đề xuất |
| `egypt.linenYard` | Người giũ tấm vải lanh, nếp gấp quật nghiêng giỏ phơi | NV | 1, 3, 5, 6 | `+cloth_rustle` `wind` | P1 · 16.02 | Đề xuất |
| `egypt.cartRut` | Bánh xe chiến xa lún trong rãnh cát, chốt trục bật ra | BR | 1, 2, 3, 5 | `chariot` `+wood_snap` | P2 · 17.10 | Đề xuất |
| `egypt.reedTrap` | Nắp bẫy cá bằng sậy bật mở, cá lẩn khỏi giỏ | BR | 1, 3, 5 | `splash` `river` | P2 · 19.08 | Đề xuất |
| `egypt.floodRefuge` | Gia đình chuyển giỏ thức ăn lên sân thượng khi nước chạm cửa | NV | 2, 3, 5, 6 | `river` `crowd_heave` | P3 · 21.01 | Đề xuất |
| `egypt.crownCloset` | Người hầu xếp lại hộp vương miện cạnh các bộ lễ phục | NV | 1, 4, 5, 6 | `+cloth_rustle` `+metal_latch` | P3 · 22.03 | Đề xuất |
| `egypt.grainStore` | Kho lúa có thang, đấu đong và cửa xả bị kẹt | NV | 1, 2, 3, 5, 6 | `crowd_heave` `+grain_pour` | Dùng ngay · 01 | Có sẵn |
| `egypt.canalGate` | Mực nước tăng, cánh cống nâng dần giữa hai bờ đất | BR | 2, 3, 5, 6 | `river` `rope_creak` | Dùng ngay · 02 | Có sẵn |
| `egypt.scribeBench` | Thư lại đếm hàng, bút sậy chấm mực cạnh cuộn giấy | NV | 1, 2, 5, 6 | `quill_scratch` `paper_rustle` | Dùng ngay · 04 | Có sẵn |
| `egypt.quarry` | Thợ đục đá dưới mái che, nêm gỗ và dây đo trải dài | NV | 1, 2, 3, 5, 6 | `chisel_stone` `crowd_heave` | Dùng ngay · 05 | Có sẵn |

<a id="greece"></a>

### Hy Lạp cổ · 7 mới, 4 có sẵn

| Mã cảnh | Hình ảnh và chuyển động chính | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `greece.cargoHold` | Khoang tàu nghiêng, thủy thủ chèn các vò hàng đang lăn | NV | 1, 2, 3, 4, 5 | `rope_creak` `sea_waves` | P1 · 14.03 | Xong |
| `greece.waxTablet` | Mũi bút miết phẳng sáp, dấu cũ vẫn hằn dưới ánh xiên | BR | 1, 2, 5, 6 | `+wax_scrape` `crowd_murmur` | P1 · 14.09 | Xong |
| `greece.oarDeck` | Người giữ nhịp trên boong, một mái chèo lạc nhịp làm nước tạt vào | NV | 1, 2, 3, 4, 5 | `oars` `splash` | P2 · 17.04 | Đề xuất |
| `greece.crackedLyre` | Dây đàn lia đứt, chốt gỗ xoay và cầu đàn nghiêng | BR | 1, 4, 5 | `+wood_snap` `wind` | P2 · 19.10 | Đề xuất |
| `greece.waterOrgan` | Nước dâng trong bình, hàng van đồng tự mở theo áp lực | BR | 1, 5, 6 | `splash` `+air_hiss` | P2 · 20.09 | Đề xuất |
| `greece.shipwreckCove` | Người đắm tàu kéo mảnh buồm lên bãi sỏi làm chỗ trú | NV | 2, 3, 4, 5 | `sea_waves` `heavy_breathing` | P3 · 21.06 | Đề xuất |
| `greece.laurelWreath` | Vòng nguyệt quế tuột khỏi bệ tượng và lăn xuống bậc đá | BR | 1, 4, 5, 6 | `+leaf_rustle` `crowd_cheer` | P3 · 22.09 | Đề xuất |
| `greece.agora` | Chợ dưới hàng cột, người mua mặc cả bên cân và giỏ ô liu | NV | 1, 3, 4, 5, 6 | `market_bustle` `coin_drop` | Dùng ngay · 01 | Có sẵn |
| `greece.harborCrane` | Cần trục bến cảng nâng lưới vò gốm chao sát mặt nước | BR | 1, 2, 3, 4, 5 | `rope_creak` `sea_waves` | Dùng ngay · 01 | Có sẵn |
| `greece.symposium` | Tiệc nằm quanh bàn thấp, người rót lỡ nghiêng bình pha rượu | NV | 1, 3, 4, 5, 6 | `crowd_murmur` `gulp` | Dùng ngay · 02 | Có sẵn |
| `greece.shrine` | Sân đền, người dâng lễ đứng giữa bàn đá và vòng lá | NV | 1, 3, 4, 5, 6 | `torch_ignite` `wind` | Dùng ngay · 03 | Có sẵn |

<a id="rome"></a>

### La Mã · 7 mới, 4 có sẵn

| Mã cảnh | Hình ảnh và chuyển động chính | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `rome.streetKitchen` | Quầy thức ăn nóng, người mua mở nhầm nắp chum chìm trong bàn | NV | 1, 3, 5, 6 | `crowd_murmur` `+pot_lid` | P1 · 14.02 | Xong |
| `rome.courierStable` | Người đưa tin đổi ngựa, túi công văn còn trên yên cũ | NV | 1, 2, 3, 5 | `horse_gallop` `paper_rustle` | P1 · 15.06 | Đề xuất |
| `rome.bathLocker` | Người giữ đồ đứng trước hai hốc tủ có dép giống hệt nhau | NV | 1, 3, 5, 6 | `crowd_murmur` `+cloth_rustle` | P1 · 16.04 | Đề xuất |
| `rome.shieldRain` | Nước mưa chảy khỏi hàng khiên dựng nghiêng bên lều vắng | BR | 2, 3, 5 | `rain` `+tin_clink` | P2 · 17.07 | Đề xuất |
| `rome.wineTester` | Người kiểm rượu dùng muôi dài thử nhiều chum rồi nhăn mặt vì vị chua | NV | 1, 3, 5, 6 | `market_bustle` `gulp` | P2 · 19.03 | Đề xuất |
| `rome.fireBucket` | Cư dân chuyền xô dập lửa trong hẻm, xô cuối chỉ còn nửa nước | NV | 1, 2, 3, 5, 6 | `splash` `fire_crackle` | P3 · 21.05 | Đề xuất |
| `rome.purpleCloth` | Nước từ dải vải tím nhỏ lên nền cẩm thạch trắng | BR | 1, 3, 5, 6 | `+water_drip` `+cloth_rustle` | P3 · 22.07 | Đề xuất |
| `rome.waterCourt` | Sân vòi nước công cộng, người gánh nước chen nhau bên máng | NV | 1, 3, 5, 6 | `splash` `crowd_murmur` | Dùng ngay · 01 | Có sẵn |
| `rome.bathHall` | Nhà tắm có mái vòm, khăn quấn và bể nước bốc hơi | NV | 1, 3, 5, 6 | `splash` `+water_drip` | Dùng ngay · 02 | Có sẵn |
| `rome.insula` | Phòng thuê trên lầu, bếp than nhỏ cạnh cầu thang hẹp | NV | 1, 3, 5, 6 | `door_creak` `crowd_murmur` | Dùng ngay · 03 | Có sẵn |
| `rome.sewerMouth` | Dòng thải từ vòm cống gạch đổ vào sông | BR | 1, 3, 5, 6 | `river` `+water_drip` | Dùng ngay · 03 | Có sẵn |

<a id="viking"></a>

### Viking · 4 mới, 3 có sẵn

| Mã cảnh | Hình ảnh và chuyển động chính | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `viking.repairSail` | Thủy thủ ghì mép buồm rách, vá bằng mảnh vải lệch màu | NV | 1, 2, 3, 4, 5 | `wind` `+cloth_rustle` | P1 · 15.03 | Đề xuất |
| `viking.frozenLaundry` | Mép áo đông cứng trên dây, gió chỉ lay được một góc | BR | 1, 3, 5 | `wind` `+ice_crack` | P1 · 16.10 | Đề xuất |
| `viking.looseMooring` | Dây neo trượt khỏi cọc, thuyền trống lùi dần vào sương | BR | 2, 3, 4, 5 | `rope_creak` `sea_waves` | P2 · 17.08 | Đề xuất |
| `viking.turfHouse` | Người ở trong nhà mái cỏ hứng nước dột cạnh bếp than | NV | 1, 3, 5 | `+water_drip` `fire_crackle` | P3 · 21.02 | Đề xuất |
| `viking.boatYard` | Thợ đóng tàu thử tấm ván cong trên sườn thuyền | NV | 1, 2, 3, 4, 5 | `hammer_anvil` `rope_creak` | Dùng ngay · 02 | Có sẵn |
| `viking.assembly` | Hội nghị ngoài trời, người tranh chấp bước lên tảng đá | NV | 1, 2, 3, 5 | `crowd_murmur` `wind` | Dùng ngay · 06 | Có sẵn |
| `viking.frozenKeel` | Băng rạn dọc sống thuyền mắc cạn bên vịnh | BR | 2, 3, 5 | `+ice_crack` `rope_creak` | Dùng ngay · 13 | Có sẵn |

<a id="medieval"></a>

### Trung cổ · 8 mới, 4 có sẵn

| Mã cảnh | Hình ảnh và chuyển động chính | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `medieval.guildScales` | Sân kiểm hàng, quả cân chuẩn làm lộ bao bột bị rút ruột | NV | 1, 2, 3, 5, 6 | `market_bustle` `coin_drop` | P1 · 14.01 | Xong |
| `medieval.hostelLoft` | Nhà trọ trên chuồng ngựa, khách kéo thang lên khi nghe tiếng động | NV | 1, 3, 5 | `horse_neigh` `rope_creak` | P1 · 15.05 | Đề xuất |
| `medieval.soapBoiler` | Thợ nấu xà phòng hứng bọt tràn khỏi nồi vào khuôn gỗ | NV | 1, 3, 5, 6 | `fire_crackle` `+pot_bubble` | P1 · 16.06 | Đề xuất |
| `medieval.gateWinch` | Thợ gác cổng ghì tay quay khi lưới sắt dừng ngang lối | NV | 1, 2, 3, 5, 6 | `chains` `+metal_latch` | P2 · 17.05 | Đề xuất |
| `medieval.bellowsPit` | Thợ kéo bễ dưới sàn lò, luồng khí thổi tung tro vào mặt | NV | 1, 2, 3, 5 | `fire_crackle` `+air_hiss` | P2 · 19.02 | Đề xuất |
| `medieval.candleClock` | Sáp chảy qua vạch thời gian, chốt kim loại rơi xuống đĩa | BR | 1, 3, 5, 6 | `fire_crackle` `+tin_clink` | P2 · 20.07 | Đề xuất |
| `medieval.frozenMoat` | Vết nứt trên hào băng chạy từ chân tường đến chiếc thang bỏ lại | BR | 2, 3, 5, 6 | `wind` `+ice_crack` | P3 · 21.10 | Đề xuất |
| `medieval.royalHunt` | Đoàn đi săn tập trung bên bìa rừng, chó chạy nhầm hướng | NV | 1, 2, 3, 6 | `war_horn` `+dog_bark` | P3 · 22.04 | Đề xuất |
| `medieval.tollGate` | Trạm thu phí có thanh chắn, cân hàng và túi tiền rơi | NV | 1, 2, 3, 5, 6 | `coin_drop` `horse_neigh` | Dùng ngay · 01 | Có sẵn |
| `medieval.forge` | Lò rèn sửa móng ngựa và giáp, bễ ép than đỏ | NV | 1, 2, 3, 5, 6 | `hammer_anvil` `fire_crackle` | Dùng ngay · 03 | Có sẵn |
| `medieval.townCourt` | Phòng xử địa phương, thư ký mở sổ trước nguyên đơn | NV | 1, 3, 5, 6 | `paper_rustle` `crowd_murmur` | Dùng ngay · 04 | Có sẵn |
| `medieval.drawbridge` | Xích nâng cầu, bánh xe cuối cùng suýt mắc khe sàn | BR | 1, 2, 3, 5, 6 | `chains` `rope_creak` | Dùng ngay · 06 | Có sẵn |

<a id="japan"></a>

### Nhật Bản · 5 mới, 3 có sẵn

| Mã cảnh | Hình ảnh và chuyển động chính | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `japan.ferryToll` | Bến qua sông, người giữ đò đổi thẻ tre lấy một chỗ ngồi | NV | 1, 3, 5, 6 | `oars` `coin_drop` | P1 · 15.02 | Đề xuất |
| `japan.wellChain` | Gàu gỗ trượt xuống, xích giật ngược làm nước bắn qua thành giếng | BR | 1, 3, 5, 6 | `chains` `splash` | P1 · 16.09 | Đề xuất |
| `japan.paperScreen` | Thợ vá vách giấy, một đầu chổi xuyên qua ô vừa vá | NV | 1, 3, 5, 6 | `paper_rustle` `pop` | P2 · 19.05 | Đề xuất |
| `japan.woodblockPrint` | Thợ in nhấc bản khắc lệch, hai lớp màu không trùng nhau | NV | 1, 3, 5, 6 | `paper_rustle` `+brush_scrape` | P2 · 20.06 | Đề xuất |
| `japan.quakeShelf` | Khung gỗ rung, bát đũa trượt khỏi kệ theo từng nhịp | BR | 1, 3, 5, 6 | `+ceramic_clink` `+wood_knock` | P3 · 21.08 | Đề xuất |
| `japan.fishAuction` | Quầy cá, người bán giơ giỏ cạnh thuyền vừa cập bến | NV | 1, 3, 5 | `market_bustle` `splash` | Dùng ngay · 03 | Có sẵn |
| `japan.checkpoint` | Cổng kiểm soát đường bộ, lính gác đối chiếu giấy thông hành | NV | 1, 2, 3, 5, 6 | `paper_rustle` `footsteps_march` | Dùng ngay · 06 | Có sẵn |
| `japan.waterClock` | Nước chuyển giữa các bình chia tầng cạnh đèn dầu | BR | 1, 5, 6 | `+water_drip` `temple_bell` | Dùng ngay · 07 | Có sẵn |

<a id="renaissance"></a>

### Phục Hưng · 6 mới, 3 có sẵn

| Mã cảnh | Hình ảnh và chuyển động chính | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `renaissance.customsShed` | Viên kiểm hóa mở kiện gia vị, đĩa cân chao vì gió biển | NV | 1, 2, 3, 5, 6 | `market_bustle` `sea_waves` | P1 · 15.04 | Đề xuất |
| `renaissance.rainCistern` | Nước theo máng ngói lọc qua sỏi, tràn sang bể phụ | BR | 2, 3, 5, 6 | `rain` `splash` | P1 · 16.08 | Đề xuất |
| `renaissance.maskShop` | Nghệ nhân thử mặt nạ sân khấu mô phỏng các vị thần | NV | 1, 4, 5, 6 | `+wood_knock` `+cloth_rustle` | P2 · 18.06 | Đề xuất |
| `renaissance.lostPigment` | Lọ màu quý đổ, vệt xanh lan qua tranh thần thoại còn dang dở | BR | 1, 4, 5, 6 | `+glass_clink` `+water_drip` | P2 · 19.07 | Đề xuất |
| `renaissance.observatory` | Người ngắm sao chỉnh thước trên vòng thiên cầu cạnh cửa mái | NV | 1, 4, 5, 6 | `+metal_latch` `wind` | P2 · 20.01 | Đề xuất |
| `renaissance.banquetMachine` | Người vận hành bàn tiệc giấu bánh răng làm đĩa thức ăn xoay vòng | NV | 1, 4, 6 | `+clockwork` `+tray_clatter` | P3 · 22.05 | Đề xuất |
| `renaissance.printShop` | Thợ xếp chữ và kéo cần máy in cạnh giàn phơi giấy | NV | 1, 2, 5, 6 | `paper_rustle` `+press_thump` | Dùng ngay · 02 | Có sẵn |
| `renaissance.waxSeal` | Sáp nóng nhỏ lên thư gấp, ấn đồng hạ xuống | BR | 1, 2, 5, 6 | `paper_rustle` `+seal_press` | Dùng ngay · 04 | Có sẵn |
| `renaissance.bankDesk` | Bàn đổi tiền, chủ quầy cân xu và phát hiện đồng nhẹ | NV | 1, 2, 5, 6 | `coin_drop` `quill_scratch` | Dùng ngay · 07 | Có sẵn |

<a id="france"></a>

### Cung đình Pháp · 7 mới, 4 có sẵn

| Mã cảnh | Hình ảnh và chuyển động chính | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `france.serviceStairs` | Hai người hầu bưng khay tránh nhau trên cầu thang xoắn chật | NV | 1, 3, 5, 6 | `footsteps_march` `+tray_clatter` | P1 · 14.06 | Xong |
| `france.luggageLift` | Ròng rọc kéo hòm áo mắc giữa hai tầng, ren xổ qua khe nắp | BR | 1, 3, 6 | `rope_creak` `+cloth_rustle` | P1 · 15.10 | Đề xuất |
| `france.combTable` | Phòng chải tóc, hầu cận gỡ dải ruy băng mắc vào lược | NV | 1, 3, 5, 6 | `+brush_scrape` `+cloth_rustle` | P1 · 16.03 | Đề xuất |
| `france.tastingRoom` | Phòng thử món, người nếm đối diện hai đĩa được đậy nắp giống nhau | NV | 1, 3, 5, 6 | `+tray_clatter` `gulp` | P2 · 19.01 | Đề xuất |
| `france.mechanicalBird` | Chim máy trong lồng mạ vàng vỗ cánh sau khi lên dây | BR | 1, 4, 6 | `+clockwork` `birds_morning` | P2 · 20.08 | Đề xuất |
| `france.privateMenagerie` | Người giữ thú đuổi con công ra khỏi lối đi của đoàn tùy tùng | NV | 1, 3, 6 | `+wing_flap` `crowd_murmur` | P3 · 22.01 | Đề xuất |
| `france.gardenMaze` | Khách dự tiệc rẽ qua hàng cây rồi gặp đúng chiếc ghế lúc nãy | NV | 1, 3, 4, 6 | `+leaf_rustle` `birds_morning` | P3 · 22.02 | Đề xuất |
| `france.palaceKitchen` | Bếp cung điện, đầu bếp xoay xiên quay cạnh nồi sôi | NV | 1, 3, 5, 6 | `fire_crackle` `+pot_bubble` | Dùng ngay · 01 | Có sẵn |
| `france.washStand` | Cận chậu rửa, khăn gấp và bình nước có quai nghiêng đổ | BR | 1, 3, 5, 6 | `splash` `+ceramic_clink` | Dùng ngay · 02 | Có sẵn |
| `france.dressingRoom` | Phòng thay lễ phục, hầu cận xoay xở với nhiều lớp áo | NV | 1, 3, 5, 6 | `+cloth_rustle` `crowd_murmur` | Dùng ngay · 04 | Có sẵn |
| `france.chamberPot` | Người hầu tìm dụng cụ vệ sinh sau bình phong gấp | NV | 1, 5, 6 | `+ceramic_clink` `door_creak` | Dùng ngay · 12 | Có sẵn |

<a id="napoleon"></a>

### Thời Napoleon · 5 mới, 3 có sẵn

| Mã cảnh | Hình ảnh và chuyển động chính | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `napoleon.fordPosts` | Cọc đánh dấu đường cạn biến mất khi dòng nước dâng | BR | 2, 3, 5 | `river` `thunder` | P1 · 14.08 | Xong |
| `napoleon.messLedger` | Quân nhu đối chiếu sổ khẩu phần với dãy bát còn thiếu | NV | 1, 2, 3, 5, 6 | `paper_rustle` `+tin_clink` | P2 · 17.01 | Đề xuất |
| `napoleon.balloonGround` | Sân thả khí cầu quan sát, nhóm giữ dây bị kéo trượt qua cỏ | NV | 2, 3, 5 | `rope_creak` `wind` | P2 · 20.03 | Đề xuất |
| `napoleon.thawingCamp` | Nước băng tan chạy dưới lều bỏ trống, cọc nghiêng dần | BR | 2, 3, 5 | `+ice_crack` `+water_drip` | P3 · 21.07 | Đề xuất |
| `napoleon.crownCase` | Nệm nhung trong hộp lễ phục trượt sang bên để lộ đáy rỗng | BR | 1, 2, 6 | `+metal_latch` `+cloth_rustle` | P3 · 22.08 | Đề xuất |
| `napoleon.wagonAxle` | Trục xe tiếp tế gãy, bánh lăn xuống dốc và bao hàng đổ | BR | 1, 2, 3, 5 | `rope_creak` `+wood_snap` | Dùng ngay · 01 | Có sẵn |
| `napoleon.aidTent` | Lều quân y, cáng trống và bàn cuộn băng vải | NV | 2, 3, 5, 6 | `heavy_breathing` `artillery_distant` | Dùng ngay · 03 | Có sẵn |
| `napoleon.bridgeJam` | Xe hàng kẹt trên cầu phao, hai đầu cầu nhấp nhô | BR | 1, 2, 3, 5 | `river` `rope_creak` | Dùng ngay · 04 | Có sẵn |

<a id="wildwest"></a>

### Miền Tây Hoa Kỳ · 5 mới, 3 có sẵn

| Mã cảnh | Hình ảnh và chuyển động chính | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `wildwest.stageDepot` | Trạm xe ngựa nhận thư và hành lý, hòm hàng rộng hơn cửa xe | NV | 1, 2, 3, 5, 6 | `horse_neigh` `+cart_rattle` | P1 · 15.01 | Đề xuất |
| `wildwest.wagonCircle` | Người đánh xe xếp đoàn trú gió, một con ngựa kéo xe lệch vòng | NV | 1, 2, 3, 5 | `horse_neigh` `wind` | P2 · 17.06 | Đề xuất |
| `wildwest.undertakerShop` | Người đóng quan tài đo nhầm chiều dài khi khách vẫn đội mũ | NV | 1, 3, 5 | `+wood_knock` `door_creak` | P2 · 19.06 | Đề xuất |
| `wildwest.windPump` | Cánh quạt bơm nước quay chậm, máng khô dần đầy trở lại | BR | 1, 3, 5, 6 | `wind` `+pump_squeak` | P2 · 20.10 | Đề xuất |
| `wildwest.dustCellar` | Hầm tránh bão bụi, người bên trong ghì cửa khi cát tràn qua khe | NV | 1, 3, 5 | `sand_wind` `door_creak` | P3 · 21.04 | Đề xuất |
| `wildwest.waterStop` | Trạm đổi ngựa, hành khách vét nước trong máng | NV | 1, 2, 3, 5 | `horse_neigh` `splash` | Dùng ngay · 03 | Có sẵn |
| `wildwest.telegraphKey` | Cần điện báo gõ, dải giấy chạy cạnh cuộn dây | BR | 1, 2, 5, 6 | `morse` `paper_rustle` | Dùng ngay · 05 | Có sẵn |
| `wildwest.jail` | Phòng giam thị trấn, cai ngục mò chùm chìa khóa sau song sắt | NV | 1, 2, 3, 5 | `chains` `door_creak` | Dùng ngay · 07 | Có sẵn |

<a id="victoria"></a>

### Thời Victoria · 6 mới, 3 có sẵn

| Mã cảnh | Hình ảnh và chuyển động chính | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `victoria.meterCoins` | Đồng xu lọt vào đồng hồ khí trả trước, ngọn đèn sáng trở lại | BR | 1, 3, 5, 6 | `coin_drop` `torch_ignite` | P1 · 14.07 | Xong |
| `victoria.waterVendor` | Xe thùng bán nước, người mua so cặn ở đáy hai chai | NV | 1, 3, 5, 6 | `splash` `coin_drop` | P1 · 16.01 | Đề xuất |
| `victoria.wrongClock` | Hai đồng hồ nhà ga chỉ giờ lệch nhau khi tàu rời sân ga | BR | 1, 2, 5, 6 | `clock_tick` `+steam_whistle` | P2 · 17.09 | Đề xuất |
| `victoria.knockerRoute` | Người đánh thức thuê gõ sào lên cửa sổ, cả dãy nhà mở cửa | NV | 1, 3, 5, 6 | `+wood_knock` `birds_morning` | P2 · 19.04 | Đề xuất |
| `victoria.dentalPedal` | Người phụ tá đạp bàn đạp máy khoan răng, dây truyền động tuột khỏi puli | NV | 1, 3, 5, 6 | `+pump_squeak` `+metal_latch` | P2 · 20.02 | Đề xuất |
| `victoria.servantsHall` | Chuông gọi phòng đồng loạt rung, gia nhân nhìn nhau ở bàn ăn | NV | 1, 3, 5, 6 | `+bell_toll` `+tray_clatter` | P3 · 22.06 | Đề xuất |
| `victoria.lodgingHouse` | Nhà trọ chật, người thuê giành góc giường cạnh lò sưởi | NV | 1, 3, 5, 6 | `door_creak` `fire_crackle` | Dùng ngay · 02 | Có sẵn |
| `victoria.laundry` | Xưởng giặt, thợ quay trục ép khiến tấm khăn cuộn ngược | NV | 1, 3, 5, 6 | `splash` `+roller_creak` | Dùng ngay · 05 | Có sẵn |
| `victoria.gasLamp` | Dãy đèn khí sáng dần trong sương phố | BR | 1, 3, 5, 6 | `torch_ignite` `wind` | Dùng ngay · 06 | Có sẵn |

<a id="ww1"></a>

### Thế chiến 1 · 7 mới, 3 có sẵn

| Mã cảnh | Hình ảnh và chuyển động chính | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `ww1.soakedRations` | Nước ngấm qua túi vải, bánh khô vỡ vụn trong hộp thiếc | BR | 1, 2, 3, 5 | `rain` `+tin_clink` | P1 · 14.10 | Xong |
| `ww1.delousingLine` | Lính chờ nhận lại quần áo cạnh thùng hấp và dây phơi | NV | 1, 2, 3, 5 | `+steam_hiss` `crowd_murmur` | P1 · 16.05 | Đề xuất |
| `ww1.trenchJunction` | Ngã ba giao thông hào, hai tốp liên lạc nhường nhau qua ván hẹp | NV | 1, 2, 3, 5 | `footsteps_march` `+mud_squelch` | P2 · 17.03 | Đề xuất |
| `ww1.ratRun` | Chuột tha miếng pho mát qua hàng ủng rỗng, kéo theo dây giày | BR | 1, 2, 3, 5 | `+mouse_squeak` `+cloth_rustle` | P2 · 19.09 | Đề xuất |
| `ww1.telephoneExchange` | Tổng đài dã chiến, người trực rút nhầm dây khi hai chuông cùng reo | NV | 1, 2, 3, 5, 6 | `+telephone_bell` `+metal_latch` | P2 · 20.04 | Đề xuất |
| `ww1.gasGong` | Dùi va vào vỏ đạn treo cảnh báo, màn sương tràn sát đáy hào | BR | 2, 3, 5 | `gong` `wind` | P3 · 21.09 | Đề xuất |
| `ww1.listeningTunnel` | Thợ đào hầm dừng cuốc, nhìn bụi rơi từ thanh chống gỗ | NV | 2, 3, 5 | `shovel_dig` `heartbeat` | P3 · 23.06 | Đề xuất |
| `ww1.fieldKitchen` | Bếp dã chiến, lính chìa bát trước nồi súp cạn | NV | 1, 2, 3, 5 | `crowd_murmur` `+tin_clink` | Dùng ngay · 01 | Có sẵn |
| `ww1.bootMud` | Một chiếc ủng rỗng từ từ chìm trong hố bùn | BR | 1, 2, 3, 5 | `rain` `+mud_squelch` | Dùng ngay · 02 | Có sẵn |
| `ww1.dugout` | Hầm ngủ, lính chia giường tầng bên vách thấm nước | NV | 1, 2, 3, 5 | `+water_drip` `artillery_distant` | Dùng ngay · 08 | Có sẵn |

<a id="ww2"></a>

### Thế chiến 2 · 6 mới, 4 có sẵn

| Mã cảnh | Hình ảnh và chuyển động chính | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `ww2.billetRoom` | Phòng nhà dân trưng dụng, lính xếp chăn giữa bàn ăn và ba lô | NV | 1, 2, 3, 5 | `door_creak` `+cloth_rustle` | P1 · 14.05 | Xong |
| `ww2.railSwitch` | Cần ghi đường sắt bật đổi hướng, ánh đèn đầu tàu quét ngang | BR | 1, 2, 3, 5 | `+rail_clatter` `+metal_latch` | P1 · 15.09 | Đề xuất |
| `ww2.wrongCrates` | Nhà kho tiếp tế, lính mở thùng găng tay khi đang chờ giày | NV | 1, 2, 3, 5 | `+wood_knock` `crowd_murmur` | P2 · 17.02 | Đề xuất |
| `ww2.projectionBooth` | Người chiếu phim luồn cuộn phim đang xổ xuống sàn | NV | 1, 2, 5, 6 | `+film_projector` `+metal_latch` | P2 · 20.05 | Đề xuất |
| `ww2.stationShelter` | Người sơ tán trải chăn trên sân ga ngầm, bụi rơi khi còi hú | NV | 1, 2, 3, 5 | `siren_air_raid` `crowd_murmur` | P3 · 21.03 | Đề xuất |
| `ww2.dummyAirfield` | Tổ ngụy trang đối chiếu máy bay gỗ với bóng giả trên đường băng | NV | 1, 2, 5 | `hammer_anvil` `plane_pass` | P3 · 23.05 | Đề xuất |
| `ww2.rationQueue` | Quầy phân phối, người giữ phiếu đối diện kệ hàng thưa | NV | 1, 2, 3, 5 | `paper_rustle` `crowd_murmur` | Dùng ngay · 02 | Có sẵn |
| `ww2.supplyDrop` | Dù chở hàng vướng ngọn cây, kiện treo đung đưa | BR | 1, 2, 3, 5 | `plane_pass` `rope_creak` | Dùng ngay · 03 | Có sẵn |
| `ww2.blackoutCellar` | Gia đình trú trong hầm, đèn dầu rung và vữa rơi | NV | 1, 2, 3, 5 | `siren_air_raid` `explosion_far` | Dùng ngay · 05 | Có sẵn |
| `ww2.radarHut` | Nhân viên trực theo dõi vệt sáng quét màn hiện sóng | NV | 2, 3, 5 | `radio_static` `morse` | Dùng ngay · 10 | Có sẵn |

<a id="myth"></a>

### Thần thoại · 20 mới, 5 có sẵn

#### Hy Lạp cổ · 11 cảnh mới

| Mã cảnh | Hình ảnh và chuyển động chính | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `greece.aeolusBag` | Nút túi gió của Aeolus bung, dây buồm căng ngược hướng | BR | 1, 3, 4 | `wind` `rope_creak` | P1 · 15.07 | Đề xuất |
| `greece.narcissusPool` | Mặt nước phẳng như gương vỡ thành vòng sóng dưới cánh hoa | BR | 1, 3, 4, 5 | `+water_drip` `birds_morning` | P1 · 16.07 | Đề xuất |
| `greece.heraGarden` | Vườn táo vàng, khách đứng trước cành cây rụt xa mỗi lần với tay | NV | 1, 3, 4, 6 | `birds_morning` `+leaf_rustle` | P2 · 18.01 | Đề xuất |
| `greece.midasTable` | Bàn tiệc Midas, miếng bánh đổi thành vàng khi vua cầm lên | NV | 1, 3, 4, 6 | `+gold_chime` `gulp` | P2 · 18.02 | Đề xuất |
| `greece.sisyphusSlope` | Người đẩy tảng đá chạm đỉnh, đá lăn về chân dốc | NV | 1, 3, 4 | `stone_drag` `grunts` | P2 · 18.03 | Đề xuất |
| `greece.goldenThread` | Con suốt quay giữa ba cuộn chỉ, một sợi căng đến đứt | BR | 1, 3, 4 | `+spindle_spin` `+scissor_snip` | P2 · 18.07 | Đề xuất |
| `greece.medusaShield` | Trên mặt khiên đồng bóng loáng, bóng rắn lướt qua cột đá | BR | 2, 3, 4 | `sword_draw` `+snake_hiss` | P2 · 18.08 | Đề xuất |
| `greece.odysseusBow` | Người dự tiệc thử giương cung trước hàng lỗ rìu thẳng tắp | NV | 1, 2, 4, 6 | `rope_creak` `grunts` | P3 · 23.01 | Đề xuất |
| `greece.persephoneGate` | Người lữ hành qua cổng hai mùa, mầm cây nhú lên cạnh quả lựu | NV | 3, 4, 6 | `wind` `birds_morning` | P3 · 23.02 | Đề xuất |
| `greece.achillesArmor` | Mũ giáp phản chiếu ánh lửa, vệt sáng lướt qua khiên Achilles | BR | 2, 4, 6 | `hammer_anvil` `fire_crackle` | P3 · 23.07 | Đề xuất |
| `greece.sirenWax` | Sáp ong chia thành nút bịt tai trên đĩa cạnh cuộn dây và mạn thuyền | BR | 1, 3, 4 | `sea_waves` `rope_creak` | P3 · 23.08 | Đề xuất |
| `greece.styxFerry` | Thuyền trống rẽ sương trên sông Styx, đồng xu trong lòng thuyền | BR | 3, 4 | `oars` `coin_drop` | Dùng ngay · 03 | Có sẵn |
| `greece.pandoraJar` | Nắp chum nhấc lên, bóng khói thoát ra qua khe | BR | 1, 3, 4 | `+ceramic_clink` `wind` | Dùng ngay · 05 | Có sẵn |
| `greece.icarusWings` | Sáp chảy khỏi đôi cánh đặt trên gờ đá, lông bay ra biển | BR | 1, 3, 4, 5 | `wind` `sea_waves` | Dùng ngay · 06 | Có sẵn |

#### Bắc Âu · 5 cảnh mới

| Mã cảnh | Hình ảnh và chuyển động chính | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `viking.dwarfWorkshop` | Lò của thợ rèn lùn, người học việc hụt tay khi kéo bễ | NV | 1, 2, 4, 6 | `hammer_anvil` `fire_crackle` | P2 · 18.04 | Đề xuất |
| `viking.gjallarhorn` | Tù và trên gờ đá rung lên, sương tan dọc thung lũng | BR | 2, 4 | `war_horn` `wind` | P2 · 18.09 | Đề xuất |
| `viking.mimirWell` | Hình con mắt hiện trong giếng Mímir, sóng nước làm bóng cây chao đảo | BR | 3, 4, 6 | `+water_drip` `wind` | P3 · 22.10 | Đề xuất |
| `viking.fenrirChain` | Bàn tay người thợ giữ dải lụa khi bóng sói in lên vách đá | NV | 1, 2, 4 | `chains` `+dog_growl` | P3 · 23.03 | Đề xuất |
| `viking.fimbulwinter` | Tuyết phủ qua nhiều lớp trên cột mốc, mặt trời mờ dần | BR | 2, 3, 4 | `wind` `+ice_crack` | P3 · 23.09 | Đề xuất |
| `viking.worldTree` | Ba rễ cây thế giới bắc qua giếng, lá sáng rơi chậm | BR | 3, 4 | `wind` `+water_drip` | Dùng ngay · 10 | Có sẵn |

#### Ai Cập · 4 cảnh mới

| Mã cảnh | Hình ảnh và chuyển động chính | Loại | Kênh | Tiếng động | Ưu tiên · đợt | Trạng thái |
|---|---|---|---|---|---|---|
| `egypt.reedFields` | Người lữ hành trên lối giữa đồng sậy ở cõi Aaru | NV | 3, 4, 5 | `river` `+leaf_rustle` | P2 · 18.05 | Đề xuất |
| `egypt.solarEclipse` | Đĩa mặt trời khuất sau bóng rắn Apep rồi rực sáng lại | BR | 3, 4, 6 | `thunder` `wind` | P2 · 18.10 | Đề xuất |
| `egypt.osirisChest` | Khách dự tiệc nhìn chiếc rương chạm hình sen đóng sập nắp | NV | 1, 2, 4, 6 | `+wood_snap` `+metal_latch` | P3 · 23.04 | Đề xuất |
| `egypt.maatFeather` | Lông vũ của Maat bay qua cửa đền, bóng phủ lên dấu ấn hoàng gia | BR | 4, 6 | `wind` `+wing_flap` | P3 · 23.10 | Đề xuất |
| `egypt.sunBoat` | Thuyền mặt trời trôi giữa cổng đêm, đĩa sáng sau mũi thuyền | BR | 3, 4 | `oars` `fire_crackle` | Dùng ngay · 09 | Có sẵn |

## Ghép cảnh mới với cảnh đã có

| Tập gợi ý | Cảnh mở đã có | Cảnh mới tạo tình huống | Cảnh nối đã có |
|---|---|---|---|
| Một ngày mua đồ ăn ở La Mã | `rome.insula` | `rome.streetKitchen` | `rome.waterCourt` |
| Tiếp tế gặp nước lớn | `napoleon.wagonAxle` | `napoleon.fordPosts` | `napoleon.bridgeJam` |
| Ai phục vụ bữa tối trong cung? | `france.palaceKitchen` | `france.serviceStairs` | `france.dressingRoom` |
| Chiếc túi gió trên đường về | `greece.harborCrane` | `greece.aeolusBag` | `greece.stormCape` |

## Tiêu chí hoàn thành

1. Triển khai lần lượt từ đợt 14. Không dùng lại số thư mục của 13 đợt trước. Đăng ký mã, mô tả và từ khóa trong bộ lập cảnh theo loại NV hoặc BR.
2. Dùng nét hoạt hình phẳng và năm lớp parallax 0,2 / 0,45 / 0,88 / 1 / 1,25. Giữ preset camera, thẻ địa danh và âm thanh cũ. Không bật SwiftShader hoặc thêm biển chữ.
3. Mỗi cảnh nhận `tod` gồm `dawn`, `day`, `dusk`, `night` và `weather` gồm `none`, `rain`, `snow`, `fog`. Kiểm tra 16 tổ hợp mỗi cảnh, 160 tổ hợp mỗi đợt. Với nội thất, thể hiện thời tiết ngoài cửa sổ, qua cửa ra vào hoặc ánh sáng hắt vào phòng.
4. Tạo dự án thử, trộn tiếng nếu có lời, chạy QC và đọc `out/qc_report.txt`. Chỉ đánh dấu xong khi `errors=0`. Ghi lại cảnh báo. Render đoạn ngắn ở 30 fps, dùng `--silent` nếu chưa có bản trộn.
5. Xem và gửi ảnh ghép 5 × 2 đủ mười cảnh, kèm 2–3 khung hình tiêu biểu trước commit. Kiểm tra chân nhân vật, điểm tiếp xúc đạo cụ, vật thể bị che và độ rõ của chuyển động.
6. Đổi **Đề xuất** thành **Xong** cho các hàng đạt yêu cầu, cập nhật tiến độ, ghi chú trong `SKILL.md` và `README_VI.md`, rồi commit riêng từng đợt. Không commit ảnh, video hoặc dự án thử. Sau lần duyệt này, chỉ dừng hỏi khi gặp lỗi hoặc cảnh khó đạt chất lượng hình ảnh.
