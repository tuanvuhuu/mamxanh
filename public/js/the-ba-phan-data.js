/* Bộ thẻ Montessori RMON: thẻ 3 phần, thẻ bài thơ, thẻ đồng dao, thẻ xoắn lưỡi, vòng sinh nhật quanh mặt trời.
   Hình thẻ thơ, đồng dao: tranh màu nước vẽ sẵn ở img/tho/<h>.webp; các thẻ khác lấy hình từ the-hinh-art.js. Thơ, đồng dao chỉ dùng ca dao, đồng dao dân gian (khuyết danh) và thơ Mầm Xanh Preschool tự sáng tác. */
window.MTS = {
  /* ---------- Thẻ 3 phần: mỗi bộ 7–8 mục, viền màu theo nhóm ---------- */
  SETS: [
    { id: 'nuoi', ten: 'Động vật nuôi trong nhà', c: '#e09a2e', items: [['meo', 'con mèo'], ['cho', 'con chó'], ['ga', 'con gà'], ['vit', 'con vịt'], ['lon', 'con lợn'], ['con_bo', 'con bò'], ['trau', 'con trâu'], ['tho', 'con thỏ']],
      mo: 'Đố tiếng kêu: cô bắt chước tiếng kêu, trẻ tìm thẻ con vật đúng. Sau đó chia thẻ thành 2 nhóm: con vật có 2 chân, con vật có 4 chân.' },
    { id: 'hoang-da', ten: 'Động vật hoang dã', c: '#b8763a', items: [['voi', 'con voi'], ['ho', 'con hổ'], ['su_tu', 'sư tử'], ['khi', 'con khỉ'], ['huou_cao_co', 'hươu cao cổ'], ['ngua_van', 'ngựa vằn'], ['gau', 'con gấu'], ['ca_sau', 'cá sấu']],
      mo: 'Xếp thẻ theo nơi sống: rừng rậm, đồng cỏ, sông. Hỏi trẻ: “Con vật nào cao nhất? Con vật nào có vằn?”' },
    { id: 'duoi-nuoc', ten: 'Con vật sống dưới nước', c: '#3a93cf', items: [['ca_vang', 'cá vàng'], ['cua', 'con cua'], ['tom', 'con tôm'], ['bach_tuoc', 'bạch tuộc'], ['sao_bien', 'sao biển'], ['ca_heo', 'cá heo'], ['rua', 'con rùa'], ['sua', 'con sứa']],
      mo: 'Đếm chân, đếm vây: cua có mấy chân, bạch tuộc có mấy xúc tu? Đặt bên chậu nước có đồ chơi thả nổi để trẻ kể lại.' },
    { id: 'con-trung', ten: 'Côn trùng', c: '#7fae3a', items: [['con_ong', 'con ong'], ['buom', 'con bướm'], ['kien', 'con kiến'], ['bo_rua', 'bọ rùa'], ['chuon_chuon', 'chuồn chuồn'], ['chau_chau', 'châu chấu'], ['sau', 'con sâu'], ['dom_dom', 'đom đóm']],
      mo: 'Mang kính lúp ra vườn trường tìm côn trùng thật, trẻ chỉ vào thẻ con vừa thấy. Nhắc trẻ chỉ quan sát, không bắt.' },
    { id: 'rau-cu', ten: 'Rau củ', c: '#4f9d45', items: [['ca_rot', 'cà rốt'], ['bap_cai', 'bắp cải'], ['ca_chua', 'cà chua'], ['bi_do', 'bí đỏ'], ['dua_chuot', 'dưa chuột'], ['khoai_tay', 'khoai tây'], ['bap_ngo', 'bắp ngô'], ['sup_lo', 'súp lơ xanh']],
      mo: 'Đặt rau củ thật trong giỏ, trẻ ghép đồ thật với thẻ hình. Cùng cắt lát, nếm thử và nói màu sắc, mùi vị.' },
    { id: 'qua', ten: 'Quả', c: '#df5b3c', items: [['tao', 'quả táo'], ['chuoi', 'quả chuối'], ['cam', 'quả cam'], ['dua_hau', 'dưa hấu'], ['nho', 'quả nho'], ['dua', 'quả dứa'], ['xoai', 'quả xoài'], ['thanh_long', 'thanh long']],
      mo: 'Phân loại quả theo màu vỏ: đỏ, vàng, xanh. Cắt đôi quả thật để trẻ so hạt nhiều, hạt ít, không hạt.' },
    { id: 'cay-hoa', ten: 'Cây và hoa', c: '#d9628f', items: [['hoa_hong', 'hoa hồng'], ['huong_duong', 'hoa hướng dương'], ['hoa_sen', 'hoa sen'], ['hoa_cuc', 'hoa cúc'], ['hoa_dao', 'hoa đào'], ['cay_xanh', 'cây xanh'], ['xuong_rong', 'xương rồng'], ['cay_dua', 'cây dừa']],
      mo: 'Đi dạo vườn trường, trẻ tìm cây hoa giống trong thẻ. Cắm một bông hoa thật vào bình nhỏ trên kệ, đổi theo tuần.' },
    { id: 'giao-thong', ten: 'Phương tiện giao thông', c: '#4778c9', items: [['o_to', 'ô tô'], ['xe_may', 'xe máy'], ['xe_dap', 'xe đạp'], ['xe_buyt', 'xe buýt'], ['tau_hoa', 'tàu hoả'], ['may_bay', 'máy bay'], ['thuyen_buom', 'thuyền buồm'], ['truc_thang', 'trực thăng']],
      mo: 'Chia thẻ theo 3 đường đi: đường bộ, đường thuỷ, đường hàng không. Trẻ kể phương tiện bố mẹ đưa con đến lớp.' },
    { id: 'nghe-nghiep', ten: 'Nghề nghiệp', c: '#8a68c4', items: [['bac_si', 'bác sĩ'], ['giao_vien', 'giáo viên'], ['dau_bep', 'đầu bếp'], ['linh_cuu_hoa', 'lính cứu hoả'], ['nong_dan', 'nông dân'], ['tho_xay', 'thợ xây'], ['bo_doi', 'bộ đội'], ['cong_an', 'công an']],
      mo: 'Ghép thẻ nghề với đồ dùng thật hoặc đồ chơi: ống nghe, nồi, mũ bảo hộ. Trẻ đóng vai và nói “Con làm…”.' },
    { id: 'co-the', ten: 'Bộ phận cơ thể', c: '#e07f6c', items: [['mat', 'mắt'], ['mui', 'mũi'], ['tai', 'tai'], ['mieng', 'miệng'], ['toc', 'tóc'], ['rang', 'răng'], ['ban_tay', 'bàn tay'], ['ban_chan', 'bàn chân']],
      mo: 'Chơi “Chạm vào…”: cô giơ thẻ, trẻ chạm đúng bộ phận trên cơ thể mình. Nói thêm việc làm của từng bộ phận: mắt để nhìn, tai để nghe.' },
    { id: 'gia-dinh', ten: 'Đồ dùng gia đình', c: '#279a8e', items: [['cai_bat', 'cái bát'], ['cai_coc', 'cái cốc'], ['am_nuoc', 'ấm nước'], ['cai_noi', 'cái nồi'], ['cai_ghe', 'cái ghế'], ['cai_giuong', 'cái giường'], ['quat_dien', 'quạt điện'], ['dong_ho', 'đồng hồ']],
      mo: 'Phân loại đồ dùng theo phòng: bếp, phòng ngủ, phòng khách. Gắn với góc Thực hành cuộc sống: rót nước, lau bàn.' },
    { id: 'hoc-tap', ten: 'Đồ dùng học tập', c: '#c9971a', items: [['cap_sach', 'cặp sách'], ['but_chi', 'bút chì'], ['quyen_sach', 'quyển sách'], ['but_sap', 'bút sáp'], ['cai_keo', 'cái kéo'], ['thuoc_ke', 'thước kẻ'], ['cuc_tay', 'cục tẩy']],
      mo: 'Trò chơi “Túi bí mật”: bỏ đồ dùng thật vào túi vải, trẻ sờ, đoán tên rồi tìm thẻ đúng.' }
  ],

  /* ---------- Thẻ bài thơ: t = tên, m = tháng chủ đề, l = các dòng, tg = nguồn ---------- */
  THO: [
    { t: 'Đến lớp', h: 'den-lop', m: 9, a: 'truong', tg: 'Thơ: Mầm Xanh Preschool', l: ["Sáng nay nắng ấm sân trường,", "Bé chào cô giáo, cô thương bé nhiều.", "Bé cùng các bạn sớm chiều,", "Học vui, chơi giỏi, bao điều thật hay."] },
    { t: 'Đêm trăng', h: 'dem-trang', m: 9, a: 'den_ong_sao', tg: 'Thơ: Mầm Xanh Preschool', l: ["Trăng rằm tròn sáng trên cao,", "Đèn ông sao đỏ, bé nào cũng mê.", "Rước đèn khắp ngõ, khắp quê,", "Trông trăng, phá cỗ, vui ghê cả nhà."] },
    { t: 'Đôi bàn tay', h: 'doi-ban-tay', m: 10, a: 'ban_tay', tg: 'Thơ: Mầm Xanh Preschool', l: ["Bàn tay năm ngón xinh xinh,", "Sáng ra rửa mặt, tự mình chải răng.", "Tay cầm bút vẽ ông trăng,", "Giúp bà, giúp mẹ, lăng xăng cả ngày."] },
    { t: 'Nhà em', h: 'nha-em', m: 11, a: 'ngoi_nha', tg: 'Thơ: Mầm Xanh Preschool', l: ["Nhà em có mẹ, có cha,", "Có ông, có bé, có bà yêu thương.", "Bé vui đi học đến trường,", "Chiều về mẹ đón, dọc đường bé ca."] },
    { t: 'Cô giáo', h: 'co-giao', m: 11, a: 'giao_vien', tg: 'Thơ: Mầm Xanh Preschool', l: ["Ở trường cô giống mẹ hiền,", "Dạy em lễ phép, cô khuyên điều hay.", "Cô cầm tay bé từng ngày,", "Tập tô nét chữ thẳng ngay, tròn đều."] },
    { t: 'Công cha nghĩa mẹ', h: 'cong-cha-nghia-me', m: 11, a: 'nui', tg: 'Ca dao', l: ['Công cha như núi Thái Sơn,', 'Nghĩa mẹ như nước trong nguồn chảy ra.', 'Một lòng thờ mẹ kính cha,', 'Cho tròn chữ hiếu mới là đạo con.'] },
    { t: 'Mỗi nghề một việc', h: 'moi-nghe-mot-viec', m: 12, a: 'nong_dan', tg: 'Thơ: Mầm Xanh Preschool', l: ["Nông dân cấy lúa ngoài đồng,", "Thợ may may áo, thợ trồng cây xanh.", "Chú công an giữ yên lành,", "Nghề nào cũng quý, bé dành yêu thương."] },
    { t: 'Hạt gạo', h: 'hat-gao', m: 12, a: 'cai_bat', tg: 'Ca dao', l: ['Ai ơi bưng bát cơm đầy,', 'Dẻo thơm một hạt, đắng cay muôn phần.'] },
    { t: 'Hạt mầm', h: 'hat-mam', m: 1, a: 'mam_cay', tg: 'Thơ: Mầm Xanh Preschool', l: ["Bé gieo một hạt mầm xinh,", "Sáng nào bé cũng tự mình tưới cây.", "Mầm xanh vươn tới trời mây,", "Nở bông hoa đỏ, bé đầy niềm vui."] },
    { t: 'Bầu và bí', h: 'bau-va-bi', m: 1, a: 'qua_bau', tg: 'Ca dao', l: ['Bầu ơi thương lấy bí cùng,', 'Tuy rằng khác giống nhưng chung một giàn.'] },
    { t: 'Đoàn kết', h: 'doan-ket', m: 1, a: 'cay_xanh', tg: 'Ca dao', l: ['Một cây làm chẳng nên non,', 'Ba cây chụm lại nên hòn núi cao.'] },
    { t: 'Tết đến', h: 'tet-den', m: 2, a: 'banh_chung', tg: 'Thơ: Mầm Xanh Preschool', l: ["Hoa đào nở thắm trước sân,", "Bánh chưng xanh lá, mùa xuân đến rồi.", "Bà và bé đứng bên nồi,", "Lửa hồng ấm áp, nước sôi reo vui."] },
    { t: 'Sáng ở quê', h: 'sang-o-que', m: 3, a: 'ga', tg: 'Thơ: Mầm Xanh Preschool', l: ["Sáng nay gà gáy sân nhà,", "Mèo con rửa mặt, bò ra đồng xanh.", "Vịt bầu bơi lội loanh quanh,", "Chim non ríu rít trên cành hót vang."] },
    { t: 'Trâu ơi', h: 'trau-oi', m: 3, a: 'trau', tg: 'Ca dao', l: ['Trâu ơi ta bảo trâu này,', 'Trâu ra ngoài ruộng trâu cày với ta.', 'Cấy cày vốn nghiệp nông gia,', 'Ta đây trâu đấy ai mà quản công.', 'Bao giờ cây lúa còn bông,', 'Thì còn ngọn cỏ ngoài đồng trâu ăn.'] },
    { t: 'Đèn giao thông', h: 'den-giao-thong', m: 4, a: 'den_giao_thong', tg: 'Thơ: Mầm Xanh Preschool', l: ["Ngã tư đèn đỏ, đèn vàng,", "Đèn xanh bật sáng, nhẹ nhàng xe đi.", "Đỏ dừng, vàng chậm, nhớ ghi,", "Nắm tay bố mẹ mỗi khi qua đường."] },
    { t: 'Mưa', h: 'mua', m: 4, a: 'cau_vong', tg: 'Thơ: Mầm Xanh Preschool', l: ["Mưa rơi lộp độp mái nhà,", "Cây xanh uống nước, vườn hoa mát lành.", "Cầu vồng bảy sắc long lanh,", "Bé reo: trời đã trong xanh thật rồi!"] },
    { t: 'Hoa sen', h: 'hoa-sen', m: 5, a: 'hoa_sen', tg: 'Ca dao', l: ['Trong đầm gì đẹp bằng sen,', 'Lá xanh bông trắng lại chen nhị vàng.', 'Nhị vàng bông trắng lá xanh,', 'Gần bùn mà chẳng hôi tanh mùi bùn.'] },
    { t: 'Ra đồng', h: 'ra-dong', m: 5, a: 'lua', tg: 'Ca dao', l: ['Rủ nhau đi cấy đi cày,', 'Bây giờ khó nhọc có ngày phong lưu.', 'Trên đồng cạn, dưới đồng sâu,', 'Chồng cày vợ cấy, con trâu đi bừa.'] },
    { t: 'Hà Nội', h: 'ha-noi', m: 5, a: 'cay_tre', tg: 'Ca dao', l: ['Gió đưa cành trúc la đà,', 'Tiếng chuông Trấn Vũ, canh gà Thọ Xương.', 'Mịt mù khói toả ngàn sương,', 'Nhịp chày Yên Thái, mặt gương Tây Hồ.'] },
    { t: 'Mùa hè', h: 'mua-he', m: 5, a: 'hoa_phuong', tg: 'Thơ: Mầm Xanh Preschool', l: ["Mùa hè phượng đỏ sân trường,", "Ve kêu ra rả, con đường nắng vàng.", "Cả nhà đi biển rộn ràng,", "Bé xây nhà cát, xếp hàng vỏ sò."] }
  ],

  /* ---------- Thẻ đồng dao, hát ru: c = gợi ý chơi cùng bé ---------- */
  DONG_DAO: [
    { t: 'Dung dăng dung dẻ', h: 'dung-dang-dung-de', a: 'tre_em', tg: 'Đồng dao', l: ['Dung dăng dung dẻ', 'Dắt trẻ đi chơi', 'Đến ngõ nhà trời', 'Lạy cậu lạy mợ', 'Cho cháu về quê', 'Cho dê đi học', 'Cho cóc ở nhà', 'Cho gà bới bếp', 'Ngồi xệp xuống đây.'], c: 'Trẻ nắm tay thành hàng, vừa đi vừa vung tay theo nhịp; đến câu cuối cùng ngồi thụp xuống.' },
    { t: 'Nu na nu nống', h: 'nu-na-nu-nong', a: 'con_ech', tg: 'Đồng dao', l: ['Nu na nu nống', 'Cái cống nằm trong', 'Cái ong nằm ngoài', 'Củ khoai chấm mật', 'Phật ngồi phật khóc', 'Con cóc nhảy ra', 'Con gà ú ụ', 'Nhà mụ thổi xôi', 'Nhà tôi nấu chè', 'Tay xè ra đây.'], c: 'Trẻ ngồi thành hàng, duỗi chân. Mỗi tiếng đọc, cô chạm một bàn chân; chân bị chạm ở tiếng cuối thì co lại.' },
    { t: 'Chi chi chành chành', h: 'chi-chi-chanh-chanh', a: 'ban_tay', tg: 'Đồng dao', l: ['Chi chi chành chành', 'Cái đanh thổi lửa', 'Con ngựa chết trương', 'Ba vương ngũ đế', 'Chấp chế đi tìm', 'Ù à ù ập!'], c: 'Một bạn xoè bàn tay, các bạn đặt ngón trỏ vào lòng bàn tay. Đến tiếng “ập”, bạn nắm tay lại, các bạn rút tay thật nhanh.' },
    { t: 'Kéo cưa lừa xẻ', h: 'keo-cua-lua-xe', a: 'cai_cua', tg: 'Đồng dao', l: ['Kéo cưa lừa xẻ', 'Ông thợ nào khoẻ', 'Về ăn cơm vua', 'Ông thợ nào thua', 'Về bú tí mẹ.'], c: 'Hai bạn ngồi đối mặt, nắm tay nhau, đẩy qua kéo lại như cưa gỗ theo nhịp từng tiếng.' },
    { t: 'Lộn cầu vồng', h: 'lon-cau-vong', a: 'cau_vong', tg: 'Đồng dao', l: ['Lộn cầu vồng', 'Nước trong nước chảy', 'Có cô mười bảy', 'Có chị mười ba', 'Hai chị em ta', 'Ra lộn cầu vồng.'], c: 'Hai bạn nắm hai tay, đung đưa theo nhịp. Đến câu cuối cùng chui qua tay, quay lưng vào nhau rồi lộn trở lại.' },
    { t: 'Rồng rắn lên mây', h: 'rong-ran-len-may', a: 'tre_em', tg: 'Đồng dao', l: ['Rồng rắn lên mây', 'Có cây lúc lắc', 'Hỏi thăm thầy thuốc', 'Có nhà hay không?'], c: 'Trẻ nối đuôi, tay đặt lên vai bạn trước. Một bạn làm thầy thuốc, đứng chắn đường và tìm cách bắt bạn cuối hàng.' },
    { t: 'Tập tầm vông', h: 'tap-tam-vong', a: 'qua_bong', tg: 'Đồng dao', l: ['Tập tầm vông', 'Tay không tay có', 'Tập tầm vó', 'Tay có tay không', 'Tay nào có, tay nào không?', 'Tay nào không, tay nào có?'], c: 'Cô giấu một viên bi trong một bàn tay, hai tay nắm lại đưa ra sau lưng. Hết bài, trẻ đoán tay nào có bi.' },
    { t: 'Mèo đuổi chuột', h: 'meo-duoi-chuot', a: 'chuot', tg: 'Đồng dao', l: ['Mèo đuổi chuột', 'Mời bạn ra đây', 'Tay nắm chặt tay', 'Đứng thành vòng rộng', 'Chuột luồn lỗ hổng', 'Chạy vội chạy mau', 'Mèo đuổi đằng sau', 'Trốn đâu cho thoát', 'Thế rồi chú chuột', 'Lại đóng vai mèo', 'Co cẳng chạy theo', 'Bắt mèo, mèo chạy.'], c: 'Cả lớp nắm tay thành vòng tròn, giơ tay làm lỗ hổng. Bạn chuột chạy luồn qua các lỗ, bạn mèo đuổi theo.' },
    { t: 'Con mèo mà trèo cây cau', h: 'con-meo-treo-cay-cau', a: 'meo', tg: 'Đồng dao', l: ['Con mèo mà trèo cây cau', 'Hỏi thăm chú chuột đi đâu vắng nhà?', 'Chú chuột đi chợ đường xa', 'Mua mắm mua muối giỗ cha con mèo.'], c: 'Đọc theo kiểu hỏi đáp: nhóm bạn mèo đọc câu hỏi, nhóm bạn chuột đọc câu trả lời, giọng vui và nhanh dần.' },
    { t: 'Bà còng đi chợ', h: 'ba-cong-di-cho', a: 'tom', tg: 'Đồng dao', l: ['Bà còng đi chợ trời mưa', 'Cái tôm cái tép đi đưa bà còng', 'Đưa bà qua quãng đường đông', 'Đưa bà về tận ngõ trong nhà bà', 'Tiền bà trong túi rơi ra', 'Tép tôm nhặt được trả bà mua rau.'], c: 'Đóng vai bà còng, tôm, tép. Sau khi đọc, cô hỏi: “Bạn tôm, bạn tép đã làm gì khi nhặt được tiền?” để nói về thật thà.' },
    { t: 'Cái bống', h: 'cai-bong', a: 'ca_vang', tg: 'Đồng dao', l: ['Cái bống là cái bống bang', 'Khéo sảy khéo sàng cho mẹ nấu cơm', 'Mẹ bống đi chợ đường trơn', 'Bống ra gánh đỡ chạy cơn mưa ròng.'], c: 'Trẻ làm động tác sảy gạo, sàng gạo, gánh đỡ mẹ theo từng câu. Nói về việc nhỏ con giúp được mẹ.' },
    { t: 'Ví dầu cầu ván', h: 'vi-dau-cau-van', a: 'cay_tre', tg: 'Hát ru', l: ['Ví dầu cầu ván đóng đinh', 'Cầu tre lắc lẻo gập ghềnh khó đi', 'Khó đi mẹ dắt con đi', 'Con đi trường học, mẹ đi trường đời.'], c: 'Cô hát ru nhẹ trước giờ ngủ trưa. Trẻ lớn có thể ôm búp bê, đung đưa ru em theo nhịp chậm.' },
    { t: 'Gió mùa thu', h: 'gio-mua-thu', a: 'la_vang', tg: 'Hát ru', l: ['Gió mùa thu mẹ ru con ngủ', 'Năm canh chầy thức đủ vừa năm.'], c: 'Giờ ngủ trưa, cô hát ru thật chậm, vỗ nhẹ theo nhịp. Hỏi trẻ: “Mẹ thức để làm gì?” để trẻ nói lời yêu mẹ.' }
  ],

  /* ---------- Thẻ xoắn lưỡi: s = âm luyện, k = độ khó 1–3, tg = nguồn ---------- */
  XOAN: [
    { x: 'Lan lấy nón, Na lấy lá.', s: 'l / n', k: 1, a: 'non_la', tg: 'Mầm Xanh Preschool' },
    { x: 'Nồi đồng nấu ốc, nồi đất nấu ếch.', s: 'n / l', k: 2, a: 'con_ech', tg: 'Dân gian' },
    { x: 'Nắng nóng, nồi nước nóng, nấu ngô non.', s: 'n', k: 2, a: 'bap_ngo', tg: 'Mầm Xanh Preschool' },
    { x: 'Lúa nếp là lúa nếp làng, lúa lên lớp lớp lòng nàng lâng lâng.', s: 'l / n', k: 3, a: 'lua', tg: 'Dân gian' },
    { x: 'Sáu chiếc xe xanh xếp sát sân.', s: 's / x', k: 2, a: 'xe_buyt', tg: 'Mầm Xanh Preschool' },
    { x: 'Sư tử sợ sấm, sóc sợ sương.', s: 's', k: 2, a: 'su_tu', tg: 'Mầm Xanh Preschool' },
    { x: 'Xà phòng xanh xinh, sáng sáng sạch sẽ.', s: 's / x', k: 2, a: 'xa_phong', tg: 'Mầm Xanh Preschool' },
    { x: 'Trưa trưa trâu trắng chạy chầm chậm.', s: 'tr / ch', k: 3, a: 'trau', tg: 'Mầm Xanh Preschool' },
    { x: 'Cò trắng chống chân, chờ cá chạy chậm.', s: 'ch / tr', k: 2, a: 'con_co', tg: 'Mầm Xanh Preschool' },
    { x: 'Rùa rủ rắn ra rừng rậm.', s: 'r', k: 2, a: 'rua', tg: 'Mầm Xanh Preschool' },
    { x: 'Dưa dài, dừa dày, dứa dai.', s: 'd', k: 2, a: 'dua', tg: 'Mầm Xanh Preschool' },
    { x: 'Gà gáy giòn giã, gọi gió gọi giông.', s: 'g / gi', k: 3, a: 'ga', tg: 'Mầm Xanh Preschool' },
    { x: 'Nhà ngói nho nhỏ, ngõ nhỏ ngoằn ngoèo.', s: 'ng / nh', k: 2, a: 'ngoi_nha', tg: 'Mầm Xanh Preschool' },
    { x: 'Vịt vàng vui vẻ về vườn.', s: 'v', k: 1, a: 'vit', tg: 'Mầm Xanh Preschool' },
    { x: 'Khỉ khéo khều khế, khế khô khó khều.', s: 'kh', k: 3, a: 'khi', tg: 'Mầm Xanh Preschool' },
    { x: 'Hổ hung hăng, hươu hiền hậu.', s: 'h', k: 1, a: 'ho', tg: 'Mầm Xanh Preschool' },
    { x: 'Con ong trong bông, ông trồng bông hồng.', s: 'ong / ông', k: 2, a: 'con_ong', tg: 'Mầm Xanh Preschool' },
    { x: 'Buổi trưa ăn bưởi chua.', s: 'ưa / ươi', k: 2, a: 'cam', tg: 'Dân gian' },
    { x: 'Bé Bi bắt bướm bên bờ bể.', s: 'b', k: 1, a: 'buom', tg: 'Mầm Xanh Preschool' },
    { x: 'Mèo mướp mải miết mò mồi.', s: 'm', k: 2, a: 'meo', tg: 'Mầm Xanh Preschool' }
  ],

  /* ---------- Vòng sinh nhật quanh mặt trời (miền Bắc: xuân 2–4, hạ 5–7, thu 8–10, đông 11–1) ---------- */
  MUA: [
    { t: 'mùa xuân', th: 'tháng 2, 3, 4', a: 'hoa_dao', c: '#7bbf6a', bg: '#eef8ea' },
    { t: 'mùa hạ', th: 'tháng 5, 6, 7', a: 'mat_troi', c: '#f0a32c', bg: '#fff5e3' },
    { t: 'mùa thu', th: 'tháng 8, 9, 10', a: 'lua', c: '#d9822b', bg: '#fdf0e3' },
    { t: 'mùa đông', th: 'tháng 11, 12, 1', a: 'khan_len', c: '#5b9bd5', bg: '#eaf3fb' }
  ],
  THANG: [
    { a: 'hoa_mai', g: 'Hoa mai chờ Tết', mua: 3 },
    { a: 'banh_chung', g: 'Tết Nguyên đán', mua: 0 },
    { a: 'mam_cay', g: 'Mưa xuân, cây nảy chồi', mua: 0 },
    { a: 'hoa_loa_ken', g: 'Hoa loa kèn trắng', mua: 0 },
    { a: 'hoa_phuong', g: 'Hoa phượng, tiếng ve', mua: 1 },
    { a: 'que_kem', g: 'Nắng hè, que kem mát', mua: 1 },
    { a: 'hoa_sen', g: 'Sen nở thơm đầm', mua: 1 },
    { a: 'dieu', g: 'Gió hè, thả diều', mua: 2 },
    { a: 'den_ong_sao', g: 'Khai giảng, Trung thu', mua: 2 },
    { a: 'hoa_cuc', g: 'Hoa cúc, trời thu', mua: 2 },
    { a: 'la_vang', g: 'Lá vàng, gió heo may', mua: 3 },
    { a: 'cay_thong', g: 'Gió lạnh, đèn thông', mua: 3 }
  ]
};
