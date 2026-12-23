/* Kịch bản MC và chương trình 10 sự kiện mầm non trong năm học.
   Chỗ giữ chỗ trong lời dẫn: {truong} {ngay} {gio} {noi} {mc1} {mc2} {mcs} {ht} {nam}
   Dòng lời dẫn: [người nói, lời]  người nói: 'A' MC 1, 'B' MC 2, 'H' cả hai MC, '*' ghi chú sân khấu, '#db' danh sách đại biểu, '#vn' khối chuyển tiết mục.
   Chương trình: [số phút, nội dung, phụ trách]; số phút 'vn' = tự tính theo số tiết mục (4 phút/tiết mục).
   Bài hát chỉ ghi tên, không chép lời. */
window.KBSK = {
VN: {
  mo: ['Mở đầu chương trình văn nghệ, xin mời các bé {lop} với tiết mục {tiet}.'],
  giua: [
    'Cảm ơn các bé {truoc}! Tiếp theo, mời quý vị cùng thưởng thức tiết mục {tiet} do các bé {lop} biểu diễn.',
    'Những bạn nhỏ đã tập luyện thật chăm chỉ cho ngày hôm nay. Xin một tràng pháo tay chào đón {lop} với tiết mục {tiet}.',
    'Một tràng pháo tay thật lớn dành cho các bé {truoc} nào! Ngay sau đây là tiết mục {tiet} của các bạn {lop}.',
    'Các bé ơi, các bé có muốn xem các bạn {lop} biểu diễn không nào? Xin mời {lop} với tiết mục {tiet}.'
  ],
  cuoi: 'Khép lại chương trình văn nghệ là tiết mục {tiet} do các bé {lop} biểu diễn.',
  cam: 'Xin cảm ơn các bé {lop} và các cô đã dày công tập luyện. Một tràng pháo tay cho tất cả các tiết mục của ngày hôm nay!'
},
SK: [
/* ===================== 1. KHAI GIẢNG ===================== */
{ id: 'khai-giang', ngan: 'Khai giảng', ten: 'Lễ khai giảng năm học {nam}', mau: '#2a7f88', ngay: '09-05', gio: '07:30', noi: 'Sân trường',
  dt: 'Toàn trường, phụ huynh, đại biểu', yc: 'TX 3.3 · TX 4.3 · NgT 2.8',
  md: ['Tạo không khí vui tươi để bé hào hứng bước vào năm học mới, biết ngày khai giảng là ngày hội của trường.',
       'Bé mạnh dạn, tự tin biểu diễn và giao lưu trước mọi người.',
       'Gắn kết nhà trường với phụ huynh ngay từ đầu năm học.'],
  cb: { sk: ['Phông nền “Lễ khai giảng năm học {nam}” có logo trường', 'Cờ Tổ quốc, bục phát biểu, lẵng hoa tươi', 'Trống khai trường đặt bên phải sân khấu, dùi trống buộc nơ', 'Ghế bé xếp theo lớp hình chữ U, ghế đại biểu hàng đầu có che nắng'],
        at: ['Dàn loa 2 bên sân khấu, 2 micro không dây, 1 micro bục', 'Nhạc Quốc ca, nhạc đón khách, nhạc nền từng tiết mục chép vào 1 thư mục, đánh số thứ tự', 'Thử micro, pin dự phòng trước 30 phút'],
        dc: ['Cờ hoa cầm tay cho bé', 'Hoa tặng đại biểu', 'Quà nhỏ chào năm học mới cho bé', 'Góc chụp ảnh check-in “Năm học mới”'],
        pc: [['Dẫn chương trình', '2 cô MC, nắm kịch bản trước 2 ngày'], ['Âm thanh', '1 cô bật nhạc theo đúng thứ tự kịch bản'], ['Đón tiếp', 'Ban giám hiệu và 2 cô đón đại biểu, phụ huynh'], ['Hậu đài', 'Cô lớp biểu diễn thay trang phục cho bé trước 2 tiết mục'], ['Trông trẻ', 'Mỗi lớp 1 cô ngồi cùng bé suốt buổi'], ['Y tế, hậu cần', 'Nước uống, khăn ướt, tủ thuốc, quạt']] },
  pre: 30,
  ct: [[30, 'Đón bé, phụ huynh, đại biểu; ổn định chỗ ngồi theo lớp; nhạc vui', 'GV các lớp, ban đón tiếp'],
       [5, 'Tuyên bố lý do, giới thiệu đại biểu', 'MC'],
       [4, 'Nghi lễ chào cờ, hát Quốc ca', 'MC, toàn trường'],
       [8, 'Hiệu trưởng phát biểu khai giảng, đánh trống khai trường', 'Hiệu trưởng'],
       [3, 'Đại diện phụ huynh phát biểu', 'Ban đại diện cha mẹ học sinh'],
       [2, 'Bé lớp Lá chào năm học mới', 'Bé đại diện lớp Lá'],
       ['vn', 'Văn nghệ chào mừng năm học mới', 'Các lớp'],
       [10, 'Trò chơi “Tìm bạn thân”, tặng quà, chụp ảnh lưu niệm', 'MC, GV các lớp'],
       [3, 'Bế mạc, bé về lớp', 'MC']],
  tm: [['Lớp Lá 1', 'múa “Ngày vui của bé”'], ['Lớp Chồi 2', 'hát “Cháu đi mẫu giáo”'], ['Lớp Mầm 1', 'vận động “Em yêu trường em”'], ['Lớp Lá 2', 'đồng diễn cờ hoa “Trường chúng cháu là trường mầm non”']],
  mc: [
    ['Mở màn', [
      ['*', 'Nhạc đón khách nhỏ dần. Hai MC bước ra giữa sân khấu.'],
      ['A', 'Kính thưa các vị đại biểu, kính thưa quý phụ huynh, thưa các thầy cô giáo cùng toàn thể các bé yêu quý!'],
      ['B', 'Tiếng trống trường lại rộn ràng, mở ra một năm học mới với thật nhiều điều mới mẻ đang chờ các bé.'],
      ['A', 'Hôm nay, {ngay}, tại {noi}, {truong} long trọng tổ chức Lễ khai giảng năm học {nam}.'],
      ['B', 'Dẫn chương trình buổi lễ là {mcs}. Xin gửi tới quý vị lời chào trân trọng và lời chúc sức khỏe!'],
      ['A', 'Các bé ơi, hôm nay các bé có vui không nào? Cho cô nghe một tràng pháo tay thật to nhé!']]],
    ['Giới thiệu đại biểu', [
      ['B', 'Đến dự buổi lễ hôm nay, chúng tôi trân trọng giới thiệu:'],
      ['#db', ''],
      ['B', 'Cùng toàn thể quý phụ huynh, các thầy cô giáo và các bé. Xin một tràng pháo tay chào mừng sự có mặt của quý vị!']]],
    ['Chào cờ', [
      ['A', 'Để bắt đầu buổi lễ, mời quý vị đại biểu, quý phụ huynh và các bé đứng dậy làm lễ chào cờ.'],
      ['A', 'Nghiêm! Chào cờ, chào!'],
      ['*', 'Bật nhạc Quốc ca. Hết nhạc, MC mời mọi người ngồi xuống.'],
      ['B', 'Xin mời quý vị và các bé ngồi.']]],
    ['Phát biểu khai giảng, đánh trống', [
      ['B', 'Mỗi năm học mới là một chặng đường mới để các bé lớn lên, tự tin và hạnh phúc hơn. Xin trân trọng kính mời {ht} lên phát biểu khai giảng năm học {nam}.'],
      ['*', 'Hiệu trưởng phát biểu khoảng 5 phút.'],
      ['A', 'Xin cảm ơn những chia sẻ của {ht}. Và bây giờ là khoảnh khắc mà tất cả chúng ta cùng chờ đợi.'],
      ['A', 'Kính mời {ht} đánh hồi trống khai trường, chính thức mở đầu năm học {nam}.'],
      ['*', 'Hiệu trưởng đánh trống. Các bé vẫy cờ hoa.'],
      ['B', 'Tiếng trống đã vang lên. Năm học {nam} chính thức bắt đầu! Xin một tràng pháo tay thật lớn nào!']]],
    ['Phụ huynh và bé phát biểu', [
      ['A', 'Đồng hành cùng các bé trên mỗi chặng đường luôn có ba mẹ. Xin trân trọng kính mời đại diện Ban đại diện cha mẹ học sinh lên chia sẻ đôi lời.'],
      ['B', 'Cảm ơn quý phụ huynh. Năm nay, các anh chị lớp Lá đã trở thành anh chị lớn nhất trường rồi đấy. Xin mời đại diện các bé lớp Lá lên gửi lời chào năm học mới!'],
      ['*', 'Bé đọc lời chào ngắn, cô đứng cạnh cầm micro thấp ngang miệng bé.']]],
    ['Văn nghệ chào mừng', [['#vn', '']]],
    ['Trò chơi, tặng quà', [
      ['A', 'Các bé ơi, năm học mới mình có thật nhiều bạn mới, đúng không nào? Bây giờ chúng mình cùng chơi trò “Tìm bạn thân” nhé!'],
      ['B', 'Nhạc vang lên thì các bé đi theo vòng tròn. Nhạc dừng, bé nắm tay một bạn bên cạnh và nói: “Chào bạn, tớ tên là…”. Các bé đã sẵn sàng chưa nào?'],
      ['*', 'Chơi 3 lượt. Sau đó các cô phát quà năm học mới cho từng bé.']]],
    ['Kết thúc', [
      ['A', 'Kính thưa quý vị, Lễ khai giảng năm học {nam} của {truong} đến đây đã khép lại.'],
      ['B', 'Xin chân thành cảm ơn quý vị đại biểu, quý phụ huynh đã dành thời gian chung vui cùng các bé. Kính chúc quý vị sức khỏe và hạnh phúc!'],
      ['H', 'Chúc các bé một năm học thật vui: ăn ngoan, chơi giỏi, mỗi ngày đến lớp là một ngày vui!'],
      ['*', 'Bật nhạc vui. Bé theo cô về lớp, phụ huynh chụp ảnh tại góc check-in.']]]
  ],
  gy: { tiet: ['Múa “Ngày vui của bé”', 'Hát “Cháu đi mẫu giáo”', 'Vận động “Em yêu trường em”', 'Đồng diễn cờ hoa “Trường chúng cháu là trường mầm non”', 'Bé lớp Lá đọc lời chào năm học mới (3 – 4 câu tự nói)'],
        tro: ['Tìm bạn thân (làm quen bạn mới)', 'Chuyền bóng theo nhạc, nhạc dừng bé cầm bóng nói tên mình', 'Vẽ chung bức tranh “Trường em” trên giấy khổ lớn'] },
  ph: 'Kính gửi quý phụ huynh,\n{truong} trân trọng kính mời ba mẹ cùng con dự Lễ khai giảng năm học {nam} vào lúc {gio}, {ngay} tại {noi}.\nBa mẹ lưu ý giúp nhà trường:\n• Đưa bé đến sớm 20 – 30 phút để ổn định chỗ ngồi theo lớp.\n• Bé mặc đồng phục, đi giày dép có quai hậu, ăn sáng đầy đủ trước khi đến.\n• Mang bình nước có ghi tên bé.\n• Ba mẹ ngồi tại khu vực phụ huynh, không đứng sát sân khấu để các con tự tin biểu diễn.\nCảm ơn ba mẹ đã luôn đồng hành cùng nhà trường!',
  at: ['Dây điện, dây loa đi gọn sát mép, dán băng dính cố định.', 'Ghế bé đặt ở chỗ râm mát, có nước uống; trời nắng gắt thì rút ngắn phần phát biểu.', 'Mỗi lớp điểm danh trước và sau buổi lễ, trả bé đúng người đón.', 'Chỉ người lớn đánh trống; bé đứng cách trống ít nhất 1 mét.', 'Không thả bóng bay; thu ngay mảnh bóng nổ để bé không cho vào miệng.'] },

/* ===================== 2. TRUNG THU ===================== */
{ id: 'trung-thu', ngan: 'Trung thu', ten: 'Vui Tết Trung thu – Đêm hội trăng rằm', mau: '#e5802f', ngay: '09-25', gio: '15:30', noi: 'Sân trường',
  dt: 'Toàn trường, phụ huynh', yc: 'TX 3.3 · NgT 1.2 · NgT 2.8',
  md: ['Bé biết Tết Trung thu là ngày hội truyền thống của trẻ em Việt Nam: rước đèn, phá cỗ, ngắm trăng.',
       'Bé được vui chơi, biểu diễn, chơi trò chơi dân gian cùng bạn bè và cô.',
       'Bé biết chia sẻ, mời nhau khi phá cỗ.'],
  cb: { sk: ['Phông nền “Vui Tết Trung thu” có hình trăng tròn, đèn ông sao, logo trường', 'Mâm cỗ trung tâm: bánh nướng, bánh dẻo, bưởi, hồng, chuối, ổi, mâm ngũ quả bày hình con vật', 'Dây đèn lồng treo quanh sân (đèn LED)', 'Góc check-in: cây đa, chú Cuội, trăng tròn vẽ trên bìa'],
        at: ['Loa, 2 micro không dây; nhạc nền Trung thu không lời', 'Nhạc từng tiết mục và nhạc rước đèn chép sẵn theo thứ tự', 'Chuẩn bị đèn chiếu sân khấu nếu tổ chức gần tối'],
        dc: ['Đèn ông sao, đèn lồng LED cho mỗi bé', 'Trang phục chú Cuội, chị Hằng cho 2 cô', 'Đầu lân, trống, chiêng (thuê đoàn lân hoặc cô tự hóa trang)', 'Khăn bịt mắt, trống nhỏ cho trò chơi'],
        pc: [['Dẫn chương trình', '2 cô MC'], ['Chú Cuội, chị Hằng', '2 cô hóa trang, chuẩn bị 5 câu đố cho bé'], ['Âm thanh', '1 cô'], ['Mâm cỗ', 'Bếp và tổ nuôi dưỡng cắt hoa quả, chia bánh từng lớp'], ['Rước đèn', 'Mỗi lớp 2 cô đi đầu và cuối hàng'], ['Y tế', 'Kiểm tra danh sách bé dị ứng trứng, lạc, sữa']] },
  pre: 15,
  ct: [[15, 'Đón bé và phụ huynh, bé chụp ảnh ở góc check-in Trung thu', 'GV các lớp'],
       [5, 'Múa lân mở màn', 'Đội lân'],
       [5, 'Tuyên bố lý do, giới thiệu đại biểu', 'MC'],
       [4, 'Hiệu trưởng kể về ý nghĩa Tết Trung thu', 'Hiệu trưởng'],
       [8, 'Chú Cuội, chị Hằng xuất hiện, đố vui cùng bé', '2 cô hóa trang'],
       ['vn', 'Văn nghệ đêm hội trăng rằm', 'Các lớp'],
       [10, 'Trò chơi dân gian: Rồng rắn lên mây, Bịt mắt đánh trống', 'MC, GV'],
       [12, 'Phá cỗ: bé ngồi theo lớp, cùng chia bánh và hoa quả', 'GV các lớp, bếp'],
       [8, 'Rước đèn quanh sân trường', 'Toàn trường'],
       [3, 'Kết thúc, trả bé', 'MC, GV']],
  tm: [['Lớp Lá 1', 'múa “Rước đèn tháng Tám”'], ['Lớp Chồi 1', 'hát “Chiếc đèn ông sao”'], ['Lớp Mầm 2', 'đọc đồng dao “Ông giẳng ông giăng”'], ['Lớp Lá 2', 'kể chuyện “Sự tích chú Cuội cung trăng”']],
  mc: [
    ['Mở màn', [
      ['*', 'Đoàn lân múa xong, nhạc Trung thu không lời nổi lên.'],
      ['A', 'Kính thưa quý vị đại biểu, quý phụ huynh, các thầy cô giáo và các bé thân yêu!'],
      ['B', 'Tháng Tám mùa thu, trăng rằm tròn và sáng nhất trong năm. Đó cũng là lúc Tết Trung thu, Tết của thiếu nhi, lại về.'],
      ['A', 'Hôm nay, {ngay}, {truong} tổ chức chương trình “Vui Tết Trung thu” để các bé cùng rước đèn, phá cỗ, vui chơi dưới ánh trăng.'],
      ['B', 'Dẫn chương trình là {mcs}. Các bé ơi, các bé đã mang đèn ông sao chưa nào? Giơ thật cao cho cô xem nhé!']]],
    ['Giới thiệu đại biểu', [
      ['A', 'Đến chung vui cùng các bé hôm nay có:'],
      ['#db', ''],
      ['A', 'Cùng đông đủ quý phụ huynh. Các bé cho cô xin một tràng pháo tay chào đón nào!']]],
    ['Ý nghĩa Tết Trung thu', [
      ['B', 'Vì sao Tết Trung thu lại có đèn ông sao, có mâm cỗ và bánh nướng, bánh dẻo? Xin mời {ht} kể cho các bé nghe nhé.'],
      ['*', 'Hiệu trưởng kể ngắn 3 – 4 phút, dùng câu hỏi để bé trả lời cùng.']]],
    ['Chú Cuội và chị Hằng', [
      ['A', 'Các bé ơi, hình như trên cung trăng có hai vị khách đang muốn xuống thăm trường mình. Các bé cùng gọi thật to nhé: Chú Cuội ơi! Chị Hằng ơi!'],
      ['*', 'Nhạc nhẹ. Chú Cuội và chị Hằng bước ra, chào các bé.'],
      ['B', 'Chào chú Cuội, chào chị Hằng! Chú Cuội và chị Hằng có món quà gì cho các bé không ạ?'],
      ['*', 'Chú Cuội đố 5 câu đố về trăng, đèn, các loại quả trong mâm cỗ. Bé trả lời đúng được chị Hằng tặng quà nhỏ.'],
      ['A', 'Cảm ơn chú Cuội và chị Hằng. Mời hai vị khách ở lại xem các bé biểu diễn nhé!']]],
    ['Văn nghệ', [['#vn', '']]],
    ['Trò chơi dân gian', [
      ['B', 'Bây giờ là phần mà các bé mong đợi: trò chơi dân gian! Trò chơi đầu tiên là “Rồng rắn lên mây”. Mời các bé lớp Chồi và lớp Lá lên sân.'],
      ['*', 'Cô làm thầy thuốc, bé nối đuôi làm rồng rắn, cả lớp đọc đồng dao.'],
      ['A', 'Trò chơi thứ hai là “Bịt mắt đánh trống”. Bạn nào được bịt mắt sẽ đi về phía chiếc trống. Các bạn ngồi dưới hãy hô “Đi thẳng, rẽ trái, rẽ phải” để giúp bạn nhé!']]],
    ['Phá cỗ', [
      ['B', 'Mâm cỗ Trung thu hôm nay có bánh nướng, bánh dẻo, có bưởi, hồng, chuối, ổi thơm. Các bé ngồi theo lớp, cô sẽ chia cho mỗi bạn một phần.'],
      ['A', 'Trước khi ăn, các bé nhớ mời cô, mời bạn và mời ba mẹ nhé. Cả trường cùng nói nào: “Chúng con mời cô, mời các bạn ạ!”'],
      ['*', 'Bật nhạc nhẹ trong lúc phá cỗ. Cô nhắc bé ngồi ngay ngắn, ăn chậm.']]],
    ['Rước đèn, kết thúc', [
      ['B', 'Các bé ơi, đèn ông sao của các bé đã sẵn sàng chưa? Mời các bé xếp hàng theo lớp, cùng rước đèn quanh sân trường nào!'],
      ['*', 'Bật nhạc rước đèn. Lớp Lá đi đầu, lớp Mầm đi cuối, mỗi lớp 2 cô.'],
      ['A', 'Chương trình “Vui Tết Trung thu” của {truong} đến đây là kết thúc. Cảm ơn quý vị đại biểu và quý phụ huynh đã đến chung vui.'],
      ['H', 'Chúc các bé một mùa Trung thu thật vui, ngoan ngoãn và luôn rạng rỡ như ánh trăng rằm!']]]
  ],
  gy: { tiet: ['Múa “Rước đèn tháng Tám”', 'Hát “Chiếc đèn ông sao”', 'Hát “Thằng Cuội”', 'Đồng dao “Ông giẳng ông giăng”', 'Kể chuyện “Sự tích chú Cuội cung trăng” có rối dẹt', 'Múa lân do cô và bé lớp Lá tự làm đầu lân bằng bìa'],
        tro: ['Rồng rắn lên mây', 'Bịt mắt đánh trống', 'Thi bày mâm ngũ quả theo nhóm (lớp Lá)', 'Đố vui về trăng, đèn, hoa quả mùa thu'] },
  ph: 'Kính gửi quý phụ huynh,\n{truong} trân trọng mời ba mẹ cùng con dự chương trình “Vui Tết Trung thu” lúc {gio}, {ngay} tại {noi}.\nBa mẹ lưu ý giúp nhà trường:\n• Cho bé mang 1 chiếc đèn ông sao hoặc đèn lồng dùng pin, không dùng đèn nến.\n• Bé mặc trang phục gọn gàng, có thể mặc áo dài, áo tứ thân cách tân.\n• Báo cô chủ nhiệm nếu bé dị ứng trứng, lạc, sữa hoặc loại quả nào.\n• Chương trình có múa lân, trống to; bé nhỏ dễ sợ, ba mẹ ngồi gần con giúp cô.\nChúc gia đình mình một mùa trăng thật ấm áp!',
  at: ['Chỉ dùng đèn LED, đèn pin; tuyệt đối không dùng nến, đèn dầu.', 'Đoàn lân múa cách hàng ghế bé ít nhất 2 mét, trống đánh vừa phải; cô ngồi cạnh bé lớp Mầm.', 'Bánh, hoa quả cắt miếng nhỏ, bỏ hạt; không cho bé vừa ăn vừa chạy.', 'Kiểm tra danh sách bé dị ứng trước khi chia cỗ.', 'Rước đèn đi chậm theo hàng, có cô đi đầu và cuối, sân đủ ánh sáng.'] },

/* ===================== 3. 20/10 ===================== */
{ id: '20-10', ngan: '20/10', ten: 'Bé yêu bà, yêu mẹ, yêu cô – Mừng ngày Phụ nữ Việt Nam 20/10', mau: '#d0577a', ngay: '10-20', gio: '09:00', noi: 'Hội trường',
  dt: 'Bé, bà, mẹ, cô giáo', yc: 'TX 5.2 · NN 2.4 · NgT 2.5',
  md: ['Bé biết ngày 20/10 là ngày của bà, của mẹ, của cô giáo và các bạn gái.', 'Bé thể hiện tình cảm bằng lời nói, cử chỉ và món quà tự tay làm.', 'Tạo khoảnh khắc ấm áp giữa mẹ và con tại trường.'],
  cb: { sk: ['Phông nền “Bé yêu bà, yêu mẹ, yêu cô” tông hồng, hình bông hoa và trái tim', 'Hàng ghế cho mẹ đặt ngay sau hàng ghế bé', 'Bàn bày sản phẩm bé tự làm: thiệp, hoa giấy, tranh vẽ mẹ'],
        at: ['Loa, 2 micro; nhạc nền nhẹ nhàng', 'Nhạc từng tiết mục theo thứ tự', 'Nhạc không lời êm cho phần bé nói lời yêu thương'],
        dc: ['Mỗi bé 1 bông hoa và 1 thiệp tự làm tặng mẹ', 'Bó hoa lớp tặng cô', 'Khăn bịt mắt cho trò chơi mẹ tìm con'],
        pc: [['Dẫn chương trình', '2 cô MC'], ['Âm thanh', '1 cô'], ['Hướng dẫn bé', 'Cô chủ nhiệm giúp bé cầm quà, đưa bé tới chỗ mẹ'], ['Chụp ảnh', '1 cô chụp ảnh mẹ và bé'], ['Trông trẻ', 'Bé không có mẹ đến dự: 1 cô làm “mẹ ở trường” nhận quà, ôm bé']] },
  pre: 10,
  ct: [[10, 'Đón mẹ và bé, ổn định chỗ ngồi', 'GV các lớp'],
       [4, 'Tuyên bố lý do, giới thiệu đại biểu', 'MC'],
       [4, 'Ý nghĩa ngày Phụ nữ Việt Nam 20/10', 'Hiệu trưởng'],
       ['vn', 'Văn nghệ “Bé yêu bà, yêu mẹ, yêu cô”', 'Các lớp'],
       [10, 'Lời yêu thương: bé tặng hoa, thiệp và ôm mẹ', 'GV các lớp'],
       [10, 'Trò chơi “Mẹ tìm con”, “Bé chải tóc cho mẹ”', 'MC'],
       [5, 'Chụp ảnh, kết thúc', 'MC']],
  tm: [['Lớp Lá 1', 'hát “Mẹ yêu không nào”'], ['Lớp Chồi 1', 'múa “Cô và mẹ”'], ['Lớp Mầm 1', 'vận động “Cả nhà thương nhau”'], ['Lớp Lá 2', 'đọc thơ tặng mẹ và cô']],
  mc: [
    ['Mở màn', [
      ['A', 'Kính thưa quý vị đại biểu, kính thưa các bà, các mẹ cùng các cô giáo và các bé thân yêu!'],
      ['B', 'Tháng Mười về mang theo những ngày nắng dịu dàng. Đó cũng là tháng có một ngày thật đặc biệt: ngày Phụ nữ Việt Nam 20/10.'],
      ['A', 'Hôm nay, {ngay}, {truong} tổ chức chương trình “Bé yêu bà, yêu mẹ, yêu cô” để các bé gửi những lời yêu thương tới những người phụ nữ quan trọng nhất của mình.'],
      ['B', 'Dẫn chương trình là {mcs}. Xin gửi tới các bà, các mẹ và các cô lời chúc luôn xinh đẹp, mạnh khỏe và hạnh phúc!']]],
    ['Giới thiệu đại biểu', [
      ['A', 'Đến dự chương trình hôm nay có:'],
      ['#db', ''],
      ['A', 'Xin một tràng pháo tay chào mừng các vị đại biểu và các mẹ!']]],
    ['Ý nghĩa ngày 20/10', [
      ['B', 'Các bé ơi, ngày 20/10 là ngày của ai nào? Đúng rồi, là ngày của bà, của mẹ, của cô và của các bạn gái. Xin mời {ht} chia sẻ với các bé về ngày đặc biệt này.'],
      ['*', 'Hiệu trưởng nói ngắn 3 phút, hỏi bé: Ở nhà ai chăm con? Con sẽ làm gì để mẹ vui?']]],
    ['Văn nghệ', [['#vn', '']]],
    ['Lời yêu thương', [
      ['A', 'Các bé đã tự tay làm những bông hoa, những tấm thiệp thật xinh để tặng mẹ. Bây giờ, mời các bé cầm quà và đi tới chỗ mẹ mình nhé.'],
      ['B', 'Các bé hãy trao quà, ôm mẹ thật chặt và nói một câu thật to: “Con yêu mẹ!”'],
      ['*', 'Bật nhạc không lời êm. Cô đưa bé tới chỗ mẹ; bé không có mẹ đến thì tặng “mẹ ở trường”.'],
      ['A', 'Có mẹ nào muốn nói lời yêu thương với con không ạ? Xin mời một mẹ lên chia sẻ đôi lời.']]],
    ['Trò chơi mẹ và bé', [
      ['B', 'Trò chơi đầu tiên là “Mẹ tìm con”. Các mẹ được bịt mắt, chỉ dùng bàn tay để tìm ra con mình trong 5 bạn nhỏ. Mẹ nào sẵn sàng tham gia nào?'],
      ['A', 'Trò chơi thứ hai là “Bé chải tóc cho mẹ”. Trong một bản nhạc, bé chải tóc và cài kẹp cho mẹ thật xinh. Chúng ta cùng xem mẹ nào xinh nhất nhé!']]],
    ['Kết thúc', [
      ['A', 'Chương trình “Bé yêu bà, yêu mẹ, yêu cô” đến đây là kết thúc.'],
      ['B', 'Cảm ơn các mẹ đã dành thời gian đến với các con. Chúc các bà, các mẹ, các cô một ngày 20/10 thật nhiều niềm vui!'],
      ['H', 'Mời các mẹ cùng con chụp ảnh lưu niệm trước phông nền nhé!']]]
  ],
  gy: { tiet: ['Hát “Mẹ yêu không nào”', 'Múa “Cô và mẹ”', 'Vận động “Cả nhà thương nhau”', 'Hát “Bàn tay mẹ”', 'Bé lớp Lá đọc thơ về mẹ, về cô (bài thơ trong chương trình của lớp)'],
        tro: ['Mẹ tìm con (bịt mắt, nhận con qua bàn tay)', 'Bé chải tóc cho mẹ', 'Mẹ bế con nhảy theo nhạc, nhạc dừng thì đứng im'] },
  ph: 'Kính gửi các mẹ,\nNhân ngày Phụ nữ Việt Nam 20/10, {truong} trân trọng mời mẹ đến dự chương trình “Bé yêu bà, yêu mẹ, yêu cô” lúc {gio}, {ngay} tại {noi}.\n• Các con đã tự tay làm một món quà nhỏ và muốn tự mình trao cho mẹ.\n• Nếu mẹ bận, bà hoặc người thân có thể đến thay để con không buồn.\n• Mẹ đến trước 10 phút để cô sắp chỗ ngồi gần con.\nRất mong được đón mẹ!',
  at: ['Bé di chuyển tới chỗ mẹ theo hàng, có cô dẫn, không chạy trên lối đi.', 'Bé không có người thân đến dự: cô chủ nhiệm ở cạnh, nhận quà và ôm bé.', 'Trò chơi bịt mắt: các bé đứng yên, cô đứng sau từng bé.', 'Lược, kẹp tóc chọn loại đầu tròn, không sắc nhọn.'] },

/* ===================== 4. HALLOWEEN ===================== */
{ id: 'halloween', ngan: 'Halloween', ten: 'Lễ hội hóa trang vui nhộn', mau: '#8a5bb5', ngay: '10-30', gio: '15:30', noi: 'Sân trường',
  dt: 'Toàn trường, phụ huynh', yc: 'NgT 7.1 · TX 4.3 · TX 6.4',
  md: ['Bé được vui chơi hóa trang thành nhân vật cổ tích, con vật, nghề nghiệp yêu thích.', 'Bé mạnh dạn giới thiệu nhân vật của mình, tự tin trình diễn trước bạn bè.', 'Lễ hội vui tươi, thân thiện, không hình ảnh đáng sợ.'],
  cb: { sk: ['Phông nền “Lễ hội hóa trang” tông cam, tím; hình bí ngô cười, ngôi sao, mặt trăng', 'Thảm đường diễu hành (catwalk) dài 8 – 10 mét', 'Bí ngô thật hoặc bí ngô giấy cười tươi trang trí cổng'],
        at: ['Loa, 2 micro; nhạc thiếu nhi không lời vui nhộn cho diễu hành', 'Nhạc từng tiết mục theo thứ tự', 'Không dùng hiệu ứng âm thanh gây sợ'],
        dc: ['Giỏ đựng quà nhỏ cho trò “Đi tìm kho báu”', 'Quả bí ngô nhựa hoặc bóng cam cho trò “Lăn bí ngô”', 'Bút màu, giấy hình bí ngô cho góc tô màu', 'Huy hiệu “Trang phục sáng tạo” cho tất cả các bé'],
        pc: [['Dẫn chương trình', '2 cô MC hóa trang vui (phù thủy tốt bụng, bí ngô)'], ['Âm thanh', '1 cô'], ['Diễu hành', 'Cô mỗi lớp xếp thứ tự bé ra thảm'], ['Trò chơi', 'Mỗi trạm 2 cô'], ['Quan sát', '1 cô theo dõi bé nhỏ sợ hãi, đưa bé ra góc yên tĩnh']] },
  pre: 10,
  ct: [[10, 'Đón bé, chụp ảnh với cổng bí ngô', 'GV các lớp'],
       [4, 'Mở màn, giới thiệu lễ hội hóa trang', 'MC'],
       [15, 'Diễu hành trang phục theo lớp, bé tự giới thiệu nhân vật', 'Các lớp'],
       ['vn', 'Tiết mục biểu diễn', 'Các lớp'],
       [20, 'Trạm trò chơi: Lăn bí ngô, Đi tìm kho báu, Tô màu bí ngô', 'GV theo trạm'],
       [8, 'Nhảy tự do cùng MC, tặng huy hiệu', 'MC'],
       [3, 'Kết thúc', 'MC']],
  tm: [['Lớp Lá 1', 'nhảy hóa trang “Bí ngô vui nhộn” (nhạc không lời)'], ['Lớp Chồi 2', 'đồng dao tiếng Anh “Five Little Pumpkins”'], ['Lớp Mầm 1', 'vận động “Những chú mèo con”'], ['Lớp Lá 2', 'trình diễn “Bé là nhà khoa học nhỏ”']],
  mc: [
    ['Mở màn', [
      ['*', 'Nhạc vui nhộn. Hai MC hóa trang bước ra vẫy tay.'],
      ['A', 'Xin chào quý phụ huynh, các thầy cô và những công chúa, siêu nhân, chú mèo, bác sĩ nhí của {truong}!'],
      ['B', 'Ôi, hôm nay sân trường mình có thật nhiều nhân vật đáng yêu! Chào mừng tất cả đến với Lễ hội hóa trang vui nhộn!'],
      ['A', 'Dẫn chương trình hôm nay là {mcs}. Các bé ơi, các bé hóa trang thành ai thế? Cho cô nghe thật to nào!'],
      ['B', 'Lễ hội của chúng mình là lễ hội vui vẻ: không ai làm bạn sợ, ai cũng được khen và ai cũng được chơi!']]],
    ['Diễu hành trang phục', [
      ['A', 'Phần đầu tiên là phần diễu hành trang phục. Từng lớp sẽ bước lên thảm, mỗi bạn dừng lại ở cuối thảm và giới thiệu: “Tớ là…”.'],
      ['B', 'Xin mời các bé lớp Mầm bước ra đầu tiên! Một tràng pháo tay cổ vũ các bạn nhé!'],
      ['*', 'Lần lượt lớp Mầm, Chồi, Lá. MC hỏi 1 – 2 câu với vài bé: “Con là ai? Nhân vật của con làm được điều gì?”'],
      ['A', 'Trang phục nào cũng thật sáng tạo! Cảm ơn ba mẹ đã cùng con chuẩn bị.']]],
    ['Tiết mục biểu diễn', [['#vn', '']]],
    ['Trạm trò chơi', [
      ['B', 'Và bây giờ, các trạm trò chơi đã mở cửa! Trạm 1 là “Lăn bí ngô”: bé lăn quả bí ngô qua đường zíc zắc về đích.'],
      ['A', 'Trạm 2 là “Đi tìm kho báu”: bé tìm những chiếc hộp nhỏ giấu quanh sân. Trạm 3 là “Tô màu bí ngô”: bé tô mặt cười cho bí ngô của mình.'],
      ['*', 'Mỗi lớp đi theo vòng các trạm, khoảng 6 – 7 phút một trạm; đổi trạm khi nghe tiếng chuông.']]],
    ['Nhảy tự do, kết thúc', [
      ['B', 'Các bé ơi, ai muốn nhảy cùng cô nào? Nhạc lên thì nhảy, nhạc dừng thì đứng im như tượng nhé!'],
      ['A', 'Tất cả các bé hôm nay đều nhận huy hiệu “Trang phục sáng tạo”. Xin chúc mừng các bé!'],
      ['B', 'Lễ hội hóa trang của {truong} đến đây là kết thúc. Cảm ơn quý phụ huynh và các thầy cô.'],
      ['H', 'Hẹn gặp lại các bé ở những lễ hội vui tiếp theo nhé!']]]
  ],
  gy: { tiet: ['Nhảy hóa trang theo nhạc thiếu nhi không lời', 'Đồng dao tiếng Anh “Five Little Pumpkins” có động tác tay', 'Trình diễn nghề nghiệp: bác sĩ, lính cứu hỏa, đầu bếp, phi công', 'Kịch ngắn “Cô bé quàng khăn đỏ” phiên bản vui'],
        tro: ['Lăn bí ngô qua đường zíc zắc', 'Đi tìm kho báu (hộp quà nhỏ giấu quanh sân)', 'Tô màu mặt cười bí ngô', 'Nhảy đứng im như tượng'] },
  ph: 'Kính gửi quý phụ huynh,\n{truong} tổ chức Lễ hội hóa trang vui nhộn lúc {gio}, {ngay} tại {noi}.\nBa mẹ giúp con chuẩn bị trang phục nhé:\n• Gợi ý: nhân vật cổ tích, con vật, nghề nghiệp, bí ngô, ngôi sao… Đồ tự làm ở nhà càng được khen!\n• Không dùng trang phục, mặt nạ đáng sợ; không mặt nạ che kín mặt; không mang vũ khí đồ chơi.\n• Không trang điểm bằng mỹ phẩm người lớn lên da bé.\n• Trang phục vừa người, không quá dài để con không vấp ngã.\nCảm ơn ba mẹ đã cùng con sáng tạo!',
  at: ['Không dùng hình ảnh, âm thanh, trang phục gây sợ hãi; có cô theo dõi bé nhỏ.', 'Quà trong trò tìm kho báu không là kẹo cứng, kẹo cao su, thạch nhỏ (dễ hóc).', 'Trang phục dài, áo choàng: cô buộc gọn trước khi chơi vận động.', 'Đèn bí ngô chỉ dùng đèn LED.', 'Khu trò chơi chạy cách xa bậc thềm, cột, góc nhọn.'] },

/* ===================== 5. 20/11 ===================== */
{ id: '20-11', ngan: '20/11', ten: 'Lễ kỷ niệm Ngày Nhà giáo Việt Nam 20/11', mau: '#c0392b', ngay: '11-20', gio: '08:00', noi: 'Sân trường',
  dt: 'Toàn trường, đại biểu, phụ huynh', yc: 'TX 3.3 · TX 5.2 · NgT 2.8',
  md: ['Bé biết ngày 20/11 là ngày của các thầy cô giáo, biết bày tỏ lòng biết ơn với cô.', 'Ghi nhận công sức của đội ngũ giáo viên, nhân viên nhà trường.', 'Bé tự tin biểu diễn, nói lời cảm ơn cô.'],
  cb: { sk: ['Phông nền “Kỷ niệm Ngày Nhà giáo Việt Nam 20/11” có logo trường', 'Cờ Tổ quốc, bục phát biểu, hoa tươi', 'Bàn khen thưởng có giấy khen và hoa'],
        at: ['Loa, 2 micro không dây, 1 micro bục', 'Nhạc Quốc ca, nhạc trao thưởng, nhạc từng tiết mục', 'Thử âm thanh trước 30 phút'],
        dc: ['Hoa, thiệp bé tự làm tặng cô', 'Giấy khen, quà cho giáo viên được khen thưởng', 'Hoa tặng đại biểu'],
        pc: [['Dẫn chương trình', '2 cô MC'], ['Âm thanh', '1 cô'], ['Khen thưởng', 'Văn phòng chuẩn bị danh sách, giấy khen theo thứ tự đọc'], ['Đón tiếp', 'Ban giám hiệu, đại diện phụ huynh'], ['Trông trẻ', 'Mỗi lớp 1 cô và 1 phụ huynh hỗ trợ']] },
  pre: 20,
  ct: [[20, 'Đón đại biểu, phụ huynh, bé ổn định chỗ ngồi', 'Ban đón tiếp'],
       ['vn', 'Văn nghệ chào mừng', 'Các lớp'],
       [5, 'Tuyên bố lý do, giới thiệu đại biểu', 'MC'],
       [4, 'Chào cờ, hát Quốc ca', 'MC'],
       [6, 'Hiệu trưởng ôn truyền thống ngày 20/11', 'Hiệu trưởng'],
       [6, 'Khen thưởng giáo viên, nhân viên tiêu biểu', 'Ban giám hiệu'],
       [5, 'Phụ huynh tặng hoa, phát biểu tri ân', 'Ban đại diện cha mẹ học sinh'],
       [6, 'Bé tặng hoa, thiệp và nói lời cảm ơn cô', 'Bé các lớp'],
       [3, 'Bế mạc, chụp ảnh lưu niệm', 'MC']],
  tm: [['Lớp Lá 1', 'múa “Bông hoa mừng cô”'], ['Lớp Chồi 2', 'hát “Cô và mẹ”'], ['Lớp Lá 2', 'đọc thơ về cô giáo'], ['Lớp Mầm 1', 'vận động “Em yêu trường em”']],
  mc: [
    ['Văn nghệ chào mừng', [
      ['*', 'Trước giờ khai mạc, biểu diễn các tiết mục văn nghệ chào mừng.'],
      ['#vn', '']]],
    ['Mở màn', [
      ['A', 'Kính thưa các vị đại biểu, kính thưa quý phụ huynh, thưa toàn thể các thầy cô giáo, cán bộ nhân viên và các bé thân yêu!'],
      ['B', 'Tháng Mười Một, tháng của những bông hoa tri ân. Mỗi năm đến ngày 20/11, chúng ta lại có dịp gửi lời cảm ơn tới những người làm nghề dạy học.'],
      ['A', 'Hôm nay, {ngay}, {truong} long trọng tổ chức Lễ kỷ niệm Ngày Nhà giáo Việt Nam 20/11.'],
      ['B', 'Dẫn chương trình là {mcs}. Xin kính chúc quý vị sức khỏe, hạnh phúc!']]],
    ['Giới thiệu đại biểu', [
      ['A', 'Đến dự buổi lễ hôm nay, chúng tôi trân trọng giới thiệu:'],
      ['#db', ''],
      ['A', 'Xin một tràng pháo tay chào mừng các vị đại biểu!']]],
    ['Chào cờ', [
      ['B', 'Mời quý vị và các bé đứng dậy làm lễ chào cờ. Nghiêm! Chào cờ, chào!'],
      ['*', 'Nhạc Quốc ca. Hết nhạc mời mọi người ngồi.']]],
    ['Ôn truyền thống, khen thưởng', [
      ['A', 'Xin trân trọng kính mời {ht} lên ôn lại truyền thống Ngày Nhà giáo Việt Nam và nhìn lại những nỗ lực của tập thể sư phạm nhà trường.'],
      ['*', 'Hiệu trưởng phát biểu khoảng 5 phút.'],
      ['B', 'Ghi nhận những đóng góp của các thầy cô, nhà trường xin khen thưởng các giáo viên, nhân viên tiêu biểu. Xin mời các cô có tên sau lên sân khấu: …'],
      ['*', 'MC đọc tên theo danh sách. Bật nhạc trao thưởng.'],
      ['A', 'Xin chúc mừng các cô! Một tràng pháo tay thật lớn cho những người đã dành cả trái tim cho các bé.']]],
    ['Phụ huynh tri ân', [
      ['B', 'Xin mời đại diện Ban đại diện cha mẹ học sinh lên tặng hoa và gửi lời tri ân tới các thầy cô.']]],
    ['Bé cảm ơn cô', [
      ['A', 'Các bé ơi, các bé có yêu cô của mình không nào? Các bé đã chuẩn bị những bông hoa, những tấm thiệp thật xinh. Mời các bé lên tặng hoa cô nhé!'],
      ['B', 'Cả trường mình cùng nói thật to nào: “Chúng con cảm ơn cô ạ!”'],
      ['*', 'Bật nhạc nhẹ. Đại diện mỗi lớp lên tặng hoa cô chủ nhiệm.']]],
    ['Kết thúc', [
      ['A', 'Lễ kỷ niệm Ngày Nhà giáo Việt Nam 20/11 của {truong} đến đây đã thành công tốt đẹp.'],
      ['B', 'Cảm ơn quý vị đại biểu, quý phụ huynh. Kính chúc các thầy cô luôn mạnh khỏe, hạnh phúc và mãi yêu nghề!'],
      ['H', 'Xin mời quý vị cùng chụp ảnh lưu niệm.']]]
  ],
  gy: { tiet: ['Múa “Bông hoa mừng cô”', 'Hát “Cô và mẹ”', 'Vận động “Em yêu trường em”', 'Bé lớp Lá đọc thơ về cô giáo (bài trong chương trình)', 'Tiết mục của giáo viên tặng các bé (múa, hát tập thể)'],
        tro: ['Bé vẽ chân dung cô (trưng bày tại sảnh)', 'Bé đoán tên cô qua giọng nói (bịt mắt)', 'Hộp thư “Lời cảm ơn cô”: bé nói, phụ huynh ghi giúp'] },
  ph: 'Kính gửi quý phụ huynh,\n{truong} trân trọng kính mời ba mẹ dự Lễ kỷ niệm Ngày Nhà giáo Việt Nam 20/11 lúc {gio}, {ngay} tại {noi}.\n• Bé mặc đồng phục hoặc áo dài, có mặt trước 20 phút.\n• Nhà trường khuyến khích bé tự làm thiệp, vẽ tranh tặng cô; ba mẹ không cần chuẩn bị quà vật chất.\n• Ba mẹ ngồi tại khu vực phụ huynh để các con tự tin biểu diễn.\nTrân trọng cảm ơn ba mẹ!',
  at: ['Hoa tươi đã bỏ gai, bé cầm hoa có giấy bọc cuống.', 'Bé lên sân khấu theo hàng, có cô đỡ ở bậc lên xuống.', 'Đảm bảo bóng mát, nước uống nếu tổ chức ngoài trời.', 'Điểm danh trước và sau buổi lễ.'] },

/* ===================== 6. GIÁNG SINH ===================== */
{ id: 'giang-sinh', ngan: 'Giáng sinh', ten: 'Giáng sinh yêu thương', mau: '#2e8b57', ngay: '12-24', gio: '15:30', noi: 'Sảnh trường',
  dt: 'Toàn trường, phụ huynh', yc: 'TX 3.3 · TX 6.3 · NgT 2.6',
  md: ['Bé biết Giáng sinh là một ngày lễ được nhiều nơi trên thế giới đón mừng.', 'Bé biết chia sẻ, tặng quà, nói lời chúc tới bạn bè và người thân.', 'Bé vui chơi, biểu diễn trong không khí ấm áp.'],
  cb: { sk: ['Cây thông trang trí bằng đồ bé tự làm (sao giấy, quả châu giấy, bông tuyết)', 'Phông nền “Giáng sinh yêu thương”, ông già tuyết, hộp quà', 'Ghế ông già Noel đặt cạnh cây thông'],
        at: ['Loa, 2 micro; nhạc Giáng sinh không lời', 'Nhạc “Jingle Bells”, “We Wish You a Merry Christmas” cho phần ông già Noel', 'Nhạc từng tiết mục theo thứ tự'],
        dc: ['Trang phục ông già Noel (1 thầy hoặc phụ huynh nam đóng)', 'Quà phụ huynh gửi trước, dán tên bé, xếp theo lớp', 'Mũ Noel cho bé', 'Hộp quà nhỏ cho trò “Chuyền quà theo nhạc”'],
        pc: [['Dẫn chương trình', '2 cô MC'], ['Ông già Noel', '1 người, tập trước lời chào và cách tặng quà'], ['Quà tặng', '2 cô xếp quà theo lớp, đọc tên cho ông già Noel'], ['Âm thanh', '1 cô'], ['Trông trẻ', 'Cô các lớp']] },
  pre: 10,
  ct: [[10, 'Đón bé, chụp ảnh với cây thông', 'GV các lớp'],
       [4, 'Mở màn, giới thiệu đại biểu', 'MC'],
       [4, 'Thắp đèn cây thông (đèn LED)', 'Hiệu trưởng, bé đại diện'],
       ['vn', 'Văn nghệ Giáng sinh', 'Các lớp'],
       [15, 'Ông già Noel xuất hiện, giao lưu, tặng quà', 'Ông già Noel, MC'],
       [10, 'Trò chơi “Chuyền quà theo nhạc”, “Bông tuyết rơi”', 'MC'],
       [3, 'Kết thúc, chụp ảnh', 'MC']],
  tm: [['Lớp Lá 1', 'nhảy “Jingle Bells”'], ['Lớp Chồi 1', 'hát “We Wish You a Merry Christmas”'], ['Lớp Mầm 2', 'vận động “Bông tuyết nhỏ” (nhạc không lời)'], ['Lớp Lá 2', 'kịch ngắn “Món quà của cây thông”']],
  mc: [
    ['Mở màn', [
      ['A', 'Kính thưa quý phụ huynh, các thầy cô giáo và các bé thân yêu!'],
      ['B', 'Những ngày cuối năm, khắp nơi rộn ràng tiếng nhạc chuông và ánh đèn lấp lánh. Giáng sinh đã về rồi!'],
      ['A', 'Hôm nay, {ngay}, {truong} tổ chức chương trình “Giáng sinh yêu thương” để các bé cùng vui chơi, chia sẻ và trao nhau những lời chúc tốt đẹp.'],
      ['B', 'Dẫn chương trình là {mcs}. Đến chung vui cùng các bé hôm nay có:'],
      ['#db', ''],
      ['B', 'Xin một tràng pháo tay chào mừng quý vị!']]],
    ['Thắp đèn cây thông', [
      ['A', 'Cây thông của trường mình được trang trí bằng những ngôi sao, bông tuyết do chính các bé làm. Bây giờ, chúng mình cùng thắp đèn cho cây thông nhé!'],
      ['B', 'Xin mời {ht} và một bạn nhỏ đại diện lên thắp đèn. Các bé cùng đếm ngược với cô nào: 5, 4, 3, 2, 1!'],
      ['*', 'Bật đèn LED cây thông, bật nhạc Giáng sinh.']]],
    ['Văn nghệ', [['#vn', '']]],
    ['Ông già Noel', [
      ['A', 'Các bé ơi, cô nghe thấy tiếng chuông leng keng ở đâu đây! Hình như có một vị khách râu trắng đang đến. Các bé cùng gọi thật to: Ông già Noel ơi!'],
      ['*', 'Nhạc “Jingle Bells”. Ông già Noel bước ra, vẫy tay chào.'],
      ['B', 'Chào ông già Noel! Ông ơi, các bạn nhỏ ở đây đều rất ngoan, biết giúp đỡ bạn và lễ phép với cô. Ông có quà cho các bạn không ạ?'],
      ['*', 'Ông già Noel hỏi 2 – 3 bé: “Năm nay con đã làm được việc tốt gì?”, rồi tặng quà theo lớp. Cô đọc tên, bé lên nhận quà.'],
      ['A', 'Nhận quà xong, các bé nhớ nói “Con cảm ơn ông ạ!” nhé.']]],
    ['Trò chơi', [
      ['B', 'Trò chơi “Chuyền quà theo nhạc”: các bé ngồi vòng tròn, chuyền hộp quà khi nhạc vang lên. Nhạc dừng ở bạn nào, bạn ấy nói một lời chúc Giáng sinh tới cả lớp.'],
      ['A', 'Trò chơi “Bông tuyết rơi”: cô tung bông tuyết giấy, các bé nhảy theo nhạc và nhặt bông tuyết bỏ vào giỏ của lớp mình.']]],
    ['Kết thúc', [
      ['A', 'Chương trình “Giáng sinh yêu thương” đến đây là kết thúc. Cảm ơn quý phụ huynh và các thầy cô.'],
      ['H', 'Chúc các bé và gia đình một mùa Giáng sinh an lành, ấm áp và thật nhiều niềm vui!']]]
  ],
  gy: { tiet: ['Nhảy “Jingle Bells”', 'Hát “We Wish You a Merry Christmas”', 'Vận động theo nhạc không lời “Silent Night” với đèn LED cầm tay', 'Kịch ngắn về sự chia sẻ (cô tự viết lời thoại)'],
        tro: ['Chuyền quà theo nhạc', 'Bông tuyết rơi (nhặt bông tuyết giấy)', 'Trang trí cây thông của lớp', 'Gói quà tặng bạn'] },
  ph: 'Kính gửi quý phụ huynh,\n{truong} tổ chức chương trình “Giáng sinh yêu thương” lúc {gio}, {ngay} tại {noi}.\n• Ba mẹ muốn ông già Noel tặng quà cho con xin gửi quà cho cô chủ nhiệm trước ngày tổ chức 2 ngày, ghi rõ tên và lớp của bé.\n• Bé mặc trang phục tông đỏ, xanh, trắng hoặc đồng phục.\n• Mỗi bé mang 1 món đồ chơi nhỏ còn tốt để cùng lớp quyên góp tặng các bạn nhỏ khó khăn (không bắt buộc).\nChúc gia đình mùa Giáng sinh an lành!',
  at: ['Đèn cây thông dùng đèn LED, ổ điện đặt cao, có che chắn.', 'Râu, trang phục ông già Noel không che kín mặt quá mức; bé nhỏ sợ thì không ép lại gần.', 'Quà không có chi tiết nhỏ với bé dưới 3 tuổi; kiểm tra quà trước khi tặng.', 'Bông tuyết giấy cắt to, không dùng kim tuyến rời (bé dễ dụi vào mắt).'] },

/* ===================== 7. TẾT NGUYÊN ĐÁN ===================== */
{ id: 'tet', ngan: 'Tết Nguyên đán', ten: 'Hội xuân – Bé vui đón Tết', mau: '#c8102e', ngay: '01-29', gio: '08:00', noi: 'Sân trường',
  dt: 'Toàn trường, phụ huynh', yc: 'TX 3.3 · NgT 1.2 · NT 4.4',
  md: ['Bé biết Tết Nguyên đán là Tết cổ truyền của dân tộc: gói bánh chưng, chúc Tết, mừng tuổi.', 'Bé trải nghiệm phong tục ngày Tết: chợ quê, ông đồ cho chữ, trò chơi dân gian.', 'Bé biết nói lời chúc Tết lễ phép với ông bà, cha mẹ, thầy cô.'],
  cb: { sk: ['Phông nền “Hội xuân – Bé vui đón Tết” có cành đào, cành mai, logo trường', 'Góc chợ Tết: các gian hàng bánh kẹo, hoa quả, đồ chơi dân gian, bé dùng tiền giấy tự làm', 'Góc gói bánh chưng: lá dong, lạt, gạo, đỗ đã chuẩn bị, khuôn gói', 'Góc ông đồ: bàn thấp, giấy đỏ, chữ viết sẵn “Phúc, An, Vui, Ngoan”'],
        at: ['Loa, 2 micro; nhạc xuân không lời', 'Nhạc từng tiết mục và nhạc múa lân', 'Kiểm tra âm thanh trước 30 phút'],
        dc: ['Bao lì xì nhỏ (bên trong là thẻ chúc hoặc tiền giấy học đếm)', 'Trang phục áo dài cho cô', 'Dụng cụ trò chơi: dây kéo co, bao bố, cà kheo thấp'],
        pc: [['Dẫn chương trình', '2 cô MC mặc áo dài'], ['Ông đồ', '1 thầy, phụ huynh hoặc cô hóa trang'], ['Gói bánh chưng', 'Tổ bếp và 2 phụ huynh hướng dẫn bé lớp Lá'], ['Chợ Tết', 'Mỗi gian hàng 1 cô'], ['Âm thanh', '1 cô'], ['Y tế', 'Tủ thuốc, nước uống']] },
  pre: 15,
  ct: [[15, 'Đón bé, phụ huynh; chụp ảnh tại cổng hoa xuân', 'GV các lớp'],
       [5, 'Múa lân mở hội', 'Đội lân'],
       [5, 'Tuyên bố lý do, giới thiệu đại biểu', 'MC'],
       [5, 'Hiệu trưởng chúc Tết, kể về ngày Tết cổ truyền', 'Hiệu trưởng'],
       ['vn', 'Văn nghệ mừng xuân', 'Các lớp'],
       [10, 'Bé chúc Tết, nhận lì xì', 'Ban giám hiệu, bé các lớp'],
       [30, 'Trải nghiệm theo khu: chợ Tết, gói bánh chưng, ông đồ cho chữ, trò chơi dân gian', 'GV theo khu'],
       [3, 'Kết thúc, chụp ảnh', 'MC']],
  tm: [['Lớp Lá 1', 'múa “Sắp đến Tết rồi”'], ['Lớp Chồi 2', 'hát “Ngày Tết quê em”'], ['Lớp Mầm 1', 'đồng dao “Xúc xắc xúc xẻ”'], ['Lớp Lá 2', 'múa quạt “Mùa xuân ơi”']],
  mc: [
    ['Mở màn', [
      ['*', 'Đoàn lân múa xong, nhạc xuân không lời.'],
      ['A', 'Kính thưa quý vị đại biểu, quý phụ huynh, các thầy cô giáo và các bé thân yêu!'],
      ['B', 'Mùa xuân đã về trên từng cành đào, cành mai. Không khí Tết đang rộn ràng khắp nơi, và sân trường mình hôm nay cũng thật rực rỡ!'],
      ['A', 'Hôm nay, {ngay}, {truong} tổ chức “Hội xuân – Bé vui đón Tết” để các bé cùng nhau đón một cái Tết cổ truyền thật ý nghĩa.'],
      ['B', 'Dẫn chương trình là {mcs}. Chúng tôi xin kính chúc quý vị một năm mới an khang, thịnh vượng!']]],
    ['Giới thiệu đại biểu', [
      ['A', 'Đến dự Hội xuân hôm nay, chúng tôi trân trọng giới thiệu:'],
      ['#db', ''],
      ['A', 'Xin một tràng pháo tay chào mừng quý vị!']]],
    ['Chúc Tết', [
      ['B', 'Xin trân trọng kính mời {ht} lên gửi lời chúc Tết tới các thầy cô, phụ huynh và các bé.'],
      ['*', 'Hiệu trưởng chúc Tết, kể ngắn về bánh chưng, cành đào, lì xì.']]],
    ['Văn nghệ mừng xuân', [['#vn', '']]],
    ['Bé chúc Tết, nhận lì xì', [
      ['A', 'Các bé ơi, ngày Tết, khi gặp ông bà, cha mẹ, chúng mình nói gì nào? Đúng rồi, chúng mình chúc Tết!'],
      ['B', 'Mời đại diện mỗi lớp lên chúc Tết các thầy cô. Các bé khoanh tay và nói thật to: “Con chúc cô năm mới mạnh khỏe, vui vẻ ạ!”'],
      ['A', 'Các bé chúc Tết hay quá! Các cô có những bao lì xì đỏ thắm tặng các bé đây. Nhận lì xì bằng hai tay và nói “Con cảm ơn ạ” nhé!'],
      ['*', 'Lì xì là thẻ chúc hoặc tiền giấy học đếm. Bé lớp Lá đếm số tờ tiền trong bao.']]],
    ['Trải nghiệm Hội xuân', [
      ['B', 'Và bây giờ, các khu trải nghiệm Hội xuân đã mở cửa! Khu chợ Tết có bánh kẹo, hoa quả, đồ chơi dân gian, các bé dùng tiền giấy để mua hàng nhé.'],
      ['A', 'Khu gói bánh chưng dành cho các anh chị lớp Lá. Khu ông đồ cho chữ, bé xin chữ “Ngoan”, chữ “Vui” mang về tặng ba mẹ. Và khu trò chơi dân gian có kéo co, nhảy bao bố, đi cà kheo.'],
      ['*', 'Các lớp đi theo vòng khu, khoảng 7 phút mỗi khu, cô dẫn lớp đổi khu khi nghe nhạc báo.']]],
    ['Kết thúc', [
      ['A', 'Hội xuân của {truong} đến đây là kết thúc. Cảm ơn quý vị đại biểu, quý phụ huynh đã đến chung vui.'],
      ['H', 'Chúc các bé và gia đình đón một cái Tết thật đầm ấm, an vui. Hẹn gặp lại các bé sau kỳ nghỉ Tết!']]]
  ],
  gy: { tiet: ['Múa “Sắp đến Tết rồi”', 'Hát “Ngày Tết quê em”', 'Múa quạt “Mùa xuân ơi”', 'Đồng dao “Xúc xắc xúc xẻ”', 'Múa lân do bé lớp Lá biểu diễn với đầu lân tự làm', 'Thời trang áo dài của bé và cô'],
        tro: ['Kéo co', 'Nhảy bao bố', 'Ô ăn quan (lớp Lá)', 'Chợ Tết: mua bán bằng tiền giấy tự làm', 'Gói bánh chưng nhỏ có khuôn'] },
  ph: 'Kính gửi quý phụ huynh,\n{truong} trân trọng mời ba mẹ cùng con dự “Hội xuân – Bé vui đón Tết” lúc {gio}, {ngay} tại {noi}.\n• Bé mặc áo dài hoặc trang phục truyền thống, đi giày dép có quai hậu để tham gia trò chơi.\n• Lớp sẽ phát cho bé tiền giấy tự làm để mua hàng ở chợ Tết; ba mẹ không cần cho con mang tiền thật.\n• Ba mẹ có thể đăng ký với cô chủ nhiệm để cùng gói bánh chưng với các con.\nKính chúc gia đình năm mới an khang!',
  at: ['Đoàn lân múa cách bé ít nhất 2 mét, cô ngồi cạnh bé lớp Mầm.', 'Khu gói bánh chưng không dùng dao, kéo nhọn; lạt đã cắt sẵn.', 'Đồ ăn ở chợ Tết cắt nhỏ, không bán kẹo cứng, hạt dưa, hạt nhỏ dễ hóc.', 'Kéo co trên nền mềm, không quấn dây vào tay; cà kheo thấp, có cô đỡ.', 'Lì xì không dùng tiền thật.'] },

/* ===================== 8. 8/3 ===================== */
{ id: '8-3', ngan: '8/3', ten: 'Món quà yêu thương – Mừng ngày Quốc tế Phụ nữ 8/3', mau: '#d0577a', ngay: '03-08', gio: '09:00', noi: 'Hội trường',
  dt: 'Bé, bà, mẹ, cô giáo', yc: 'TX 5.2 · TX 6.3 · TC 4.1',
  md: ['Bé biết ngày 8/3 là ngày Quốc tế Phụ nữ, ngày của bà, của mẹ, của cô và các bạn gái.', 'Bé tự tay làm món quà và tự tin trao tặng, nói lời yêu thương.', 'Bé trai biết quan tâm, tặng quà các bạn gái trong lớp.'],
  cb: { sk: ['Phông nền “Món quà yêu thương 8/3” tông hồng, vàng', 'Bàn “Bé làm đầu bếp nhí”: bánh mì, hoa quả cắt sẵn, que xiên tròn đầu', 'Góc trưng bày quà bé làm: vòng hoa, thiệp, tranh'],
        at: ['Loa, 2 micro; nhạc nền êm', 'Nhạc từng tiết mục theo thứ tự', 'Nhạc không lời cho phần trao quà'],
        dc: ['Quà bé tự làm (hoa giấy, vòng tay hạt to, thiệp)', 'Găng tay, tạp dề, mũ đầu bếp cho bé', 'Hoa nhỏ để bé trai tặng bạn gái'],
        pc: [['Dẫn chương trình', '2 cô MC'], ['Âm thanh', '1 cô'], ['Bếp nhí', 'Tổ nuôi dưỡng chuẩn bị nguyên liệu sạch, cắt sẵn'], ['Chụp ảnh', '1 cô'], ['Trông trẻ', 'Cô chủ nhiệm, “mẹ ở trường” cho bé không có người thân đến']] },
  pre: 10,
  ct: [[10, 'Đón bà, mẹ và bé; ổn định chỗ ngồi', 'GV các lớp'],
       [4, 'Tuyên bố lý do, giới thiệu đại biểu', 'MC'],
       ['vn', 'Văn nghệ tặng bà, tặng mẹ', 'Các lớp'],
       [12, 'Bé làm đầu bếp nhí: xiên hoa quả, bánh mì hình trái tim mời mẹ', 'GV, bếp'],
       [8, 'Trao quà yêu thương, bé trai tặng hoa bạn gái', 'Bé các lớp'],
       [8, 'Trò chơi “Thời trang mẹ và bé”', 'MC'],
       [3, 'Kết thúc, chụp ảnh', 'MC']],
  tm: [['Lớp Lá 2', 'hát “Quà 8 tháng 3”'], ['Lớp Chồi 1', 'múa “Bàn tay mẹ”'], ['Lớp Mầm 2', 'hát “Cháu yêu bà”'], ['Lớp Lá 1', 'nhảy “Mẹ yêu không nào”']],
  mc: [
    ['Mở màn', [
      ['A', 'Kính thưa các vị đại biểu, kính thưa các bà, các mẹ, các cô và các bé thân yêu!'],
      ['B', 'Tháng Ba về cùng những bông hoa mùa xuân, mang theo ngày 8/3, ngày Quốc tế Phụ nữ.'],
      ['A', 'Hôm nay, {ngay}, {truong} tổ chức chương trình “Món quà yêu thương” để các bé gửi tặng bà, mẹ và cô những món quà tự tay làm.'],
      ['B', 'Dẫn chương trình là {mcs}. Đến dự chương trình hôm nay có:'],
      ['#db', ''],
      ['B', 'Xin một tràng pháo tay chào mừng quý vị!']]],
    ['Văn nghệ', [['#vn', '']]],
    ['Bé làm đầu bếp nhí', [
      ['A', 'Các bé ơi, hôm nay chúng mình sẽ làm đầu bếp nhí, tự tay làm món ăn nhỏ mời mẹ nhé! Các bé đội mũ, đeo tạp dề, rửa tay sạch sẽ nào.'],
      ['B', 'Món thứ nhất là xiên hoa quả cầu vồng. Món thứ hai là bánh mì trái tim. Các mẹ ngồi cạnh con, chỉ cổ vũ thôi, để con tự làm nhé!'],
      ['*', 'Bật nhạc nhẹ khoảng 10 phút. Cô hướng dẫn từng bàn.'],
      ['A', 'Các đầu bếp nhí đã làm xong rồi! Mời các bé hai tay đưa món ăn và nói: “Con mời mẹ ăn ạ!”']]],
    ['Trao quà yêu thương', [
      ['B', 'Các bé còn một món quà bí mật nữa: những bông hoa, tấm thiệp do chính tay mình làm. Mời các bé tặng mẹ và nói một lời yêu thương nhé.'],
      ['A', 'Và hôm nay, các bạn trai cũng có nhiệm vụ đặc biệt: tặng hoa cho các bạn gái trong lớp. Các bạn trai đã sẵn sàng chưa nào?'],
      ['*', 'Cô phát hoa nhỏ cho bé trai, hướng dẫn bé nói: “Chúc bạn luôn vui vẻ!”']]],
    ['Trò chơi', [
      ['B', 'Trò chơi “Thời trang mẹ và bé”: mỗi đội có khăn, mũ, kẹp tóc, giấy màu. Trong 3 phút, bé trang trí cho mẹ, rồi hai mẹ con cùng bước ra trình diễn!']]],
    ['Kết thúc', [
      ['A', 'Chương trình “Món quà yêu thương” đến đây là kết thúc. Cảm ơn các bà, các mẹ đã dành thời gian cho các con.'],
      ['H', 'Chúc các bà, các mẹ và các cô luôn khỏe mạnh, xinh đẹp và hạnh phúc!']]]
  ],
  gy: { tiet: ['Hát “Quà 8 tháng 3”', 'Múa “Bàn tay mẹ”', 'Hát “Cháu yêu bà”', 'Nhảy “Mẹ yêu không nào”', 'Bé lớp Lá đọc thơ tặng bà, tặng mẹ'],
        tro: ['Thời trang mẹ và bé', 'Bé làm đầu bếp nhí', 'Mẹ đoán tranh con vẽ', 'Gắn hoa lên áo mẹ (bịt mắt)'] },
  ph: 'Kính gửi các bà, các mẹ,\nNhân ngày Quốc tế Phụ nữ 8/3, {truong} trân trọng mời bà, mẹ dự chương trình “Món quà yêu thương” lúc {gio}, {ngay} tại {noi}.\n• Các con sẽ làm đầu bếp nhí và tự tay tặng quà; bà, mẹ chỉ cần cổ vũ con.\n• Báo cô chủ nhiệm nếu bé dị ứng loại hoa quả, bánh nào.\n• Nếu mẹ bận, bà hoặc người thân đến thay để con không buồn.\nRất mong được đón bà và mẹ!',
  at: ['Bếp nhí dùng que xiên tròn đầu, dao nhựa; hoa quả cắt sẵn, bỏ hạt.', 'Bé rửa tay trước và sau khi làm bánh; kiểm tra danh sách dị ứng.', 'Bé không có người thân đến dự được cô chủ nhiệm nhận quà và ăn cùng.', 'Kẹp tóc, phụ kiện trò chơi không có chi tiết nhỏ.'] },

/* ===================== 9. THỂ THAO ===================== */
{ id: 'the-thao', ngan: 'Hội thể thao', vnp: 6, ten: 'Ngày hội thể thao – Bé khỏe, bé ngoan', mau: '#1f8a4c', ngay: '03-26', gio: '07:45', noi: 'Sân trường',
  dt: 'Toàn trường, phụ huynh', yc: 'TC 3.1 · TC 3.2 · TX 6.4',
  md: ['Bé hào hứng vận động, rèn sự nhanh nhẹn, khéo léo, bền bỉ phù hợp độ tuổi.', 'Bé biết chờ đến lượt, phối hợp cùng đồng đội, cổ vũ bạn.', 'Hưởng ứng Ngày Thể thao Việt Nam 27/3, lan tỏa thói quen vận động mỗi ngày.'],
  cb: { sk: ['Sân chia 3 khu thi theo khối, kẻ vạch xuất phát và đích', 'Bục trao huy chương 3 bậc, cờ của từng lớp', 'Khu nghỉ có bóng mát, nước, ghế cho phụ huynh'],
        at: ['Loa công suất lớn, 2 micro không dây', 'Nhạc đồng diễn, nhạc diễu hành, nhạc cổ vũ sôi động', 'Còi cho trọng tài mỗi khu'],
        dc: ['Cổng chui, vòng thể dục, bóng, rổ, dây kéo co, bao bố, cọc mốc', 'Huy chương cho tất cả các bé, cúp cho đội nhất mỗi phần thi', 'Băng rôn, cờ cổ vũ, áo màu theo đội'],
        pc: [['Dẫn chương trình', '2 cô MC'], ['Trọng tài', 'Mỗi khu 1 cô cầm còi và 1 cô ghi kết quả'], ['Âm thanh', '1 cô'], ['Y tế', 'Nhân viên y tế trực tại sân, có đá lạnh, băng gạc'], ['Hậu cần', 'Nước, khăn, đặt dụng cụ theo khu trước 30 phút']] },
  pre: 15,
  ct: [[15, 'Tập trung theo lớp, khởi động nhẹ', 'GV các lớp'],
       [8, 'Diễu hành các đội, khai mạc, giới thiệu đại biểu', 'MC, các lớp'],
       [3, 'Hiệu trưởng phát động ngày hội', 'Hiệu trưởng'],
       [7, 'Đồng diễn thể dục buổi sáng toàn trường', 'Toàn trường'],
       ['vn', 'Các phần thi vận động theo khối', 'Trọng tài, các lớp'],
       [10, 'Kéo co giao hữu giữa phụ huynh và các cô', 'Phụ huynh, GV'],
       [10, 'Trao huy chương, cúp; chụp ảnh', 'Ban giám hiệu, MC'],
       [3, 'Bế mạc, thả lỏng, uống nước', 'MC']],
  tm: [['Khối Mầm', 'bò chui qua cổng và ném bóng vào rổ'], ['Khối Chồi', 'bật qua vòng, chạy tiếp sức mang bóng về đích'], ['Khối Lá', 'nhảy bao bố tiếp sức'], ['Khối Lá', 'kéo co giữa các lớp']],
  vn: { nhan: 'Phần thi', icon: '★', mo: 'Các phần thi chính thức bắt đầu! Phần thi đầu tiên dành cho các vận động viên nhí {lop}: {tiet}. Các bạn đã sẵn sàng chưa nào? Chuẩn bị, bắt đầu!',
        giua: ['Một tràng pháo tay cho các vận động viên {truoc}! Tiếp theo, mời {lop} bước vào phần thi {tiet}.', 'Các bạn nhỏ thật nhanh nhẹn! Phần thi tiếp theo là {tiet}, dành cho {lop}. Các đội vào vạch xuất phát nào!', 'Cổ vũ thật to cho {lop} với phần thi {tiet} nào các bé ơi!'],
        cuoi: 'Phần thi cuối cùng, cũng là phần thi được chờ đợi nhất: {tiet} của {lop}!',
        cam: 'Tất cả các vận động viên nhí đã thi đấu hết mình. Xin một tràng pháo tay thật lớn cho các bé!' },
  mc: [
    ['Khai mạc, diễu hành', [
      ['*', 'Nhạc diễu hành. Các lớp diễu hành quanh sân, mỗi lớp có cờ và khẩu hiệu riêng.'],
      ['A', 'Kính thưa quý vị đại biểu, quý phụ huynh, các thầy cô và các vận động viên nhí!'],
      ['B', 'Hưởng ứng Ngày Thể thao Việt Nam 27/3, hôm nay, {ngay}, {truong} tổ chức “Ngày hội thể thao – Bé khỏe, bé ngoan”.'],
      ['A', 'Dẫn chương trình là {mcs}. Đến cổ vũ các bé hôm nay có:'],
      ['#db', ''],
      ['B', 'Xin chào đón các đội đang diễu hành. Mỗi lớp hãy hô thật to khẩu hiệu của mình nào!']]],
    ['Phát động', [
      ['A', 'Xin trân trọng kính mời {ht} lên phát động Ngày hội thể thao.'],
      ['*', 'Hiệu trưởng phát động ngắn 2 – 3 phút, nhắc bé thi đấu vui, an toàn, đoàn kết.']]],
    ['Đồng diễn', [
      ['B', 'Để có một cơ thể khỏe mạnh, mỗi sáng chúng mình cùng tập thể dục. Mời toàn trường cùng đồng diễn bài thể dục buổi sáng!'],
      ['*', 'Nhạc “Tập thể dục buổi sáng”. Cô đứng trên bục hướng dẫn động tác.']]],
    ['Các phần thi', [['#vn', '']]],
    ['Kéo co giao hữu', [
      ['A', 'Và bây giờ là phần thi đặc biệt: kéo co giao hữu giữa đội ba mẹ và đội các cô! Các bé ơi, cổ vũ thật to cho đội mình yêu thích nào!']]],
    ['Trao thưởng, bế mạc', [
      ['B', 'Ngày hội hôm nay, bé nào cũng là nhà vô địch. Tất cả các bé đều được nhận huy chương “Bé khỏe, bé ngoan”!'],
      ['A', 'Xin mời {ht} và các vị đại biểu lên trao cúp cho các đội đạt giải nhất từng phần thi.'],
      ['*', 'Nhạc trao thưởng. Các cô đeo huy chương cho từng bé tại chỗ.'],
      ['B', 'Ngày hội thể thao đến đây là kết thúc. Các bé cùng cô thả lỏng, hít thở sâu và uống nước nhé.'],
      ['H', 'Cảm ơn quý vị đã đến cổ vũ. Chúc các bé luôn khỏe mạnh, chăm vận động mỗi ngày!']]]
  ],
  gy: { tiet: ['Khối Mầm: bò chui qua cổng, ném bóng vào rổ, đi theo đường hẹp', 'Khối Chồi: bật qua vòng, chạy tiếp sức mang bóng, ném trúng đích', 'Khối Lá: nhảy bao bố, kéo co, chạy zíc zắc qua cọc, đập bóng xuống sàn và bắt bóng', 'Đồng diễn thể dục với cờ, nơ hoặc vòng'],
        tro: ['Kéo co giao hữu phụ huynh và giáo viên', 'Mèo đuổi chuột', 'Cướp cờ (lớp Lá)', 'Thi “Chân sáo nhanh nhất”'] },
  ph: 'Kính gửi quý phụ huynh,\n{truong} tổ chức “Ngày hội thể thao – Bé khỏe, bé ngoan” lúc {gio}, {ngay} tại {noi}.\n• Bé mặc quần áo thể thao thoáng mát, đi giày thể thao vừa chân, buộc tóc gọn.\n• Bé ăn sáng nhẹ trước 1 tiếng, mang bình nước có tên.\n• Báo cô nếu bé đang ốm, mới khỏi ốm hoặc cần hạn chế vận động.\n• Mời ba mẹ tham gia đội kéo co giao hữu với các cô!\nCảm ơn ba mẹ!',
  at: ['Khởi động kỹ trước khi thi, thả lỏng sau khi thi.', 'Sân bằng phẳng, không đá sỏi, đặt thảm ở khu bật nhảy.', 'Nghỉ uống nước sau mỗi phần thi; tránh tổ chức lúc nắng gắt.', 'Nhân viên y tế trực tại sân; bé mệt, đau phải nghỉ ngay.', 'Kéo co: không quấn dây vào tay, không buông dây đột ngột.'] },

/* ===================== 10. TỔNG KẾT – RA TRƯỜNG ===================== */
{ id: 'be-giang', ngan: 'Bế giảng, ra trường', ten: 'Lễ tổng kết năm học {nam} và Ra trường cho bé lớp Lá', mau: '#391f14', ngay: '05-29', gio: '08:00', noi: 'Sân trường',
  dt: 'Toàn trường, phụ huynh, đại biểu', yc: 'TX 7.3 · TX 3.3 · NgT 2.8',
  md: ['Tổng kết năm học, ghi nhận sự tiến bộ của các bé và công sức của giáo viên, nhân viên.', 'Bé lớp Lá được đón nhận chứng nhận hoàn thành chương trình mầm non, sẵn sàng vào lớp Một.', 'Bé biết nói lời cảm ơn cô, chia tay bạn và trường thân yêu.'],
  cb: { sk: ['Phông nền “Tổng kết năm học {nam} – Ra trường lớp Lá” có logo trường', 'Cổng hoa ra trường để bé lớp Lá bước qua', 'Bàn trao thưởng: giấy khen, chứng nhận, mũ tốt nghiệp nhí'],
        at: ['Loa, 2 micro không dây, 1 micro bục', 'Nhạc Quốc ca, nhạc trao thưởng, nhạc ra trường, nhạc từng tiết mục', 'Máy chiếu hoặc màn hình chiếu video “Một năm nhìn lại” (nếu có)'],
        dc: ['Mũ, áo tốt nghiệp nhí cho bé lớp Lá', 'Chứng nhận hoàn thành chương trình, giấy khen bé ngoan', 'Hoa tặng đại biểu, quà chia tay cho bé lớp Lá'],
        pc: [['Dẫn chương trình', '2 cô MC'], ['Âm thanh, video', '1 cô'], ['Trao thưởng', 'Văn phòng sắp giấy khen theo đúng thứ tự đọc tên'], ['Hậu đài', 'Cô lớp Lá mặc áo, đội mũ cho bé'], ['Trông trẻ', 'Mỗi lớp 1 cô và 1 phụ huynh hỗ trợ']] },
  pre: 20,
  ct: [[20, 'Đón đại biểu, phụ huynh; bé ổn định theo lớp', 'Ban đón tiếp'],
       [5, 'Tuyên bố lý do, giới thiệu đại biểu', 'MC'],
       [4, 'Chào cờ, hát Quốc ca', 'MC'],
       [8, 'Báo cáo tổng kết năm học, chiếu video “Một năm nhìn lại”', 'Hiệu trưởng'],
       [8, 'Khen thưởng bé, giáo viên tiêu biểu', 'Ban giám hiệu'],
       [10, 'Nghi thức ra trường: bé lớp Lá qua cổng hoa, nhận chứng nhận', 'Ban giám hiệu, cô lớp Lá'],
       [4, 'Bé lớp Lá cảm ơn cô, phụ huynh phát biểu', 'Bé đại diện, phụ huynh'],
       ['vn', 'Văn nghệ chia tay', 'Các lớp'],
       [3, 'Bế mạc, chụp ảnh', 'MC']],
  tm: [['Lớp Lá 1', 'hát “Tạm biệt búp bê thân yêu”'], ['Lớp Chồi 1', 'múa “Lớp chúng ta đoàn kết”'], ['Lớp Mầm 1', 'vận động “Ngày vui của bé”'], ['Lớp Lá 2', 'đồng diễn chia tay “Mùa hè đến”']],
  mc: [
    ['Mở màn', [
      ['A', 'Kính thưa các vị đại biểu, kính thưa quý phụ huynh, thưa các thầy cô giáo cùng toàn thể các bé thân yêu!'],
      ['B', 'Mùa hè đã gõ cửa, khép lại một năm học với thật nhiều kỷ niệm đẹp.'],
      ['A', 'Hôm nay, {ngay}, {truong} long trọng tổ chức Lễ tổng kết năm học {nam} và Lễ ra trường cho các bé lớp Lá.'],
      ['B', 'Dẫn chương trình là {mcs}. Xin kính chúc quý vị sức khỏe, hạnh phúc!']]],
    ['Giới thiệu đại biểu', [
      ['A', 'Đến dự buổi lễ hôm nay, chúng tôi trân trọng giới thiệu:'],
      ['#db', ''],
      ['A', 'Xin một tràng pháo tay chào mừng quý vị!']]],
    ['Chào cờ', [
      ['B', 'Mời quý vị và các bé đứng dậy làm lễ chào cờ. Nghiêm! Chào cờ, chào!'],
      ['*', 'Nhạc Quốc ca. Hết nhạc mời mọi người ngồi.']]],
    ['Tổng kết năm học', [
      ['A', 'Một năm học đã qua với bao nỗ lực của cô và trò. Xin trân trọng kính mời {ht} lên báo cáo tổng kết năm học {nam}.'],
      ['*', 'Hiệu trưởng báo cáo khoảng 5 phút, sau đó chiếu video “Một năm nhìn lại”.']]],
    ['Khen thưởng', [
      ['B', 'Ghi nhận sự tiến bộ của các bé, nhà trường trao giấy khen cho các bé ngoan tiêu biểu của từng lớp. Xin mời các bé có tên sau lên sân khấu: …'],
      ['*', 'Đọc tên theo lớp, mỗi lượt 8 – 10 bé. Bật nhạc trao thưởng.'],
      ['A', 'Nhà trường cũng xin khen thưởng các thầy cô, nhân viên tiêu biểu trong năm học. Xin mời: …']]],
    ['Nghi thức ra trường', [
      ['B', 'Và bây giờ là khoảnh khắc xúc động nhất của buổi lễ hôm nay. Các anh chị lớp Lá, sau những năm tháng ở {truong}, đã sẵn sàng bước vào lớp Một.'],
      ['A', 'Xin mời các bé lớp Lá trong bộ áo tốt nghiệp nhí bước qua cổng hoa ra trường. Mời quý vị cho các bé một tràng pháo tay thật lớn!'],
      ['*', 'Nhạc ra trường. Từng bé bước qua cổng hoa, nhận chứng nhận từ Hiệu trưởng, quay xuống cúi chào.'],
      ['B', 'Mời các bé lớp Lá cùng hất mũ tốt nghiệp lên nào: 1, 2, 3!']]],
    ['Lời cảm ơn', [
      ['A', 'Xin mời đại diện các bé lớp Lá lên nói lời cảm ơn cô và chia tay các bạn.'],
      ['*', 'Bé nói 3 – 4 câu tự chuẩn bị. Cô cầm micro ngang miệng bé.'],
      ['B', 'Xin trân trọng kính mời đại diện phụ huynh lớp Lá lên chia sẻ đôi lời.']]],
    ['Văn nghệ chia tay', [['#vn', '']]],
    ['Kết thúc', [
      ['A', 'Lễ tổng kết năm học {nam} và Lễ ra trường của {truong} đến đây là kết thúc.'],
      ['B', 'Cảm ơn quý vị đại biểu, quý phụ huynh đã luôn đồng hành cùng nhà trường suốt một năm học.'],
      ['H', 'Chúc các bé một mùa hè vui khỏe. Chúc các anh chị lớp Lá bước vào lớp Một thật tự tin. Trường mầm non luôn chào đón các con trở về!']]]
  ],
  gy: { tiet: ['Hát “Tạm biệt búp bê thân yêu”', 'Múa “Lớp chúng ta đoàn kết”', 'Đồng diễn “Mùa hè đến”', 'Bé lớp Lá kể “Điều con nhớ nhất ở trường”', 'Video ảnh cả năm học của từng lớp'],
        tro: ['Bé lớp Lá viết tên, in bàn tay lên tấm vải lưu niệm', 'Hộp thư “Gửi cô lời cảm ơn”', 'Chụp ảnh cả lớp với cô tại cổng hoa'] },
  ph: 'Kính gửi quý phụ huynh,\n{truong} trân trọng kính mời ba mẹ dự Lễ tổng kết năm học {nam} và Lễ ra trường cho bé lớp Lá lúc {gio}, {ngay} tại {noi}.\n• Bé mặc đồng phục; bé lớp Lá sẽ được nhà trường mặc áo, đội mũ tốt nghiệp nhí.\n• Ba mẹ đến trước 20 phút để ổn định chỗ ngồi.\n• Ba mẹ lớp Lá có thể chuẩn bị hoa tặng con sau nghi thức ra trường.\nCảm ơn ba mẹ đã đồng hành cùng nhà trường suốt năm học!',
  at: ['Bậc lên xuống sân khấu có cô đỡ; áo tốt nghiệp vừa người, không vướng chân.', 'Hất mũ tốt nghiệp: nhắc bé tung nhẹ, nhặt mũ sau khi nhạc dừng.', 'Ghế bé ở chỗ râm mát, có nước; trời nóng rút ngắn phần báo cáo.', 'Điểm danh trước và sau buổi lễ, trả bé đúng người đón.'] }
]
};
