export const KPI_2027_META = {
  code: '10/QC-MX/2027',
  title: 'NỘI QUY VÀ QUY CHẾ KPI GIÁO VIÊN NĂM 2027',
  titleEn: 'TEACHER RULES & KPI REGULATION 2027',
  subtitle: 'Mầm Xanh Preschool · Nơi ươm mầm nhân cách và tài năng',
  subtitleEn: 'Mầm Xanh Preschool · Nurturing Character & Talent',
  scope: '08 lớp – 08 giáo viên chính (02 kiêm quản lý) – 09 giáo viên phụ (Tổng 17 giáo viên)',
  scopeEn: '08 classes – 08 Lead Teachers (02 Co-Managers) – 09 Assistant Teachers (17 Teachers total)',
  confirmedDate: '25/12/2026',
  signer: 'Vũ Huyền Trang',
};

export const KPI_BONUS_SCALE = [
  { range: '95 – 100', rangeEn: '95 – 100', min: 95, label: 'Xuất sắc', labelEn: 'Excellent', mainBonus: 1500000, subBonus: 1000000, color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  { range: '90 đến dưới 95', rangeEn: '90 to < 95', min: 90, label: 'Tốt', labelEn: 'Good', mainBonus: 1350000, subBonus: 900000, color: 'bg-teal-50 text-teal-800 border-teal-200' },
  { range: '85 đến dưới 90', rangeEn: '85 to < 90', min: 85, label: 'Khá', labelEn: 'Fair', mainBonus: 1200000, subBonus: 800000, color: 'bg-sky-50 text-sky-800 border-sky-200' },
  { range: '80 đến dưới 85', rangeEn: '80 to < 85', min: 80, label: 'Đạt', labelEn: 'Pass', mainBonus: 1050000, subBonus: 700000, color: 'bg-amber-50 text-amber-800 border-amber-200' },
  { range: '70 đến dưới 80', rangeEn: '70 to < 80', min: 70, label: 'Trung bình', labelEn: 'Average', mainBonus: 750000, subBonus: 500000, color: 'bg-orange-50 text-orange-800 border-orange-200' },
  { range: '60 đến dưới 70', rangeEn: '60 to < 70', min: 60, label: 'Cần cải thiện', labelEn: 'Needs Improvement', mainBonus: 450000, subBonus: 300000, color: 'bg-rose-50 text-rose-800 border-rose-200' },
  { range: 'Dưới 60', rangeEn: 'Below 60', min: 0, label: 'Không đạt', labelEn: 'Unsatisfactory', mainBonus: 0, subBonus: 0, color: 'bg-slate-100 text-slate-700 border-slate-200' },
];

export function calcKpiRankAndBonus(score, isMain, isEn = false) {
  const n = Number(score);
  if (Number.isNaN(n) || score === '' || score === null || score === undefined) {
    return { label: '—', bonus: 0, isExcellent: false };
  }
  const tier = KPI_BONUS_SCALE.find((t) => n >= t.min) || KPI_BONUS_SCALE[KPI_BONUS_SCALE.length - 1];
  return {
    label: isEn ? tier.labelEn : tier.label,
    bonus: isMain ? tier.mainBonus : tier.subBonus,
    isExcellent: tier.min === 95,
  };
}

export const KPI_COMMON_ITEMS = [
  {
    code: 'A1',
    name: 'Chuyên cần',
    nameEn: 'Attendance',
    points: 10,
    rule: 'Không báo nghỉ khi có thể báo: -2; đổi ca chưa duyệt: -3; tự ý nghỉ nửa ngày: -5; một ngày: -10.',
    ruleEn: 'Unreported absence when avoidable: -2; unapproved shift swap: -3; unauthorized half-day off: -5; full day: -10.',
  },
  {
    code: 'A2',
    name: 'Đúng giờ',
    nameEn: 'Punctuality',
    points: 10,
    rule: 'Muộn so với giờ phân ca (06h50 hoặc 07h00): 1–5 phút (-1); 6–10 phút (-2); 11–15 phút (-3); trên 15 phút (-5). Về sớm chưa duyệt: -3; tự ý rời vị trí: -5; muộn họp/đào tạo: -2.',
    ruleEn: 'Late vs shift (06:50 or 07:00): 1–5m (-1); 6–10m (-2); 11–15m (-3); >15m (-5). Unapproved early leave: -3; leaving post: -5; late for meeting/training: -2.',
  },
  {
    code: 'B9 / C8',
    name: 'Văn hóa 2 cội nguồn – 3 gốc rễ',
    nameEn: 'Culture (2 Roots – 3 Core Values)',
    points: 5,
    rule: 'Mỗi giá trị tối đa 1 điểm: Yêu thương, Biết ơn, Trí tuệ, Đạo đức, Nghị lực. Giá trị không đạt có minh chứng: -1 điểm.',
    ruleEn: '1 pt per value: Love, Gratitude, Wisdom, Ethics, Resilience. Verified breach of a value: -1 pt.',
  },
];

export const KPI_OPERATION_20 = [
  {
    code: 'B10 / C9',
    name: 'Hồi chuông tỉnh thức',
    nameEn: 'Mindfulness Bell',
    points: 5,
    rule: 'Thực hiện hồi chuông tỉnh thức 1 lần/giờ theo lịch trường (trừ 11h00–12h00 trưa); tự dừng lại, thở chậm, giữ bình tâm. Bỏ lượt hoặc làm hình thức: -2 điểm/lượt.',
    ruleEn: 'Practice mindfulness bell once per hour per schedule (excl. 11:00–12:00); pause, breathe slowly, stay calm. Skipped or perfunctory: -2 pts/time.',
  },
  {
    code: 'B8 / C5',
    name: 'Vệ sinh, sắp xếp',
    nameEn: 'Cleanliness & Organization',
    points: 5,
    rule: 'Sàn, bàn ghế, kệ, đồ chơi, khu vệ sinh và hành lang sạch, khô, không rác; giáo cụ đúng vị trí. Thiếu checklist hoặc chưa đạt theo kiểm tra: -2 điểm/lần.',
    ruleEn: 'Floors, tables, shelves, toys, restrooms & hallways clean/dry; materials in place. Missing checklist or failed inspection: -2 pts/time.',
  },
  {
    code: 'B11 / C10',
    name: 'Điện thoại đúng quy định',
    nameEn: 'Phone Policy Compliance',
    points: 5,
    rule: 'Cất điện thoại trong 08:30–11:30 và 14:00–16:00 (chỉ dùng khi cấp thiết báo an toàn/sự cố). Dùng mạng xã hội, giải trí, việc riêng trong khung này: -3 điểm/lần.',
    ruleEn: 'Put phones away 08:30–11:30 & 14:00–16:00 (emergencies only). Social media or personal use during these hours: -3 pts/time.',
  },
  {
    code: 'B12 / C11',
    name: 'Trang phục, tác phong',
    nameEn: 'Uniform & Grooming',
    points: 5,
    rule: 'Mặc đồng phục theo lịch (mùa đông mặc áo khoác đồng phục); quần áo sạch, kín đáo; tóc gọn, móng sạch ngắn, giày dép an toàn. Sai quy định không lý do: -2 điểm/lần.',
    ruleEn: 'Scheduled uniform (winter uniform jacket in cold weather); clean, modest attire; neat hair, short nails, safe footwear. Unexcused breach: -2 pts/time.',
  },
];

export const KPI_MAIN_TEACHER = [
  { code: 'A1', name: 'Chuyên cần', nameEn: 'Attendance', points: 10, desc: 'Theo Điều 12; máy chấm công, lịch ca.', descEn: 'Per Art. 12; timeclock & shift roster.' },
  { code: 'A2', name: 'Đúng giờ', nameEn: 'Punctuality', points: 10, desc: 'Theo Điều 12; máy chấm công, lịch họp.', descEn: 'Per Art. 12; timeclock & meeting logs.' },
  { code: 'B1', name: 'An toàn, đón trả', nameEn: 'Safety & Pick-up/Drop-off', points: 20, desc: 'Thiếu/sai kiểm đếm, giám sát, bàn giao: -5/lần; không báo nguy cơ/bất thường: -5/lần.', descEn: 'Missed headcount/supervision/handover: -5/time; unreported hazard: -5/time.' },
  { code: 'B2', name: 'Chăm sóc, nuôi dưỡng', nameEn: 'Care & Nutrition', points: 7, desc: 'Kiểm soát ăn, ngủ, vệ sinh, sức khỏe, dị ứng. Thiếu kiểm tra/phân công: -3/lần.', descEn: 'Monitor meals, sleep, hygiene, health & allergies. Missed check/assignment: -3/time.' },
  { code: 'B3', name: 'Kế hoạch, giáo án, hồ sơ', nameEn: 'Plans, Lessons & Records', points: 6, desc: '100% kế hoạch, học liệu, hồ sơ đúng hạn. Muộn/thiếu bộ hồ sơ: -2/lần; không chuẩn bị hoạt động: -3/lần.', descEn: '100% on-time plans, materials & records. Late/missing file: -2/time; unprepared activity: -3/time.' },
  { code: 'B4', name: 'Chất lượng giáo dục', nameEn: 'Teaching Quality', points: 7, desc: 'Hoạt động theo lịch, cá nhân hóa; dự giờ >= 2 tiết/tháng. Tiết chưa đạt: -3/tiết; bỏ hoạt động: -3/lần.', descEn: 'Scheduled, personalized activities; >= 2 observations/month. Substandard lesson: -3; skipped: -3.' },
  { code: 'B5', name: 'Theo dõi tiến bộ trẻ', nameEn: 'Child Progress Tracking', points: 4, desc: '100% trẻ có ghi nhận định kỳ. Thiếu/chậm hồ sơ: -2/trẻ/kỳ; không so sánh cứng giữa trẻ.', descEn: '100% children logged periodically. Missing/late log: -2/child/term; no rigid comparison.' },
  { code: 'B6', name: 'Chăm sóc ba mẹ, 1School', nameEn: 'Parent Care & 1School', points: 7, desc: 'Cập nhật hằng ngày 1School đủ ảnh trẻ, bữa ăn, video, nhận xét; >= 2 trao đổi cá nhân/trẻ/tháng. Thiếu/chậm: -2/lần.', descEn: 'Daily 1School photos, meals, videos & notes; >= 2 personal updates/child/mo. Late/missing: -2/time.' },
  { code: 'B7', name: 'Điều phối cô phụ', nameEn: 'Assistant Coordination', points: 4, desc: 'Phân công, kiểm tra, bàn giao. Thiếu phân công: -2/lần; thiếu theo dõi: -3/lần.', descEn: 'Task delegation, review & handover. Missing delegation: -2/time; missed follow-up: -3/time.' },
  { code: 'B8', name: 'Vệ sinh lớp, hành lang, học liệu', nameEn: 'Class & Material Hygiene', points: 5, desc: 'Theo bảng 20 điểm Điều 12; kiểm tra và điều phối khu vực được giao.', descEn: 'Per Art. 12 20-pt table; inspect and coordinate assigned zones.' },
  { code: 'B9', name: 'Văn hóa, phát triển nghề', nameEn: 'Culture & Growth', points: 5, desc: 'Theo 5 giá trị tại Điều 12; không trừ lặp.', descEn: 'Per 5 core values in Art. 12; no double deduction.' },
  { code: 'B10', name: 'Hồi chuông tỉnh thức', nameEn: 'Mindfulness Bell', points: 5, desc: 'Theo bảng 20 điểm Điều 12; thực hiện và hướng dẫn trẻ.', descEn: 'Per Art. 12 20-pt table; practice & guide children.' },
  { code: 'B11', name: 'Điện thoại đúng quy định', nameEn: 'Phone Compliance', points: 5, desc: 'Theo bảng 20 điểm Điều 12; 08:30–11:30, 14:00–16:00.', descEn: 'Per Art. 12 20-pt table; 08:30–11:30, 14:00–16:00.' },
  { code: 'B12', name: 'Trang phục, tác phong', nameEn: 'Uniform & Demeanor', points: 5, desc: 'Theo bảng 20 điểm Điều 12; đồng phục, trang phục an toàn.', descEn: 'Per Art. 12 20-pt table; uniform & safe attire.' },
];

export const KPI_SUB_TEACHER = [
  { code: 'A1', name: 'Chuyên cần', nameEn: 'Attendance', points: 10, desc: 'Theo Điều 12; máy chấm công, lịch ca.', descEn: 'Per Art. 12; timeclock & shift roster.' },
  { code: 'A2', name: 'Đúng giờ', nameEn: 'Punctuality', points: 10, desc: 'Theo Điều 12; máy chấm công, lịch họp.', descEn: 'Per Art. 12; timeclock & meeting logs.' },
  { code: 'C1', name: 'An toàn, giám sát', nameEn: 'Safety & Supervision', points: 20, desc: 'Thiếu giám sát/kiểm đếm: -5/lần; không báo nguy cơ: -5/lần; dùng điện thoại ảnh hưởng giám sát: -5/lần.', descEn: 'Missed supervision/headcount: -5; unreported hazard: -5; phone distracting supervision: -5.' },
  { code: 'C2', name: 'Chăm sóc bữa ăn', nameEn: 'Mealtime Care', points: 9, desc: 'Đúng suất, chế độ riêng, vệ sinh. Sai/bỏ quy trình: -3/lần; sai chế độ riêng: -5/lần. Không ép ăn.', descEn: 'Right portions, special diets, hygiene. Missed step: -3; wrong special diet: -5. No force-feeding.' },
  { code: 'C3', name: 'Chăm sóc giấc ngủ', nameEn: 'Naptime Care', points: 7, desc: 'Chuẩn bị, trực quan sát, bàn giao. Thiếu ghi nhận: -2/lần; thiếu giám sát: -5/lần.', descEn: 'Setup, active observation, handover. Missed log: -2/time; missed supervision: -5/time.' },
  { code: 'C4', name: 'Vệ sinh cá nhân trẻ', nameEn: 'Child Personal Hygiene', points: 8, desc: 'Thay đồ, vệ sinh kịp thời, hỗ trợ tự lập. Bỏ sót: -2/lần; sai quy trình: -3/lần.', descEn: 'Timely clothes change, hygiene, foster independence. Missed: -2/time; wrong process: -3/time.' },
  { code: 'C5', name: 'Vệ sinh lớp, hành lang, học liệu', nameEn: 'Class & Material Hygiene', points: 5, desc: 'Theo bảng 20 điểm Điều 12; thực hiện đúng khu vực, học liệu được phân công.', descEn: 'Per Art. 12 20-pt table; clean assigned zones & materials.' },
  { code: 'C6', name: 'Hỗ trợ chuyên môn', nameEn: 'Curriculum Support', points: 6, desc: 'Chuẩn bị học liệu; hỗ trợ học/chơi/chuyên đề. Thiếu học liệu: -2/lần; bỏ nhiệm vụ: -3/lần.', descEn: 'Prepare materials; assist learning/play/events. Missing materials: -2; skipped task: -3.' },
  { code: 'C7', name: 'Phối hợp, giao tiếp, 1School', nameEn: 'Teamwork & 1School', points: 5, desc: 'Bàn giao, báo chủ nhiệm, cung cấp ảnh, video, nhận xét đúng phần việc 1School. Thiếu/chậm: -2/lần.', descEn: 'Handover, report to lead, supply 1School photos/videos/notes. Late/missing: -2/time.' },
  { code: 'C8', name: 'Văn hóa, phát triển nghề', nameEn: 'Culture & Growth', points: 5, desc: 'Theo 5 giá trị tại Điều 12; không trừ lặp.', descEn: 'Per 5 core values in Art. 12; no double deduction.' },
  { code: 'C9', name: 'Hồi chuông tỉnh thức', nameEn: 'Mindfulness Bell', points: 5, desc: 'Theo bảng 20 điểm Điều 12; đồng hành cùng trẻ.', descEn: 'Per Art. 12 20-pt table; practice alongside children.' },
  { code: 'C10', name: 'Điện thoại đúng quy định', nameEn: 'Phone Compliance', points: 5, desc: 'Theo bảng 20 điểm Điều 12; 08:30–11:30, 14:00–16:00.', descEn: 'Per Art. 12 20-pt table; 08:30–11:30, 14:00–16:00.' },
  { code: 'C11', name: 'Trang phục, tác phong', nameEn: 'Uniform & Demeanor', points: 5, desc: 'Theo bảng 20 điểm Điều 12; đồng phục, trang phục an toàn.', descEn: 'Per Art. 12 20-pt table; uniform & safe attire.' },
];

export const TEACHERS_17_LIST = [
  { code: 'CN01', role: 'Chủ nhiệm', roleEn: 'Lead Teacher', isMain: true, cls: 'Dew 1', name: 'Nguyễn Thị Giang' },
  { code: 'CN02', role: 'Chủ nhiệm', roleEn: 'Lead Teacher', isMain: true, cls: 'Dew 2', name: 'Phùng Thị Minh Mẫn' },
  { code: 'CN03', role: 'Chủ nhiệm', roleEn: 'Lead Teacher', isMain: true, cls: 'Leaf 1', name: 'Nguyễn Thị Thuý Mẫn' },
  { code: 'CN04', role: 'Chủ nhiệm', roleEn: 'Lead Teacher', isMain: true, cls: 'Leaf 2', name: 'Nguyễn Thị Hiền' },
  { code: 'CN05', role: 'Chủ nhiệm', roleEn: 'Lead Teacher', isMain: true, cls: 'Cloud 1', name: 'Vũ Vân Anh' },
  { code: 'CN06', role: 'Chủ nhiệm', roleEn: 'Lead Teacher', isMain: true, cls: 'Cloud 2', name: 'Đào Thị Thanh Tâm' },
  { code: 'CN07', role: 'Chủ nhiệm', roleEn: 'Lead Teacher', isMain: true, cls: 'River', name: 'Triệu Thị Chung' },
  { code: 'CN08', role: 'Chủ nhiệm', roleEn: 'Lead Teacher', isMain: true, cls: 'Mountain', name: 'Nguyễn Thị Anh Châm' },
  { code: 'GP01', role: 'Phụ', roleEn: 'Assistant', isMain: false, cls: 'Dew 1', name: 'Trịnh Thị Hoàng Hiếu' },
  { code: 'GP02', role: 'Phụ', roleEn: 'Assistant', isMain: false, cls: 'Dew 1', name: 'Lê Thị Nhung' },
  { code: 'GP03', role: 'Phụ', roleEn: 'Assistant', isMain: false, cls: 'Dew 2', name: 'Nguyễn Thị Anh Thư' },
  { code: 'GP04', role: 'Phụ', roleEn: 'Assistant', isMain: false, cls: 'Leaf 1', name: 'Nguyễn Thị Hảo' },
  { code: 'GP05', role: 'Phụ', roleEn: 'Assistant', isMain: false, cls: 'Leaf 2', name: 'Nguyễn Thị Hồng Nhung' },
  { code: 'GP06', role: 'Phụ', roleEn: 'Assistant', isMain: false, cls: 'Cloud 1', name: 'Hoàng Thị Thuỷ' },
  { code: 'GP07', role: 'Phụ', roleEn: 'Assistant', isMain: false, cls: 'Cloud 2', name: 'Nguyễn Thị Thơm' },
  { code: 'GP08', role: 'Phụ', roleEn: 'Assistant', isMain: false, cls: 'River', name: 'Nguyễn Thanh Thảo' },
  { code: 'GP09', role: 'Phụ', roleEn: 'Assistant', isMain: false, cls: 'Mountain', name: 'Nguyễn Thị Ngọc Huyền' },
];

export const CORE_VALUES_5 = [
  { value: 'Yêu thương', valueEn: 'Love', action: 'Đón trẻ bằng nụ cười, gọi tên trẻ; lắng nghe, trấn an, chăm sóc nhẹ nhàng. Không dán nhãn, không so sánh.', actionEn: 'Greet children with a smile and by name; listen, comfort, and care gently. Never label or compare.' },
  { value: 'Biết ơn', valueEn: 'Gratitude', action: 'Nói lời cảm ơn, trân trọng trẻ, ba mẹ và đồng nghiệp; cùng trẻ thực hành biết ơn tự nhiên.', actionEn: 'Say thank you, appreciate children, parents, and colleagues; practice natural gratitude with children.' },
  { value: 'Trí tuệ', valueEn: 'Wisdom', action: 'Học hỏi, chuẩn bị bài; tổ chức trải nghiệm, đặt câu hỏi, quan sát để điều chỉnh theo từng trẻ.', actionEn: 'Keep learning, prepare lessons; organize hands-on discovery, ask questions, and adapt to each child.' },
  { value: 'Đạo đức', valueEn: 'Ethics', action: 'Trung thực, giữ lời hứa, bảo mật thông tin; không che giấu sự cố, không nhận quà/phong bì phụ huynh.', actionEn: 'Be honest, keep promises, protect privacy; never hide incidents or accept parent gifts/envelopes.' },
  { value: 'Nghị lực', valueEn: 'Resilience', action: 'Bình tĩnh khi gặp khó; kiên trì hỗ trợ trẻ tự làm; tiếp thu góp ý và hoàn thành việc đã cam kết.', actionEn: 'Stay calm under pressure; patiently support child independence; welcome feedback and fulfill commitments.' },
];

export const TEN_MANDATORY_RULES = [
  'Chào hỏi trẻ, ba mẹ, đồng nghiệp bằng thái độ thân thiện; ngồi hoặc đứng ngang tầm mắt trẻ khi phù hợp.',
  'Tuyệt đối không sử dụng lực để kỷ luật trẻ; không đánh, cấu, véo, kéo giật, đe dọa, quát mắng, làm nhục hay bỏ mặc.',
  'Không ép ăn, ép ngủ, ép học; tôn trọng cảm xúc, sự khác biệt và tốc độ phát triển của trẻ.',
  'Thực hành hồi chuông tỉnh thức 1 lần mỗi giờ theo lịch nhà trường, trừ 11h00–12h00 trưa; cô làm gương, hướng dẫn trẻ phù hợp độ tuổi, không cưỡng ép.',
  'Không giao trẻ sai người, bỏ lớp không bàn giao hoặc để trẻ không có người giám sát.',
  'Không sử dụng điện thoại từ 08:30–11:30 và 14:00–16:00, trừ việc cấp thiết cần báo; không dùng điện thoại riêng khi trực tiếp chăm trẻ.',
  'Giữ lời nói, tác phong, trang phục chuẩn mực; không tranh cãi trước trẻ và ba mẹ.',
  'Trao đổi trung thực, không che giấu bất thường; không tự ý tiết lộ hồ sơ, camera hay hình ảnh trẻ.',
  'Từ chối quà, phong bì của phụ huynh lịch sự theo văn hóa nhà trường; cảm ơn sự tin tưởng.',
  'Hỗ trợ đồng nghiệp; góp ý trực tiếp, riêng tư, dựa trên sự việc; không nói xấu, xúc phạm, bè phái, trả đũa người báo cáo.',
];

export const TEN_MANDATORY_RULES_EN = [
  'Greet children, parents, and colleagues warmly; sit or kneel at eye level with children when appropriate.',
  'Zero physical discipline; never hit, pinch, pull, threaten, yell, humiliate, or neglect a child.',
  'Never force-feed, force-sleep, or force-learn; respect each child’s feelings, pace, and individuality.',
  'Practice the mindfulness bell once per hour per schedule (except 11:00–12:00); lead by example without forcing children.',
  'Never hand a child to an unauthorized person, leave a classroom without handover, or leave children unsupervised.',
  'No personal phone use during 08:30–11:30 and 14:00–16:00 (emergencies only), and never while directly supervising children.',
  'Maintain respectful speech, demeanor, and uniform; never argue in front of children or parents.',
  'Communicate honestly and never hide incidents; never leak child records, CCTV footage, or photos.',
  'Politely decline gifts or envelopes from parents per school culture while thanking them for their trust.',
  'Support colleagues; give direct, private, fact-based feedback; no gossip, insults, cliques, or retaliation.',
];

export const DAILY_WORKFLOW_5 = [
  { time: '06h50–07h45', main: 'Ca trực 06h50; còn lại 07h00. Kiểm tra lớp, giáo án, phân công; đón trẻ đến sớm.', mainEn: 'Duty shift 06:50; others 07:00. Check room, lesson plans, tasks; welcome early arrivals.', sub: 'Có mặt đúng ca; vệ sinh, chuẩn bị đồ dùng, kiểm tra nguy cơ, hỗ trợ đón trẻ sớm.', subEn: 'Arrive on time; clean, prep supplies, check hazards, assist early arrivals.' },
  { time: '07h45–08h20', main: 'Đón trẻ, nhận dặn dò, chốt sĩ số, báo bất thường.', mainEn: 'Welcome children, note parent instructions, finalize headcount, report anomalies.', sub: 'Hỗ trợ đón, cất đồ, kiểm đếm, ổn định trẻ.', subEn: 'Assist drop-off, store belongings, headcount, settle children.' },
  { time: '08h20–10h30', main: 'Tổ chức học, chơi, khám phá, cá nhân hóa.', mainEn: 'Lead learning, play, discovery, and individualized guidance.', sub: 'Hỗ trợ hoạt động, quan sát trẻ, chuẩn bị học liệu.', subEn: 'Support activities, observe children, prepare materials.' },
  { time: '10h30–11h30', main: 'Kiểm soát suất ăn, dị ứng, nề nếp và an toàn.', mainEn: 'Oversee meal portions, allergies, routines, and safety.', sub: 'Hỗ trợ tự ăn, vệ sinh, ghi nhận ăn uống.', subEn: 'Assist self-feeding, hygiene, log meal intake.' },
  { time: '11h30–14h00', main: 'Phân ca trực, kiểm tra giờ ngủ, bàn giao rõ.', mainEn: 'Assign nap duty shifts, monitor sleep, ensure clear handover.', sub: 'Trực theo phân ca, quan sát, ghi nhận bất thường.', subEn: 'Supervise per shift, observe, log any anomalies.' },
  { time: '14h00–16h30', main: 'Hoạt động chiều, tiếng Anh theo lịch, hồ sơ.', mainEn: 'Afternoon activities, scheduled English lessons, class records.', sub: 'Vệ sinh sau ngủ, ăn phụ, hỗ trợ hoạt động.', subEn: 'Post-nap hygiene, afternoon snack, support activities.' },
  { time: '16h30–17h00', main: 'Trả đúng người, trao đổi ba mẹ, hoàn tất cập nhật 1School và bàn giao.', mainEn: 'Authorized pick-up, parent updates, complete 1School logs & handover.', sub: 'Chuẩn bị đồ, kiểm đếm và bàn giao cô trực trả trẻ; hoàn thành phần việc được giao.', subEn: 'Pack belongings, headcount & handover to closing teacher; finish assigned tasks.' },
  { time: '17h00–17h30', main: 'Cô trực trả trẻ theo lịch; nếu còn trẻ sau 17h30, báo quản lý và giám sát đến khi bàn giao.', mainEn: 'Closing duty pick-up; if children remain after 17:30, notify manager and supervise until handover.', sub: 'Luân phiên trực trả trẻ; ghi giờ thực tế. Trẻ về sớm: báo quản lý để linh động kết thúc ca.', subEn: 'Rotate closing duty; log actual times. Early pick-ups: notify manager for flexible end-of-shift.' },
];

export const MONTHLY_KPI_PROCESS = [
  { when: 'Mỗi ngày', whenEn: 'Daily', who: 'GV & quản lý', whoEn: 'Teachers & Managers', what: 'Máy chấm công, checklist an toàn và vận hành, 1School đủ nội dung; báo sự cố ngay.', whatEn: 'Timeclock, safety & ops checklists, complete 1School updates; report incidents immediately.' },
  { when: 'Mỗi tuần', whenEn: 'Weekly', who: 'Quản lý + GV', whoEn: 'Managers + Teachers', what: 'Rà soát điểm dự kiến, phản hồi, thống nhất việc cần sửa; không trừ lặp.', whatEn: 'Review projected scores, give feedback, agree on fixes; no double deductions.' },
  { when: '25–28 hằng tháng', whenEn: '25th–28th monthly', who: 'Từng giáo viên', whoEn: 'Each Teacher', what: 'Tự đánh giá kèm minh chứng; chưa chốt tháng.', whatEn: 'Submit self-evaluation with evidence before month-end lock.' },
  { when: 'Cuối tháng', whenEn: 'Month-end', who: 'Quản lý', whoEn: 'Managers', what: 'Đối soát máy chấm công, minh chứng; xem giải trình, tổng hợp điểm từng mã.', whatEn: 'Reconcile timeclock & evidence; review explanations, tally scores by code.' },
  { when: 'Sau tháng đánh giá', whenEn: 'Post-month', who: 'Ban lãnh đạo', whoEn: 'Leadership', what: 'Duyệt kết quả, thông báo riêng, mức thưởng theo vị trí; Ban lãnh đạo duyệt điểm của cô kiêm quản lý.', whatEn: 'Approve results, send private notices & role bonuses; Leadership approves co-manager scores.' },
  { when: 'Trong 3 ngày làm việc từ thông báo', whenEn: 'Within 3 working days', who: 'GV / quản lý', whoEn: 'Teacher / Manager', what: 'Đề xuất thời hạn phản hồi điểm; Ban lãnh đạo xem xét và trả lời bằng văn bản.', whatEn: 'Request score review within deadline; Leadership reviews and replies in writing.' },
];

export const ROADMAP_2027 = [
  { phase: 'Tháng 01/2027', phaseEn: 'Jan 2027', focus: 'Dùng máy chấm công; xác nhận ca, 02 cô kiêm quản lý; tập huấn an toàn, tỉnh thức, 1School và các tiêu chí vận hành; chấm thử KPI.', focusEn: 'Launch timeclock; confirm shifts & 02 co-managers; train on safety, mindfulness, 1School & ops criteria; trial KPI scoring.' },
  { phase: 'Tháng 02–03/2027', phaseEn: 'Feb–Mar 2027', focus: 'Sau khi đủ điều kiện ban hành: áp dụng KPI theo lịch công bố; chuẩn hóa kiểm đếm, đón trả, hồ sơ và phản hồi phụ huynh.', focusEn: 'Official KPI rollout upon approval; standardize headcounts, pick-up/drop-off, records & parent communication.' },
  { phase: 'Tháng 04–06/2027', phaseEn: 'Apr–Jun 2027', focus: 'Dự giờ, coaching, an toàn dịp sự kiện; tổng kết tiến bộ từng trẻ và hỗ trợ cô có tiêu chí thấp.', focusEn: 'Class observations, coaching, event safety; summarize child progress and support teachers with lower scores.' },
  { phase: 'Tháng 07–09/2027', phaseEn: 'Jul–Sep 2027', focus: 'Rà soát nhân sự theo năm học mới, hội nhập GV mới, điều kiện lớp; cập nhật phân công và hồ sơ.', focusEn: 'Review staffing for new school year, onboard new teachers, check room readiness; update assignments & files.' },
  { phase: 'Tháng 10–12/2027', phaseEn: 'Oct–Dec 2027', focus: 'Kiểm tra thực hành văn hóa, chất lượng và dữ liệu KPI; đánh giá năm, ghi nhận, kế hoạch phát triển 2028.', focusEn: 'Audit culture practice, quality & KPI data; annual review, recognition, and 2028 development plan.' },
];

export const DAILY_CHECKLIST_ITEMS = [
  { id: 'dc1', name: 'Hồi chuông tỉnh thức', nameEn: 'Mindfulness Bell', req: '1 lần/giờ theo lịch, trừ 11h00–12h00 trưa; cô làm gương, hướng dẫn trẻ.', reqEn: 'Once/hour per schedule, except 11:00–12:00; model and guide children.' },
  { id: 'dc2', name: 'Vệ sinh lớp, khu vệ sinh', nameEn: 'Classroom & Restroom Hygiene', req: 'Lớp sạch, sàn khô; kiểm tra sau ăn/hoạt động.', reqEn: 'Clean room, dry floor; check after meals and activities.' },
  { id: 'dc3', name: 'Vệ sinh hành lang', nameEn: 'Hallway Cleanliness', req: 'Khu vực được giao sạch, không rác, không vật cản.', reqEn: 'Assigned zone clean, no litter, no obstacles.' },
  { id: 'dc4', name: 'Sắp xếp học liệu, đồ dùng', nameEn: 'Materials Organization', req: 'Kệ, giáo cụ, đồ chơi và đồ cá nhân đúng vị trí.', reqEn: 'Shelves, Montessori tools, toys & personal items in place.' },
  { id: 'dc5', name: 'Điện thoại buổi sáng', nameEn: 'Morning Phone Rule', req: '08:30–11:30; chỉ dùng khi cấp thiết cần báo.', reqEn: '08:30–11:30; emergency reporting only.' },
  { id: 'dc6', name: 'Điện thoại buổi chiều', nameEn: 'Afternoon Phone Rule', req: '14:00–16:00; chỉ dùng khi cấp thiết cần báo.', reqEn: '14:00–16:00; emergency reporting only.' },
  { id: 'dc7', name: 'Trang phục', nameEn: 'Uniform & Attire', req: 'Đồng phục, áo khoác mùa đông; sạch, gọn, kín đáo.', reqEn: 'Uniform, winter jacket; clean, neat, modest.' },
  { id: 'dc8', name: 'Cập nhật 1School', nameEn: '1School Daily Update', req: 'Ảnh trẻ, ảnh bữa ăn, video hoạt động, nhận xét từng trẻ đi học; kiểm tra trước khi kết thúc ca.', reqEn: 'Child photos, meals, activity videos, individual notes; verify before shift end.' },
];
