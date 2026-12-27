export const KPI_2027_META = {
  code: '10/QC-MX/2027',
  title: 'NỘI QUY VÀ QUY CHẾ KPI GIÁO VIÊN NĂM 2027',
  subtitle: 'Mầm Xanh Preschool · Nơi ươm mầm nhân cách và tài năng',
  scope: '08 lớp – 08 giáo viên chính (02 kiêm quản lý) – 09 giáo viên phụ (Tổng 17 giáo viên)',
  confirmedDate: '25/12/2026',
  signer: 'Vũ Huyền Trang',
};

export const KPI_BONUS_SCALE = [
  { range: '95 – 100', min: 95, label: 'Xuất sắc', mainBonus: 1500000, subBonus: 1000000, color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  { range: '90 đến dưới 95', min: 90, label: 'Tốt', mainBonus: 1350000, subBonus: 900000, color: 'bg-teal-50 text-teal-800 border-teal-200' },
  { range: '85 đến dưới 90', min: 85, label: 'Khá', mainBonus: 1200000, subBonus: 800000, color: 'bg-sky-50 text-sky-800 border-sky-200' },
  { range: '80 đến dưới 85', min: 80, label: 'Đạt', mainBonus: 1050000, subBonus: 700000, color: 'bg-amber-50 text-amber-800 border-amber-200' },
  { range: '70 đến dưới 80', min: 70, label: 'Trung bình', mainBonus: 750000, subBonus: 500000, color: 'bg-orange-50 text-orange-800 border-orange-200' },
  { range: '60 đến dưới 70', min: 60, label: 'Cần cải thiện', mainBonus: 450000, subBonus: 300000, color: 'bg-rose-50 text-rose-800 border-rose-200' },
  { range: 'Dưới 60', min: 0, label: 'Không đạt', mainBonus: 0, subBonus: 0, color: 'bg-slate-100 text-slate-700 border-slate-200' },
];

export function calcKpiRankAndBonus(score, isMain) {
  const n = Number(score);
  if (Number.isNaN(n) || score === '' || score === null || score === undefined) {
    return { label: '—', bonus: 0 };
  }
  const tier = KPI_BONUS_SCALE.find((t) => n >= t.min) || KPI_BONUS_SCALE[KPI_BONUS_SCALE.length - 1];
  return { label: tier.label, bonus: isMain ? tier.mainBonus : tier.subBonus };
}

export const KPI_COMMON_ITEMS = [
  {
    code: 'A1',
    name: 'Chuyên cần',
    points: 10,
    rule: 'Không báo nghỉ khi có thể báo: -2; đổi ca chưa duyệt: -3; tự ý nghỉ nửa ngày: -5; một ngày: -10.',
  },
  {
    code: 'A2',
    name: 'Đúng giờ',
    points: 10,
    rule: 'Muộn so với giờ phân ca (06h50 hoặc 07h00): 1–5 phút (-1); 6–10 phút (-2); 11–15 phút (-3); trên 15 phút (-5). Về sớm chưa duyệt: -3; tự ý rời vị trí: -5; muộn họp/đào tạo: -2.',
  },
  {
    code: 'B9 / C8',
    name: 'Văn hóa 2 cội nguồn – 3 gốc rễ',
    points: 5,
    rule: 'Mỗi giá trị tối đa 1 điểm: Yêu thương, Biết ơn, Trí tuệ, Đạo đức, Nghị lực. Giá trị không đạt có minh chứng: -1 điểm.',
  },
];

export const KPI_OPERATION_20 = [
  {
    code: 'B10 / C9',
    name: 'Hồi chuông tỉnh thức',
    points: 5,
    rule: 'Thực hiện hồi chuông tỉnh thức 1 lần/giờ theo lịch trường (trừ 11h00–12h00 trưa); tự dừng lại, thở chậm, giữ bình tâm. Bỏ lượt hoặc làm hình thức: -2 điểm/lượt.',
  },
  {
    code: 'B8 / C5',
    name: 'Vệ sinh, sắp xếp',
    points: 5,
    rule: 'Sàn, bàn ghế, kệ, đồ chơi, khu vệ sinh và hành lang sạch, khô, không rác; giáo cụ đúng vị trí. Thiếu checklist hoặc chưa đạt theo kiểm tra: -2 điểm/lần.',
  },
  {
    code: 'B11 / C10',
    name: 'Điện thoại đúng quy định',
    points: 5,
    rule: 'Cất điện thoại trong 08:30–11:30 và 14:00–16:00 (chỉ dùng khi cấp thiết báo an toàn/sự cố). Dùng mạng xã hội, giải trí, việc riêng trong khung này: -3 điểm/lần.',
  },
  {
    code: 'B12 / C11',
    name: 'Trang phục, tác phong',
    points: 5,
    rule: 'Mặc đồng phục theo lịch (mùa đông mặc áo khoác đồng phục); quần áo sạch, kín đáo; tóc gọn, móng sạch ngắn, giày dép an toàn. Sai quy định không lý do: -2 điểm/lần.',
  },
];

export const KPI_MAIN_TEACHER = [
  { code: 'A1', name: 'Chuyên cần', points: 10, desc: 'Theo Điều 12; máy chấm công, lịch ca.' },
  { code: 'A2', name: 'Đúng giờ', points: 10, desc: 'Theo Điều 12; máy chấm công, lịch họp.' },
  { code: 'B1', name: 'An toàn, đón trả', points: 20, desc: 'Thiếu/sai kiểm đếm, giám sát, bàn giao: -5/lần; không báo nguy cơ/bất thường: -5/lần.' },
  { code: 'B2', name: 'Chăm sóc, nuôi dưỡng', points: 7, desc: 'Kiểm soát ăn, ngủ, vệ sinh, sức khỏe, dị ứng. Thiếu kiểm tra/phân công: -3/lần.' },
  { code: 'B3', name: 'Kế hoạch, giáo án, hồ sơ', points: 6, desc: '100% kế hoạch, học liệu, hồ sơ đúng hạn. Muộn/thiếu bộ hồ sơ: -2/lần; không chuẩn bị hoạt động: -3/lần.' },
  { code: 'B4', name: 'Chất lượng giáo dục', points: 7, desc: 'Hoạt động theo lịch, cá nhân hóa; dự giờ >= 2 tiết/tháng. Tiết chưa đạt: -3/tiết; bỏ hoạt động: -3/lần.' },
  { code: 'B5', name: 'Theo dõi tiến bộ trẻ', points: 4, desc: '100% trẻ có ghi nhận định kỳ. Thiếu/chậm hồ sơ: -2/trẻ/kỳ; không so sánh cứng giữa trẻ.' },
  { code: 'B6', name: 'Chăm sóc ba mẹ, 1School', points: 7, desc: 'Cập nhật hằng ngày 1School đủ ảnh trẻ, bữa ăn, video, nhận xét; >= 2 trao đổi cá nhân/trẻ/tháng. Thiếu/chậm: -2/lần.' },
  { code: 'B7', name: 'Điều phối cô phụ', points: 4, desc: 'Phân công, kiểm tra, bàn giao. Thiếu phân công: -2/lần; thiếu theo dõi: -3/lần.' },
  { code: 'B8', name: 'Vệ sinh lớp, hành lang, học liệu', points: 5, desc: 'Theo bảng 20 điểm Điều 12; kiểm tra và điều phối khu vực được giao.' },
  { code: 'B9', name: 'Văn hóa, phát triển nghề', points: 5, desc: 'Theo 5 giá trị tại Điều 12; không trừ lặp.' },
  { code: 'B10', name: 'Hồi chuông tỉnh thức', points: 5, desc: 'Theo bảng 20 điểm Điều 12; thực hiện và hướng dẫn trẻ.' },
  { code: 'B11', name: 'Điện thoại đúng quy định', points: 5, desc: 'Theo bảng 20 điểm Điều 12; 08:30–11:30, 14:00–16:00.' },
  { code: 'B12', name: 'Trang phục, tác phong', points: 5, desc: 'Theo bảng 20 điểm Điều 12; đồng phục, trang phục an toàn.' },
];

export const KPI_SUB_TEACHER = [
  { code: 'A1', name: 'Chuyên cần', points: 10, desc: 'Theo Điều 12; máy chấm công, lịch ca.' },
  { code: 'A2', name: 'Đúng giờ', points: 10, desc: 'Theo Điều 12; máy chấm công, lịch họp.' },
  { code: 'C1', name: 'An toàn, giám sát', points: 20, desc: 'Thiếu giám sát/kiểm đếm: -5/lần; không báo nguy cơ: -5/lần; dùng điện thoại ảnh hưởng giám sát: -5/lần.' },
  { code: 'C2', name: 'Chăm sóc bữa ăn', points: 9, desc: 'Đúng suất, chế độ riêng, vệ sinh. Sai/bỏ quy trình: -3/lần; sai chế độ riêng: -5/lần. Không ép ăn.' },
  { code: 'C3', name: 'Chăm sóc giấc ngủ', points: 7, desc: 'Chuẩn bị, trực quan sát, bàn giao. Thiếu ghi nhận: -2/lần; thiếu giám sát: -5/lần.' },
  { code: 'C4', name: 'Vệ sinh cá nhân trẻ', points: 8, desc: 'Thay đồ, vệ sinh kịp thời, hỗ trợ tự lập. Bỏ sót: -2/lần; sai quy trình: -3/lần.' },
  { code: 'C5', name: 'Vệ sinh lớp, hành lang, học liệu', points: 5, desc: 'Theo bảng 20 điểm Điều 12; thực hiện đúng khu vực, học liệu được phân công.' },
  { code: 'C6', name: 'Hỗ trợ chuyên môn', points: 6, desc: 'Chuẩn bị học liệu; hỗ trợ học/chơi/chuyên đề. Thiếu học liệu: -2/lần; bỏ nhiệm vụ: -3/lần.' },
  { code: 'C7', name: 'Phối hợp, giao tiếp, 1School', points: 5, desc: 'Bàn giao, báo chủ nhiệm, cung cấp ảnh, video, nhận xét đúng phần việc 1School. Thiếu/chậm: -2/lần.' },
  { code: 'C8', name: 'Văn hóa, phát triển nghề', points: 5, desc: 'Theo 5 giá trị tại Điều 12; không trừ lặp.' },
  { code: 'C9', name: 'Hồi chuông tỉnh thức', points: 5, desc: 'Theo bảng 20 điểm Điều 12; đồng hành cùng trẻ.' },
  { code: 'C10', name: 'Điện thoại đúng quy định', points: 5, desc: 'Theo bảng 20 điểm Điều 12; 08:30–11:30, 14:00–16:00.' },
  { code: 'C11', name: 'Trang phục, tác phong', points: 5, desc: 'Theo bảng 20 điểm Điều 12; đồng phục, trang phục an toàn.' },
];

export const TEACHERS_17_LIST = [
  { code: 'CN01', role: 'Chủ nhiệm', isMain: true, cls: 'Dew 1', name: 'Nguyễn Thị Giang' },
  { code: 'CN02', role: 'Chủ nhiệm', isMain: true, cls: 'Dew 2', name: 'Phùng Thị Minh Mẫn' },
  { code: 'CN03', role: 'Chủ nhiệm', isMain: true, cls: 'Leaf 1', name: 'Nguyễn Thị Thuý Mẫn' },
  { code: 'CN04', role: 'Chủ nhiệm', isMain: true, cls: 'Leaf 2', name: 'Nguyễn Thị Hiền' },
  { code: 'CN05', role: 'Chủ nhiệm', isMain: true, cls: 'Cloud 1', name: 'Vũ Vân Anh' },
  { code: 'CN06', role: 'Chủ nhiệm', isMain: true, cls: 'Cloud 2', name: 'Đào Thị Thanh Tâm' },
  { code: 'CN07', role: 'Chủ nhiệm', isMain: true, cls: 'River', name: 'Triệu Thị Chung' },
  { code: 'CN08', role: 'Chủ nhiệm', isMain: true, cls: 'Mountain', name: 'Nguyễn Thị Anh Châm' },
  { code: 'GP01', role: 'Phụ', isMain: false, cls: 'Dew 1', name: 'Trịnh Thị Hoàng Hiếu' },
  { code: 'GP02', role: 'Phụ', isMain: false, cls: 'Dew 1', name: 'Lê Thị Nhung' },
  { code: 'GP03', role: 'Phụ', isMain: false, cls: 'Dew 2', name: 'Nguyễn Thị Anh Thư' },
  { code: 'GP04', role: 'Phụ', isMain: false, cls: 'Leaf 1', name: 'Nguyễn Thị Hảo' },
  { code: 'GP05', role: 'Phụ', isMain: false, cls: 'Leaf 2', name: 'Nguyễn Thị Hồng Nhung' },
  { code: 'GP06', role: 'Phụ', isMain: false, cls: 'Cloud 1', name: 'Hoàng Thị Thuỷ' },
  { code: 'GP07', role: 'Phụ', isMain: false, cls: 'Cloud 2', name: 'Nguyễn Thị Thơm' },
  { code: 'GP08', role: 'Phụ', isMain: false, cls: 'River', name: 'Nguyễn Thanh Thảo' },
  { code: 'GP09', role: 'Phụ', isMain: false, cls: 'Mountain', name: 'Nguyễn Thị Ngọc Huyền' },
];

export const CORE_VALUES_5 = [
  { value: 'Yêu thương', action: 'Đón trẻ bằng nụ cười, gọi tên trẻ; lắng nghe, trấn an, chăm sóc nhẹ nhàng. Không dán nhãn, không so sánh.' },
  { value: 'Biết ơn', action: 'Nói lời cảm ơn, trân trọng trẻ, ba mẹ và đồng nghiệp; cùng trẻ thực hành biết ơn tự nhiên.' },
  { value: 'Trí tuệ', action: 'Học hỏi, chuẩn bị bài; tổ chức trải nghiệm, đặt câu hỏi, quan sát để điều chỉnh theo từng trẻ.' },
  { value: 'Đạo đức', action: 'Trung thực, giữ lời hứa, bảo mật thông tin; không che giấu sự cố, không nhận quà/phong bì phụ huynh.' },
  { value: 'Nghị lực', action: 'Bình tĩnh khi gặp khó; kiên trì hỗ trợ trẻ tự làm; tiếp thu góp ý và hoàn thành việc đã cam kết.' },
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

export const DAILY_WORKFLOW_5 = [
  { time: '06h50–07h45', main: 'Ca trực 06h50; còn lại 07h00. Kiểm tra lớp, giáo án, phân công; đón trẻ đến sớm.', sub: 'Có mặt đúng ca; vệ sinh, chuẩn bị đồ dùng, kiểm tra nguy cơ, hỗ trợ đón trẻ sớm.' },
  { time: '07h45–08h20', main: 'Đón trẻ, nhận dặn dò, chốt sĩ số, báo bất thường.', sub: 'Hỗ trợ đón, cất đồ, kiểm đếm, ổn định trẻ.' },
  { time: '08h20–10h30', main: 'Tổ chức học, chơi, khám phá, cá nhân hóa.', sub: 'Hỗ trợ hoạt động, quan sát trẻ, chuẩn bị học liệu.' },
  { time: '10h30–11h30', main: 'Kiểm soát suất ăn, dị ứng, nề nếp và an toàn.', sub: 'Hỗ trợ tự ăn, vệ sinh, ghi nhận ăn uống.' },
  { time: '11h30–14h00', main: 'Phân ca trực, kiểm tra giờ ngủ, bàn giao rõ.', sub: 'Trực theo phân ca, quan sát, ghi nhận bất thường.' },
  { time: '14h00–16h30', main: 'Hoạt động chiều, tiếng Anh theo lịch, hồ sơ.', sub: 'Vệ sinh sau ngủ, ăn phụ, hỗ trợ hoạt động.' },
  { time: '16h30–17h00', main: 'Trả đúng người, trao đổi ba mẹ, hoàn tất cập nhật 1School và bàn giao.', sub: 'Chuẩn bị đồ, kiểm đếm và bàn giao cô trực trả trẻ; hoàn thành phần việc được giao.' },
  { time: '17h00–17h30', main: 'Cô trực trả trẻ theo lịch; nếu còn trẻ sau 17h30, báo quản lý và giám sát đến khi bàn giao.', sub: 'Luân phiên trực trả trẻ; ghi giờ thực tế. Trẻ về sớm: báo quản lý để linh động kết thúc ca.' },
];

export const MONTHLY_KPI_PROCESS = [
  { when: 'Mỗi ngày', who: 'GV & quản lý', what: 'Máy chấm công, checklist an toàn và vận hành, 1School đủ nội dung; báo sự cố ngay.' },
  { when: 'Mỗi tuần', who: 'Quản lý + GV', what: 'Rà soát điểm dự kiến, phản hồi, thống nhất việc cần sửa; không trừ lặp.' },
  { when: '25–28 hằng tháng', who: 'Từng giáo viên', what: 'Tự đánh giá kèm minh chứng; chưa chốt tháng.' },
  { when: 'Cuối tháng', who: 'Quản lý', what: 'Đối soát máy chấm công, minh chứng; xem giải trình, tổng hợp điểm từng mã.' },
  { when: 'Sau tháng đánh giá', who: 'Ban lãnh đạo', what: 'Duyệt kết quả, thông báo riêng, mức thưởng theo vị trí; Ban lãnh đạo duyệt điểm của cô kiêm quản lý.' },
  { when: 'Trong 3 ngày làm việc từ thông báo', who: 'GV / quản lý', what: 'Đề xuất thời hạn phản hồi điểm; Ban lãnh đạo xem xét và trả lời bằng văn bản.' },
];

export const ROADMAP_2027 = [
  { phase: 'Tháng 01/2027', focus: 'Dùng máy chấm công; xác nhận ca, 02 cô kiêm quản lý; tập huấn an toàn, tỉnh thức, 1School và các tiêu chí vận hành; chấm thử KPI.' },
  { phase: 'Tháng 02–03/2027', focus: 'Sau khi đủ điều kiện ban hành: áp dụng KPI theo lịch công bố; chuẩn hóa kiểm đếm, đón trả, hồ sơ và phản hồi phụ huynh.' },
  { phase: 'Tháng 04–06/2027', focus: 'Dự giờ, coaching, an toàn dịp sự kiện; tổng kết tiến bộ từng trẻ và hỗ trợ cô có tiêu chí thấp.' },
  { phase: 'Tháng 07–09/2027', focus: 'Rà soát nhân sự theo năm học mới, hội nhập GV mới, điều kiện lớp; cập nhật phân công và hồ sơ.' },
  { phase: 'Tháng 10–12/2027', focus: 'Kiểm tra thực hành văn hóa, chất lượng và dữ liệu KPI; đánh giá năm, ghi nhận, kế hoạch phát triển 2028.' },
];

export const DAILY_CHECKLIST_ITEMS = [
  { id: 'dc1', name: 'Hồi chuông tỉnh thức', req: '1 lần/giờ theo lịch, trừ 11h00–12h00 trưa; cô làm gương, hướng dẫn trẻ.' },
  { id: 'dc2', name: 'Vệ sinh lớp, khu vệ sinh', req: 'Lớp sạch, sàn khô; kiểm tra sau ăn/hoạt động.' },
  { id: 'dc3', name: 'Vệ sinh hành lang', req: 'Khu vực được giao sạch, không rác, không vật cản.' },
  { id: 'dc4', name: 'Sắp xếp học liệu, đồ dùng', req: 'Kệ, giáo cụ, đồ chơi và đồ cá nhân đúng vị trí.' },
  { id: 'dc5', name: 'Điện thoại buổi sáng', req: '08:30–11:30; chỉ dùng khi cấp thiết cần báo.' },
  { id: 'dc6', name: 'Điện thoại buổi chiều', req: '14:00–16:00; chỉ dùng khi cấp thiết cần báo.' },
  { id: 'dc7', name: 'Trang phục', req: 'Đồng phục, áo khoác mùa đông; sạch, gọn, kín đáo.' },
  { id: 'dc8', name: 'Cập nhật 1School', req: 'Ảnh trẻ, ảnh bữa ăn, video hoạt động, nhận xét từng trẻ đi học; kiểm tra trước khi kết thúc ca.' },
];
