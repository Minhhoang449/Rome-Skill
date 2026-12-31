# Thư viện hành động ngoài trời Alix2D

**Đã hoàn thành 15/15 đợt** · 150 cảnh mới, chia thành 15 đợt × 10 cảnh. Cộng với 24 cảnh hiện có, thư viện có **174 cảnh**. Các đề tài đã có trong kit được khai thác bằng tình huống khác, chẳng hạn một góc cua ở đấu trường hoặc sự cố dây neo của tàu.

Dùng cho khoảng lặng `[silence:]` và B-roll tài liệu. Mỗi dòng mô tả hành động chính và chuyển động ở lớp khác. Cột camera ghi chuyển động chủ đạo. Dấu `+` trước tên âm chỉ công thức đã bổ sung trong đợt 01, không thuộc ID âm.

| Kênh | Chủ đề | Số cảnh phù hợp |
|---|---|---:|
| 1 | Lịch sử hài, nghề tệ và luật dị | 59 |
| 2 | Thảm họa quân sự và chuyện chiến tranh khó tin | 76 |
| 3 | Xuyên không và sinh tồn lịch sử | 94 |
| 4 | Thần thoại thế giới | 18 |
| 5 | Giải oan lịch sử và đời sống thực | 114 |
| 6 | Vua chúa kỳ dị và thời trước khi có tiện nghi hiện đại | 53 |

Một cảnh có thể dùng cho nhiều kênh. Với thần thoại, cột thời kỳ ghi truyền thống kể chuyện. `all` dùng địa hình, kiến trúc và đạo cụ theo thời kỳ của phim.

| Đợt | Nhóm | ID đầu → ID cuối |
|---|---|---|
| 01 | [Ai Cập](#action-01) | `desert_axle` → `barque_procession` |
| 02 | [Hy Lạp](#action-02) | `phalanx_pivot` → `olive_press` |
| 03 | [La Mã](#action-03) | `testudo_roof` → `triumph_spill` |
| 04 | [Viking](#action-04) | `fjord_crosswind` → `cod_racks` |
| 05 | [Trung cổ](#action-05) | `counterweight_misfire` → `drawbridge_cart` |
| 06 | [Nhật Bản](#action-06) | `yabusame_targets` → `kite_tangle` |
| 07 | [Phục Hưng và Khám phá](#action-07) | `atlantic_reefing` → `reef_sounding` |
| 08 | [Pháp và Cách mạng](#action-08) | `bastille_chains` → `semaphore_arms` |
| 09 | [Napoleon](#action-09) | `square_defense` → `field_kitchen` |
| 10 | [Miền Tây](#action-10) | `coach_luggage` → `wagon_river` |
| 11 | [Victoria và Công nghiệp](#action-11) | `night_express` → `dock_crane` |
| 12 | [Thế chiến I](#action-12) | `trench_ladder_snap` → `armistice_silence` |
| 13 | [Thế chiến II](#action-13) | `surf_obstacles` → `pontoon_rescue` |
| 14 | [Thần thoại thế giới](#action-14) | `zeus_oak` → `world_tree_bridge` |
| 15 | [Thiên tai đa thời kỳ](#action-15) | `fault_market` → `sinkhole_well` |

## Kiểm tra thư viện

Chạy `node engine/tools/test_action_library.mjs` để kiểm tra planner, khoảng cách 180 giây, năm lớp và lệnh vẽ của 3.600 tổ hợp. Kiểm tra này dùng canvas mô phỏng. Dùng `review_batch` để kiểm tra hình kết xuất và âm thanh thực tế.

## Tiêu chí dựng

- Mỗi cảnh dài 4–8 giây, có chuyển động độc lập ở ít nhất hai trong năm lớp parallax (0.2 / 0.45 / 0.88 / 1.0 / 1.25). Rung ngắn đúng nhịp nổ. Hỗ trợ `tod` (dawn/day/dusk/night) và `weather` (none/rain/snow/fog/storm/sand).
- Không nhân vật chính, máu me, biển chữ, bảng, nhãn, cờ thật hay phù hiệu thật. Thần xuất hiện qua bóng hoặc dấu hiệu. Kiểm tra vũ khí và phương tiện theo thời kỳ, đặc biệt cánh quạt máy bay WW2.
- Đăng ký SFX trong `SILENCE_VISUALS` và luật regex cho `plan_film.mjs`. Giữ khoảng cách tối thiểu 180 giây giữa hai lần dùng cùng ID. Tạo âm thiếu bằng `node kit.mjs sfx new <name> --from <similar>`, chỉnh công thức rồi chạy `node kit.mjs sfx build <name>`.
- Mỗi đợt chạy `review_batch`, đọc báo cáo QC để xác nhận `errors=0`. Xuất ảnh ghép ghi ID bên ngoài khung phim và 10 MP4 dài 5 giây vào `review/action-NN/`. Sau đợt 05, 10 và 15, so sánh perceptual hash với kho đã dựng và sửa các cặp quá giống.
- Commit từng đợt theo mẫu `Action NN - <id đầu> through <id cuối>`. Giữ file render ngoài Git.

<a id="action-01"></a>

## 01 · ✅ Ai Cập

| ID | Thời kỳ | Chuyển động | Camera | SFX | Kênh |
|---|---|---|---|---|---|
| `desert_axle` | `egypt` | Chiến xa ôm cua qua cồn cát, chốt bánh văng khiến chiếc sau đánh lái tránh. | Bám bánh | `chariot` `horse_neigh` | 1, 2, 3, 5 |
| `caravan_whiteout` | `egypt` | Bão cát nuốt dần đoàn lạc đà, chuông cổ cuối hàng còn đung đưa trên đỉnh cồn. | Lia ngược gió | `sand_wind` `chains` | 3, 5 |
| `nile_ferry_break` | `egypt` | Nước lũ giật đứt dây phà, thuyền sậy xoay ngang giữa bè cây trôi. | Bám phà | `river` `rope_creak` `splash` | 1, 3, 5 |
| `colossus_sled` | `egypt` | Hai đội kéo tượng trên ván trượt, nước tưới loang trước mũi trượt và dây căng bật. | Lia dọc dây | `stone_drag` `crowd_heave` `rope_creak` | 1, 3, 5, 6 |
| `tomb_threshold` | `egypt` | Gió lùa qua cửa lăng ngoài sườn núi, đuốc tắt lần lượt rồi khói phụt ra khe đá. | Đẩy vào cửa | `wind` `torch_ignite` `stone_drag` | 3, 4, 6 |
| `locust_canopy` | `egypt` | Đàn châu chấu tràn qua ruộng, bóng đàn quét tắt từng vệt nắng trên kênh. | Lia theo bóng | `wind` `birds_morning` | 3, 5 |
| `obelisk_rise` | `egypt` | Cột đá từ từ dựng dậy, cát thoát khỏi hố chân cột và dây ghì chùng xuống. | Bám đỉnh cột | `rope_creak` `crowd_heave` `stone_drag` | 1, 5, 6 |
| `reed_hunt` | `egypt` | Bụi sậy tách đôi trước mũi thuyền săn, đàn chim nước đồng loạt bay vút lên. | Bám đàn chim | `oars` `birds_morning` `splash` | 3, 5, 6 |
| `canal_shaduf` | `egypt` | Dãy cần múc nước quay lệch nhịp, một gầu đổ ngược vào hàng chum rỗng. | Lia ngang kênh | `rope_creak` `splash` `gulp` | 1, 3, 5, 6 |
| `barque_procession` | `egypt` | Thuyền nghi lễ rẽ qua đôi tháp ven sông, cánh hoa phủ mặt nước cuộn theo đuôi thuyền. | Đẩy qua tháp | `oars` `crowd_murmur` | 4, 5, 6 |

<a id="action-02"></a>

## 02 · ✅ Hy Lạp

| ID | Thời kỳ | Chuyển động | Camera | SFX | Kênh |
|---|---|---|---|---|---|
| `phalanx_pivot` | `greece` | Cánh trái đội giáo xoay gấp che sườn, hàng sau hạ giáo qua vai hàng trước. | Lia ngang sườn | `footsteps_march` `shield_wall_clash` | 2, 3, 5 |
| `trireme_ram` | `greece` | Trireme thu mái chèo một bên, mũi bọc đồng húc bật ván mạn tàu đối diện. | Bám mũi và rung | `oars` `rope_creak` `splash` | 2, 3 |
| `trojan_gate_jam` | `greece` | Ngựa gỗ mắc tai vào vòm cổng, đoàn kéo lùi lại khi chùm lá trên tai rơi xuống. | Đẩy lên vòm | `crowd_heave` `rope_creak` `+wood_creak` | 1, 2, 4 |
| `stadium_torch` | `greece` | Đoàn chạy đuốc tiến vào sân hội, lửa truyền sang dãy bát dầu dưới khán đài. | Bám ngọn lửa | `footsteps_march` `torch_ignite` `crowd_cheer` | 1, 4, 5 |
| `marathon_relay` | `greece` | Bóng người báo tin từ Marathon vượt sống đồi, cánh cổng thành phía xa hé mở. | Lia qua đèo | `heavy_breathing` `heartbeat` `wind` | 2, 3, 5 |
| `reef_wreck` | `greece` | Sóng nâng thuyền buôn lên đá ngầm, cột buồm gãy và vò gốm nổi theo bọt biển. | Đẩy và rung | `sea_waves` `rope_creak` `splash` | 3, 5 |
| `agora_ballots` | `greece` | Sân bỏ phiếu ngoài trời, hàng người di chuyển và mảnh gốm tràn khỏi vò kiểm phiếu. | Đẩy vào vò | `crowd_murmur` `coin_drop` | 1, 5, 6 |
| `delphi_fissure` | `greece` | Hơi trắng phun qua kẽ đá dưới bậc đền, cành nguyệt quế và dải len cùng rung mạnh. | Đẩy sát khe | `wind` `torch_ignite` | 3, 4, 5 |
| `harbor_amphora` | `greece` | Lưới vò rượu tuột khỏi cần cẩu, từng vò lăn xuống cầu tàu như quân cờ. | Bám vò cuối | `rope_creak` `splash` `crowd_murmur` | 1, 3, 5 |
| `olive_press` | `greece` | Đòn ép ô liu hạ xuống giữa sân, dầu chảy tràn máng khi đối trọng đung đưa. | Lia dọc máng | `rope_creak` `stone_drag` | 1, 5, 6 |

<a id="action-03"></a>

## 03 · ✅ La Mã

| ID | Thời kỳ | Chuyển động | Camera | SFX | Kênh |
|---|---|---|---|---|---|
| `testudo_roof` | `rome` | Đội hình mai rùa khép mái từng hàng, tên bật khỏi khiên khi đội quân tiến dưới tường. | Bám hàng đầu | `marching_legion` `arrows_volley` `shield_wall_clash` | 2, 3, 5 |
| `circus_turn` | `rome` | Tại khúc cua Circus Maximus, hai bánh chiến xa khóa nhau rồi tách ra sát cột mốc. | Bám trục và rung | `chariot` `crowd_cheer` | 1, 2, 6 |
| `arena_net` | `rome` | Đấu sĩ tung lưới, đối thủ cúi né khiến lưới quấn quanh tấm khiên dựng bên rào. | Lia theo lưới | `crowd_cheer` `sword_clash` | 1, 2, 5, 6 |
| `pompeii_awning` | `rome` | Tro Vesuvius đè sụp mái bạt chợ Pompeii, vò hàng vỡ tung trong bụi xám. | Đẩy và rung | `explosion_far` `rope_creak` `market_bustle` | 3, 5 |
| `rome_firebreak` | `rome` | Đội chữa cháy kéo sập mái hiên tạo khoảng trống, tàn lửa vượt sang bên kia phố Rome. | Lia qua phố | `fire_crackle` `crowd_heave` | 2, 3, 5, 6 |
| `galley_cadence` | `rome` | Ba tầng mái chèo hạ đồng loạt, một hàng lỡ nhịp làm nước tạt lên boong chỉ huy. | Lia sát mạn | `oars` `splash` `war_drums` | 1, 2, 5 |
| `alpine_elephants` | `rome` | Đàn voi của Hannibal vượt lối núi hẹp, tuyết dưới chân tuột xuống vực. | Lia theo vách | `wind` `heavy_breathing` `stone_drag` | 2, 3, 5 |
| `aqueduct_breach` | `rome` | Nước phun từ chỗ vỡ trên cầu dẫn, quét phăng giàn sửa chữa và làm quay bánh xe dưới khe. | Đẩy vào vòm | `river` `splash` `rope_creak` | 1, 3, 5, 6 |
| `velarium_snap` | `rome` | Mái che khán đài căng từ bốn phía, một góc bung dây tung bóng râm qua các hàng ghế. | Bám mép vải | `rope_creak` `wind` `crowd_murmur` | 1, 5, 6 |
| `triumph_spill` | `rome` | Đoàn xe khải hoàn qua cổng, tiền rơi khỏi giỏ chiến lợi phẩm làm hàng người tách đôi. | Bám đồng xu | `marching_legion` `coin_drop` `crowd_cheer` | 1, 2, 5, 6 |

<a id="action-04"></a>

## 04 · ✅ Viking

| ID | Thời kỳ | Chuyển động | Camera | SFX | Kênh |
|---|---|---|---|---|---|
| `fjord_crosswind` | `viking` | Thuyền rồng nghiêng dưới gió ngang, thủy thủ hạ buồm khi mũi lướt sát đá ngầm. | Bám cột buồm | `sea_waves` `wind` `rope_creak` | 2, 3, 5 |
| `shore_beaching` | `viking` | Đội đổ bộ kéo thuyền Viking lên con lăn, một khúc gỗ trượt khiến thuyền tuột về biển. | Lia theo sống tàu | `crowd_heave` `oars` `splash` | 1, 2, 3 |
| `shield_corridor` | `viking` | Hai hàng khiên tròn mở khe cho đội tiếp viện chạy qua rồi đóng lại trước loạt giáo. | Đẩy dọc khe | `shield_wall_clash` `footsteps_march` | 2, 3 |
| `funeral_drift` | `viking` | Thuyền tang bốc lửa trôi khỏi bến, chiếc khiên cháy đứt dây lăn xuống nước. | Bám khiên | `fire_crackle` `sea_waves` `splash` | 4, 5 |
| `aurora_fjord` | `viking` | Dải cực quang uốn qua vịnh hẹp, phản chiếu bị sóng từ đuôi cá voi xé đôi. | Lia ngang vịnh | `wind` `sea_waves` `splash` | 3, 4, 5 |
| `portage_rollers` | `viking` | Đoàn kéo thuyền qua eo đất, người cuối chuyền con lăn lên mũi trong lúc thân tàu trượt. | Lia dọc bờ | `rope_creak` `crowd_heave` | 2, 3, 5 |
| `ice_fishing_line` | `viking` | Dây câu giật phăng giỏ qua mặt băng, cá bật lên từ lỗ bên cạnh. | Bám giỏ | `wind` `rope_creak` `splash` | 1, 3, 5 |
| `thing_spears` | `viking` | Vòng người ở hội nghị ngoài trời giơ giáo tán thành, đàn quạ trên cọc đá bay tán loạn. | Đẩy vào vòng | `crowd_murmur` `war_horn` | 1, 5, 6 |
| `bog_iron` | `viking` | Lò luyện quặng cạnh đầm mở đáy, xỉ đỏ trào xuống rãnh và hơi nước bốc lên. | Đẩy vào rãnh | `fire_crackle` `hammer_anvil` | 3, 5, 6 |
| `cod_racks` | `viking` | Gió biển quật giàn phơi cá, từng hàng cá khô đập vào nhau và một con rơi vào thuyền. | Lia ngang giàn | `wind` `sea_waves` | 1, 3, 5 |

<a id="action-05"></a>

## 05 · ✅ Trung cổ

| ID | Thời kỳ | Chuyển động | Camera | SFX | Kênh |
|---|---|---|---|---|---|
| `counterweight_misfire` | `medieval` | Túi ném đá mở quá sớm, tảng đá rơi sau máy bắn và làm lều chỉ huy xẹp xuống. | Bám đá và rung | `catapult` `explosion_far` | 1, 2 |
| `gate_ram` | `medieval` | Cột húc treo xích nện lần hai, then gỗ bật ra và hai cánh cổng xoay lệch. | Đẩy và rung | `chains` `crowd_heave` `+wood_impact` | 2, 3 |
| `joust_splinters` | `medieval` | Hai kỵ sĩ lướt ngược chiều, thương gãy tung mảnh trên rào đấu. | Lia và rung | `horse_gallop` `shield_wall_clash` `crowd_cheer` | 1, 2, 6 |
| `longbow_stakes` | `medieval` | Cung thủ Anh rút sau cọc gỗ, loạt tên cắm xuống bùn khiến ngựa đổi hướng. | Lia thấp | `arrows_volley` `horse_neigh` | 2, 3, 5 |
| `ladder_push` | `medieval` | Sào dài đẩy thang công thành khỏi mặt tường, thang đổ dây chuyền sang bên. | Bám đỉnh thang | `crowd_heave` `chains` | 1, 2, 3 |
| `quarantine_rope` | `medieval` | Xe chở thi thể bọc vải dừng trước dây chắn dịch, giỏ nhu yếu phẩm đi qua bằng ròng rọc. | Lia theo giỏ | `chains` `temple_bell` `rope_creak` | 3, 5 |
| `thatch_bucket` | `medieval` | Lửa chạy dọc mái rạ, đội chuyền xô tạt hụt đám cháy và dập luôn lò bánh ngoài sân. | Lia dọc hàng | `fire_crackle` `splash` `crowd_murmur` | 1, 3, 5 |
| `desert_crusade` | `medieval` | Đoàn quân Thập tự qua sa mạc, ảo ảnh mặt hồ tan khi hàng đầu chạm chân đồi. | Đẩy qua hơi nóng | `wind` `footsteps_march` `horse_neigh` | 2, 3, 5 |
| `mill_runaway` | `medieval` | Cửa nước kẹt mở, guồng xay quay quá nhanh làm bao bột bục trắng sân. | Bám guồng | `river` `rope_creak` | 1, 3, 5, 6 |
| `drawbridge_cart` | `medieval` | Cầu kéo nâng khi xe cỏ còn nửa bánh trên cầu, bó cỏ trượt xuống hào. | Lia và đẩy | `chains` `splash` `horse_neigh` | 1, 2, 3, 6 |

<a id="action-06"></a>

## 06 · ✅ Nhật Bản

| ID | Thời kỳ | Chuyển động | Camera | SFX | Kênh |
|---|---|---|---|---|---|
| `yabusame_targets` | `japan` | Cung thủ trên ngựa bắn xuyên ba bia gỗ liên tiếp, mảnh bia rơi sau vó ngựa. | Bám ngựa | `horse_gallop` `arrows_volley` | 2, 5, 6 |
| `nagashino_screen` | `japan` | Hàng súng hỏa mai sau rào Nagashino khai hỏa theo đoạn, ngựa dạt sang hai bên. | Lia dọc rào và rung | `musket_volley` `horse_neigh` | 2, 5 |
| `keep_embers` | `japan` | Lửa lóe sau các ô cửa thành gỗ, đầu mái ngói trượt xuống sân trong mưa tàn lửa. | Đẩy lên mái | `fire_crackle` `+wood_impact` | 2, 3, 6 |
| `fleet_typhoon` | `japan` | Gió bão ép các tàu của hạm đội Mông Cổ va vào nhau, dây neo đứt quất ngang mặt sóng. | Lia dọc đội tàu | `thunder` `sea_waves` `rope_creak` | 2, 3, 4 |
| `moon_rooftops` | `japan` | Hai bóng ninja nhảy qua nóc nhà, ngói xô lệch đánh thức đàn mèo đang ngủ. | Bám bóng | `wind` `footsteps_march` | 1, 2, 3 |
| `rice_dike` | `japan` | Bờ ruộng lúa bị thủng, hàng người chuyền bó rơm trong lúc nước đổi dòng qua thửa kế. | Lia dọc bờ | `river` `splash` `crowd_heave` | 3, 5 |
| `palanquin_bend` | `japan` | Đoàn kiệu lãnh chúa rẽ gấp trên đường đèo, đồ tùy tùng trượt khỏi gánh. | Bám kiệu | `footsteps_march` `crowd_murmur` | 1, 5, 6 |
| `fire_hooks` | `japan` | Đội cứu hỏa dùng móc kéo đổ vách tre, tấm mành cuốn lên và phun mưa bụi. | Lia theo móc | `crowd_heave` `fire_crackle` | 2, 3, 5 |
| `cormorant_boats` | `japan` | Thuyền đánh cá đêm giơ giỏ lửa, chim cốc lao xuống rồi trồi lên cùng cá. | Bám vệt nước | `oars` `splash` `torch_ignite` | 1, 3, 5 |
| `kite_tangle` | `japan` | Hai con diều lớn quấn dây trên bờ đê, đội kéo bị giật trượt qua đám cỏ. | Đẩy lên diều | `wind` `rope_creak` `crowd_cheer` | 1, 5 |

<a id="action-07"></a>

## 07 · ✅ Phục Hưng và Khám phá

| ID | Thời kỳ | Chuyển động | Camera | SFX | Kênh |
|---|---|---|---|---|---|
| `atlantic_reefing` | `renaissance` | Đoàn thám hiểm Đại Tây Dương cuốn buồm trong giông, bó vải rơi xuống lưới dây. | Bám buồm | `wind` `thunder` `rope_creak` | 2, 3, 5 |
| `gunport_recoil` | `renaissance` | Nắp pháo hạm mở dọc mạn, đại bác giật lùi kéo căng dây hãm rồi được đẩy trở lại. | Lia sát pháo và rung | `cannon_ship` `rope_creak` | 2, 5, 6 |
| `square_bonfire` | `renaissance` | Sách rơi vào đống lửa quảng trường, các trang giấy trắng bay vút qua mái hiên. | Bám trang giấy | `fire_crackle` `paper_rustle` `crowd_murmur` | 5, 6 |
| `dome_keystone` | `renaissance` | Tời nâng gạch lên mái vòm đang xây, thợ xoay cần và đặt viên cuối giữa hai giàn giáo. | Bám kiện gạch | `rope_creak` `chisel_stone` | 1, 5, 6 |
| `drydock_launch` | `renaissance` | Chốt ụ tàu được tháo, thân tàu mới trượt xuống nước và hất tung thuyền con. | Lia và rung | `+wood_impact` `splash` `crowd_cheer` | 1, 5, 6 |
| `mirror_signal` | `renaissance` | Ánh gương chuyền tín hiệu qua ba tháp ven biển, tàu ngoài khơi đồng loạt đổi hướng. | Lia dọc bờ | `wind` `sea_waves` | 2, 3, 5, 6 |
| `bell_cast` | `renaissance` | Đồng nóng chảy theo máng vào khuôn chuông giữa sân, tia lửa bắn quanh chân khuôn. | Đẩy sát khuôn | `fire_crackle` `hammer_anvil` | 3, 5, 6 |
| `canal_lock` | `renaissance` | Cửa âu tàu đóng sau thuyền chở hàng, mực nước nâng boong ngang mặt phố. | Đẩy theo boong | `river` `chains` | 5, 6 |
| `fountain_start` | `renaissance` | Đài phun giữa sân cung điện mở từng tầng, vòi cuối phun lệch làm đoàn khách chạy tán loạn. | Lia qua tia nước | `splash` `crowd_murmur` | 1, 5, 6 |
| `reef_sounding` | `renaissance` | Dây dọi báo đáy biển nông bất ngờ, bánh lái xoay và mũi tàu lách qua dải san hô. | Bám quả dọi | `rope_creak` `splash` `sea_waves` | 2, 3, 5 |

<a id="action-08"></a>

## 08 · ✅ Pháp và Cách mạng

| ID | Thời kỳ | Chuyển động | Camera | SFX | Kênh |
|---|---|---|---|---|---|
| `bastille_chains` | `france` | Dây xích cầu ngục Bastille tuột khỏi móc, cầu hạ vào bụi và dòng người tràn qua. | Đẩy và rung | `chains` `crowd_battle_cry` | 2, 5, 6 |
| `pike_march` | `france` | Đám đông cầm chĩa và cờ vải trơn tràn vào quảng trường, lính gác lùi khỏi bậc thềm. | Lia ngược đoàn | `crowd_murmur` `footsteps_march` | 2, 5, 6 |
| `paving_barricade` | `france` | Xe hàng bị lật ngang phố, đá lát đường được chuyền tay lấp kín khoảng trống. | Bám viên đá | `stone_drag` `crowd_heave` | 2, 3, 5 |
| `flight_checkpoint` | `france` | Xe ngựa hoàng gia chạy đêm bị chặn ở trạm, đèn lồng áp sát rèm xe rồi rèm kéo sập. | Bám đèn | `horse_gallop` `horse_neigh` | 1, 2, 6 |
| `bread_stampede` | `france` | Lò bánh mở cửa, hàng người ép vào nhau làm giỏ bánh lăn ra phố theo chiều ngược lại. | Lia theo giỏ | `market_bustle` `crowd_murmur` | 1, 3, 5 |
| `versailles_mud` | `france` | Đoàn người đi bộ dưới mưa kéo khẩu pháo sa lầy ra khỏi vũng bùn trước cổng cung. | Lia thấp | `rain` `crowd_heave` `chains` | 2, 3, 5, 6 |
| `statue_topple` | `france` | Tượng vua vô danh nghiêng khỏi bệ, dây kéo chùng xuống khi tượng chạm đống rơm. | Đẩy và rung | `rope_creak` `stone_drag` `+wood_impact` | 5, 6 |
| `wig_gust` | `france` | Gió lùa qua vườn cung đình cuốn loạt tóc giả khỏi giá phơi, người hầu lao theo. | Bám tóc giả | `wind` `footsteps_march` | 1, 5, 6 |
| `carriage_splash` | `france` | Xe quý tộc cán ổ gà làm bùn bắn lên hàng váy ngoài cổng, quạt xếp bật ra cùng lúc. | Lia sát bánh | `horse_gallop` `splash` | 1, 5, 6 |
| `semaphore_arms` | `france` | Cánh tay trạm điện báo quang học đổi góc, tháp kế tiếp lặp lại tín hiệu qua màn sương. | Lia giữa tháp | `wind` `+wood_creak` | 2, 5, 6 |

<a id="action-09"></a>

## 09 · ✅ Napoleon

| ID | Thời kỳ | Chuyển động | Camera | SFX | Kênh |
|---|---|---|---|---|---|
| `square_defense` | `napoleon` | Bộ binh khép đội hình vuông, góc đội hình nhả khói khiến kỵ binh chạy vòng ra ngoài. | Đẩy và rung | `musket_volley` `horse_gallop` | 2, 5 |
| `limber_turn` | `napoleon` | Ngựa pháo binh ngoặt gấp, càng pháo tách khỏi xe kéo và bánh pháo dừng trong rãnh. | Bám càng pháo | `horse_gallop` `chains` | 2, 5 |
| `cuirass_glint` | `napoleon` | Ánh sáng lướt trên giáp ngực khi kỵ binh rút kiếm và xông qua đám khói thấp. | Lia ngang đội | `sword_draw` `horse_gallop` `war_drums` | 2, 5 |
| `winter_retreat` | `napoleon` | Đoàn quân rút khỏi Nga trong tuyết, bánh xe đông cứng bị bỏ lại khi người kéo tiếp tục đi. | Lia ngược đoàn | `wind` `footsteps_march` | 2, 3, 5 |
| `trafalgar_cut` | `napoleon` | Ở Trafalgar, hai cột tàu cắt ngang tuyến đối phương, mảnh cột buồm rơi giữa hai mũi tàu. | Bám tàu và rung | `cannon_ship` `sea_waves` `+wood_impact` | 2, 5 |
| `pontoon_break` | `napoleon` | Cầu phao lệch nhịp dưới đoàn quân, nhịp giữa tách ra cuốn xe tiếp tế xuôi dòng. | Lia theo phao | `river` `rope_creak` `splash` | 2, 3 |
| `powder_rain` | `napoleon` | Mưa dập dây cháy của khẩu pháo, pháo thủ che bằng mũ nhưng nước từ vành mũ đổ xuống. | Đẩy vào mũ | `rain` `torch_ignite` | 1, 2, 5 |
| `courier_swap` | `napoleon` | Trạm dịch đổi ngựa dưới bụi đường, túi thư bị chuyền ngược và kỵ mã phải quay đầu. | Lia đảo chiều | `horse_neigh` `horse_gallop` | 1, 2, 5 |
| `eagle_recovery` | `napoleon` | Cột hiệu trơn đổ giữa đoàn quân, hai hàng lính tách ra rồi nâng nó lên qua làn khói. | Bám cột hiệu | `footsteps_march` `crowd_battle_cry` | 2, 5 |
| `field_kitchen` | `napoleon` | Nồi súp quân nhu trượt khỏi xe trên đường dốc, hàng bát chìa ra hứng nước súp. | Bám nồi | `+wood_creak` `splash` `crowd_murmur` | 1, 2, 3, 5 |

<a id="action-10"></a>

## 10 · ✅ Miền Tây

| ID | Thời kỳ | Chuyển động | Camera | SFX | Kênh |
|---|---|---|---|---|---|
| `coach_luggage` | `wildwest` | Trong cuộc rượt đuổi, hòm hành lý bung khỏi nóc xe và lăn chắn đường nhóm cưỡi ngựa. | Bám hòm | `horse_gallop` `+wood_impact` | 1, 2, 3 |
| `train_robbery` | `wildwest` | Kỵ mã áp sát toa hàng đang chạy, một bóng người nhảy lên bậc khi tàu vào hầm. | Lia theo tàu | `+train_chuff` `horse_gallop` | 2, 3 |
| `cattle_split` | `wildwest` | Đàn bò hoảng loạn tách quanh xe nước, bụi cuộn che mất hàng rào đổ. | Đẩy và rung | `+stampede` `+wood_impact` | 1, 3, 5 |
| `high_noon` | `wildwest` | Hai bóng súng ở hai đầu phố rút tay, bụi đạn bật khỏi thùng nước làm cửa quán đóng sầm. | Lia và rung | `rifle_volley` `door_creak` | 1, 2, 5 |
| `dust_devil` | `wildwest` | Lốc bụi nhỏ cuốn mũ qua hàng cọc buộc ngựa rồi đặt nó lên đầu con la. | Bám mũ | `sand_wind` `horse_neigh` | 1, 3, 5 |
| `gold_rush` | `wildwest` | Một chảo đãi lóe vàng, cả bờ suối kéo cọc lều và chuyển sang đúng khúc nước đó. | Lia dọc suối | `river` `crowd_murmur` `coin_drop` | 1, 3, 5 |
| `rope_bridge` | `wildwest` | Cầu treo hẻm núi đung đưa dưới đoàn la, bao bột rơi tạo vệt trắng trong vực. | Đẩy qua cầu | `rope_creak` `wind` | 3, 5 |
| `water_tower` | `wildwest` | Vòi nước ga tàu quay quá xa, nước đổ trúng xe hành lý thay vì đầu máy. | Lia theo vòi | `+train_chuff` `splash` | 1, 5, 6 |
| `telegraph_repair` | `wildwest` | Cột điện báo nghiêng trong gió, đội thợ ghì dây làm ba cột kế tiếp thẳng lên. | Lia dọc dây | `morse` `wind` `rope_creak` | 3, 5, 6 |
| `wagon_river` | `wildwest` | Xe mui bạt lội qua chỗ cạn, bánh sa hố và đồ dùng bằng thiếc nổi theo dòng. | Bám bánh | `river` `splash` `horse_neigh` | 1, 3, 5 |

<a id="action-11"></a>

## 11 · ✅ Victoria và Công nghiệp

| ID | Thời kỳ | Chuyển động | Camera | SFX | Kênh |
|---|---|---|---|---|---|
| `night_express` | `victoria` | Đầu máy hơi nước chạy đêm qua cầu sắt, ánh lò quét từng nhịp cầu rồi tắt trong hầm. | Bám đầu máy | `+train_chuff` `wind` | 3, 5, 6 |
| `factory_whistle` | `victoria` | Ống khói nhà máy phụt cùng hồi còi, dòng công nhân đổi ca tràn ra cổng. | Lia từ mái xuống | `+steam_whistle` `crowd_murmur` | 1, 5, 6 |
| `gaslight_round` | `victoria` | Người thắp đèn đi dọc phố sương mù, từng quầng sáng mở ra rồi bị xe ngựa che khuất. | Lia theo đèn | `torch_ignite` `footsteps_march` | 3, 5, 6 |
| `liner_list` | `victoria` | Tàu khách nhiều ống khói vô danh chúi mũi, xuồng cứu sinh hạ dọc thân tàu và đèn tắt dần. | Lia dọc mạn | `ship_horn` `sea_waves` `rope_creak` | 3, 5, 6 |
| `balloon_wedding` | `victoria` | Khinh khí cầu rời bãi hội, dây giỏ vướng mái lều kéo theo cả dải hoa giấy. | Bám giỏ | `wind` `rope_creak` `crowd_cheer` | 1, 5, 6 |
| `iron_bridge` | `victoria` | Nhịp cầu nâng cho tàu hơi nước đi qua, xe ngựa nối đuôi dừng gấp trước mép cầu. | Đẩy qua nhịp | `chains` `ship_horn` | 1, 5, 6 |
| `sewer_flush` | `victoria` | Cửa cống ven sông mở, dòng xả làm bè rác xoay vòng và ô dù bật ngược. | Lia sát nước | `river` `splash` | 1, 3, 5, 6 |
| `penny_farthing` | `victoria` | Xe đạp bánh lớn vấp đá, người lái đáp xuống đống cỏ trong khi bánh tiếp tục lăn. | Bám bánh | `+wood_impact` `crowd_murmur` | 1, 5, 6 |
| `ice_delivery` | `victoria` | Tảng băng trượt khỏi máng giao hàng ngày nóng, người khuân đuổi theo vệt nước giữa chợ. | Lia thấp | `stone_drag` `market_bustle` | 1, 3, 5, 6 |
| `dock_crane` | `victoria` | Cần trục hơi nước nâng kiện bông, dây tời xoắn làm kiện xoay qua đầu đội bốc hàng. | Bám kiện bông | `+steam_whistle` `chains` `crowd_heave` | 1, 5, 6 |

<a id="action-12"></a>

## 12 · ✅ Thế chiến I

| ID | Thời kỳ | Chuyển động | Camera | SFX | Kênh |
|---|---|---|---|---|---|
| `trench_ladder_snap` | `ww1` | Thang gãy lúc lính vượt hào, đội sau phải chuyền người qua mép đất đang sạt. | Đẩy sát thang | `+wood_impact` `grunts` `artillery_distant` | 1, 2, 3 |
| `gas_lowland` | `ww1` | Màn khí độc bò sát đất tràn qua hố pháo, các bóng lính đeo mặt nạ rút lên gờ cao. | Lia ngang sương | `wind` `heavy_breathing` | 2, 3, 5 |
| `mark_trench_span` | `ww1` | Xe tăng thân thoi đời đầu vắt qua chiến hào, đuôi xe hẫng và bờ đất sụp dưới xích. | Bám xích và rung | `tank_tracks` `stone_drag` | 2, 3 |
| `biplane_spiral` | `ww1` | Hai tiêm kích hai tầng cánh lượn xoắn xuống qua mây, chiếc sau kéo lên tránh tháp chuông. | Bám vòng lượn | `plane_pass` `machine_gun_burst` | 2, 5 |
| `zeppelin_drop` | `ww1` | Zeppelin trôi qua mái phố, bom rơi từ khoang dưới và cửa kính lóe theo vụ nổ. | Bám bom và rung | `wind` `bomb_whistle` `explosion_far` | 2, 3, 5 |
| `rail_gun` | `ww1` | Pháo lớn trên bệ đường sắt giật lùi, hơi và bụi bốc qua hàng tà vẹt. | Đẩy và rung | `artillery_distant` `explosion_near` | 2, 5 |
| `pigeon_release` | `ww1` | Lồng liên lạc bật mở, bồ câu luồn qua dây điện đứt rồi mất hút sau khói pháo. | Bám cánh chim | `+wing_flap` `artillery_distant` | 2, 3, 5 |
| `crater_stretcher` | `ww1` | Đội cáng lách quanh miệng hố ngập, sóng chấn động làm nước dội qua ván bắc tạm. | Lia và rung | `footsteps_march` `explosion_far` `splash` | 2, 3, 5 |
| `observation_tether` | `ww1` | Dây bóng quan sát đứt trong gió, tời quay ngược và dây trượt ào khỏi tang. | Bám dây | `wind` `rope_creak` `chains` | 1, 2, 5 |
| `armistice_silence` | `ww1` | Pháo dọc chiến tuyến tắt dần từng khẩu, bóng người ló lên khi chim đáp lại hàng rào. | Lia dọc hào | `artillery_distant` `birds_morning` | 2, 5 |

<a id="action-13"></a>

## 13 · ✅ Thế chiến II

| ID | Thời kỳ | Chuyển động | Camera | SFX | Kênh |
|---|---|---|---|---|---|
| `surf_obstacles` | `ww2` | Xuồng đổ bộ mắc chướng ngại, sóng đánh thân xuồng xoay ngang trong lúc cửa trước hạ xuống. | Lia sát sóng và rung | `boat_engine` `splash` `explosion_far` | 2, 3 |
| `parachute_roof` | `ww2` | Dù đêm vướng nóc nhà, gió kéo vải căng rồi trượt xuống con hẻm có xe đang chạy. | Bám vòm dù | `wind` `rope_creak` | 1, 2, 3 |
| `rubble_corner` | `ww2` | Xe tăng WW2 xoay tháp pháo khi rẽ qua phố đổ nát, ống khói phía sau đổ xuống đường. | Lia và rung | `tank_tracks` `stone_drag` | 2, 3, 5 |
| `carrier_launch` | `ww2` | Tiêm kích cánh quạt tăng tốc trên boong tàu sân bay, bánh rời mép boong và càng thu vào. | Bám cánh | `plane_pass` `sea_waves` | 2, 5 |
| `torpedo_wake` | `ww2` | Vệt bọt ngư lôi cắt sóng, chạm mạn tàu tạo cột nước che khuất ống khói. | Bám vệt và rung | `sea_waves` `explosion_near` `splash` | 2, 3 |
| `sub_dive` | `ww2` | Tàu ngầm chúi mũi, kính tiềm vọng chìm khi bóng máy bay lướt qua đáy sóng. | Đẩy sát mặt biển | `sea_waves` `boat_engine` `plane_pass` | 2, 3 |
| `convoy_ice` | `ww2` | Xe tải trong đoàn tiếp tế tuyết trượt ngang, xe sau tách khỏi hàng tránh kiện hàng rơi. | Lia dọc đoàn | `+truck_engine` `wind` `+wood_impact` | 1, 2, 3 |
| `blackout_block` | `ww2` | Loạt bom xé dọc phố tối đèn, từng dãy mái đổ và bụi cuộn vào cửa hầm trú ẩn. | Lia theo chớp và rung | `bomber_flyover` `bomb_whistle` `explosion_near` | 2, 3 |
| `flak_crossfire` | `ww2` | Pháo phòng không nháy trên mái, hai chùm đèn pha bắt chéo khi máy bay cánh quạt đổi độ cao. | Đẩy lên trời và rung | `plane_pass` `artillery_distant` `explosion_far` | 2, 5 |
| `pontoon_rescue` | `ww2` | Cầu phao dã chiến đứt một đầu, xuồng máy đẩy nhịp trôi trở về sát đoàn xe chờ. | Bám xuồng | `boat_engine` `river` `chains` | 2, 3, 5 |

<a id="action-14"></a>

## 14 · ✅ Thần thoại thế giới

| ID | Thời kỳ | Chuyển động | Camera | SFX | Kênh |
|---|---|---|---|---|---|
| `zeus_oak` | Hy Lạp | Bóng Zeus phóng chớp qua sườn đồi, thân sồi tách đôi làm đàn chim bay vọt khỏi tán. | Bám sét và rung | `thunder` `+wood_impact` `+wing_flap` | 3, 4 |
| `titan_boulder` | Hy Lạp | Bóng Titan ném vách đá qua núi, bóng đối diện đỡ hụt khiến đá lăn xô cả rừng thông. | Bám đá và rung | `explosion_far` `stone_drag` | 2, 4 |
| `kraken_anchor` | Bắc Âu | Xúc tu Kraken kéo xích neo căng đứng, mũi tàu cúi xuống rồi bật lên khi neo tuột. | Lia dọc xích và rung | `chains` `sea_waves` `splash` | 2, 3, 4 |
| `medusa_frieze` | Hy Lạp | Bóng tóc rắn quét qua sân đền, hàng người đang chạy hóa đá từ chân lên và bụi phấn rơi. | Lia theo bóng | `stone_drag` `wind` | 3, 4 |
| `hydra_regrowth` | Hy Lạp | Bóng Hydra mất một đầu trong khói, hai cổ mới vươn lên xô lệch lau sậy ven đầm. | Đẩy qua lau | `river` `splash` `grunts` | 3, 4 |
| `thor_serpent` | Bắc Âu | Bóng rắn khổng lồ cuộn quanh thuyền, búa Thor kéo vệt chớp xuống làm vòng vây tung bọt. | Bám búa và rung | `thunder` `hammer_anvil` `splash` | 2, 3, 4 |
| `ra_sun_boat` | Ai Cập | Thuyền mặt trời của Ra lướt qua cổng chân mây, đĩa vàng nhô lên và bóng đêm rút khỏi bờ. | Lia theo thuyền | `oars` `wind` `gong` | 4, 6 |
| `anubis_balance` | Ai Cập | Bóng Anubis ở sân phán xét dưới sao, đĩa cân tim cách điệu hạ xuống khi lông vũ bay tới. | Đẩy vào cân | `chains` `wind` `gong` | 4, 6 |
| `icarus_wax` | Hy Lạp | Bóng đôi cánh tiến sát mặt trời, sáp nhỏ giọt và lông rời xoáy trên biển. | Bám lông rơi | `wind` `+wing_flap` `sea_waves` | 3, 4 |
| `world_tree_bridge` | Bắc Âu | Bóng cây thế giới rung chuyển, cầu ánh sáng nứt thành từng dải kéo về phía cực quang. | Lia qua cầu và rung | `thunder` `wind` `+ice_crack` | 4 |

<a id="action-15"></a>

## 15 · ✅ Thiên tai đa thời kỳ

| ID | Thời kỳ | Chuyển động | Camera | SFX | Kênh |
|---|---|---|---|---|---|
| `fault_market` | `all` | Vết nứt chạy xuyên nền chợ, bánh xe kẹt lại khi hai dãy sạp nghiêng vào nhau. | Bám vết nứt và rung | `stone_drag` `explosion_far` `market_bustle` | 3, 5 |
| `tsunami_drawback` | `all` | Nước biển rút để lộ đáy bến, thuyền nghiêng trên cát rồi tường sóng cuốn qua cầu tàu. | Đẩy ra biển và rung | `sea_waves` `wind` `splash` | 3, 5 |
| `tornado_roof` | `all` | Vòi rồng quét ngang cánh đồng, mái kho bật lên xoay quanh cột gió và hàng rào đổ rạp. | Bám mái và rung | `wind` `+wood_impact` | 3, 5 |
| `wildfire_crown` | `all` | Lửa nhảy từ tán cây này sang tán khác, đàn thú vượt suối trước làn khói. | Lia sát tán | `fire_crackle` `+stampede` `splash` | 3, 5 |
| `pyroclastic_front` | `all` | Mây tro nóng tràn theo lòng thung lũng, từng dải rừng biến mất sau bức màn xám. | Lia dọc thung lũng và rung | `explosion_far` `wind` | 3, 5 |
| `empty_granary` | `all` | Gió bẻ gãy bông lúa khô, cửa kho mở ra chỉ còn vài hạt lăn qua những chiếc bát. | Đẩy qua cửa kho | `sand_wind` `door_creak` | 3, 5, 6 |
| `hail_orchard` | `all` | Mưa đá dội lên tán cây, trái rụng và những viên đá nảy trên mái ngói. | Bám viên đá | `+hailstorm` `+wood_impact` | 3, 5 |
| `avalanche_pass` | `all` | Mảng tuyết nứt khỏi sườn dốc, bột tuyết đuổi sát đoàn xe trượt qua khe núi. | Bám đoàn và rung | `+ice_crack` `wind` `explosion_far` | 2, 3, 5 |
| `mudslide_terraces` | `all` | Ruộng bậc thang sụp từ trên xuống, bùn lấp lối và hất tung cầu gỗ ngang suối. | Lia xuống dốc và rung | `river` `stone_drag` `+wood_impact` | 3, 5 |
| `sinkhole_well` | `all` | Mặt đất lún thành vòng quanh giếng, mái che tụt mất và gầu nước văng ngược lên. | Đẩy xuống giếng và rung | `stone_drag` `rope_creak` `splash` | 1, 3, 5 |
