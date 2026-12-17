/* ==========================================================================
   REELS STUDIO 3D — Depth Motion Engine (v7 Complete)
   - 52 distinct keyword-matched vector/3D illustrations drawn on high-DPI
     canvases (zero external image/CORS dependency; variety grows across topics)
   - 10 diverse 3D & spatial presentation styles with anti-repetition variety
     and 1-click "Đổi cách trình bày" reshuffler
   - Direct user audio file import (.mp3, .wav, .m4a, .ogg, .aac) with
     automatic scene duration sync & full audio + 8-SFX mixdown in exported
     video (no Gemini TTS/API key needed, no CapCut needed)
   - Pure-JS fMP4 header duration patcher (mvhd, tkhd, mdhd, mehd + mfra/tfra)
     + WebM duration fallback to fix Android/Gallery "~3s duration" bug
   - ZERO progress bar & ZERO boxed sentence subtitles inside exported video
     (clean bare 1-3 word keywords only)
   ========================================================================== */

const THEMES = {
  cyan: {
    name: 'Sapphire AI',
    bgOuter: '#010716',
    bgMid: '#041a4a',
    bgCenter: '#0b3e96',
    fogHex: 0x031131,
    primary: '#38bdf8',
    primaryHex: 0x38bdf8,
    accent: '#60a5fa',
    accentBright: '#7dd3fc',
    secondary: '#3b82f6',
    secondaryHex: 0x3b82f6,
    slabHex: 0x0b2554,
    danger: '#fb7185',
    warn: '#fbbf24',
    cardBg: '#07142c',
    cardBgTop: '#0d2247',
    cardBorder: 'rgba(96, 165, 250, 0.44)',
    gridColor: 'rgba(56, 189, 248, 0.36)',
    ctaFrom: '#0ea5e9',
    ctaTo: '#2563eb'
  },
  emerald: {
    name: 'Emerald Gold',
    bgOuter: '#020e0b',
    bgMid: '#052b21',
    bgCenter: '#0a5e47',
    fogHex: 0x031a14,
    primary: '#10b981',
    primaryHex: 0x10b981,
    accent: '#34d399',
    accentBright: '#6ee7b7',
    secondary: '#fbbf24',
    secondaryHex: 0xfbbf24,
    slabHex: 0x0a3b2e,
    danger: '#fb7185',
    warn: '#fbbf24',
    cardBg: '#061f19',
    cardBgTop: '#0c332a',
    cardBorder: 'rgba(52, 211, 153, 0.44)',
    gridColor: 'rgba(16, 185, 129, 0.36)',
    ctaFrom: '#10b981',
    ctaTo: '#059669'
  },
  crimson: {
    name: 'Crimson Pulse',
    bgOuter: '#100309',
    bgMid: '#2e0819',
    bgCenter: '#661233',
    fogHex: 0x1c0510,
    primary: '#fb7185',
    primaryHex: 0xfb7185,
    accent: '#fda4af',
    accentBright: '#fecdd3',
    secondary: '#f59e0b',
    secondaryHex: 0xf59e0b,
    slabHex: 0x450d23,
    danger: '#f43f5e',
    warn: '#fbbf24',
    cardBg: '#1c0812',
    cardBgTop: '#2e0e1e',
    cardBorder: 'rgba(251, 113, 133, 0.46)',
    gridColor: 'rgba(251, 113, 133, 0.34)',
    ctaFrom: '#f43f5e',
    ctaTo: '#e11d48'
  }
};

/* ==========================================================================
   52 DISTINCT TOPIC ILLUSTRATIONS (Keyword-matched, zero external image needed)
   ========================================================================== */
const ICON_CATALOG = [
  { key: 'shield_lock', label: 'Khiên khóa bảo mật', kw: ['bảo mật', 'khóa', 'riêng tư', 'an toàn', 'mật khẩu', 'lộ dữ liệu', 'rò rỉ', 'bảo vệ'] },
  { key: 'alert_triangle', label: 'Cảnh báo nguy cơ', kw: ['cảnh báo', 'lỗi', 'sai', 'nguy hiểm', 'bẫy', 'rác', 'workslop', 'cảnh giác', 'nhầm'] },
  { key: 'clock_speed', label: 'Đồng hồ tốc độ', kw: ['nhanh', 'tốc độ', 'giờ', 'phút', 'giây', 'thời gian', 'trễ', 'nhanh gọn', 'tiến độ'] },
  { key: 'money_bag', label: 'Quỹ & dòng tiền', kw: ['tiền', 'lương', 'thu nhập', 'ví', 'chi tiêu', 'lãi', 'vốn', 'giá', 'ngân sách', 'tài chính'] },
  { key: 'chart_growth', label: 'Biểu đồ tăng trưởng', kw: ['tăng', 'giảm', 'biểu đồ', 'tăng trưởng', 'hiệu suất', 'tỷ lệ', 'chỉ số', 'doanh thu', 'đo lường'] },
  { key: 'brain_ai', label: 'Trí tuệ & suy luận', kw: ['ai', 'trí tuệ', 'thông minh', 'prompt', 'mô hình', 'suy luận', 'ý tưởng', 'tư duy'] },
  { key: 'link_chain', label: 'Liên kết & kết nối', kw: ['kết nối', 'nối', 'mcp', 'tích hợp', 'luồng', 'đồng bộ', 'hệ thống', 'liên kết'] },
  { key: 'doc_pdf', label: 'Tài liệu & trang báo cáo', kw: ['pdf', 'tài liệu', 'báo cáo', 'trang', 'văn bản', 'hợp đồng', 'hồ sơ', 'sổ'] },
  { key: 'mail_inbox', label: 'Hộp thư & tin nhắn', kw: ['email', 'thư', 'gửi', 'phản hồi', 'tin nhắn', 'sếp', 'khách', 'hộp thư'] },
  { key: 'target_bull', label: 'Tâm đích trọng tâm', kw: ['mục tiêu', 'chốt', 'đích', 'trọng tâm', 'hiệu quả', 'chuẩn', 'tập trung'] },
  { key: 'gear_auto', label: 'Bánh răng tự động', kw: ['tự động', 'quy trình', 'máy móc', 'vận hành', 'công cụ', 'lặp lại', 'chạy'] },
  { key: 'eye_scan', label: 'Mắt quét kiểm tra', kw: ['xem', 'kiểm tra', 'rà', 'soi', 'phát hiện', 'chú ý', 'nhìn', 'đọc'] },
  { key: 'rocket_launch', label: 'Tên lửa bứt phá', kw: ['bứt phá', 'khởi đầu', 'phóng', 'tăng tốc', 'mở rộng', 'launch', 'nhảy vọt'] },
  { key: 'check_badge', label: 'Dấu tích chuẩn xác', kw: ['đúng', 'xác nhận', 'hoàn thành', 'duyệt', 'đạt', 'chuẩn xác', 'thành công'] },
  { key: 'cross_reject', label: 'Dấu gạch loại bỏ', kw: ['sai lầm', 'bỏ', 'xóa', 'dừng', 'tránh', 'từ chối', 'hỏng', 'cấm'] },
  { key: 'vs_duel', label: 'Đối đầu so sánh', kw: ['so sánh', 'đối đầu', 'đấu', 'khác biệt', 'trái ngược', 'chọn', 'cũ', 'mới'] },
  { key: 'puzzle_piece', label: 'Mảnh ghép cấu trúc', kw: ['ghép', 'thành phần', 'mảnh ghép', 'cấu trúc', 'nền tảng', 'bộ khung'] },
  { key: 'magnifying_glass', label: 'Kính lúp phân tích', kw: ['tìm', 'tra cứu', 'phân tích', 'nghiên cứu', 'khám phá', 'đối chiếu'] },
  { key: 'cloud_sync', label: 'Đám mây lưu trữ', kw: ['đám mây', 'lưu trữ', 'drive', 'sheets', 'sao lưu', 'trực tuyến', 'kho'] },
  { key: 'hourglass_wait', label: 'Đồng hồ cát chờ đợi', kw: ['chờ', 'kiên nhẫn', 'tích lũy', 'thời gian chờ', 'kéo dài', 'chậm'] },
  { key: 'megaphone_hook', label: 'Loa thông báo & hook', kw: ['lan tỏa', 'thông báo', 'thu hút', 'kêu gọi', 'chia sẻ', 'công bố'] },
  { key: 'flame_hot', label: 'Ngọn lửa xu hướng', kw: ['nóng', 'xu hướng', 'bùng nổ', 'cao điểm', 'mạnh mẽ', 'gắt'] },
  { key: 'crown_pro', label: 'Vương miện chất lượng', kw: ['chuyên gia', 'đỉnh cao', 'chất lượng', 'uy tín', 'dẫn đầu', 'chuẩn mực'] },
  { key: 'compass_guide', label: 'La bàn định hướng', kw: ['định hướng', 'lộ trình', 'dẫn đường', 'phương pháp', 'hướng đi'] },
  { key: 'filter_funnel', label: 'Phễu sàng lọc', kw: ['lọc', 'chọn lọc', 'tinh gọn', 'cô đọng', 'sàng lọc', 'rút gọn'] },
  { key: 'scale_balance', label: 'Cán cân đánh đổi', kw: ['cân bằng', 'đánh đổi', 'tỷ lệ', 'hài hòa', 'công bằng', 'so đo'] },
  { key: 'database_stack', label: 'Ngăn xếp dữ liệu', kw: ['dữ liệu', 'kho', 'bảng', 'lưu trữ', 'cấu trúc', 'số liệu'] },
  { key: 'bug_glitch', label: 'Bọ lỗi hệ thống', kw: ['bọ', 'glitch', 'nhiễu', 'xung đột', 'trục trặc', 'treo'] },
  { key: 'key_unlock', label: 'Chìa khóa mở lối', kw: ['mở khóa', 'bí quyết', 'chìa khóa', 'truy cập', 'giải mã', 'cách làm'] },
  { key: 'trophy_win', label: 'Cúp thành quả', kw: ['thành quả', 'chiến thắng', 'kết quả', 'phần thưởng', 'về đích'] },
  { key: 'sleep_z', label: 'Mệt mỏi quá tải', kw: ['mệt', 'buồn ngủ', 'kiệt sức', 'quá tải', 'hoa mắt', 'ngủ'] },
  { key: 'phone_metric', label: 'Màn hình chỉ số', kw: ['điện thoại', 'lượt xem', 'tương tác', 'kênh', 'video', 'reels', 'view'] },
  { key: 'code_brackets', label: 'Khối mã & lệnh', kw: ['mã', 'lập trình', 'script', 'json', 'cấu hình', 'api', 'lệnh'] },
  { key: 'layers_stack', label: 'Đa tầng chiều sâu', kw: ['tầng', 'lớp', 'chiều sâu', 'đa lớp', 'phối cảnh', '3d'] },
  { key: 'star_sparkle', label: 'Ngôi sao điểm nhấn', kw: ['nổi bật', 'điểm sáng', 'đặc biệt', 'ấn tượng', 'tỏa sáng', 'wow'] },
  { key: 'wave_audio', label: 'Sóng âm & nhịp đọc', kw: ['âm thanh', 'giọng đọc', 'nhịp', 'sóng', 'tần số', 'nghe', 'thoại'] },
  { key: 'calendar_plan', label: 'Lịch trình & mốc hạn', kw: ['lịch', 'kế hoạch', 'ngày', 'tuần', 'lịch trình', 'hạn', 'tháng'] },
  { key: 'handshake_deal', label: 'Bắt tay tin cậy', kw: ['hợp tác', 'niềm tin', 'cam kết', 'đồng hành', 'khách hàng', 'chân thành'] },
  { key: 'light_bulb', label: 'Bóng đèn ý tưởng', kw: ['ý tưởng', 'sáng kiến', 'giải pháp', 'lóe sáng', 'mẹo', 'gợi ý'] },
  { key: 'vault_safe', label: 'Két an toàn', kw: ['két', 'bảo vệ', 'cất giữ', 'dự phòng', 'an toàn tuyệt đối', 'quỹ'] },
  { key: 'radar_detect', label: 'Radar quét tín hiệu', kw: ['quét', 'theo dõi', 'giám sát', 'nhận diện', 'cảnh giác', 'dò'] },
  { key: 'zig_zag_path', label: 'Đường zic-zac biến động', kw: ['đường vòng', 'zic zac', 'quanh co', 'biến động', 'dao động'] },
  { key: 'pie_slice', label: 'Biểu đồ tròn cơ cấu', kw: ['phần trăm', 'cơ cấu', 'tỷ trọng', 'chia phần', '%', 'giỏ'] },
  { key: 'bookmark_save', label: 'Dấu trang lưu giữ', kw: ['lưu', 'đánh dấu', 'giữ lại', 'sổ tay', 'ghi nhớ', 'nhắc'] },
  { key: 'repeat_loop', label: 'Vòng lặp thao tác', kw: ['lặp lại', 'vòng lặp', 'xoay vòng', 'tái sử dụng', 'liên tục'] },
  { key: 'hammer_build', label: 'Dựng xây & chế tác', kw: ['xây dựng', 'tạo', 'dựng', 'làm ra', 'chế tác', 'thiết lập'] },
  { key: 'broom_clean', label: 'Chổi dọn gọn gàng', kw: ['dọn dẹp', 'làm sạch', 'loại bỏ', 'gọn gàng', 'sạch', 'loại'] },
  { key: 'anchor_base', label: 'Mỏ neo cốt lõi', kw: ['cốt lõi', 'gốc', 'trụ cột', 'vững chắc', 'mỏ neo', 'bản chất'] },
  { key: 'prism_3d', label: 'Lăng kính đa chiều', kw: ['lăng kính', 'khối', 'không gian', 'đa chiều', 'góc nhìn'] },
  { key: 'timer_alarm', label: 'Đồng hồ đếm ngược', kw: ['nhắc nhở', 'báo thức', 'mốc giờ', 'khẩn cấp', 'đếm ngược'] },
  { key: 'map_pin', label: 'Điểm ghim tọa độ', kw: ['vị trí', 'điểm chạm', 'bối cảnh', 'khu vực', 'điểm'] },
  { key: 'diamond_value', label: 'Kim cương giá trị cao', kw: ['giá trị', 'tinh hoa', 'cao cấp', 'cốt yếu', 'xứng đáng'] }
];

function detectIconByKeywords(textPool, fallbackIndex = 0) {
  const txt = String(textPool || '').toLowerCase();
  let bestKey = '';
  let bestScore = 0;
  for (const entry of ICON_CATALOG) {
    let score = 0;
    for (const kw of entry.kw) {
      if (!kw) continue;
      if (txt.includes(kw)) {
        score += kw.length >= 4 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestKey = entry.key;
    }
  }
  if (bestKey) return bestKey;
  const idx = Math.abs(Number(fallbackIndex) || 0) % ICON_CATALOG.length;
  return ICON_CATALOG[idx].key;
}

// High-craft vector drawer for all 52 icons on a centered (cx, cy) box of size S
function drawTopicIllustration(g, iconKey, cx, cy, size, th, elapsedSec) {
  const s = size * 0.42;
  const p = 1 + Math.sin(elapsedSec * 3.2) * 0.05;
  const c1 = th.primary;
  const c2 = th.accentBright;
  const c3 = th.secondary;
  const bad = th.danger;
  const warn = th.warn;

  g.save();
  g.translate(cx, cy);
  g.lineCap = 'round';
  g.lineJoin = 'round';

  // Soft ambient halo behind icon
  const halo = g.createRadialGradient(0, 0, s * 0.08, 0, 0, s * 1.15);
  halo.addColorStop(0, c1 + '33');
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = halo;
  g.beginPath(); g.arc(0, 0, s * 1.15, 0, Math.PI * 2); g.fill();

  g.scale(p, p);
  const w = Math.max(4, s * 0.085);

  switch (iconKey) {
    case 'shield_lock': {
      g.fillStyle = c1 + '24'; g.strokeStyle = c2; g.lineWidth = w;
      g.beginPath();
      g.moveTo(0, -s * 0.85); g.lineTo(s * 0.72, -s * 0.52);
      g.quadraticCurveTo(s * 0.68, s * 0.48, 0, s * 0.9);
      g.quadraticCurveTo(-s * 0.68, s * 0.48, -s * 0.72, -s * 0.52);
      g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#ffffff';
      drawRoundRect(g, -s * 0.28, -s * 0.08, s * 0.56, s * 0.46, s * 0.08); g.fill();
      g.strokeStyle = '#ffffff';
      g.beginPath(); g.arc(0, -s * 0.1, s * 0.18, Math.PI, 0); g.stroke();
      break;
    }
    case 'alert_triangle': {
      g.fillStyle = bad + '26'; g.strokeStyle = bad; g.lineWidth = w;
      g.beginPath();
      g.moveTo(0, -s * 0.85); g.lineTo(s * 0.88, s * 0.72); g.lineTo(-s * 0.88, s * 0.72);
      g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#ffffff';
      drawRoundRect(g, -w * 0.6, -s * 0.36, w * 1.2, s * 0.56, w * 0.5); g.fill();
      g.beginPath(); g.arc(0, s * 0.44, w * 0.75, 0, Math.PI * 2); g.fill();
      break;
    }
    case 'clock_speed': {
      g.strokeStyle = c2; g.lineWidth = w; g.fillStyle = c1 + '1E';
      g.beginPath(); g.arc(0, s * 0.05, s * 0.76, 0, Math.PI * 2); g.fill(); g.stroke();
      drawRoundRect(g, -s * 0.22, -s * 0.96, s * 0.44, s * 0.16, 6); g.fillStyle = c1; g.fill();
      const ang = elapsedSec * 3.5;
      g.strokeStyle = '#ffffff';
      g.beginPath(); g.moveTo(0, s * 0.05); g.lineTo(Math.cos(ang) * s * 0.48, s * 0.05 + Math.sin(ang) * s * 0.48); g.stroke();
      g.strokeStyle = warn;
      g.beginPath(); g.moveTo(0, s * 0.05); g.lineTo(0, -s * 0.35); g.stroke();
      break;
    }
    case 'money_bag': {
      g.fillStyle = warn + '2A'; g.strokeStyle = warn; g.lineWidth = w;
      g.beginPath();
      g.moveTo(-s * 0.25, -s * 0.55); g.lineTo(s * 0.25, -s * 0.55); g.lineTo(s * 0.42, -s * 0.82); g.lineTo(-s * 0.42, -s * 0.82);
      g.closePath(); g.fill(); g.stroke();
      g.beginPath();
      g.bezierCurveTo(s * 0.75, -s * 0.35, s * 0.88, s * 0.85, 0, s * 0.85);
      g.bezierCurveTo(-s * 0.88, s * 0.85, -s * 0.75, -s * 0.35, -s * 0.25, -s * 0.55);
      g.fill(); g.stroke();
      g.font = `900 ${Math.round(s * 0.72)}px "Be Vietnam Pro", sans-serif`;
      g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('$', 0, s * 0.22);
      break;
    }
    case 'chart_growth': {
      g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = w * 0.65;
      g.beginPath(); g.moveTo(-s * 0.75, -s * 0.7); g.lineTo(-s * 0.75, s * 0.75); g.lineTo(s * 0.8, s * 0.75); g.stroke();
      const bars = [0.35, 0.58, 0.88];
      bars.forEach((h, i) => {
        const bx = -s * 0.52 + i * s * 0.46;
        const bh = s * 1.15 * h;
        g.fillStyle = i === 2 ? c1 : c3 + 'AA';
        drawRoundRect(g, bx, s * 0.72 - bh, s * 0.3, bh, 8); g.fill();
      });
      g.strokeStyle = '#ffffff'; g.lineWidth = w * 0.85;
      g.beginPath(); g.moveTo(-s * 0.55, s * 0.25); g.lineTo(-s * 0.05, -s * 0.15); g.lineTo(s * 0.65, -s * 0.65); g.stroke();
      break;
    }
    case 'brain_ai': {
      g.strokeStyle = c2; g.lineWidth = w; g.fillStyle = c1 + '24';
      g.beginPath(); g.arc(0, 0, s * 0.68, 0, Math.PI * 2); g.fill(); g.stroke();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI * 2 * i) / 6 + elapsedSec * 0.6;
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(Math.cos(a) * s * 0.36, Math.sin(a) * s * 0.36, s * 0.1, 0, Math.PI * 2); g.fill();
        g.strokeStyle = c1; g.lineWidth = w * 0.5;
        g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * s * 0.36, Math.sin(a) * s * 0.36); g.stroke();
      }
      break;
    }
    case 'link_chain': {
      g.strokeStyle = c2; g.lineWidth = w * 1.05;
      g.save(); g.rotate(-0.55);
      drawRoundRect(g, -s * 0.75, -s * 0.26, s * 0.85, s * 0.52, s * 0.26); g.stroke();
      drawRoundRect(g, -s * 0.08, -s * 0.26, s * 0.85, s * 0.52, s * 0.26); g.stroke();
      g.restore();
      break;
    }
    case 'doc_pdf': {
      g.fillStyle = '#ffffff'; g.strokeStyle = c1; g.lineWidth = w * 0.75;
      drawRoundRect(g, -s * 0.55, -s * 0.76, s * 1.1, s * 1.52, 14); g.fill(); g.stroke();
      g.fillStyle = c1;
      [-0.32, -0.05, 0.22, 0.48].forEach((yy, idx) => {
        drawRoundRect(g, -s * 0.34, s * yy, s * (idx === 3 ? 0.42 : 0.68), s * 0.11, 5); g.fill();
      });
      break;
    }
    case 'mail_inbox': {
      g.fillStyle = c1 + '28'; g.strokeStyle = '#ffffff'; g.lineWidth = w * 0.85;
      drawRoundRect(g, -s * 0.78, -s * 0.52, s * 1.56, s * 1.04, 16); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(-s * 0.74, -s * 0.46); g.lineTo(0, s * 0.08); g.lineTo(s * 0.74, -s * 0.46); g.stroke();
      break;
    }
    case 'target_bull': {
      [0.82, 0.52, 0.24].forEach((rad, i) => {
        g.strokeStyle = i === 1 ? '#ffffff' : c1; g.lineWidth = w * 0.75;
        g.beginPath(); g.arc(0, 0, s * rad, 0, Math.PI * 2); g.stroke();
      });
      g.fillStyle = warn; g.beginPath(); g.arc(0, 0, s * 0.14, 0, Math.PI * 2); g.fill();
      break;
    }
    case 'gear_auto': {
      g.save(); g.rotate(elapsedSec * 1.2);
      g.strokeStyle = c2; g.lineWidth = w * 0.9; g.fillStyle = c1 + '28';
      g.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = (Math.PI * 2 * i) / 16;
        const rad = i % 2 === 0 ? s * 0.82 : s * 0.62;
        if (i === 0) g.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else g.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.arc(0, 0, s * 0.28, 0, Math.PI * 2); g.fillStyle = '#07142c'; g.fill(); g.stroke();
      g.restore();
      break;
    }
    case 'eye_scan': {
      g.strokeStyle = '#ffffff'; g.lineWidth = w * 0.85; g.fillStyle = c1 + '26';
      g.beginPath();
      g.moveTo(-s * 0.85, 0);
      g.quadraticCurveTo(0, -s * 0.65, s * 0.85, 0);
      g.quadraticCurveTo(0, s * 0.65, -s * 0.85, 0);
      g.closePath(); g.fill(); g.stroke();
      g.fillStyle = c1; g.beginPath(); g.arc(0, 0, s * 0.28, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(s * 0.08, -s * 0.08, s * 0.09, 0, Math.PI * 2); g.fill();
      break;
    }
    case 'rocket_launch': {
      g.save(); g.rotate(-0.65);
      g.fillStyle = '#ffffff'; g.strokeStyle = c1; g.lineWidth = w * 0.7;
      g.beginPath();
      g.moveTo(0, -s * 0.88);
      g.quadraticCurveTo(s * 0.45, -s * 0.2, s * 0.35, s * 0.45);
      g.lineTo(-s * 0.35, s * 0.45);
      g.quadraticCurveTo(-s * 0.45, -s * 0.2, 0, -s * 0.88);
      g.closePath(); g.fill(); g.stroke();
      g.fillStyle = bad;
      g.beginPath(); g.moveTo(-s * 0.22, s * 0.48); g.lineTo(0, s * 0.92); g.lineTo(s * 0.22, s * 0.48); g.closePath(); g.fill();
      g.restore();
      break;
    }
    case 'check_badge': {
      g.fillStyle = c1 + '28'; g.strokeStyle = c1; g.lineWidth = w * 0.85;
      g.beginPath(); g.arc(0, 0, s * 0.76, 0, Math.PI * 2); g.fill(); g.stroke();
      g.strokeStyle = '#ffffff'; g.lineWidth = w * 1.1;
      g.beginPath(); g.moveTo(-s * 0.36, s * 0.02); g.lineTo(-s * 0.08, s * 0.32); g.lineTo(s * 0.42, -s * 0.28); g.stroke();
      break;
    }
    case 'cross_reject': {
      g.fillStyle = bad + '24'; g.strokeStyle = bad; g.lineWidth = w * 0.85;
      g.beginPath(); g.arc(0, 0, s * 0.76, 0, Math.PI * 2); g.fill(); g.stroke();
      g.strokeStyle = '#ffffff'; g.lineWidth = w * 1.05;
      g.beginPath();
      g.moveTo(-s * 0.32, -s * 0.32); g.lineTo(s * 0.32, s * 0.32);
      g.moveTo(s * 0.32, -s * 0.32); g.lineTo(-s * 0.32, s * 0.32);
      g.stroke();
      break;
    }
    case 'vs_duel': {
      g.fillStyle = bad + '55'; drawRoundRect(g, -s * 0.82, -s * 0.55, s * 0.74, s * 1.1, 14); g.fill();
      g.fillStyle = c1 + '66'; drawRoundRect(g, s * 0.08, -s * 0.55, s * 0.74, s * 1.1, 14); g.fill();
      g.font = `900 ${Math.round(s * 0.48)}px "Be Vietnam Pro", sans-serif`;
      g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('VS', 0, 2);
      break;
    }
    case 'puzzle_piece': {
      g.fillStyle = c1 + '38'; g.strokeStyle = c2; g.lineWidth = w * 0.8;
      drawRoundRect(g, -s * 0.62, -s * 0.62, s * 1.24, s * 1.24, 18); g.fill(); g.stroke();
      g.fillStyle = warn; g.beginPath(); g.arc(s * 0.62, 0, s * 0.2, 0, Math.PI * 2); g.fill();
      g.fillStyle = c3; g.beginPath(); g.arc(0, -s * 0.62, s * 0.2, 0, Math.PI * 2); g.fill();
      break;
    }
    case 'magnifying_glass': {
      g.strokeStyle = '#ffffff'; g.lineWidth = w * 0.95; g.fillStyle = c1 + '22';
      g.beginPath(); g.arc(-s * 0.14, -s * 0.14, s * 0.52, 0, Math.PI * 2); g.fill(); g.stroke();
      g.strokeStyle = c1; g.lineWidth = w * 1.25;
      g.beginPath(); g.moveTo(s * 0.24, s * 0.24); g.lineTo(s * 0.78, s * 0.78); g.stroke();
      break;
    }
    case 'cloud_sync': {
      g.fillStyle = c1 + '34'; g.strokeStyle = '#ffffff'; g.lineWidth = w * 0.8;
      g.beginPath();
      g.arc(-s * 0.36, s * 0.12, s * 0.36, Math.PI * 0.5, Math.PI * 1.5);
      g.arc(0, -s * 0.22, s * 0.44, Math.PI, 0);
      g.arc(s * 0.42, s * 0.12, s * 0.34, Math.PI * 1.5, Math.PI * 0.5);
      g.closePath(); g.fill(); g.stroke();
      break;
    }
    case 'hourglass_wait': {
      g.strokeStyle = warn; g.lineWidth = w * 0.85; g.fillStyle = warn + '24';
      g.beginPath();
      g.moveTo(-s * 0.55, -s * 0.72); g.lineTo(s * 0.55, -s * 0.72); g.lineTo(0, 0); g.lineTo(s * 0.55, s * 0.72); g.lineTo(-s * 0.55, s * 0.72); g.lineTo(0, 0);
      g.closePath(); g.fill(); g.stroke();
      break;
    }
    case 'megaphone_hook': {
      g.fillStyle = c1 + '35'; g.strokeStyle = '#ffffff'; g.lineWidth = w * 0.8;
      g.beginPath();
      g.moveTo(-s * 0.65, -s * 0.22); g.lineTo(s * 0.55, -s * 0.68); g.lineTo(s * 0.55, s * 0.68); g.lineTo(-s * 0.65, s * 0.22);
      g.closePath(); g.fill(); g.stroke();
      drawRoundRect(g, -s * 0.48, s * 0.18, s * 0.26, s * 0.54, 8); g.fillStyle = warn; g.fill();
      break;
    }
    case 'flame_hot': {
      g.fillStyle = bad + '55'; g.strokeStyle = warn; g.lineWidth = w * 0.8;
      g.beginPath();
      g.moveTo(0, -s * 0.88);
      g.bezierCurveTo(s * 0.75, -s * 0.2, s * 0.68, s * 0.82, 0, s * 0.82);
      g.bezierCurveTo(-s * 0.68, s * 0.82, -s * 0.75, -s * 0.2, 0, -s * 0.88);
      g.fill(); g.stroke();
      break;
    }
    case 'crown_pro': {
      g.fillStyle = warn + '44'; g.strokeStyle = warn; g.lineWidth = w * 0.85;
      g.beginPath();
      g.moveTo(-s * 0.75, s * 0.52); g.lineTo(-s * 0.82, -s * 0.42); g.lineTo(-s * 0.32, s * 0.02);
      g.lineTo(0, -s * 0.62); g.lineTo(s * 0.32, s * 0.02); g.lineTo(s * 0.82, -s * 0.42); g.lineTo(s * 0.75, s * 0.52);
      g.closePath(); g.fill(); g.stroke();
      break;
    }
    case 'compass_guide': {
      g.strokeStyle = c2; g.lineWidth = w * 0.8; g.fillStyle = c1 + '1E';
      g.beginPath(); g.arc(0, 0, s * 0.76, 0, Math.PI * 2); g.fill(); g.stroke();
      g.save(); g.rotate(Math.sin(elapsedSec * 1.6) * 0.5);
      g.fillStyle = bad; g.beginPath(); g.moveTo(0, -s * 0.52); g.lineTo(s * 0.2, 0); g.lineTo(-s * 0.2, 0); g.closePath(); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(0, s * 0.52); g.lineTo(s * 0.2, 0); g.lineTo(-s * 0.2, 0); g.closePath(); g.fill();
      g.restore();
      break;
    }
    case 'filter_funnel': {
      g.fillStyle = c1 + '30'; g.strokeStyle = c2; g.lineWidth = w * 0.8;
      g.beginPath();
      g.moveTo(-s * 0.78, -s * 0.68); g.lineTo(s * 0.78, -s * 0.68);
      g.lineTo(s * 0.22, s * 0.05); g.lineTo(s * 0.22, s * 0.75); g.lineTo(-s * 0.22, s * 0.75); g.lineTo(-s * 0.22, s * 0.05);
      g.closePath(); g.fill(); g.stroke();
      break;
    }
    case 'scale_balance': {
      g.strokeStyle = '#ffffff'; g.lineWidth = w * 0.8;
      g.beginPath(); g.moveTo(0, -s * 0.65); g.lineTo(0, s * 0.75); g.moveTo(-s * 0.45, s * 0.75); g.lineTo(s * 0.45, s * 0.75); g.stroke();
      g.save(); g.translate(0, -s * 0.35); g.rotate(Math.sin(elapsedSec * 2) * 0.18);
      g.beginPath(); g.moveTo(-s * 0.72, 0); g.lineTo(s * 0.72, 0); g.stroke();
      g.fillStyle = c1; g.beginPath(); g.arc(-s * 0.72, s * 0.22, s * 0.22, 0, Math.PI); g.fill();
      g.fillStyle = warn; g.beginPath(); g.arc(s * 0.72, s * 0.22, s * 0.22, 0, Math.PI); g.fill();
      g.restore();
      break;
    }
    case 'database_stack': {
      [-0.42, 0, 0.42].forEach((yy, i) => {
        g.fillStyle = i === 2 ? c1 + '66' : th.cardBgTop;
        g.strokeStyle = c2; g.lineWidth = w * 0.7;
        g.beginPath(); g.ellipse(0, s * yy, s * 0.72, s * 0.26, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      });
      break;
    }
    case 'bug_glitch': {
      g.fillStyle = bad + '40'; g.strokeStyle = bad; g.lineWidth = w * 0.8;
      g.beginPath(); g.ellipse(0, s * 0.08, s * 0.45, s * 0.62, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      g.beginPath(); g.arc(0, -s * 0.56, s * 0.28, 0, Math.PI * 2); g.fill(); g.stroke();
      g.strokeStyle = '#ffffff';
      [-0.35, 0.08, 0.48].forEach(ly => {
        g.beginPath(); g.moveTo(-s * 0.8, s * ly); g.lineTo(s * 0.8, s * ly); g.stroke();
      });
      break;
    }
    case 'key_unlock': {
      g.strokeStyle = warn; g.fillStyle = warn + '2E'; g.lineWidth = w * 0.85;
      g.beginPath(); g.arc(-s * 0.35, -s * 0.15, s * 0.42, 0, Math.PI * 2); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(s * 0.06, -s * 0.05); g.lineTo(s * 0.82, s * 0.22); g.lineTo(s * 0.82, s * 0.52);
      g.moveTo(s * 0.52, s * 0.12); g.lineTo(s * 0.52, s * 0.46); g.stroke();
      break;
    }
    case 'trophy_win': {
      g.fillStyle = warn + '44'; g.strokeStyle = warn; g.lineWidth = w * 0.8;
      drawRoundRect(g, -s * 0.52, -s * 0.68, s * 1.04, s * 0.88, 22); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(0, s * 0.2); g.lineTo(0, s * 0.65); g.moveTo(-s * 0.45, s * 0.65); g.lineTo(s * 0.45, s * 0.65); g.stroke();
      break;
    }
    case 'sleep_z': {
      g.strokeStyle = '#e2e8f0'; g.lineWidth = w * 0.85;
      g.beginPath(); g.moveTo(-s * 0.65, -s * 0.12); g.lineTo(-s * 0.15, -s * 0.12);
      g.moveTo(s * 0.15, -s * 0.12); g.lineTo(s * 0.65, -s * 0.12);
      g.moveTo(-s * 0.35, s * 0.35); g.lineTo(s * 0.35, s * 0.35); g.stroke();
      g.font = `900 ${Math.round(s * 0.42)}px "JetBrains Mono", monospace`;
      g.fillStyle = c1; g.fillText('Zzz', s * 0.35, -s * 0.48 + Math.sin(elapsedSec * 3) * 6);
      break;
    }
    case 'phone_metric': {
      g.fillStyle = th.cardBgTop; g.strokeStyle = c1; g.lineWidth = w * 0.8;
      drawRoundRect(g, -s * 0.52, -s * 0.82, s * 1.04, s * 1.64, 24); g.fill(); g.stroke();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.moveTo(-s * 0.16, -s * 0.25); g.lineTo(s * 0.24, 0); g.lineTo(-s * 0.16, s * 0.25); g.closePath(); g.fill();
      break;
    }
    case 'code_brackets': {
      g.strokeStyle = c1; g.lineWidth = w * 0.95;
      g.beginPath();
      g.moveTo(-s * 0.35, -s * 0.55); g.lineTo(-s * 0.78, 0); g.lineTo(-s * 0.35, s * 0.55);
      g.moveTo(s * 0.35, -s * 0.55); g.lineTo(s * 0.78, 0); g.lineTo(s * 0.35, s * 0.55);
      g.stroke();
      g.strokeStyle = warn;
      g.beginPath(); g.moveTo(s * 0.14, -s * 0.48); g.lineTo(-s * 0.14, s * 0.48); g.stroke();
      break;
    }
    case 'layers_stack': {
      [-0.36, 0, 0.36].forEach((yy, i) => {
        g.fillStyle = i === 0 ? c1 + '55' : (i === 1 ? c3 + '44' : '#ffffff28');
        g.strokeStyle = '#ffffff'; g.lineWidth = w * 0.65;
        g.beginPath();
        g.moveTo(0, s * (yy - 0.35)); g.lineTo(s * 0.78, s * yy); g.lineTo(0, s * (yy + 0.35)); g.lineTo(-s * 0.78, s * yy);
        g.closePath(); g.fill(); g.stroke();
      });
      break;
    }
    case 'star_sparkle': {
      g.fillStyle = warn; g.strokeStyle = '#ffffff'; g.lineWidth = w * 0.65;
      g.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (Math.PI * i) / 5 - Math.PI / 2;
        const rad = i % 2 === 0 ? s * 0.85 : s * 0.36;
        if (i === 0) g.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else g.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      g.closePath(); g.fill(); g.stroke();
      break;
    }
    case 'wave_audio': {
      [0.35, 0.68, 1.0, 0.74, 0.42].forEach((amp, i) => {
        const bx = -s * 0.68 + i * s * 0.34;
        const bh = s * 1.2 * amp * (0.75 + 0.25 * Math.sin(elapsedSec * 6 + i));
        g.fillStyle = i === 2 ? c1 : '#ffffff';
        drawRoundRect(g, bx - s * 0.09, -bh / 2, s * 0.18, bh, 8); g.fill();
      });
      break;
    }
    case 'calendar_plan': {
      g.fillStyle = '#ffffff'; g.strokeStyle = c1; g.lineWidth = w * 0.75;
      drawRoundRect(g, -s * 0.68, -s * 0.56, s * 1.36, s * 1.24, 16); g.fill(); g.stroke();
      g.fillStyle = bad;
      drawRoundRect(g, -s * 0.68, -s * 0.56, s * 1.36, s * 0.36, 14); g.fill();
      g.fillStyle = c1;
      drawRoundRect(g, -s * 0.22, s * 0.08, s * 0.44, s * 0.34, 8); g.fill();
      break;
    }
    case 'handshake_deal': {
      g.strokeStyle = '#ffffff'; g.lineWidth = w * 0.85; g.fillStyle = c1 + '35';
      drawRoundRect(g, -s * 0.75, -s * 0.28, s * 1.5, s * 0.56, 24); g.fill(); g.stroke();
      g.fillStyle = warn; g.beginPath(); g.arc(0, 0, s * 0.18, 0, Math.PI * 2); g.fill();
      break;
    }
    case 'light_bulb': {
      g.fillStyle = warn + '44'; g.strokeStyle = warn; g.lineWidth = w * 0.85;
      g.beginPath(); g.arc(0, -s * 0.18, s * 0.54, 0, Math.PI * 2); g.fill(); g.stroke();
      drawRoundRect(g, -s * 0.24, s * 0.34, s * 0.48, s * 0.42, 8); g.fillStyle = '#e2e8f0'; g.fill();
      break;
    }
    case 'vault_safe': {
      g.fillStyle = th.cardBgTop; g.strokeStyle = c2; g.lineWidth = w * 0.85;
      drawRoundRect(g, -s * 0.72, -s * 0.68, s * 1.44, s * 1.36, 20); g.fill(); g.stroke();
      g.beginPath(); g.arc(0, 0, s * 0.36, 0, Math.PI * 2); g.strokeStyle = c1; g.stroke();
      break;
    }
    case 'radar_detect': {
      [0.82, 0.52, 0.22].forEach(r => {
        g.strokeStyle = c1 + '88'; g.lineWidth = w * 0.55;
        g.beginPath(); g.arc(0, 0, s * r, 0, Math.PI * 2); g.stroke();
      });
      g.save(); g.rotate(elapsedSec * 2.2);
      g.strokeStyle = '#ffffff'; g.lineWidth = w * 0.75;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(s * 0.8, 0); g.stroke();
      g.restore();
      break;
    }
    case 'zig_zag_path': {
      g.strokeStyle = c1; g.lineWidth = w * 1.05;
      g.beginPath();
      g.moveTo(-s * 0.75, s * 0.45); g.lineTo(-s * 0.25, -s * 0.42);
      g.lineTo(s * 0.25, s * 0.42); g.lineTo(s * 0.75, -s * 0.45);
      g.stroke();
      break;
    }
    case 'pie_slice': {
      g.fillStyle = c1; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, s * 0.74, -Math.PI * 0.5, Math.PI * 0.35); g.closePath(); g.fill();
      g.fillStyle = warn; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, s * 0.74, Math.PI * 0.35, Math.PI * 1.1); g.closePath(); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, s * 0.74, Math.PI * 1.1, Math.PI * 1.5); g.closePath(); g.fill();
      break;
    }
    case 'bookmark_save': {
      g.fillStyle = c1; g.strokeStyle = '#ffffff'; g.lineWidth = w * 0.75;
      g.beginPath();
      g.moveTo(-s * 0.52, -s * 0.78); g.lineTo(s * 0.52, -s * 0.78);
      g.lineTo(s * 0.52, s * 0.82); g.lineTo(0, s * 0.42); g.lineTo(-s * 0.52, s * 0.82);
      g.closePath(); g.fill(); g.stroke();
      break;
    }
    case 'repeat_loop': {
      g.strokeStyle = c1; g.lineWidth = w * 0.85;
      g.beginPath(); g.arc(0, 0, s * 0.62, 0.2, Math.PI * 1.75); g.stroke();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.moveTo(s * 0.52, -s * 0.35); g.lineTo(s * 0.82, -s * 0.05); g.lineTo(s * 0.35, -s * 0.02); g.closePath(); g.fill();
      break;
    }
    case 'hammer_build': {
      g.save(); g.rotate(-0.45);
      drawRoundRect(g, -s * 0.65, -s * 0.68, s * 1.3, s * 0.42, 10); g.fillStyle = warn; g.fill();
      drawRoundRect(g, -s * 0.14, -s * 0.26, s * 0.28, s * 1.12, 8); g.fillStyle = '#ffffff'; g.fill();
      g.restore();
      break;
    }
    case 'broom_clean': {
      g.strokeStyle = warn; g.lineWidth = w * 0.85;
      g.beginPath(); g.moveTo(-s * 0.55, -s * 0.72); g.lineTo(s * 0.15, s * 0.12); g.stroke();
      g.fillStyle = c1 + '66'; g.strokeStyle = '#ffffff';
      g.beginPath(); g.moveTo(-s * 0.12, s * 0.05); g.lineTo(s * 0.45, s * 0.18); g.lineTo(s * 0.65, s * 0.78); g.lineTo(-s * 0.45, s * 0.68); g.closePath(); g.fill(); g.stroke();
      break;
    }
    case 'anchor_base': {
      g.strokeStyle = '#ffffff'; g.lineWidth = w * 0.85;
      g.beginPath(); g.arc(0, -s * 0.52, s * 0.2, 0, Math.PI * 2); g.moveTo(0, -s * 0.32); g.lineTo(0, s * 0.75); g.moveTo(-s * 0.42, -s * 0.15); g.lineTo(s * 0.42, -s * 0.15); g.stroke();
      g.strokeStyle = c1; g.beginPath(); g.arc(0, s * 0.18, s * 0.58, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
      break;
    }
    case 'prism_3d': {
      g.fillStyle = c1 + '38'; g.strokeStyle = '#ffffff'; g.lineWidth = w * 0.8;
      g.beginPath(); g.moveTo(0, -s * 0.82); g.lineTo(s * 0.78, s * 0.62); g.lineTo(-s * 0.78, s * 0.62); g.closePath(); g.fill(); g.stroke();
      g.strokeStyle = warn; g.beginPath(); g.moveTo(0, -s * 0.82); g.lineTo(0, s * 0.62); g.stroke();
      break;
    }
    case 'timer_alarm': {
      g.strokeStyle = bad; g.lineWidth = w * 0.85; g.fillStyle = bad + '26';
      g.beginPath(); g.arc(0, s * 0.08, s * 0.68, 0, Math.PI * 2); g.fill(); g.stroke();
      g.strokeStyle = '#ffffff'; g.beginPath(); g.moveTo(0, s * 0.08); g.lineTo(0, -s * 0.28); g.lineTo(s * 0.28, s * 0.08); g.stroke();
      break;
    }
    case 'map_pin': {
      g.fillStyle = bad; g.strokeStyle = '#ffffff'; g.lineWidth = w * 0.75;
      g.beginPath(); g.arc(0, -s * 0.22, s * 0.52, Math.PI * 0.85, Math.PI * 2.15); g.lineTo(0, s * 0.88); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, -s * 0.22, s * 0.2, 0, Math.PI * 2); g.fill();
      break;
    }
    case 'diamond_value':
    default: {
      g.fillStyle = c1 + '44'; g.strokeStyle = c2; g.lineWidth = w * 0.85;
      g.beginPath();
      g.moveTo(-s * 0.45, -s * 0.65); g.lineTo(s * 0.45, -s * 0.65); g.lineTo(s * 0.82, -s * 0.15);
      g.lineTo(0, s * 0.86); g.lineTo(-s * 0.82, -s * 0.15);
      g.closePath(); g.fill(); g.stroke();
      break;
    }
  }

  g.restore();
}

/* ==========================================================================
   PRESETS — Diverse Topics & Varied Presentation Rhythms (No Fixed Mold)
   10 layouts: editorial_card | split_clash | tag_cloud | mood_focus |
               browser_frame | bar_3d | node_3d | spotlight_stat |
               ribbon_list | wow_cta
   ========================================================================== */
const PRESETS = {
  workslop_ai: [
    {
      badge: 'CẢNH BÁO',
      title: 'Dùng AI cho nhanh… lại thêm việc?',
      accent: 'thêm việc?',
      layout: 'editorial_card',
      icon: 'alert_triangle',
      windowTitle: 'Khảo sát Zapier 12/2026',
      prompt: 'Giao AI làm hết để đỡ tốn thời gian ngồi gõ...',
      subTitle: 'Thực tế văn phòng',
      subNote: '48% mất 3+ giờ/tuần sửa lỗi',
      stamp: 'RÁC AI ĐẸP MÃ',
      keywords: ['48% DÂN VP', 'MẤT 3+ GIỜ'],
      voice: 'Dùng AI cho nhanh, mà gần nửa mất ba tiếng sửa mỗi tuần!'
    },
    {
      badge: 'STANFORD & BETTERUP',
      title: 'Bẫy rác AI đẹp mã',
      accent: 'rác AI',
      layout: 'mood_focus',
      icon: 'bug_glitch',
      stat: '40%',
      keywords: ['WORKSLOP', 'ĐẸP MÀ RỖNG'],
      voice: 'Stanford gọi đây là rác AI: nhìn bóng bẩy nhưng rỗng ruột.'
    },
    {
      badge: 'ZAPIER 2026',
      title: '68% đã gặp sự cố vì AI',
      accent: '68%',
      layout: 'tag_cloud',
      icon: 'shield_lock',
      prompt: 'Đưa nguyên bản nháp AI chưa kiểm tra vào công việc:',
      tags: ['[20% lộ dữ liệu]', '[19% khách chê]', '[19% sai số]', '[17% trễ hạn]'],
      keywords: ['68% SỰ CỐ', 'SAI & LỘ FILE'],
      voice: 'Bốn lỗi hay gặp nhất: lộ dữ liệu, sai số, trễ hạn, khách chê.'
    },
    {
      badge: 'ĐỐI CHIẾU',
      title: 'Viết hết vs Chỉ sửa nháp',
      accent: 'Chỉ sửa nháp',
      layout: 'split_clash',
      icon: 'mail_inbox',
      leftTitle: 'Giao AI viết 100%',
      leftNote: 'Khô khan, sếp & khách mất niềm tin',
      rightTitle: 'AI chỉ sửa nháp',
      rightNote: 'Giữ ý thật, tự nhiên & thuyết phục',
      tags: ['[đúng ý bạn]', '[có chiều sâu]', '[tin cậy]'],
      keywords: ['MẤT NIỀM TIN', 'GIỮ CHẤT THẬT'],
      voice: 'Để AI viết hết nghe rất giả, tự chốt ý mới giữ chất riêng.'
    },
    {
      badge: 'CARDON & COMAN 2025',
      title: 'Độ chân thành tụt gấp đôi',
      accent: 'tụt gấp đôi',
      layout: 'bar_3d',
      icon: 'chart_growth',
      stat: 'X2 TIN CẬY',
      items: ['AI viết hết: 40%', 'Tự viết, AI sửa: 83%'],
      keywords: ['TỤT CÒN 40%', 'TỰ VIẾT: 83%'],
      voice: 'Lộ mùi AI chỉ còn 40% tin tưởng, tự biên tập đạt 83%.'
    },
    {
      badge: 'CÁCH THOÁT BẪY',
      title: '3 bước dọn sạch rác AI',
      accent: 'rác AI',
      layout: 'node_3d',
      icon: 'broom_clean',
      items: ['1. Đưa dữ liệu gốc', '2. Cấm bịa, đòi nguồn', '3. Rà lại trước khi gửi'],
      keywords: ['DỮ LIỆU GỐC', 'NGƯỜI CHỐT Ý'],
      voice: 'Đưa dữ liệu thật, bắt AI trích nguồn và rà trước khi gửi.'
    },
    {
      badge: 'ĐIỂM MÙ',
      title: 'Mỗi tầng là một lớp lọc',
      accent: 'lớp lọc',
      layout: 'ribbon_list',
      icon: 'layers_stack',
      items: ['Khóa file nhạy cảm', 'Soi lại số liệu & tên riêng', 'Giữ giọng văn người thật'],
      keywords: ['LỌC 3 LỚP', 'CHẮC TAY'],
      voice: 'Tách rõ từng lớp kiểm tra để không lọt lỗi ra ngoài.'
    },
    {
      badge: 'QUY TẮC VÀNG',
      title: 'AI làm nháp, bạn chốt ý!',
      accent: 'bạn chốt ý!',
      layout: 'wow_cta',
      icon: 'diamond_value',
      stat: '37%',
      offerLabel: 'Workday 2026: bay mất',
      offerBig: '37% GIỜ',
      offerSub: 'VÌ KHÔNG KIỂM TRA',
      cta: 'Lưu nhắc mình mỗi ngày →',
      ribbon: 'Dùng thông minh!',
      keywords: ['LƯU NGAY', 'CHỐT Ý CUỐI'],
      voice: 'Đừng mất 37% giờ đi sửa lại. Lưu ngay quy tắc này nhé!'
    }
  ],
  finance_rule: [
    {
      badge: 'THỰC TẾ',
      title: 'Lương về là hết sạch?!',
      accent: 'hết sạch?!',
      layout: 'spotlight_stat',
      icon: 'money_bag',
      stat: '0đ',
      subNote: 'Cuối tháng ví chạm đáy vì tiêu trước giữ sau',
      keywords: ['TIÊU TRƯỚC', 'HẾT TIỀN'],
      voice: 'Thu nhập tăng nhưng cuối tháng vẫn hết sạch vì tiêu trước khi giữ.'
    },
    {
      badge: 'CÔNG THỨC',
      title: 'Tách ngay 3 giỏ tiền',
      accent: '3 giỏ tiền',
      layout: 'tag_cloud',
      icon: 'pie_slice',
      prompt: 'Ngay phút nhận lương, tự động chia đúng tỷ lệ:',
      tags: ['[50% Thiết yếu]', '[30% Cá nhân]', '[20% Tích lũy]', '[Tự động]'],
      keywords: ['50 / 30 / 20', 'CHIA NGAY'],
      voice: 'Hãy áp dụng ngay công thức năm mươi, ba mươi, hai mươi cố định.'
    },
    {
      badge: 'SO SÁNH',
      title: 'Tiêu dư vs Giữ trước',
      accent: 'Giữ trước',
      layout: 'split_clash',
      icon: 'scale_balance',
      leftTitle: 'Tiêu xong mới giữ',
      leftNote: 'Cuối tháng còn đúng 0đ',
      rightTitle: 'Giữ trước 20%',
      rightNote: 'Tăng đều mỗi tháng',
      tags: ['[kỷ luật]', '[lãi kép]', '[an tâm]'],
      keywords: ['GIỮ TRƯỚC', 'TÍCH SẢN'],
      voice: 'Khác biệt sau ba năm chỉ nằm ở thứ tự chuyển tiền ngày nhận lương.'
    },
    {
      badge: 'LÃI KÉP',
      title: 'Nhân 3.4 lần sau 3 năm',
      accent: '3.4 lần',
      layout: 'bar_3d',
      icon: 'rocket_launch',
      stat: '3.4X',
      items: ['Để tiền nằm yên: 1X', 'Tích lũy đều: 3.4X'],
      keywords: ['ĐỀU ĐẶN', '3.4X'],
      voice: 'Kỷ luật tự động giúp quỹ dự phòng tăng gấp hơn ba lần.'
    },
    {
      badge: 'HÀNH ĐỘNG',
      title: 'Cài tự động ngay hôm nay',
      accent: 'ngay hôm nay',
      layout: 'wow_cta',
      icon: 'vault_safe',
      stat: '20%',
      offerLabel: 'Cài trong đúng',
      offerBig: '2 PHÚT',
      offerSub: 'CHUYỂN TỰ ĐỘNG',
      cta: 'Lưu công thức 50/30/20 →',
      ribbon: 'Kỳ lương tới!',
      keywords: ['LƯU LẠI', 'THỰC HÀNH'],
      voice: 'Lưu lại ngay và cài lệnh chuyển tự động cho kỳ lương tới nhé!'
    }
  ],
  habit_focus: [
    {
      badge: 'ÁP LỰC',
      title: 'Cày cả ngày vẫn rỗng?',
      accent: 'rỗng?',
      layout: 'mood_focus',
      icon: 'sleep_z',
      stat: '80/20',
      keywords: ['LẶP VẶT', 'MẤT SỨC'],
      voice: 'Ôm đủ việc vặt cả ngày nhưng việc tạo ra kết quả vẫn đứng yên.'
    },
    {
      badge: 'LỌC VIỆC',
      title: '3 bước giữ nhịp làm sâu',
      accent: 'làm sâu',
      layout: 'node_3d',
      icon: 'filter_funnel',
      items: ['1. Liệt kê hết việc hôm nay', '2. Chọn đúng 2 việc lõi', '3. Tắt thông báo làm trước'],
      keywords: ['CHỌN 2 VIỆC', 'LÀM SÂU'],
      voice: 'Mỗi sáng lọc ra hai việc cốt lõi và làm ngay đầu giờ.'
    },
    {
      badge: 'NGUYÊN TẮC',
      title: 'Dồn việc nhỏ về cuối ngày',
      accent: 'cuối ngày',
      layout: 'ribbon_list',
      icon: 'clock_speed',
      items: ['Sáng sớm: việc khó nhất', 'Trưa: họp & phản hồi ngắn', 'Cuối ngày: gom việc vặt'],
      keywords: ['ĐÚNG THỜI ĐIỂM', 'NHÀN HƠN'],
      voice: 'Đặt việc khó vào lúc tỉnh táo nhất để đỡ hao năng lượng.'
    },
    {
      badge: 'CHỐT LẠI',
      title: 'Ít việc hơn, chất lượng hơn!',
      accent: 'chất lượng hơn!',
      layout: 'wow_cta',
      icon: 'target_bull',
      stat: '80%',
      offerLabel: 'Tập trung đúng',
      offerBig: '20% LÕI',
      offerSub: 'TẠO PHẦN LỚN KẾT QUẢ',
      cta: 'Lưu lịch làm việc này →',
      ribbon: 'Gọn & sâu!',
      keywords: ['LƯU NGAY', 'GIỮ NHỊP'],
      voice: 'Ít việc hơn nhưng đúng trọng tâm. Lưu lại áp dụng ngay sáng mai!'
    }
  ]
};

/* ==========================================================================
   STATE & DOM REFS
   ========================================================================== */
const state = {
  theme: 'cyan',
  scenes: [],
  activeSceneIdx: 0,
  sceneProgress: 0.55,
  isPlaying: false,
  isExporting: false,
  totalDuration: 0,
  currentTime: 0,
  playStartWallMs: 0,
  audioStartCtxTime: 0,
  audioCtxStartedRunning: false,
  playbackRate: 1.0,
  audioBuffer: null,
  audioFileName: '',
  audioCtx: null,
  voiceSource: null,
  keepAliveSource: null,
  exportAudioDest: null,
  rafId: null,
  lastFrameTs: 0,
  lastTriggeredScene: -1,
  lastPopStep: -1,
  isScrubbing: false,
  cameraImpulse: { z: 0, x: 0, y: 0, roll: 0 },
  webglReady: false,
  webglLost: false,
  renderErrorShown: false,
  fallbackParticles: []
};

let compositeCanvas = null;
let ctx = null;
let webglCanvas = null;

let renderer = null;
let scene3d = null;
let camera = null;
let backdropMesh = null;
let backdropCanvas = null;
let floorGridMesh = null;
let floorGridCanvas = null;
let bokehPoints = null;
let bokehTex = null;
let shadowTex = null;
let ghostCardLeft = null;
let ghostCardRight = null;
let bgGeoGroup = null;
let stageRoot = null;
let activeSceneKey = '';
let activeController = null;

const CAM_Z = 11.0;
const CAM_FOV = 45;

function initDomRefs() {
  compositeCanvas = document.getElementById('compositeCanvas');
  ctx = compositeCanvas ? compositeCanvas.getContext('2d') : null;
  webglCanvas = document.getElementById('webglCanvas');
}

function initFallbackParticles() {
  state.fallbackParticles = [];
  for (let i = 0; i < 48; i++) {
    state.fallbackParticles.push({
      x: Math.random() * 1080,
      y: Math.random() * 1920,
      r: 4 + Math.random() * 16,
      vy: 14 + Math.random() * 34,
      alpha: 0.05 + Math.random() * 0.14
    });
  }
}

function escapeAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;').replace(/"/g, '&quot;')
    .replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function reportError(msg) {
  const el = document.getElementById('exportStatus');
  if (el) el.textContent = msg;
}
function setExportStatus(msg) {
  const el = document.getElementById('exportStatus');
  if (el) el.textContent = msg;
}
function setAudioStatus(msg, attached = false) {
  const box = document.getElementById('audioStatusBox');
  if (box) box.textContent = msg;
  const pill = document.getElementById('audioStatusPill');
  if (pill) {
    pill.className = attached ? 'pill pill-ok' : 'pill pill-warn';
    pill.textContent = attached ? `Audio: ${state.audioFileName || 'Đã nạp'}` : 'Chưa nạp file âm thanh';
  }
}
function updateLibStatusBadge() {
  const el = document.getElementById('libStatus');
  if (!el) return;
  if (state.webglReady && !state.webglLost) {
    el.className = 'pill pill-ok';
    el.textContent = '3D Depth Sẵn sàng';
  } else {
    el.className = 'pill pill-warn';
    el.textContent = 'Chế độ 2D SaaS';
  }
}
function getSelectedSpeed() {
  const sel = document.getElementById('voiceSpeed');
  const v = sel ? parseFloat(sel.value) : 1.0;
  return Number.isFinite(v) && v >= 0.7 && v <= 1.6 ? v : 1.0;
}
function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}
function drawRoundRect(c, x, y, w, h, r) {
  const sw = Math.max(0, w);
  const sh = Math.max(0, h);
  const rad = Math.max(0, Math.min(r, sw / 2, sh / 2));
  c.beginPath();
  c.moveTo(x + rad, y);
  c.arcTo(x + sw, y, x + sw, y + sh, rad);
  c.arcTo(x + sw, y + sh, x, y + sh, rad);
  c.arcTo(x, y + sh, x, y, rad);
  c.arcTo(x, y, x + sw, y, rad);
  c.closePath();
}
function wrapLines(c, text, maxWidth) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (c.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = words[i];
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}
function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}
function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function clamp01(v) { return Math.max(0, Math.min(1, v)); }

/* ==========================================================================
   BINARY CONTAINER PATCHERS: fMP4 (mvhd + tkhd + mdhd + mehd + mfra) & WebM
   ========================================================================== */
function readAscii4(bytes, offset) {
  return String.fromCharCode(bytes[offset], bytes[offset + 1], bytes[offset + 2], bytes[offset + 3]);
}
function readU24(bytes, offset) {
  return (bytes[offset] << 16) | (bytes[offset + 1] << 8) | bytes[offset + 2];
}
function readU64(dv, offset) {
  const hi = dv.getUint32(offset, false);
  const lo = dv.getUint32(offset + 4, false);
  return hi * 4294967296 + lo;
}
function writeU64(dv, offset, value) {
  const safe = Math.max(0, Math.floor(Number.isFinite(value) ? value : 0));
  const hi = Math.floor(safe / 4294967296) >>> 0;
  const lo = (safe - hi * 4294967296) >>> 0;
  dv.setUint32(offset, hi, false);
  dv.setUint32(offset + 4, lo, false);
}
function readBoxHeader(bytes, dv, pos, end) {
  if (pos + 8 > end) return null;
  let size = dv.getUint32(pos, false);
  const type = readAscii4(bytes, pos + 4);
  let hdrLen = 8;
  if (size === 1) {
    if (pos + 16 > end) return null;
    size = readU64(dv, pos + 8);
    hdrLen = 16;
  } else if (size === 0) {
    size = end - pos;
  }
  if (size < hdrLen || pos + size > end) return null;
  return { pos, size, hdrLen, type, dataStart: pos + hdrLen, end: pos + size };
}
function writeBoxType(bytes, offset, typeStr) {
  for (let i = 0; i < 4; i++) bytes[offset + i] = typeStr.charCodeAt(i);
}

function fixFmp4Duration(arrayBuffer) {
  const srcBytes = new Uint8Array(arrayBuffer);
  const len = srcBytes.length;
  if (len < 32) return { patched: false, reason: 'Tệp quá nhỏ' };

  const bytes = srcBytes.slice();
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

  let moov = null;
  let hasSidx = false;
  let hasMfra = false;
  const moofBoxes = [];
  let pos = 0;
  while (pos < len) {
    const box = readBoxHeader(bytes, dv, pos, len);
    if (!box) break;
    if (box.type === 'moov') moov = box;
    else if (box.type === 'moof') moofBoxes.push(box);
    else if (box.type === 'sidx') hasSidx = true;
    else if (box.type === 'mfra') hasMfra = true;
    pos = box.end;
  }

  if (!moov || moofBoxes.length === 0) {
    return { patched: false, reason: 'Không phải fragmented MP4 (thiếu moov/moof)' };
  }

  let mvhdInfo = null;
  let mvexBox = null;
  let mehdInfo = null;
  let safeToShiftMoov = !hasSidx && !hasMfra && moov.hdrLen === 8;
  const tracksById = new Map();
  const trexDefDur = new Map();

  function walkBox(start, end, onBox) {
    let p = start;
    while (p < end) {
      const b = readBoxHeader(bytes, dv, p, end);
      if (!b) break;
      onBox(b);
      p = b.end;
    }
  }

  walkBox(moov.dataStart, moov.end, child => {
    if (child.type === 'mvhd') {
      const ver = bytes[child.dataStart];
      if (ver === 0 && child.size >= child.hdrLen + 20) {
        mvhdInfo = { ver: 0, timescale: dv.getUint32(child.dataStart + 12, false), durOffset: child.dataStart + 16 };
      } else if (ver === 1 && child.size >= child.hdrLen + 32) {
        mvhdInfo = { ver: 1, timescale: dv.getUint32(child.dataStart + 20, false), durOffset: child.dataStart + 24 };
      }
    } else if (child.type === 'trak') {
      const tInfo = {
        trackId: null, tkhdVer: 0, tkhdDurOffset: -1,
        mdhdVer: 0, mdhdTimescale: 0, mdhdDurOffset: -1,
        handler: '', totalTicks: 0, cursorTicks: 0, syncEntries: []
      };
      walkBox(child.dataStart, child.end, sub => {
        if (sub.type === 'tkhd') {
          const ver = bytes[sub.dataStart];
          tInfo.tkhdVer = ver;
          if (ver === 0 && sub.size >= sub.hdrLen + 24) {
            tInfo.trackId = dv.getUint32(sub.dataStart + 12, false);
            tInfo.tkhdDurOffset = sub.dataStart + 20;
          } else if (ver === 1 && sub.size >= sub.hdrLen + 36) {
            tInfo.trackId = dv.getUint32(sub.dataStart + 20, false);
            tInfo.tkhdDurOffset = sub.dataStart + 28;
          }
        } else if (sub.type === 'mdia') {
          walkBox(sub.dataStart, sub.end, msub => {
            if (msub.type === 'mdhd') {
              const ver = bytes[msub.dataStart];
              tInfo.mdhdVer = ver;
              if (ver === 0 && msub.size >= msub.hdrLen + 20) {
                tInfo.mdhdTimescale = dv.getUint32(msub.dataStart + 12, false);
                tInfo.mdhdDurOffset = msub.dataStart + 16;
              } else if (ver === 1 && msub.size >= msub.hdrLen + 32) {
                tInfo.mdhdTimescale = dv.getUint32(msub.dataStart + 20, false);
                tInfo.mdhdDurOffset = msub.dataStart + 24;
              }
            } else if (msub.type === 'hdlr' && msub.size >= msub.hdrLen + 12) {
              tInfo.handler = readAscii4(bytes, msub.dataStart + 8);
            } else if (msub.type === 'minf') {
              walkBox(msub.dataStart, msub.end, minSub => {
                if (minSub.type === 'stbl') {
                  walkBox(minSub.dataStart, minSub.end, tbl => {
                    if ((tbl.type === 'stco' || tbl.type === 'co64') && tbl.size >= tbl.hdrLen + 8) {
                      if (dv.getUint32(tbl.dataStart + 4, false) > 0) safeToShiftMoov = false;
                    }
                  });
                }
              });
            }
          });
        }
      });
      if (tInfo.trackId !== null) tracksById.set(tInfo.trackId, tInfo);
    } else if (child.type === 'mvex') {
      mvexBox = child;
      if (child.hdrLen !== 8) safeToShiftMoov = false;
      walkBox(child.dataStart, child.end, sub => {
        if (sub.type === 'mehd') {
          mehdInfo = { ver: bytes[sub.dataStart], durOffset: sub.dataStart + 4 };
        } else if (sub.type === 'trex' && sub.size >= sub.hdrLen + 20) {
          trexDefDur.set(dv.getUint32(sub.dataStart + 4, false), dv.getUint32(sub.dataStart + 12, false));
        }
      });
    }
  });

  if (!mvhdInfo || mvhdInfo.timescale <= 0 || tracksById.size === 0) {
    return { patched: false, reason: 'Không đọc được mvhd/trak hợp lệ' };
  }

  moofBoxes.forEach(moof => {
    let trafNum = 0;
    walkBox(moof.dataStart, moof.end, child => {
      if (child.type !== 'traf') return;
      trafNum++;
      let trackId = null, tfhdDefDur = 0, tfhdDefFlags = null, hasTfdt = false, baseDecodeTime = 0;
      const truns = [];

      walkBox(child.dataStart, child.end, sub => {
        if (sub.type === 'tfhd' && sub.size >= sub.hdrLen + 8) {
          const flags = readU24(bytes, sub.dataStart + 1);
          trackId = dv.getUint32(sub.dataStart + 4, false);
          let cur = sub.dataStart + 8;
          if (flags & 0x000001) { safeToShiftMoov = false; cur += 8; }
          if (flags & 0x000002) cur += 4;
          if (flags & 0x000008) { if (cur + 4 <= sub.end) tfhdDefDur = dv.getUint32(cur, false); cur += 4; }
          if (flags & 0x000010) cur += 4;
          if (flags & 0x000020) { if (cur + 4 <= sub.end) tfhdDefFlags = dv.getUint32(cur, false); cur += 4; }
          if (!(flags & 0x020000)) safeToShiftMoov = false;
        } else if (sub.type === 'tfdt' && sub.size >= sub.hdrLen + 8) {
          const ver = bytes[sub.dataStart];
          if (ver === 1 && sub.size >= sub.hdrLen + 12) { baseDecodeTime = readU64(dv, sub.dataStart + 4); hasTfdt = true; }
          else if (ver === 0) { baseDecodeTime = dv.getUint32(sub.dataStart + 4, false); hasTfdt = true; }
        } else if (sub.type === 'trun' && sub.size >= sub.hdrLen + 8) {
          truns.push(sub);
        }
      });

      const tInfo = trackId !== null ? tracksById.get(trackId) : null;
      if (!tInfo) return;
      const defaultDur = tfhdDefDur || trexDefDur.get(trackId) || 0;
      let trunCursor = hasTfdt ? baseDecodeTime : tInfo.cursorTicks;

      truns.forEach((trun, idx) => {
        const trunNum = idx + 1;
        const flags = readU24(bytes, trun.dataStart + 1);
        const sampleCount = dv.getUint32(trun.dataStart + 4, false);
        let cur = trun.dataStart + 8;
        if (flags & 0x000001) cur += 4;
        let firstSampleFlags = null;
        if (flags & 0x000004) { if (cur + 4 <= trun.end) firstSampleFlags = dv.getUint32(cur, false); cur += 4; }
        const hasDur = Boolean(flags & 0x000100);
        const hasSize = Boolean(flags & 0x000200);
        const hasFlags = Boolean(flags & 0x000400);
        const hasCto = Boolean(flags & 0x000800);

        let sumDur = 0;
        for (let s = 0; s < sampleCount; s++) {
          let sd = defaultDur;
          if (hasDur && cur + 4 <= trun.end) { sd = dv.getUint32(cur, false); cur += 4; }
          if (hasSize && cur + 4 <= trun.end) cur += 4;
          if (hasFlags && cur + 4 <= trun.end) {
            const fl = dv.getUint32(cur, false);
            if (s === 0 && firstSampleFlags === null) firstSampleFlags = fl;
            cur += 4;
          }
          if (hasCto && cur + 4 <= trun.end) cur += 4;
          sumDur += sd;
        }

        const effectiveFlags = firstSampleFlags !== null ? firstSampleFlags : tfhdDefFlags;
        const isSync = tInfo.handler !== 'vide' || effectiveFlags === null || !(effectiveFlags & 0x00010000);
        if (sampleCount > 0 && isSync) {
          tInfo.syncEntries.push({ time: trunCursor, moofPos: moof.pos, trafNum, trunNum, sampleNum: 1 });
        }
        trunCursor += sumDur;
      });

      tInfo.cursorTicks = Math.max(tInfo.cursorTicks, trunCursor);
      tInfo.totalTicks = Math.max(tInfo.totalTicks, trunCursor);
    });
  });

  let maxDurationSec = 0;
  tracksById.forEach(tInfo => {
    if (tInfo.mdhdTimescale > 0 && tInfo.totalTicks > 0) {
      maxDurationSec = Math.max(maxDurationSec, tInfo.totalTicks / tInfo.mdhdTimescale);
    }
  });
  if (maxDurationSec <= 0) return { patched: false, reason: 'Không tìm thấy sample duration trong moof' };

  const mvhdDurTicks = Math.round(maxDurationSec * mvhdInfo.timescale);
  if (mvhdInfo.ver === 0) dv.setUint32(mvhdInfo.durOffset, Math.min(0xFFFFFFFF, mvhdDurTicks), false);
  else writeU64(dv, mvhdInfo.durOffset, mvhdDurTicks);

  tracksById.forEach(tInfo => {
    if (tInfo.mdhdTimescale <= 0 || tInfo.totalTicks <= 0) return;
    const tkhdTicks = Math.round((tInfo.totalTicks / tInfo.mdhdTimescale) * mvhdInfo.timescale);
    if (tInfo.tkhdDurOffset >= 0) {
      if (tInfo.tkhdVer === 0) dv.setUint32(tInfo.tkhdDurOffset, Math.min(0xFFFFFFFF, tkhdTicks), false);
      else writeU64(dv, tInfo.tkhdDurOffset, tkhdTicks);
    }
    if (tInfo.mdhdDurOffset >= 0) {
      if (tInfo.mdhdVer === 0) dv.setUint32(tInfo.mdhdDurOffset, Math.min(0xFFFFFFFF, Math.round(tInfo.totalTicks)), false);
      else writeU64(dv, tInfo.mdhdDurOffset, Math.round(tInfo.totalTicks));
    }
  });

  if (mehdInfo) {
    if (mehdInfo.ver === 0) dv.setUint32(mehdInfo.durOffset, Math.min(0xFFFFFFFF, mvhdDurTicks), false);
    else writeU64(dv, mehdInfo.durOffset, mvhdDurTicks);
  }

  const insertMehd = Boolean(mvexBox && !mehdInfo && safeToShiftMoov);
  const moofShift = insertMehd ? 20 : 0;

  let mfraBytes = new Uint8Array(0);
  if (!hasMfra && safeToShiftMoov) {
    const tfraList = [];
    tracksById.forEach(tInfo => {
      if (!tInfo.syncEntries.length) return;
      const entries = tInfo.syncEntries.filter(e => e.trafNum <= 255 && e.trunNum <= 255 && e.sampleNum <= 255);
      if (!entries.length) return;
      const tfraSize = 24 + entries.length * 19;
      const buf = new Uint8Array(tfraSize);
      const tdv = new DataView(buf.buffer);
      tdv.setUint32(0, tfraSize, false);
      writeBoxType(buf, 4, 'tfra');
      buf[8] = 1;
      tdv.setUint32(12, tInfo.trackId, false);
      tdv.setUint32(16, 0, false);
      tdv.setUint32(20, entries.length, false);
      let off = 24;
      entries.forEach(e => {
        writeU64(tdv, off, e.time);
        writeU64(tdv, off + 8, e.moofPos + moofShift);
        buf[off + 16] = e.trafNum;
        buf[off + 17] = e.trunNum;
        buf[off + 18] = e.sampleNum;
        off += 19;
      });
      tfraList.push(buf);
    });

    if (tfraList.length > 0) {
      const mfraSize = 8 + tfraList.reduce((s, a) => s + a.length, 0) + 16;
      mfraBytes = new Uint8Array(mfraSize);
      const mdv = new DataView(mfraBytes.buffer);
      mdv.setUint32(0, mfraSize, false);
      writeBoxType(mfraBytes, 4, 'mfra');
      let off = 8;
      tfraList.forEach(arr => { mfraBytes.set(arr, off); off += arr.length; });
      mdv.setUint32(off, 16, false);
      writeBoxType(mfraBytes, off + 4, 'mfro');
      mdv.setUint32(off + 12, mfraSize, false);
    }
  }

  let finalBytes;
  if (insertMehd) {
    dv.setUint32(mvexBox.pos, mvexBox.size + 20, false);
    dv.setUint32(moov.pos, moov.size + 20, false);
    const mehdBox = new Uint8Array(20);
    const edv = new DataView(mehdBox.buffer);
    edv.setUint32(0, 20, false);
    writeBoxType(mehdBox, 4, 'mehd');
    mehdBox[8] = 1;
    writeU64(edv, 12, mvhdDurTicks);
    const splitPos = mvexBox.dataStart;
    finalBytes = new Uint8Array(bytes.length + 20 + mfraBytes.length);
    finalBytes.set(bytes.subarray(0, splitPos), 0);
    finalBytes.set(mehdBox, splitPos);
    finalBytes.set(bytes.subarray(splitPos), splitPos + 20);
    if (mfraBytes.length) finalBytes.set(mfraBytes, bytes.length + 20);
  } else if (mfraBytes.length) {
    finalBytes = new Uint8Array(bytes.length + mfraBytes.length);
    finalBytes.set(bytes, 0);
    finalBytes.set(mfraBytes, bytes.length);
  } else {
    finalBytes = bytes;
  }

  return {
    patched: true,
    bytes: finalBytes,
    maxDurationSec,
    moofCount: moofBoxes.length,
    insertedMehd: insertMehd,
    appendedMfra: mfraBytes.length > 0
  };
}

function fixWebmDuration(arrayBuffer, durationMs) {
  const bytes = new Uint8Array(arrayBuffer).slice();
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const limit = Math.min(bytes.length - 12, 4096);
  let timecodeScaleNs = 1000000;
  for (let i = 0; i < limit; i++) {
    if (bytes[i] === 0x2A && bytes[i + 1] === 0xD7 && bytes[i + 2] === 0xB1) {
      const sz = bytes[i + 3] & 0x7F;
      if (sz >= 1 && sz <= 4 && i + 4 + sz <= bytes.length) {
        let val = 0;
        for (let k = 0; k < sz; k++) val = val * 256 + bytes[i + 4 + k];
        if (val > 0) timecodeScaleNs = val;
      }
      break;
    }
  }
  const targetVal = (durationMs * 1000000) / timecodeScaleNs;
  for (let i = 0; i < limit; i++) {
    if (bytes[i] === 0x44 && bytes[i + 1] === 0x89) {
      if (bytes[i + 2] === 0x84 && i + 7 <= bytes.length) {
        dv.setFloat32(i + 3, targetVal, false);
        return { patched: true, bytes, maxDurationSec: durationMs / 1000 };
      }
      if (bytes[i + 2] === 0x88 && i + 11 <= bytes.length) {
        dv.setFloat64(i + 3, targetVal, false);
        return { patched: true, bytes, maxDurationSec: durationMs / 1000 };
      }
    }
  }
  return { patched: false, bytes };
}

async function patchExportedVideoBlob(blob, mimeType, fallbackDurationSec) {
  try {
    const ab = await blob.arrayBuffer();
    const headBytes = new Uint8Array(ab, 0, Math.min(12, ab.byteLength));
    const isMp4 = (headBytes.length >= 8 && readAscii4(headBytes, 4) === 'ftyp') || String(mimeType).includes('mp4');
    if (isMp4) {
      const res = fixFmp4Duration(ab);
      return res.patched
        ? { blob: new Blob([res.bytes], { type: mimeType || 'video/mp4' }), info: res }
        : { blob, info: res };
    }
    const isWebm = (headBytes.length >= 4 && headBytes[0] === 0x1A && headBytes[1] === 0x45 && headBytes[2] === 0xDF && headBytes[3] === 0xA3) || String(mimeType).includes('webm');
    if (isWebm) {
      const res = fixWebmDuration(ab, Math.max(100, fallbackDurationSec * 1000));
      if (res.patched) {
        return { blob: new Blob([res.bytes], { type: mimeType || 'video/webm' }), info: res };
      }
    }
    return { blob, info: { patched: false, reason: 'Giữ nguyên header gốc' } };
  } catch (err) {
    return { blob, info: { patched: false, reason: err.message || String(err) } };
  }
}

/* ==========================================================================
   PROCEDURAL 3D STAGE TEXTURES & THREE.JS SETUP
   ========================================================================== */
function buildSoftShadowTexture() {
  const c = makeCanvas(512, 384);
  const g = c.getContext('2d');
  g.clearRect(0, 0, 512, 384);
  for (let i = 0; i < 12; i++) {
    const pad = 16 + i * 5.2;
    g.fillStyle = `rgba(0, 3, 12, ${0.065 + (i / 12) * 0.04})`;
    drawRoundRect(g, pad, pad, 512 - pad * 2, 384 - pad * 2, 38);
    g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function buildBokehTexture() {
  const c = makeCanvas(128, 128);
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 2, 64, 64, 60);
  grad.addColorStop(0, 'rgba(255,255,255,0.95)');
  grad.addColorStop(0.28, 'rgba(210,235,255,0.48)');
  grad.addColorStop(0.65, 'rgba(120,185,255,0.14)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function paintBackdropCanvas(c, th) {
  const g = c.getContext('2d');
  const W = c.width, H = c.height;
  g.fillStyle = th.bgOuter; g.fillRect(0, 0, W, H);
  const halo = g.createRadialGradient(W * 0.5, H * 0.46, 20, W * 0.5, H * 0.46, W * 0.78);
  halo.addColorStop(0, th.bgCenter); halo.addColorStop(0.55, th.bgMid); halo.addColorStop(1, th.bgOuter);
  g.fillStyle = halo; g.fillRect(0, 0, W, H);
  const topGlow = g.createRadialGradient(W * 0.5, H * 0.14, 10, W * 0.5, H * 0.14, W * 0.45);
  topGlow.addColorStop(0, th.primary + '28'); topGlow.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = topGlow; g.fillRect(0, 0, W, H);
}

function paintFloorGridTile(c, th) {
  const g = c.getContext('2d');
  const W = c.width, H = c.height;
  g.clearRect(0, 0, W, H);
  g.strokeStyle = th.gridColor; g.lineWidth = 4;
  g.beginPath(); g.moveTo(0, 2); g.lineTo(W, 2); g.moveTo(2, 0); g.lineTo(2, H); g.stroke();
  g.fillStyle = th.accentBright + '99';
  g.beginPath(); g.arc(2, 2, 5, 0, Math.PI * 2); g.fill();
}

function buildGhostGlassTex(th) {
  const c = makeCanvas(320, 220);
  const g = c.getContext('2d');
  g.clearRect(0, 0, 320, 220);
  g.fillStyle = 'rgba(255,255,255,0.04)';
  drawRoundRect(g, 8, 8, 304, 204, 22); g.fill();
  g.strokeStyle = th.primary + '44'; g.lineWidth = 2.5; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.09)';
  drawRoundRect(g, 28, 30, 90, 10, 5); g.fill();
  drawRoundRect(g, 28, 62, 220, 14, 7); g.fill();
  drawRoundRect(g, 28, 92, 170, 12, 6); g.fill();
  drawRoundRect(g, 28, 128, 264, 58, 12); g.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function initThreeStage() {
  if (!webglCanvas || typeof THREE === 'undefined') {
    state.webglReady = false;
    updateLibStatusBadge();
    return false;
  }
  try {
    webglCanvas.addEventListener('webglcontextlost', e => { e.preventDefault(); state.webglLost = true; updateLibStatusBadge(); }, false);
    webglCanvas.addEventListener('webglcontextrestored', () => { state.webglLost = false; updateLibStatusBadge(); }, false);

    renderer = new THREE.WebGLRenderer({ canvas: webglCanvas, antialias: true, preserveDrawingBuffer: true, powerPreference: 'default' });
    renderer.setPixelRatio(1);
    renderer.setSize(1080, 1920, false);

    scene3d = new THREE.Scene();
    const th = THEMES[state.theme] || THEMES.cyan;
    scene3d.background = new THREE.Color(th.bgOuter);
    scene3d.fog = new THREE.FogExp2(th.fogHex, 0.055);

    camera = new THREE.PerspectiveCamera(CAM_FOV, 1080 / 1920, 0.1, 80);
    camera.position.set(0, 0, CAM_Z);
    camera.lookAt(0, 0, 0);

    scene3d.add(new THREE.AmbientLight(0xffffff, 0.72));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
    keyLight.position.set(5, 7, 9);
    scene3d.add(keyLight);

    const rimLight = new THREE.PointLight(th.primaryHex, 2.5, 32);
    rimLight.position.set(-4.8, 3.2, 5); rimLight.name = 'rimLight';
    scene3d.add(rimLight);

    const fillLight = new THREE.PointLight(th.secondaryHex, 1.8, 28);
    fillLight.position.set(5.2, -3.5, 4); fillLight.name = 'fillLight';
    scene3d.add(fillLight);

    shadowTex = buildSoftShadowTexture();
    bokehTex = buildBokehTexture();

    backdropCanvas = makeCanvas(540, 960);
    paintBackdropCanvas(backdropCanvas, th);
    backdropMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(26, 46),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(backdropCanvas), fog: false, depthWrite: false })
    );
    backdropMesh.position.set(0, 0, -16);
    scene3d.add(backdropMesh);

    floorGridCanvas = makeCanvas(128, 128);
    paintFloorGridTile(floorGridCanvas, th);
    const gridTex = new THREE.CanvasTexture(floorGridCanvas);
    gridTex.wrapS = THREE.RepeatWrapping; gridTex.wrapT = THREE.RepeatWrapping; gridTex.repeat.set(14, 18);
    floorGridMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(22, 28),
      new THREE.MeshBasicMaterial({ map: gridTex, transparent: true, opacity: 0.72, fog: true, depthWrite: false })
    );
    floorGridMesh.rotation.x = -Math.PI * 0.44;
    floorGridMesh.position.set(0, -3.45, -4.5);
    scene3d.add(floorGridMesh);

    bgGeoGroup = new THREE.Group();
    const torusBg = new THREE.Mesh(
      new THREE.TorusGeometry(3.8, 0.025, 10, 72),
      new THREE.MeshBasicMaterial({ color: th.primaryHex, transparent: true, opacity: 0.16 })
    );
    torusBg.position.set(0, 0.25, -5.8); torusBg.name = 'torusBg';
    bgGeoGroup.add(torusBg);

    const octL = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.65, 0),
      new THREE.MeshBasicMaterial({ color: th.primaryHex, wireframe: true, transparent: true, opacity: 0.16 })
    );
    octL.position.set(-2.9, 2.75, -5.2); octL.name = 'octL';
    bgGeoGroup.add(octL);

    const octR = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.58, 0),
      new THREE.MeshBasicMaterial({ color: th.secondaryHex, wireframe: true, transparent: true, opacity: 0.16 })
    );
    octR.position.set(2.95, -2.15, -5.6); octR.name = 'octR';
    bgGeoGroup.add(octR);
    scene3d.add(bgGeoGroup);

    const ghostTex = buildGhostGlassTex(th);
    const ghostMat = new THREE.MeshBasicMaterial({ map: ghostTex, transparent: true, opacity: 0.46, depthWrite: false });
    ghostCardLeft = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.78), ghostMat);
    ghostCardLeft.position.set(-2.35, 1.55, -3.9);
    ghostCardLeft.rotation.set(0.09, 0.4, -0.06);
    scene3d.add(ghostCardLeft);

    ghostCardRight = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.65), ghostMat.clone());
    ghostCardRight.position.set(2.45, -1.55, -4.5);
    ghostCardRight.rotation.set(-0.08, -0.38, 0.05);
    scene3d.add(ghostCardRight);

    const count = 110;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 11;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = Math.random() * 15 - 9;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    bokehPoints = new THREE.Points(pGeo, new THREE.PointsMaterial({
      map: bokehTex, color: th.primaryHex, size: 0.46,
      transparent: true, opacity: 0.62, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    scene3d.add(bokehPoints);

    stageRoot = new THREE.Group();
    scene3d.add(stageRoot);

    state.webglReady = true;
    state.webglLost = false;
    activeSceneKey = '';
    updateLibStatusBadge();
    return true;
  } catch (err) {
    renderer = null; scene3d = null; camera = null;
    state.webglReady = false;
    updateLibStatusBadge();
    return false;
  }
}

function updateThreeTheme(themeKey) {
  const th = THEMES[themeKey] || THEMES.cyan;
  if (!scene3d || !state.webglReady) return;
  try {
    scene3d.background = new THREE.Color(th.bgOuter);
    if (scene3d.fog) scene3d.fog.color = new THREE.Color(th.fogHex);
    if (backdropCanvas && backdropMesh) { paintBackdropCanvas(backdropCanvas, th); backdropMesh.material.map.needsUpdate = true; }
    if (floorGridCanvas && floorGridMesh) { paintFloorGridTile(floorGridCanvas, th); floorGridMesh.material.map.needsUpdate = true; }
    if (bokehPoints) bokehPoints.material.color.setHex(th.primaryHex);
    const rim = scene3d.getObjectByName('rimLight');
    const fill = scene3d.getObjectByName('fillLight');
    if (rim) rim.color.setHex(th.primaryHex);
    if (fill) fill.color.setHex(th.secondaryHex);
    if (bgGeoGroup) {
      const tb = bgGeoGroup.getObjectByName('torusBg');
      const ol = bgGeoGroup.getObjectByName('octL');
      const or = bgGeoGroup.getObjectByName('octR');
      if (tb) tb.material.color.setHex(th.primaryHex);
      if (ol) ol.material.color.setHex(th.primaryHex);
      if (or) or.material.color.setHex(th.secondaryHex);
    }
    const gTex = buildGhostGlassTex(th);
    if (ghostCardLeft) { if (ghostCardLeft.material.map) ghostCardLeft.material.map.dispose(); ghostCardLeft.material.map = gTex; ghostCardLeft.material.needsUpdate = true; }
    if (ghostCardRight) { ghostCardRight.material.map = gTex; ghostCardRight.material.needsUpdate = true; }
    activeSceneKey = '';
  } catch (e) {}
}

function disposeStageRoot() {
  if (!stageRoot) return;
  while (stageRoot.children.length > 0) {
    const child = stageRoot.children[0];
    stageRoot.remove(child);
    child.traverse(node => {
      if (node.geometry && typeof node.geometry.dispose === 'function') node.geometry.dispose();
      if (node.material) {
        const mats = Array.isArray(node.material) ? node.material : [node.material];
        mats.forEach(m => {
          if (m.map && m.map !== shadowTex && m.map !== bokehTex && typeof m.map.dispose === 'function') m.map.dispose();
          if (typeof m.dispose === 'function') m.dispose();
        });
      }
    });
  }
  activeController = null;
}

function makeTexturedPlane(canvas, worldW, worldH, extraMatOpts) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(worldW, worldH),
    new THREE.MeshBasicMaterial(Object.assign({ map: tex, transparent: true, depthWrite: false }, extraMatOpts || {}))
  );
  mesh.userData.canvas = canvas;
  mesh.userData.ctx = canvas.getContext('2d');
  mesh.userData.tex = tex;
  return mesh;
}

function makeShadowPlane(worldW, worldH, opacity = 0.72) {
  return new THREE.Mesh(
    new THREE.PlaneGeometry(worldW * 1.18, worldH * 1.24),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity, depthWrite: false })
  );
}

function makeCardSlab(worldW, worldH, depth, colorHex, emissiveHex, emissiveIntensity = 0.2) {
  const slab = new THREE.Mesh(
    new THREE.BoxGeometry(worldW * 0.965, worldH * 0.96, depth),
    new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.28, metalness: 0.52, emissive: emissiveHex, emissiveIntensity })
  );
  slab.position.z = -(depth / 2 + 0.015);
  return slab;
}

function drawTagPillCanvas(text, th, style = 'dark') {
  const measureC = makeCanvas(64, 64).getContext('2d');
  measureC.font = '700 32px "Be Vietnam Pro", sans-serif';
  const tw = Math.ceil(measureC.measureText(text).width);
  const w = style === 'question' ? 88 : Math.max(88, Math.min(560, tw + 64));
  const h = style === 'question' ? 88 : 84;
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');

  if (style === 'question') {
    const grad = g.createRadialGradient(w / 2, h / 2 - 8, 6, w / 2, h / 2, h * 0.65);
    grad.addColorStop(0, th.accentBright); grad.addColorStop(1, th.ctaTo);
    g.fillStyle = grad; g.beginPath(); g.arc(w / 2, h / 2, h * 0.44, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.68)'; g.lineWidth = 3; g.stroke();
    g.font = '900 44px "Be Vietnam Pro", sans-serif';
    g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, w / 2, h / 2 + 2);
  } else if (style === 'white') {
    g.fillStyle = '#ffffff';
    drawRoundRect(g, 4, 6, w - 8, h - 12, (h - 12) / 2); g.fill();
    g.font = '800 30px "Be Vietnam Pro", sans-serif';
    g.fillStyle = '#07142c'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, w / 2, h / 2 + 1);
  } else if (style === 'glow_blue') {
    const grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, th.ctaFrom); grad.addColorStop(1, th.ctaTo);
    g.fillStyle = grad;
    drawRoundRect(g, 4, 6, w - 8, h - 12, (h - 12) / 2); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.48)'; g.lineWidth = 2.5; g.stroke();
    g.font = '800 30px "Be Vietnam Pro", sans-serif';
    g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, w / 2, h / 2 + 1);
  } else {
    g.fillStyle = 'rgba(9, 25, 56, 0.94)';
    drawRoundRect(g, 4, 8, w - 8, h - 16, 20); g.fill();
    g.strokeStyle = th.cardBorder; g.lineWidth = 3; g.stroke();
    g.font = '700 29px "Be Vietnam Pro", sans-serif';
    g.fillStyle = '#e0f2fe'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, w / 2, h / 2 + 1);
  }
  return { canvas: c, worldW: (w / 84) * 0.50, worldH: 0.50 };
}

function drawCursorCanvas() {
  const c = makeCanvas(128, 128);
  const g = c.getContext('2d');
  g.save(); g.translate(18, 14);
  g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 10; g.shadowOffsetX = 4; g.shadowOffsetY = 5;
  g.beginPath();
  g.moveTo(0, 0); g.lineTo(0, 78); g.lineTo(22, 58); g.lineTo(39, 92); g.lineTo(54, 84); g.lineTo(37, 50); g.lineTo(66, 48);
  g.closePath();
  g.fillStyle = '#ffffff'; g.fill();
  g.shadowColor = 'transparent'; g.strokeStyle = '#0f172a'; g.lineWidth = 5; g.stroke();
  g.restore();
  return c;
}

function drawStampCanvas(text, th) {
  const measureC = makeCanvas(64, 64).getContext('2d');
  measureC.font = '900 44px "Be Vietnam Pro", sans-serif';
  const tw = Math.ceil(measureC.measureText(text).width);
  const w = Math.max(360, tw + 74);
  const h = 114;
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(5, 13, 30, 0.94)';
  drawRoundRect(g, 8, 8, w - 16, h - 16, 18); g.fill();
  g.strokeStyle = th.danger; g.lineWidth = 6; g.stroke();
  g.font = '900 44px "Be Vietnam Pro", sans-serif';
  g.fillStyle = '#fff1f2'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, w / 2, h / 2 + 2);
  return { canvas: c, worldW: Math.min(3.8, (w / h) * 0.62), worldH: 0.62 };
}

function drawWaveformBars(g, x, y, w, h, bars, progress, activeColor, idleColor, elapsedSec, isActive) {
  const gap = w / bars;
  const barW = Math.max(4, gap * 0.52);
  for (let i = 0; i < bars; i++) {
    const ratio = i / bars;
    const baseAmp = 0.24 + 0.76 * Math.abs(Math.sin(i * 0.72 + (isActive ? elapsedSec * 6.5 : 0.4)));
    const envelope = Math.sin(ratio * Math.PI);
    const bh = isActive ? Math.max(8, h * (0.18 + baseAmp * (0.45 + envelope * 0.55))) : Math.max(6, h * (0.15 + 0.12 * Math.sin(i * 1.1)));
    g.fillStyle = ratio <= progress ? activeColor : idleColor;
    drawRoundRect(g, x + i * gap, y + (h - bh) / 2, barW, bh, barW / 2); g.fill();
  }
}

/* ==========================================================================
   10 VARIED 3D PRESENTATION BUILDERS (WITH 52 KEYWORD ILLUSTRATIONS)
   ========================================================================== */

// 1. Editorial Card with Dynamic Topic Illustration
function buildEditorialCardScene(sc, th) {
  const cardW = 4.35, cardH = 3.05;
  const mainCard = makeTexturedPlane(makeCanvas(960, 672), cardW, cardH);
  const shadow = makeShadowPlane(cardW, cardH, 0.78);
  shadow.position.set(0.18, -0.22, -0.38);

  const grp = new THREE.Group();
  grp.add(shadow);
  grp.add(makeCardSlab(cardW, cardH, 0.16, th.slabHex, th.primaryHex, 0.18));
  grp.add(mainCard);
  grp.position.set(0, 0.05, 0);
  stageRoot.add(grp);

  let stampMesh = null;
  if (sc.stamp) {
    const st = drawStampCanvas(sc.stamp, th);
    stampMesh = makeTexturedPlane(st.canvas, st.worldW, st.worldH);
    stampMesh.position.set(0, -1.28, 1.35);
    stampMesh.rotation.z = -0.08;
    grp.add(stampMesh);
  }

  let lastDraw = -1;
  return {
    update(p, elapsedSec) {
      const enter = easeOutBack(clamp01(p * 3.0));
      grp.scale.setScalar(0.76 + enter * 0.24);
      grp.rotation.y = (1 - easeOutCubic(clamp01(p * 2.5))) * -0.48 + Math.sin(elapsedSec * 0.85) * 0.13;
      grp.rotation.x = (1 - easeOutCubic(clamp01(p * 2.5))) * 0.16 + Math.cos(elapsedSec * 0.65) * 0.05;
      grp.position.y = 0.06 + Math.sin(elapsedSec * 1.1) * 0.05;

      if (stampMesh) {
        const sp = clamp01((p - 0.45) * 6.0);
        stampMesh.scale.setScalar(sp > 0 ? (1.8 - 0.8 * easeOutCubic(sp)) : 0.001);
        stampMesh.material.opacity = sp;
      }

      if (lastDraw >= 0 && Math.abs(elapsedSec - lastDraw) < 0.033 && p > 0.02) return;
      lastDraw = elapsedSec;

      const g = mainCard.userData.ctx;
      const W = 960, H = 672;
      g.clearRect(0, 0, W, H);
      const winGrad = g.createLinearGradient(0, 0, 0, H);
      winGrad.addColorStop(0, th.cardBgTop); winGrad.addColorStop(1, th.cardBg);
      g.fillStyle = winGrad;
      drawRoundRect(g, 10, 10, W - 20, H - 20, 32); g.fill();
      g.strokeStyle = th.cardBorder; g.lineWidth = 3; g.stroke();

      ['#f87171', '#fbbf24', '#34d399'].forEach((col, i) => {
        g.fillStyle = col; g.beginPath(); g.arc(54 + i * 28, 50, 9, 0, Math.PI * 2); g.fill();
      });
      g.font = '700 24px "Be Vietnam Pro", sans-serif';
      g.fillStyle = 'rgba(226,232,240,0.75)'; g.textAlign = 'left';
      g.fillText(sc.windowTitle || 'Góc nhìn chuyên sâu', 150, 58);

      g.strokeStyle = 'rgba(148,163,184,0.18)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(12, 86); g.lineTo(W - 12, 86); g.stroke();

      // Left: Dynamic 52-icon illustration inside glowing badge box
      g.fillStyle = 'rgba(3, 10, 26, 0.72)';
      drawRoundRect(g, 42, 118, 250, 250, 26); g.fill();
      g.strokeStyle = th.primary + '66'; g.lineWidth = 2.5; g.stroke();
      drawTopicIllustration(g, sc.icon, 167, 243, 210, th, elapsedSec);

      // Right: Typewriter / prompt text
      const fullPrompt = sc.prompt || sc.voice || '';
      const chars = Math.max(1, Math.floor(fullPrompt.length * clamp01(p * 2.0)));
      const typed = fullPrompt.slice(0, chars);
      const blink = Math.floor(elapsedSec * 2.6) % 2 === 0 ? '|' : '';
      g.font = '700 32px "Be Vietnam Pro", sans-serif';
      g.fillStyle = '#f8fafc'; g.textAlign = 'left';
      wrapLines(g, typed + blink, 595).slice(0, 4).forEach((ln, i) => g.fillText(ln, 324, 168 + i * 48));

      // Bottom highlight strip
      g.fillStyle = 'rgba(12, 27, 56, 0.92)';
      drawRoundRect(g, 42, 398, W - 84, 224, 24); g.fill();
      g.strokeStyle = th.primary; g.lineWidth = 3; g.stroke();
      g.font = '800 30px "Be Vietnam Pro", sans-serif';
      g.fillStyle = th.accentBright;
      g.fillText(sc.subTitle || 'Điểm cốt lõi', 78, 452);
      g.font = '600 26px "Be Vietnam Pro", sans-serif';
      g.fillStyle = '#e2e8f0';
      g.fillText((sc.subNote || sc.items[0] || '').slice(0, 46), 78, 496);
      drawWaveformBars(g, 78, 526, W - 156, 66, 36, clamp01(p), th.primary, 'rgba(148,163,184,0.25)', elapsedSec, state.isPlaying);

      mainCard.userData.tex.needsUpdate = true;
    }
  };
}

// 2. Dual A/B Split Compare
function buildSplitCompareScene(sc, th) {
  const w = 4.32, h = 1.48;
  const topGroup = new THREE.Group();
  const topSh = makeShadowPlane(w, h, 0.65); topSh.position.set(0.14, -0.18, -0.30);
  topGroup.add(topSh);
  topGroup.add(makeCardSlab(w, h, 0.13, 0x1e293b, 0x334155, 0.15));
  const topMesh = makeTexturedPlane(makeCanvas(960, 328), w, h); topGroup.add(topMesh);
  topGroup.position.set(0, 1.05, -0.35); stageRoot.add(topGroup);

  const botGroup = new THREE.Group();
  const botSh = makeShadowPlane(w, h, 0.85); botSh.position.set(0.16, -0.22, -0.32);
  botGroup.add(botSh);
  botGroup.add(makeCardSlab(w, h, 0.15, th.primaryHex, th.primaryHex, 0.28));
  const botMesh = makeTexturedPlane(makeCanvas(960, 328), w, h); botGroup.add(botMesh);
  botGroup.position.set(0, -0.88, 0.45); stageRoot.add(botGroup);

  const iconBadge = makeTexturedPlane(makeCanvas(180, 180), 0.78, 0.78);
  iconBadge.position.set(1.75, 0.14, 1.25);
  stageRoot.add(iconBadge);

  const tags = (sc.tags && sc.tags.length ? sc.tags : ['[tự động]', '[nhanh]', '[chuẩn]']).slice(0, 2);
  const tagMeshes = [];
  tags.forEach((txt, idx) => {
    const info = drawTagPillCanvas(txt, th, 'dark');
    const m = makeTexturedPlane(info.canvas, info.worldW * 0.9, info.worldH * 0.9);
    m.position.set(-1.35 + idx * 1.45, 0.14, 1.18);
    stageRoot.add(m); tagMeshes.push(m);
  });

  let lastDraw = -1;
  return {
    update(p, elapsedSec) {
      const botActive = p >= 0.44;
      const topEnter = easeOutBack(clamp01(p * 3.4));
      const botEnter = easeOutBack(clamp01((p - 0.12) * 3.2));

      topGroup.scale.setScalar(0.84 + topEnter * 0.16);
      topGroup.position.z = botActive ? -1.05 : 0.22;
      topGroup.rotation.y = Math.sin(elapsedSec * 0.8) * 0.08 + (botActive ? 0.16 : -0.09);
      topGroup.rotation.x = botActive ? 0.11 : 0.03;

      botGroup.scale.setScalar(0.82 + botEnter * 0.18 + (botActive ? 0.05 : 0));
      botGroup.position.z = botActive ? 0.72 : -0.2;
      botGroup.rotation.y = Math.sin(elapsedSec * 0.85 + 1) * 0.09 + (botActive ? -0.10 : 0.12);
      botGroup.rotation.x = botActive ? -0.06 : 0.07;

      tagMeshes.forEach((m, idx) => {
        const tp = clamp01((p - (0.45 + idx * 0.12)) * 5.0);
        m.scale.setScalar(tp > 0 ? easeOutBack(tp) : 0.001);
        m.material.opacity = tp;
        m.position.y = 0.16 + Math.sin(elapsedSec * 2.4 + idx) * 0.05;
        if (tp > 0.1 && state.isPlaying && state.lastPopStep < idx + 1) { state.lastPopStep = idx + 1; playSfx('pop'); }
      });

      if (lastDraw >= 0 && Math.abs(elapsedSec - lastDraw) < 0.033 && p > 0.02) return;
      lastDraw = elapsedSec;

      const ig = iconBadge.userData.ctx;
      ig.clearRect(0, 0, 180, 180);
      ig.fillStyle = 'rgba(7, 20, 44, 0.92)';
      ig.beginPath(); ig.arc(90, 90, 82, 0, Math.PI * 2); ig.fill();
      ig.strokeStyle = th.primary; ig.lineWidth = 4; ig.stroke();
      drawTopicIllustration(ig, sc.icon, 90, 90, 136, th, elapsedSec);
      iconBadge.userData.tex.needsUpdate = true;

      const g1 = topMesh.userData.ctx;
      g1.clearRect(0, 0, 960, 328);
      g1.save(); g1.globalAlpha = botActive ? 0.56 : 1;
      g1.fillStyle = th.cardBg; drawRoundRect(g1, 8, 8, 944, 312, 30); g1.fill();
      g1.strokeStyle = botActive ? 'rgba(148,163,184,0.22)' : 'rgba(251,113,133,0.52)'; g1.lineWidth = 3; g1.stroke();
      g1.font = '800 32px "Be Vietnam Pro", sans-serif'; g1.fillStyle = '#f1f5f9'; g1.textAlign = 'left';
      g1.fillText(sc.leftTitle || 'Phương án A', 120, 74);
      g1.font = '500 24px "Be Vietnam Pro", sans-serif'; g1.fillStyle = 'rgba(148,163,184,0.88)';
      g1.fillText((sc.leftNote || sc.items[0] || '').slice(0, 42), 120, 110);
      g1.fillStyle = !botActive ? th.danger : 'rgba(148,163,184,0.32)';
      g1.beginPath(); g1.arc(106, 212, 42, 0, Math.PI * 2); g1.fill();
      drawWaveformBars(g1, 182, 174, 710, 76, 34, clamp01(p / 0.44), '#cbd5e1', 'rgba(148,163,184,0.24)', elapsedSec, !botActive);
      g1.restore(); topMesh.userData.tex.needsUpdate = true;

      const g2 = botMesh.userData.ctx;
      g2.clearRect(0, 0, 960, 328);
      g2.fillStyle = botActive ? '#ffffff' : 'rgba(241,245,249,0.92)';
      drawRoundRect(g2, 8, 8, 944, 312, 30); g2.fill();
      g2.strokeStyle = botActive ? th.primary : 'rgba(148,163,184,0.35)'; g2.lineWidth = botActive ? 6 : 3; g2.stroke();
      g2.font = '800 34px "Be Vietnam Pro", sans-serif'; g2.fillStyle = '#07142c'; g2.textAlign = 'left';
      g2.fillText(sc.rightTitle || 'Phương án B', 84, 74);
      g2.font = '600 24px "Be Vietnam Pro", sans-serif'; g2.fillStyle = '#334155';
      g2.fillText((sc.rightNote || sc.items[1] || '').slice(0, 42), 84, 110);
      const btnGrad = g2.createLinearGradient(64, 170, 148, 254);
      btnGrad.addColorStop(0, th.ctaFrom); btnGrad.addColorStop(1, th.ctaTo);
      g2.fillStyle = btnGrad; g2.beginPath(); g2.arc(106, 212, 44, 0, Math.PI * 2); g2.fill();
      const p2 = botActive ? clamp01((p - 0.44) / 0.5) : 0;
      drawWaveformBars(g2, 182, 172, 710, 80, 34, p2, th.ctaFrom, 'rgba(15,23,42,0.14)', elapsedSec, botActive);
      botMesh.userData.tex.needsUpdate = true;
    }
  };
}

// 3. Tag Cloud Prompt Box
function buildTagCloudScene(sc, th) {
  const cw = 4.35, ch = 1.18;
  const centerCard = makeTexturedPlane(makeCanvas(960, 260), cw, ch);
  const shadow = makeShadowPlane(cw, ch, 0.72); shadow.position.set(0.14, -0.18, -0.28);

  const grp = new THREE.Group();
  grp.add(shadow);
  grp.add(makeCardSlab(cw, ch, 0.14, th.primaryHex, th.primaryHex, 0.22));
  grp.add(centerCard);
  grp.position.set(0, 0.0, 0.2); stageRoot.add(grp);

  const rawTags = sc.tags && sc.tags.length ? sc.tags : (sc.items.length ? sc.items.map(s => `[${s}]`) : ['[Tự động]', '[Chính xác]', '[Tốc độ]']);
  const anchors = [
    { x: -1.25, y: 1.18, z: 0.98 },
    { x: 1.25, y: 1.02, z: -0.45 },
    { x: -1.15, y: -1.12, z: 1.18 },
    { x: 1.18, y: -1.16, z: 0.65 },
    { x: 0.0, y: 1.65, z: -0.7 }
  ];
  const tagMeshes = [];
  rawTags.slice(0, 5).forEach((t, i) => {
    const info = drawTagPillCanvas(t, th, i % 3 === 1 ? 'glow_blue' : 'dark');
    const m = makeTexturedPlane(info.canvas, info.worldW, info.worldH);
    const a = anchors[i % anchors.length];
    m.position.set(a.x, a.y, a.z); m.userData.anchor = a;
    stageRoot.add(m); tagMeshes.push(m);
  });

  let lastDraw = -1;
  return {
    update(p, elapsedSec) {
      const enter = easeOutBack(clamp01(p * 3.0));
      grp.scale.setScalar(0.8 + enter * 0.2);
      grp.rotation.y = Math.sin(elapsedSec * 0.85) * 0.12;
      grp.rotation.x = Math.cos(elapsedSec * 0.65) * 0.06;

      tagMeshes.forEach((m, idx) => {
        const tp = clamp01((p - (0.12 + idx * 0.14)) * 4.5);
        m.scale.setScalar(tp > 0 ? easeOutBack(tp) : 0.001);
        m.material.opacity = tp;
        const a = m.userData.anchor;
        m.position.y = a.y + Math.sin(elapsedSec * 1.9 + idx * 1.3) * 0.09;
        m.position.x = a.x + Math.cos(elapsedSec * 1.1 + idx) * 0.05;
        m.rotation.y = -grp.rotation.y * 0.6 + Math.sin(elapsedSec * 0.9 + idx) * 0.1;
        if (tp > 0.15 && state.isPlaying && state.lastPopStep < idx) { state.lastPopStep = idx; playSfx('pop'); }
      });

      if (lastDraw >= 0 && Math.abs(elapsedSec - lastDraw) < 0.04 && p > 0.02) return;
      lastDraw = elapsedSec;

      const g = centerCard.userData.ctx;
      g.clearRect(0, 0, 960, 260);
      g.fillStyle = '#ffffff'; drawRoundRect(g, 8, 8, 944, 244, 34); g.fill();
      g.strokeStyle = th.primary; g.lineWidth = 4; g.stroke();
      drawTopicIllustration(g, sc.icon, 118, 130, 140, th, elapsedSec);

      const full = sc.prompt || sc.voice || sc.title;
      const typed = full.slice(0, Math.max(2, Math.floor(full.length * clamp01(p * 1.8))));
      g.font = '700 34px "Be Vietnam Pro", sans-serif';
      g.fillStyle = '#07142c'; g.textAlign = 'left';
      const lines = wrapLines(g, typed, 720).slice(0, 2);
      const startY = lines.length === 1 ? 142 : 112;
      lines.forEach((ln, i) => g.fillText(ln, 204, startY + i * 52));
      centerCard.userData.tex.needsUpdate = true;
    }
  };
}

// 4. Mood Focus — Orbiting 3D Rings + 52 Keyword Illustrations + Stat Callout
function buildMoodFocusScene(sc, th) {
  const w = 3.2, h = 3.2;
  const mesh = makeTexturedPlane(makeCanvas(640, 640), w, h);
  const shadow = makeShadowPlane(w, h, 0.72); shadow.position.set(0.16, -0.22, -0.4);

  const grp = new THREE.Group();
  grp.add(shadow); grp.add(mesh);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.92, 0.036, 14, 72),
    new THREE.MeshBasicMaterial({ color: th.primaryHex, transparent: true, opacity: 0.56 })
  );
  ring.rotation.x = Math.PI * 0.38; grp.add(ring);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.36, 0.022, 12, 64),
    new THREE.MeshBasicMaterial({ color: th.secondaryHex, transparent: true, opacity: 0.36 })
  );
  ring2.rotation.set(Math.PI * 0.58, 0.3, 0); grp.add(ring2);

  stageRoot.add(grp);

  let lastDraw = -1;
  return {
    update(p, elapsedSec) {
      const enter = easeOutBack(clamp01(p * 2.8));
      grp.scale.setScalar(0.7 + enter * 0.3);
      grp.rotation.y = Math.sin(elapsedSec * 0.95) * 0.24;
      grp.rotation.x = Math.cos(elapsedSec * 0.65) * 0.06;
      grp.position.y = Math.sin(elapsedSec * 1.2) * 0.09;
      ring.rotation.z = elapsedSec * 0.85;
      ring2.rotation.z = -elapsedSec * 0.55;

      if (lastDraw >= 0 && Math.abs(elapsedSec - lastDraw) < 0.033 && p > 0.02) return;
      lastDraw = elapsedSec;

      const g = mesh.userData.ctx;
      g.clearRect(0, 0, 640, 640);
      const rad = g.createRadialGradient(320, 300, 20, 320, 320, 240);
      rad.addColorStop(0, th.cardBgTop); rad.addColorStop(1, th.cardBg);
      g.fillStyle = rad; g.beginPath(); g.arc(320, 320, 230, 0, Math.PI * 2); g.fill();
      g.strokeStyle = th.primary + 'AA'; g.lineWidth = 5; g.stroke();

      drawTopicIllustration(g, sc.icon, 320, 285, 290, th, elapsedSec);

      if (sc.stat) {
        g.font = '900 54px "JetBrains Mono", monospace';
        g.fillStyle = '#ffffff'; g.textAlign = 'center';
        g.fillText(sc.stat, 320, 486);
      }
      mesh.userData.tex.needsUpdate = true;
    }
  };
}

// 5. 3D Browser / Showcase Frame
function buildBrowserFrameScene(sc, th) {
  const w = 4.42, h = 3.12;
  const mesh = makeTexturedPlane(makeCanvas(1000, 706), w, h);
  const shadow = makeShadowPlane(w, h, 0.82); shadow.position.set(0.18, -0.24, -0.38);

  const grp = new THREE.Group();
  grp.add(shadow);
  grp.add(makeCardSlab(w, h, 0.15, 0x334155, th.primaryHex, 0.12));
  grp.add(mesh);
  grp.position.set(0, 0.02, 0.1); stageRoot.add(grp);

  let lastDraw = -1;
  return {
    update(p, elapsedSec) {
      const enter = easeOutBack(clamp01(p * 3.0));
      grp.scale.setScalar(0.86 + enter * 0.12 + p * 0.12);
      grp.rotation.y = (1 - easeOutCubic(clamp01(p * 2.4))) * 0.42 + Math.sin(elapsedSec * 0.75) * 0.11;
      grp.rotation.x = 0.08 + Math.cos(elapsedSec * 0.6) * 0.04;

      if (lastDraw >= 0 && Math.abs(elapsedSec - lastDraw) < 0.04 && p > 0.02) return;
      lastDraw = elapsedSec;

      const g = mesh.userData.ctx;
      const W = 1000, H = 706;
      g.clearRect(0, 0, W, H);
      g.fillStyle = '#f8fafc'; drawRoundRect(g, 8, 8, W - 16, H - 16, 26); g.fill();
      g.fillStyle = '#e2e8f0'; drawRoundRect(g, 8, 8, W - 16, 68, 24); g.fill(); g.fillRect(8, 48, W - 16, 28);
      ['#f87171', '#fbbf24', '#34d399'].forEach((col, i) => {
        g.fillStyle = col; g.beginPath(); g.arc(46 + i * 26, 42, 8.5, 0, Math.PI * 2); g.fill();
      });
      g.fillStyle = '#ffffff'; drawRoundRect(g, 148, 22, W - 210, 40, 20); g.fill();
      g.font = '600 22px "JetBrains Mono", monospace'; g.fillStyle = '#334155'; g.textAlign = 'left';
      g.fillText(sc.url || 'reels-studio-3d.app', 176, 49);

      const vx = 16, vy = 84, vw = W - 32, vh = H - 100;
      g.save(); drawRoundRect(g, vx, vy, vw, vh, 16); g.clip();
      if (sc.imageObj) {
        const img = sc.imageObj;
        const iw = img.naturalWidth || img.width || 1, ih = img.naturalHeight || img.height || 1;
        const kbZoom = 1 + p * 0.14;
        const ir = iw / ih, br = vw / vh;
        let dw = vw * kbZoom, dh = vh * kbZoom;
        if (ir > br) dw = dh * ir; else dh = dw / ir;
        g.drawImage(img, vx + (vw - dw) / 2, vy + (vh - dh) / 2, dw, dh);
      } else {
        g.fillStyle = th.cardBg; g.fillRect(vx, vy, vw, vh);
        drawTopicIllustration(g, sc.icon, vx + 185, vy + vh / 2, 260, th, elapsedSec);
        g.font = '800 38px "Be Vietnam Pro", sans-serif'; g.fillStyle = '#ffffff'; g.textAlign = 'left';
        wrapLines(g, sc.title, 560).slice(0, 2).forEach((ln, i) => g.fillText(ln, vx + 350, vy + 185 + i * 52));
        g.font = '600 26px "Be Vietnam Pro", sans-serif'; g.fillStyle = th.accentBright;
        g.fillText((sc.hint || sc.items[0] || sc.voice).slice(0, 42), vx + 350, vy + 330);
      }
      g.restore(); mesh.userData.tex.needsUpdate = true;
    }
  };
}

// 6. Real 3D Extruded Bar Chart
function buildBar3DScene(sc, th) {
  const grp = new THREE.Group(); grp.position.set(0, -0.35, 0); stageRoot.add(grp);

  const labelA = (sc.items && sc.items[0]) || 'Mức 1: 40%';
  const labelB = (sc.items && sc.items[1]) || 'Mức 2: 83%';
  const mA = String(labelA).match(/(\d+(?:[.,]\d+)?)\s*(%|X|p|phút|giây|h|giờ|triệu|tỷ)?/i);
  const mB = String(labelB).match(/(\d+(?:[.,]\d+)?)\s*(%|X|p|phút|giây|h|giờ|triệu|tỷ)?/i);
  const numA = mA ? parseFloat(mA[1].replace(',', '.')) : 1;
  const numB = mB ? parseFloat(mB[1].replace(',', '.')) : 1;
  const dispA = mA ? (mA[1] + (mA[2] ? (mA[2].toLowerCase() === 'phút' ? 'p' : mA[2]) : '')) : '';
  const dispB = mB ? (mB[1] + (mB[2] ? (mB[2].toLowerCase() === 'phút' ? 'p' : mB[2]) : '')) : '';
  const maxN = Math.max(numA, numB, 0.01);
  const targetH1 = Math.max(0.48, (numA / maxN) * 2.75);
  const targetH2 = Math.max(0.42, (numB / maxN) * 2.75);
  const isReduction = String(sc.stat || '').trim().startsWith('-') || numA > numB;

  const baseMesh = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.24, 1.65),
    new THREE.MeshStandardMaterial({ color: th.slabHex, roughness: 0.32, metalness: 0.58 })
  );
  baseMesh.position.set(0, -1.12, 0); grp.add(baseMesh);

  const barA = new THREE.Mesh(
    new THREE.BoxGeometry(1.06, 1.0, 0.96),
    new THREE.MeshStandardMaterial({
      color: isReduction ? 0xfb7185 : 0x64748b, roughness: 0.22, metalness: 0.36,
      emissive: isReduction ? 0x4c0d1f : 0x0f172a, emissiveIntensity: 0.48
    })
  );
  barA.position.set(-1.02, -0.5, 0); grp.add(barA);

  const barB = new THREE.Mesh(
    new THREE.BoxGeometry(1.06, 1.0, 0.96),
    new THREE.MeshStandardMaterial({
      color: th.primaryHex, roughness: 0.18, metalness: 0.42,
      emissive: th.primaryHex, emissiveIntensity: 0.34
    })
  );
  barB.position.set(1.02, -0.5, 0); grp.add(barB);

  let valAMesh = null, valBMesh = null;
  if (dispA) {
    const va = drawTagPillCanvas(dispA.toUpperCase(), th, 'dark');
    valAMesh = makeTexturedPlane(va.canvas, va.worldW * 0.92, va.worldH * 0.92);
    valAMesh.position.set(-1.02, 0.5, 0.2); grp.add(valAMesh);
  }
  if (dispB) {
    const vb = drawTagPillCanvas(dispB.toUpperCase(), th, 'white');
    valBMesh = makeTexturedPlane(vb.canvas, vb.worldW * 0.92, vb.worldH * 0.92);
    valBMesh.position.set(1.02, 0.5, 0.2); grp.add(valBMesh);
  }

  const statInfo = drawTagPillCanvas(sc.stat || 'SO SÁNH', th, 'glow_blue');
  const statMesh = makeTexturedPlane(statInfo.canvas, statInfo.worldW * 1.42, statInfo.worldH * 1.42);
  statMesh.position.set(0, 2.38, 0.72); grp.add(statMesh);

  const lblCanvas = makeCanvas(920, 140);
  const lg = lblCanvas.getContext('2d');
  lg.font = '700 32px "Be Vietnam Pro", sans-serif'; lg.textAlign = 'center'; lg.fillStyle = '#e2e8f0';
  wrapLines(lg, labelA, 380).slice(0, 2).forEach((ln, i) => lg.fillText(ln, 230, 56 + i * 42));
  lg.fillStyle = th.accentBright;
  wrapLines(lg, labelB, 380).slice(0, 2).forEach((ln, i) => lg.fillText(ln, 690, 56 + i * 42));
  const lblMesh = makeTexturedPlane(lblCanvas, 4.35, 0.66); lblMesh.position.set(0, -1.7, 0.45); grp.add(lblMesh);

  return {
    update(p, elapsedSec) {
      const grow = easeOutCubic(clamp01(p * 2.1));
      const h1 = Math.max(0.05, targetH1 * grow), h2 = Math.max(0.05, targetH2 * grow);
      barA.scale.y = h1; barA.position.y = -1.0 + h1 / 2;
      barB.scale.y = h2; barB.position.y = -1.0 + h2 / 2;
      grp.rotation.y = -0.34 + Math.sin(elapsedSec * 0.85) * 0.16;
      grp.rotation.x = 0.24 + Math.cos(elapsedSec * 0.6) * 0.05;
      if (valAMesh) { valAMesh.position.y = -1.0 + h1 + 0.45; valAMesh.material.opacity = clamp01((p - 0.15) * 4); valAMesh.rotation.y = -grp.rotation.y * 0.65; }
      if (valBMesh) { valBMesh.position.y = -1.0 + h2 + 0.45; valBMesh.material.opacity = clamp01((p - 0.25) * 4); valBMesh.rotation.y = -grp.rotation.y * 0.65; }
      const sp = easeOutBack(clamp01((p - 0.35) * 4));
      statMesh.scale.setScalar(sp > 0 ? sp : 0.001);
      statMesh.position.y = 2.34 + Math.sin(elapsedSec * 2.5) * 0.07;
      statMesh.rotation.y = -grp.rotation.y * 0.6;
      if (p > 0.36 && state.isPlaying && state.lastPopStep < 1) { state.lastPopStep = 1; playSfx('chime'); }
    }
  };
}

// 7. 3D Layered Z-Depth Node Flow
function buildNode3DScene(sc, th) {
  const items = (sc.items && sc.items.length ? sc.items : ['Bước 1', 'Bước 2', 'Bước 3']).slice(0, 3);
  const coords = [
    { x: -0.46, y: 1.25, z: -0.62 },
    { x: 0.36, y: 0.05, z: 0.22 },
    { x: -0.26, y: -1.15, z: 0.92 }
  ];
  const nodeMeshes = [];
  items.forEach((txt, idx) => {
    const c = makeCanvas(760, 200); const g = c.getContext('2d');
    const isLast = idx === items.length - 1;
    g.fillStyle = isLast ? '#ffffff' : th.cardBgTop;
    drawRoundRect(g, 8, 8, 744, 184, 30); g.fill();
    g.strokeStyle = isLast ? th.primary : th.cardBorder; g.lineWidth = isLast ? 5 : 3; g.stroke();

    const nbGrad = g.createLinearGradient(36, 56, 120, 144);
    nbGrad.addColorStop(0, th.ctaFrom); nbGrad.addColorStop(1, th.ctaTo);
    g.fillStyle = nbGrad; g.beginPath(); g.arc(82, 100, 40, 0, Math.PI * 2); g.fill();
    g.font = '900 40px "Be Vietnam Pro", sans-serif'; g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(`${idx + 1}`, 82, 102);

    g.font = '700 34px "Be Vietnam Pro", sans-serif'; g.fillStyle = isLast ? '#07142c' : '#f8fafc'; g.textAlign = 'left';
    const cleanTxt = String(txt).replace(/^\d+[\.)]\s*/, '');
    g.fillText(wrapLines(g, cleanTxt, 560)[0] || cleanTxt, 148, 102);

    const grp = new THREE.Group();
    const sh = makeShadowPlane(3.65, 0.96, 0.72); sh.position.set(0.14, -0.18, -0.28); grp.add(sh);
    grp.add(makeCardSlab(3.65, 0.96, 0.13, isLast ? th.primaryHex : th.slabHex, th.primaryHex, isLast ? 0.28 : 0.15));
    grp.add(makeTexturedPlane(c, 3.65, 0.96));
    grp.position.set(coords[idx].x, coords[idx].y, coords[idx].z);
    stageRoot.add(grp); nodeMeshes.push(grp);
  });

  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 18), new THREE.MeshBasicMaterial({ color: th.primaryHex }));
  stageRoot.add(orb);
  const line = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(coords.map(c => new THREE.Vector3(c.x, c.y, c.z - 0.1))),
    new THREE.LineBasicMaterial({ color: th.primaryHex, transparent: true, opacity: 0.75 })
  );
  stageRoot.add(line);

  return {
    update(p, elapsedSec) {
      nodeMeshes.forEach((grp, idx) => {
        const tp = clamp01((p - idx * 0.22) * 4.2);
        grp.scale.setScalar(tp > 0 ? easeOutBack(tp) : 0.001);
        grp.rotation.y = (idx % 2 === 0 ? 0.20 : -0.18) + Math.sin(elapsedSec * 0.9 + idx) * 0.07;
        grp.position.y = coords[idx].y + Math.sin(elapsedSec * 1.4 + idx) * 0.04;
        if (tp > 0.15 && state.isPlaying && state.lastPopStep < idx) { state.lastPopStep = idx; playSfx('pulse'); }
      });
      const maxSeg = Math.max(1, coords.length - 1);
      const seg = (elapsedSec * 0.95) % maxSeg;
      const i0 = Math.floor(seg), frac = seg - i0;
      const a = coords[i0], b = coords[Math.min(coords.length - 1, i0 + 1)];
      orb.position.set(a.x + (b.x - a.x) * frac, a.y + (b.y - a.y) * frac, a.z + (b.z - a.z) * frac + 0.14);
      orb.scale.setScalar(1 + Math.sin(elapsedSec * 10) * 0.22);
    }
  };
}

// 8. Spotlight Stat Centerpiece (Bold metric + dynamic topic icon)
function buildSpotlightStatScene(sc, th) {
  const w = 4.2, h = 2.65;
  const mesh = makeTexturedPlane(makeCanvas(920, 580), w, h);
  const sh = makeShadowPlane(w, h, 0.8); sh.position.set(0.16, -0.22, -0.34);

  const grp = new THREE.Group();
  grp.add(sh);
  grp.add(makeCardSlab(w, h, 0.16, th.slabHex, th.primaryHex, 0.25));
  grp.add(mesh);
  grp.position.set(0, 0.08, 0.25); stageRoot.add(grp);

  let lastDraw = -1;
  return {
    update(p, elapsedSec) {
      const enter = easeOutBack(clamp01(p * 3.0));
      grp.scale.setScalar(0.78 + enter * 0.22);
      grp.rotation.y = Math.sin(elapsedSec * 0.8) * 0.15;
      grp.rotation.x = Math.cos(elapsedSec * 0.6) * 0.05;

      if (lastDraw >= 0 && Math.abs(elapsedSec - lastDraw) < 0.033 && p > 0.02) return;
      lastDraw = elapsedSec;

      const g = mesh.userData.ctx;
      const W = 920, H = 580;
      g.clearRect(0, 0, W, H);
      const grad = g.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, th.cardBgTop); grad.addColorStop(1, th.cardBg);
      g.fillStyle = grad; drawRoundRect(g, 10, 10, W - 20, H - 20, 34); g.fill();
      g.strokeStyle = th.primary; g.lineWidth = 4; g.stroke();

      drawTopicIllustration(g, sc.icon, 185, 290, 250, th, elapsedSec);

      g.font = '900 132px "JetBrains Mono", monospace';
      g.fillStyle = th.primary; g.textAlign = 'left';
      g.fillText(sc.stat || '100%', 355, 240);

      g.font = '600 30px "Be Vietnam Pro", sans-serif';
      g.fillStyle = '#f1f5f9';
      wrapLines(g, sc.subNote || sc.items[0] || sc.voice, 510).slice(0, 3).forEach((ln, i) => g.fillText(ln, 355, 336 + i * 44));
      mesh.userData.tex.needsUpdate = true;
    }
  };
}

// 9. Cascading 3D Ribbon List
function buildRibbonListScene(sc, th) {
  const items = (sc.items && sc.items.length ? sc.items : ['Ý 1', 'Ý 2', 'Ý 3']).slice(0, 3);
  const ribbons = [];
  items.forEach((txt, idx) => {
    const rw = 4.25, rh = 0.92;
    const c = makeCanvas(920, 200); const g = c.getContext('2d');
    g.fillStyle = idx === 0 ? '#ffffff' : th.cardBgTop;
    drawRoundRect(g, 8, 8, 904, 184, 28); g.fill();
    g.strokeStyle = idx === 0 ? th.primary : th.cardBorder; g.lineWidth = idx === 0 ? 5 : 3; g.stroke();
    drawTopicIllustration(g, sc.icon, 104, 100, 128, th, idx * 0.7);
    g.font = '700 36px "Be Vietnam Pro", sans-serif';
    g.fillStyle = idx === 0 ? '#07142c' : '#ffffff'; g.textAlign = 'left';
    g.fillText(wrapLines(g, txt, 730)[0] || txt, 184, 112);

    const gRow = new THREE.Group();
    const sh = makeShadowPlane(rw, rh, 0.68); sh.position.set(0.12, -0.14, -0.22); gRow.add(sh);
    gRow.add(makeCardSlab(rw, rh, 0.11, idx === 0 ? th.primaryHex : th.slabHex, th.primaryHex, 0.18));
    gRow.add(makeTexturedPlane(c, rw, rh));
    gRow.position.set(0, 1.15 - idx * 1.16, -0.4 + idx * 0.45);
    stageRoot.add(gRow); ribbons.push(gRow);
  });

  return {
    update(p, elapsedSec) {
      ribbons.forEach((rGrp, idx) => {
        const tp = clamp01((p - idx * 0.18) * 4.0);
        rGrp.scale.setScalar(tp > 0 ? easeOutBack(tp) : 0.001);
        rGrp.material && (rGrp.material.opacity = tp);
        rGrp.rotation.y = (idx % 2 === 0 ? -0.14 : 0.14) + Math.sin(elapsedSec * 0.9 + idx) * 0.06;
        if (tp > 0.15 && state.isPlaying && state.lastPopStep < idx) { state.lastPopStep = idx; playSfx('pop'); }
      });
    }
  };
}

// 10. WOW Starburst & Glowing Offer / CTA Card
function buildWowCtaScene(sc, th) {
  const rayCanvas = makeCanvas(800, 800);
  const rg = rayCanvas.getContext('2d');
  rg.translate(400, 400);
  for (let i = 0; i < 16; i++) {
    rg.rotate((Math.PI * 2) / 16);
    const gr = rg.createLinearGradient(0, 0, 0, -390);
    gr.addColorStop(0, th.primary + '99'); gr.addColorStop(0.55, th.primary + '25'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    rg.fillStyle = gr; rg.beginPath(); rg.moveTo(0, 0); rg.lineTo(-26, -390); rg.lineTo(26, -390); rg.closePath(); rg.fill();
  }
  const rayMesh = makeTexturedPlane(rayCanvas, 4.9, 4.9, { blending: THREE.AdditiveBlending });
  rayMesh.position.set(0, 0.2, -0.5); stageRoot.add(rayMesh);

  const wowCanvas = makeCanvas(780, 260);
  const wg = wowCanvas.getContext('2d');
  const wowTxt = sc.stat || 'CHỐT!';
  let wowSize = 180;
  wg.font = `900 ${wowSize}px "Be Vietnam Pro", sans-serif`;
  while (wg.measureText(wowTxt).width > 690 && wowSize > 90) { wowSize -= 10; wg.font = `900 ${wowSize}px "Be Vietnam Pro", sans-serif`; }
  wg.textAlign = 'center'; wg.textBaseline = 'middle';
  const wGrad = wg.createLinearGradient(120, 40, 660, 220);
  wGrad.addColorStop(0, th.accentBright); wGrad.addColorStop(0.5, th.primary); wGrad.addColorStop(1, '#ffffff');
  wg.shadowColor = th.primary; wg.shadowBlur = 32; wg.fillStyle = wGrad;
  wg.fillText(wowTxt, 390, 134);
  const wowMesh = makeTexturedPlane(wowCanvas, 4.2, 1.4); wowMesh.position.set(0, 0.3, 0.45); stageRoot.add(wowMesh);

  const ow = 4.1, oh = 1.82;
  const cardCanvas = makeCanvas(860, 380); const cg = cardCanvas.getContext('2d');
  const cGrad = cg.createLinearGradient(0, 0, 860, 380);
  cGrad.addColorStop(0, th.ctaFrom); cGrad.addColorStop(1, th.ctaTo);
  cg.fillStyle = cGrad; drawRoundRect(cg, 14, 14, 832, 352, 42); cg.fill();
  cg.strokeStyle = 'rgba(255,255,255,0.48)'; cg.lineWidth = 4; cg.stroke();
  drawTopicIllustration(cg, sc.icon, 135, 190, 190, th, 0.4);
  cg.font = '600 32px "Be Vietnam Pro", sans-serif'; cg.fillStyle = 'rgba(255,255,255,0.92)'; cg.textAlign = 'center';
  cg.fillText(sc.offerLabel || 'Điểm chốt đáng nhớ', 500, 92);
  cg.font = '900 102px "Be Vietnam Pro", sans-serif'; cg.fillStyle = '#ffffff';
  cg.fillText(sc.offerBig || sc.stat || 'CHỐT!', 500, 214);
  if (sc.offerSub) {
    cg.font = '800 28px "Be Vietnam Pro", sans-serif';
    const subW = cg.measureText(sc.offerSub).width + 40;
    cg.fillStyle = '#ffffff'; drawRoundRect(cg, 500 - subW / 2, 268, subW, 52, 15); cg.fill();
    cg.fillStyle = th.ctaTo; cg.fillText(sc.offerSub, 500, 303);
  }

  const offerGrp = new THREE.Group();
  const oSh = makeShadowPlane(ow, oh, 0.8); oSh.position.set(0.14, -0.22, -0.34); offerGrp.add(oSh);
  offerGrp.add(makeCardSlab(ow, oh, 0.16, th.slabHex, th.primaryHex, 0.28));
  offerGrp.add(makeTexturedPlane(cardCanvas, ow, oh));
  offerGrp.position.set(0, 0.35, 0.3); stageRoot.add(offerGrp);

  let ribbonMesh = null;
  if (sc.ribbon) {
    const rb = drawTagPillCanvas(sc.ribbon, th, 'glow_blue');
    ribbonMesh = makeTexturedPlane(rb.canvas, rb.worldW * 0.86, rb.worldH * 0.86);
    ribbonMesh.position.set(1.42, 1.25, 0.9); ribbonMesh.rotation.z = 0.08; stageRoot.add(ribbonMesh);
  }

  const ctaInfo = drawTagPillCanvas(sc.cta || 'Lưu video áp dụng ngay →', th, 'white');
  const ctaScale = Math.min(1.42, 4.25 / Math.max(0.1, ctaInfo.worldW));
  const ctaMesh = makeTexturedPlane(ctaInfo.canvas, ctaInfo.worldW * ctaScale, ctaInfo.worldH * ctaScale);
  ctaMesh.position.set(0, -1.08, 0.72); stageRoot.add(ctaMesh);

  return {
    update(p, elapsedSec) {
      const phase2 = p >= 0.38;
      rayMesh.rotation.z = elapsedSec * 0.35;
      const p1Scale = easeOutBack(clamp01(p * 3.8));
      const p1Fade = phase2 ? clamp01(1 - (p - 0.38) * 5) : 1;
      rayMesh.material.opacity = 0.68 * p1Fade;
      wowMesh.scale.setScalar(phase2 ? (1 + (p - 0.38) * 0.5) : p1Scale);
      wowMesh.material.opacity = p1Fade;
      wowMesh.rotation.y = Math.sin(elapsedSec * 1.2) * 0.12;

      const p2 = clamp01((p - 0.36) * 3.6);
      offerGrp.scale.setScalar(p2 > 0 ? easeOutBack(p2) : 0.001);
      offerGrp.rotation.y = Math.sin(elapsedSec * 0.85) * 0.14;
      offerGrp.rotation.x = Math.cos(elapsedSec * 0.6) * 0.06;
      ctaMesh.scale.setScalar(p2 > 0 ? easeOutBack(clamp01((p - 0.44) * 3.8)) : 0.001);
      if (ribbonMesh) ribbonMesh.scale.setScalar(p2 > 0 ? easeOutBack(clamp01((p - 0.52) * 4.2)) : 0.001);

      if (phase2 && state.isPlaying && state.lastPopStep < 2) { state.lastPopStep = 2; playSfx('chime'); }
    }
  };
}

function buildSceneIn3D(sc, th) {
  disposeStageRoot();
  if (!stageRoot) return;
  if (sc.imageObj) activeController = buildBrowserFrameScene(sc, th);
  else if (sc.layout === 'split_compare') activeController = buildSplitCompareScene(sc, th);
  else if (sc.layout === 'tag_cloud') activeController = buildTagCloudScene(sc, th);
  else if (sc.layout === 'mood_focus') activeController = buildMoodFocusScene(sc, th);
  else if (sc.layout === 'browser_frame') activeController = buildBrowserFrameScene(sc, th);
  else if (sc.layout === 'bar_3d') activeController = buildBar3DScene(sc, th);
  else if (sc.layout === 'node_3d') activeController = buildNode3DScene(sc, th);
  else if (sc.layout === 'spotlight_stat') activeController = buildSpotlightStatScene(sc, th);
  else if (sc.layout === 'ribbon_list') activeController = buildRibbonListScene(sc, th);
  else if (sc.layout === 'wow_cta') activeController = buildWowCtaScene(sc, th);
  else activeController = buildEditorialCardScene(sc, th);
}

/* ==========================================================================
   CRISP 2D OVERLAY (NO PROGRESS BAR, NO BOXED SENTENCES — ONLY KEYWORDS!)
   ========================================================================== */
function drawTopHeaderOverlay(context, sc, th) {
  const enter = easeOutCubic(clamp01(state.sceneProgress * 4.5));
  const dy = (1 - enter) * 26;

  const chInput = document.getElementById('channelName');
  const chName = ((chInput && chInput.value) || '@TramAIVanPhong').trim();
  context.save();
  context.font = '700 26px "Be Vietnam Pro", sans-serif';
  context.fillStyle = 'rgba(226, 232, 240, 0.56)';
  context.textAlign = 'center';
  context.fillText(chName, 540, 148);

  context.globalAlpha = 0.25 + enter * 0.75;
  context.font = '800 28px "Be Vietnam Pro", sans-serif';
  const bText = sc.badge || 'ĐIỂM NHẤN';
  const bw = context.measureText(bText).width + 58;
  context.fillStyle = 'rgba(8, 25, 58, 0.85)';
  drawRoundRect(context, 540 - bw / 2, 188 + dy, bw, 54, 27); context.fill();
  context.strokeStyle = th.primary + '99'; context.lineWidth = 2.5; context.stroke();
  context.fillStyle = th.accentBright; context.fillText(bText, 540, 224 + dy);

  const titleStr = sc.title || '';
  const accentPhrase = (sc.accent || '').trim();
  context.font = '800 58px "Be Vietnam Pro", sans-serif';
  context.shadowColor = 'rgba(0,0,0,0.45)'; context.shadowBlur = 14;
  const lines = wrapLines(context, titleStr, 920).slice(0, 2);
  lines.forEach((ln, idx) => {
    const ly = 324 + idx * 72 + dy;
    if (accentPhrase && ln.toLowerCase().includes(accentPhrase.toLowerCase())) {
      const pos = ln.toLowerCase().indexOf(accentPhrase.toLowerCase());
      const before = ln.slice(0, pos);
      const mid = ln.slice(pos, pos + accentPhrase.length);
      const after = ln.slice(pos + accentPhrase.length);
      let cx = 540 - context.measureText(ln).width / 2;
      context.textAlign = 'left';
      context.fillStyle = '#ffffff'; context.fillText(before, cx, ly); cx += context.measureText(before).width;
      context.fillStyle = th.primary; context.fillText(mid, cx, ly); cx += context.measureText(mid).width;
      context.fillStyle = '#ffffff'; context.fillText(after, cx, ly);
    } else {
      context.textAlign = 'center';
      context.fillStyle = idx === lines.length - 1 && lines.length > 1 && !accentPhrase ? th.primary : '#ffffff';
      context.fillText(ln, 540, ly);
    }
  });
  context.restore();
}

function extractKeywordBursts(sc) {
  if (Array.isArray(sc.keywords) && sc.keywords.length > 0) {
    return sc.keywords.map(k => String(k).trim()).filter(Boolean).slice(0, 4);
  }
  const stopWords = new Set(['bây', 'giờ', 'mà', 'vẫn', 'còn', 'là', 'của', 'cho', 'với', 'những', 'các', 'một', 'trong', 'để', 'này', 'khi', 'thì', 'nhưng', 'vì', 'nên', 'bạn', 'tôi', 'họ', 'đang', 'sẽ', 'đã', 'cũng', 'rất', 'nhé', 'nha', 'đó', 'vào', 'ra', 'trên', 'dưới', 'cái', 'việc']);
  const tokens = String(sc.title || sc.voice || '')
    .replace(/[.,!?…:;()"]/g, '')
    .split(/\s+/)
    .filter(w => w.length > 1 && !stopWords.has(w.toLowerCase()));
  if (tokens.length <= 2) return [tokens.join(' ').toUpperCase() || sc.badge];
  const mid = Math.ceil(tokens.length / 2);
  return [
    tokens.slice(0, Math.min(2, mid)).join(' ').toUpperCase(),
    tokens.slice(Math.min(2, mid), Math.min(4, tokens.length)).join(' ').toUpperCase()
  ].filter(Boolean);
}

function drawBareKeywordOverlay(context, sc, th) {
  const bursts = extractKeywordBursts(sc);
  if (!bursts.length) return;
  const idx = Math.min(bursts.length - 1, Math.floor(state.sceneProgress * bursts.length));
  const localP = state.sceneProgress * bursts.length - idx;
  const text = bursts[idx];

  const pop = easeOutBack(clamp01(localP * 4.5));
  const scale = 0.86 + pop * 0.14;
  const alpha = localP > 0.88 && idx < bursts.length - 1 ? clamp01((1 - localP) * 8) : clamp01(localP * 5.5);

  context.save();
  context.translate(540, 1555);
  context.scale(scale, scale);
  context.globalAlpha = Math.max(0.15, alpha);
  let kwSize = 56;
  context.font = `800 ${kwSize}px "Be Vietnam Pro", sans-serif`;
  while (context.measureText(text).width > 940 && kwSize > 32) {
    kwSize -= 4;
    context.font = `800 ${kwSize}px "Be Vietnam Pro", sans-serif`;
  }
  context.textAlign = 'center';
  context.shadowColor = th.primary + '99'; context.shadowBlur = 22;

  const words = text.split(/\s+/);
  if (words.length >= 2) {
    const firstPart = words.slice(0, -1).join(' ') + ' ';
    const lastWord = words[words.length - 1];
    let cx = -context.measureText(firstPart + lastWord).width / 2;
    context.textAlign = 'left';
    context.fillStyle = '#ffffff'; context.fillText(firstPart, cx, 0); cx += context.measureText(firstPart).width;
    context.fillStyle = th.primary; context.fillText(lastWord, cx, 0);
  } else {
    context.fillStyle = th.primary; context.fillText(text, 0, 0);
  }
  context.restore();
}

function draw2DFallbackStage(context, sc, th, dt, elapsedSec) {
  const grad = context.createRadialGradient(540, 880, 40, 540, 880, 1080);
  grad.addColorStop(0, th.bgCenter); grad.addColorStop(0.55, th.bgMid); grad.addColorStop(1, th.bgOuter);
  context.fillStyle = grad; context.fillRect(0, 0, 1080, 1920);

  context.fillStyle = th.primary;
  state.fallbackParticles.forEach(pt => {
    pt.y -= pt.vy * dt;
    if (pt.y < -20) { pt.y = 1940; pt.x = Math.random() * 1080; }
    context.save(); context.globalAlpha = pt.alpha;
    context.beginPath(); context.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); context.fill();
    context.restore();
  });

  context.save();
  context.fillStyle = th.cardBgTop; drawRoundRect(context, 90, 580, 900, 620, 36); context.fill();
  context.strokeStyle = th.primary; context.lineWidth = 4; context.stroke();
  drawTopicIllustration(context, sc.icon, 540, 820, 260, th, elapsedSec);
  context.font = '700 36px "Be Vietnam Pro", sans-serif'; context.fillStyle = '#ffffff'; context.textAlign = 'center';
  wrapLines(context, sc.prompt || sc.items[0] || sc.voice, 760).slice(0, 2).forEach((ln, i) => context.fillText(ln, 540, 1030 + i * 50));
  context.restore();
}

/* ==========================================================================
   MASTER RENDER FRAME & ANTI-REPETITION VARIETY ENGINE
   ========================================================================== */
const VARIETY_LAYOUTS = [
  'editorial_card', 'split_clash', 'tag_cloud', 'mood_focus',
  'spotlight_stat', 'bar_3d', 'node_3d', 'ribbon_list', 'wow_cta'
];

const VALID_LAYOUTS = [
  'editorial_card', 'split_clash', 'tag_cloud', 'mood_focus',
  'browser_frame', 'bar_3d', 'node_3d', 'spotlight_stat',
  'ribbon_list', 'wow_cta'
];

const LEGACY_LAYOUT_MAP = {
  ui_player: 'editorial_card',
  hero_lottie: 'editorial_card',
  split_clash: 'split_clash',
  split_compare: 'split_clash',
  node_flow: 'node_3d',
  bar_compare: 'bar_3d',
  kinetic_stat: 'spotlight_stat',
  radial_gauge: 'mood_focus',
  cta_card: 'wow_cta'
};

function pickDistinctLayout(preferred, index, prevLayout, seedShift = 0) {
  let l = LEGACY_LAYOUT_MAP[preferred] || preferred || '';
  if (!VALID_LAYOUTS.includes(l)) {
    const pool = VARIETY_LAYOUTS;
    l = pool[(index + seedShift) % pool.length];
  }
  if (l === prevLayout) {
    const idx = VARIETY_LAYOUTS.indexOf(l);
    l = VARIETY_LAYOUTS[(Math.max(0, idx) + 1 + seedShift) % VARIETY_LAYOUTS.length];
  }
  return l;
}

function renderCompositeFrame(nowTs, dt) {
  if (!ctx) return;
  const th = THEMES[state.theme] || THEMES.cyan;
  const elapsedSec = nowTs * 0.001;
  const sc = state.scenes[state.activeSceneIdx] || state.scenes[0];
  if (!sc) return;

  if (state.isPlaying && state.lastTriggeredScene !== state.activeSceneIdx) {
    state.lastTriggeredScene = state.activeSceneIdx;
    state.lastPopStep = -1;
    triggerSceneCameraCut(state.activeSceneIdx);
    playSfx(state.activeSceneIdx === 0 ? 'sub_hit' : 'whoosh');
  }

  if (!window.gsap) {
    const damp = Math.pow(0.06, Math.min(0.1, dt));
    state.cameraImpulse.z *= damp; state.cameraImpulse.x *= damp;
    state.cameraImpulse.y *= damp; state.cameraImpulse.roll *= damp;
  }

  ctx.clearRect(0, 0, 1080, 1920);

  if (state.webglReady && !state.webglLost && renderer && scene3d && camera) {
    try {
      const wantKey = `${state.theme}_${state.activeSceneIdx}_${sc.layout}_${sc.icon}_${sc.imageObj ? 'img' : 'noimg'}_${sc.title}_${sc.stat}_${sc.stamp}_${(sc.items || []).join('|')}_${(sc.tags || []).join('|')}`;
      if (activeSceneKey !== wantKey) {
        activeSceneKey = wantKey;
        buildSceneIn3D(sc, th);
      }

      camera.position.x = Math.sin(elapsedSec * 0.55) * 0.45 + state.cameraImpulse.x;
      camera.position.y = Math.cos(elapsedSec * 0.45) * 0.24 + state.cameraImpulse.y;
      camera.position.z = CAM_Z + state.cameraImpulse.z;
      camera.lookAt(0, 0.02, 0);
      camera.rotation.z += state.cameraImpulse.roll;

      if (floorGridMesh && floorGridMesh.material.map) {
        floorGridMesh.material.map.offset.y -= dt * (state.isPlaying ? 0.52 : 0.16);
      }
      if (bgGeoGroup) {
        const tb = bgGeoGroup.getObjectByName('torusBg');
        const ol = bgGeoGroup.getObjectByName('octL');
        const or = bgGeoGroup.getObjectByName('octR');
        if (tb) { tb.rotation.z = elapsedSec * 0.12; tb.rotation.x = Math.sin(elapsedSec * 0.4) * 0.18; }
        if (ol) { ol.rotation.x = elapsedSec * 0.35; ol.rotation.y = elapsedSec * 0.48; }
        if (or) { or.rotation.x = -elapsedSec * 0.28; or.rotation.y = elapsedSec * 0.4; }
      }
      if (ghostCardLeft) {
        ghostCardLeft.position.y = 1.55 + Math.sin(elapsedSec * 0.7) * 0.18;
        ghostCardLeft.rotation.y = 0.4 + Math.sin(elapsedSec * 0.4) * 0.09;
      }
      if (ghostCardRight) {
        ghostCardRight.position.y = -1.55 + Math.cos(elapsedSec * 0.65) * 0.15;
        ghostCardRight.rotation.y = -0.38 + Math.cos(elapsedSec * 0.42) * 0.09;
      }
      if (bokehPoints) {
        const arr = bokehPoints.geometry.attributes.position.array;
        const spd = state.isPlaying ? 0.048 : 0.015;
        for (let i = 2; i < arr.length; i += 3) {
          arr[i] += spd;
          if (arr[i] > 6.5) arr[i] = -9.0;
        }
        bokehPoints.geometry.attributes.position.needsUpdate = true;
      }

      if (activeController && typeof activeController.update === 'function') {
        activeController.update(state.sceneProgress, elapsedSec);
      }

      renderer.render(scene3d, camera);
      ctx.drawImage(webglCanvas, 0, 0, 1080, 1920);
    } catch (e) {
      state.webglLost = true;
      updateLibStatusBadge();
      draw2DFallbackStage(ctx, sc, th, dt, elapsedSec);
    }
  } else {
    draw2DFallbackStage(ctx, sc, th, dt, elapsedSec);
  }

  drawTopHeaderOverlay(ctx, sc, th);
  const chkSub = document.getElementById('chkSubtitles');
  if (!chkSub || chkSub.checked) {
    drawBareKeywordOverlay(ctx, sc, th);
  }

  const overlayBadge = document.getElementById('sceneOverlayBadge');
  if (overlayBadge) overlayBadge.textContent = `${formatTime(state.currentTime)} / ${formatTime(state.totalDuration)}`;
  if (!state.isScrubbing) {
    const scrub = document.getElementById('timelineScrub');
    if (scrub && state.totalDuration > 0) {
      scrub.value = String(Math.round((state.currentTime / state.totalDuration) * 1000));
    }
  }
  const sLbl = document.getElementById('scrubSceneLabel');
  if (sLbl) sLbl.textContent = `Cảnh ${state.activeSceneIdx + 1}/${state.scenes.length}`;
  const cLbl = document.getElementById('scrubClockLabel');
  if (cLbl) cLbl.textContent = `${state.currentTime.toFixed(1)}s / ${state.totalDuration.toFixed(1)}s`;
}

function triggerSceneCameraCut(sceneIndex) {
  const side = sceneIndex % 2 === 0 ? 1 : -1;
  state.cameraImpulse.z = 2.15;
  state.cameraImpulse.x = side * 0.92;
  state.cameraImpulse.y = ((sceneIndex % 3) - 1) * 0.35;
  state.cameraImpulse.roll = side * 0.032;
  if (window.gsap && typeof window.gsap.to === 'function') {
    try {
      window.gsap.killTweensOf(state.cameraImpulse);
      window.gsap.to(state.cameraImpulse, { z: 0, x: 0, y: 0, roll: 0, duration: 0.72, ease: 'power3.out' });
    } catch (e) {}
  }
}

/* ==========================================================================
   WEB AUDIO ENGINE (USER AUDIO FILE + 8 SFX + SILENT KEEP-ALIVE)
   ========================================================================== */
function ensureAudioCtx() {
  try {
    if (!state.audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      state.audioCtx = new AC();
    }
    if (state.audioCtx.state === 'suspended') {
      const p = state.audioCtx.resume();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
    return state.audioCtx;
  } catch (e) { return null; }
}

function startSilentKeepAlive(ac, destNode) {
  stopSilentKeepAlive();
  if (!ac || !destNode) return;
  try {
    const buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const src = ac.createBufferSource();
    src.buffer = buf; src.loop = true; src.connect(destNode); src.start(0);
    state.keepAliveSource = src;
  } catch (e) {}
}

function stopSilentKeepAlive() {
  if (state.keepAliveSource) {
    try { state.keepAliveSource.stop(); } catch (e) {}
    try { state.keepAliveSource.disconnect(); } catch (e) {}
    state.keepAliveSource = null;
  }
}

function playSfx(type, destNode) {
  try {
    const ac = ensureAudioCtx();
    if (!ac) return;
    const targets = destNode
      ? [destNode]
      : (state.exportAudioDest && state.exportAudioDest !== ac.destination
        ? [ac.destination, state.exportAudioDest]
        : [ac.destination]);
    const connectAll = node => targets.forEach(t => node.connect(t));
    const now = ac.currentTime;

    if (type === 'sub_hit') {
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(140, now); osc.frequency.exponentialRampToValueAtTime(38, now + 0.36);
      g.gain.setValueAtTime(0.38, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.connect(g); connectAll(g); osc.start(now); osc.stop(now + 0.42);
    } else if (type === 'whoosh') {
      const sz = Math.max(1, Math.floor(ac.sampleRate * 0.22));
      const buf = ac.createBuffer(1, sz, ac.sampleRate);
      const d = buf.getChannelData(0); for (let i = 0; i < sz; i++) d[i] = Math.random() * 2 - 1;
      const n = ac.createBufferSource(); n.buffer = buf;
      const f = ac.createBiquadFilter(); f.type = 'bandpass';
      f.frequency.setValueAtTime(320, now); f.frequency.exponentialRampToValueAtTime(2100, now + 0.12); f.frequency.exponentialRampToValueAtTime(420, now + 0.22);
      const g = ac.createGain(); g.gain.setValueAtTime(0.01, now); g.gain.linearRampToValueAtTime(0.18, now + 0.08); g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      n.connect(f); f.connect(g); connectAll(g); n.start(now);
    } else if (type === 'pop') {
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = 'triangle'; osc.frequency.setValueAtTime(480, now); osc.frequency.exponentialRampToValueAtTime(920, now + 0.08);
      g.gain.setValueAtTime(0.2, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(g); connectAll(g); osc.start(now); osc.stop(now + 0.1);
    } else if (type === 'chime') {
      [587.33, 880, 1174.66].forEach((fr, i) => {
        const osc = ac.createOscillator(), g = ac.createGain();
        osc.type = 'sine'; osc.frequency.setValueAtTime(fr, now + i * 0.055);
        g.gain.setValueAtTime(0.13, now + i * 0.055); g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.34);
        osc.connect(g); connectAll(g); osc.start(now + i * 0.055); osc.stop(now + i * 0.055 + 0.36);
      });
    } else if (type === 'pulse') {
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(360, now); osc.frequency.exponentialRampToValueAtTime(680, now + 0.14);
      g.gain.setValueAtTime(0.14, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(g); connectAll(g); osc.start(now); osc.stop(now + 0.16);
    } else if (type === 'alert') {
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = 'sawtooth'; osc.frequency.setValueAtTime(240, now); osc.frequency.setValueAtTime(185, now + 0.09);
      g.gain.setValueAtTime(0.12, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(g); connectAll(g); osc.start(now); osc.stop(now + 0.24);
    } else if (type === 'ticker') {
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(1320, now); g.gain.setValueAtTime(0.1, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      osc.connect(g); connectAll(g); osc.start(now); osc.stop(now + 0.04);
    } else if (type === 'riser') {
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(210, now); osc.frequency.exponentialRampToValueAtTime(560, now + 0.3);
      g.gain.setValueAtTime(0.02, now); g.gain.linearRampToValueAtTime(0.15, now + 0.26); g.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.connect(g); connectAll(g); osc.start(now); osc.stop(now + 0.34);
    }
  } catch (e) {}
}

async function handleAudioFileUpload(file) {
  if (!file) return;
  setAudioStatus(`⏳ Đang giải mã file âm thanh "${file.name}"...`, false);
  try {
    const ac = ensureAudioCtx();
    if (!ac) {
      setAudioStatus('⚠️ Trình duyệt không hỗ trợ AudioContext.', false);
      return;
    }
    if (ac.state === 'suspended') {
      try { await ac.resume(); } catch (e) {}
    }
    const ab = await file.arrayBuffer();
    const decoded = await ac.decodeAudioData(ab.slice(0));
    state.audioBuffer = decoded;
    state.audioFileName = file.name;
    const rate = getSelectedSpeed();
    state.playbackRate = rate;

    if (state.scenes.length > 0) {
      syncScenesToAudioDuration(decoded.duration, rate);
      renderSceneEditorList();
    }
    const effSec = decoded.duration / rate;
    setAudioStatus(`✅ Đã nạp "${file.name}" (gốc ${decoded.duration.toFixed(1)}s → phát ${effSec.toFixed(1)}s @ ${rate}x). Xuất video sẽ gộp sẵn âm thanh này.`, true);
    showToast(`Đã nạp âm thanh "${file.name}"!`);
  } catch (err) {
    setAudioStatus(`⚠️ Không đọc được file âm thanh "${file.name}": ${err.message || err}`, false);
    showToast('Không giải mã được file âm thanh này.');
  }
}

function clearUserAudio() {
  stopPlayback();
  state.audioBuffer = null;
  state.audioFileName = '';
  state.scenes.forEach(s => { s.duration = estimateDuration(s.voice); });
  recalcTimeline();
  renderSceneEditorList();
  setAudioStatus('Chưa nạp file âm thanh — đang dùng nhịp ước lượng + SFX.', false);
  showToast('Đã gỡ file âm thanh.');
}

/* ==========================================================================
   SCRIPT PARSER (AUTO 52-ICON DETECTION + ANTI-REPETITION VARIETY)
   ========================================================================== */
function estimateDuration(voiceText) {
  const words = String(voiceText || '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2.4, Math.min(4.8, +(words * 0.26 + 0.65).toFixed(2)));
}

function normalizeScene(raw, index, prevLayout, seedShift = 0) {
  const o = raw && typeof raw === 'object' ? raw : {};
  const layout = pickDistinctLayout(o.layout || o.module || '', index, prevLayout, seedShift);

  const items = Array.isArray(o.items)
    ? o.items.map(s => String(s).trim()).filter(Boolean)
    : typeof o.items === 'string'
      ? o.items.split(/[;|]/).map(s => s.trim()).filter(Boolean)
      : [];

  const title = String(o.title || `Điểm nhấn ${index + 1}`).trim();
  const voice = String(o.voice || o.text || title).trim();
  const badge = String(o.badge || `CẢNH ${index + 1}`).trim().toUpperCase();

  const tags = Array.isArray(o.tags)
    ? o.tags.map(s => String(s).trim()).filter(Boolean)
    : typeof o.tags === 'string'
      ? o.tags.split(/[;|,]/).map(s => s.trim()).filter(Boolean)
      : [];

  const keywords = Array.isArray(o.keywords)
    ? o.keywords.map(s => String(s).trim()).filter(Boolean)
    : typeof o.keywords === 'string'
      ? o.keywords.split(/[;|,]/).map(s => s.trim()).filter(Boolean)
      : [];

  const poolForIcon = `${badge} ${title} ${voice} ${items.join(' ')} ${keywords.join(' ')}`;
  const validIconKeys = new Set(ICON_CATALOG.map(x => x.key));
  const icon = (o.icon && validIconKeys.has(String(o.icon)))
    ? String(o.icon)
    : detectIconByKeywords(poolForIcon, index + seedShift * 7);

  return {
    badge,
    title,
    accent: o.accent ? String(o.accent).trim() : '',
    layout,
    icon,
    windowTitle: o.windowTitle ? String(o.windowTitle).trim() : badge,
    url: o.url ? String(o.url).trim() : 'reels-studio-3d.app',
    hint: o.hint ? String(o.hint).trim() : '',
    prompt: o.prompt ? String(o.prompt).trim() : voice,
    subTitle: o.subTitle ? String(o.subTitle).trim() : 'Điểm chính',
    subNote: o.subNote ? String(o.subNote).trim() : (items[0] || voice),
    stamp: o.stamp ? String(o.stamp).trim().toUpperCase() : '',
    leftTitle: o.leftTitle ? String(o.leftTitle).trim() : (o.left ? String(o.left).split(':')[0].trim() : 'Trước khi tối ưu'),
    leftNote: o.leftNote ? String(o.leftNote).trim() : (o.left ? (String(o.left).split(':').slice(1).join(':').trim() || items[0] || '') : (items[0] || '')),
    rightTitle: o.rightTitle ? String(o.rightTitle).trim() : (o.right ? String(o.right).split(':')[0].trim() : 'Sau khi tối ưu'),
    rightNote: o.rightNote ? String(o.rightNote).trim() : (o.right ? (String(o.right).split(':').slice(1).join(':').trim() || items[1] || '') : (items[1] || '')),
    stat: o.stat ? String(o.stat).trim().toUpperCase() : '',
    offerLabel: o.offerLabel ? String(o.offerLabel).trim() : 'Giá trị cốt lõi',
    offerBig: o.offerBig ? String(o.offerBig).trim() : (o.stat ? String(o.stat).trim().toUpperCase() : 'CHỐT!'),
    offerSub: o.offerSub ? String(o.offerSub).trim() : '',
    cta: o.cta ? String(o.cta).trim() : 'Lưu video áp dụng ngay →',
    ribbon: o.ribbon ? String(o.ribbon).trim() : '',
    tags,
    keywords,
    voice,
    items: items.length ? items.slice(0, 3) : [title],
    duration: o.duration && Number(o.duration) > 0 ? Number(o.duration) : estimateDuration(voice),
    imageObj: o.imageObj || null
  };
}

function parseScriptText(rawText) {
  const trimmed = String(rawText || '').trim();
  if (!trimmed) return [];
  const cleanedJson = trimmed.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  if (cleanedJson.startsWith('[') || cleanedJson.startsWith('{')) {
    try {
      const parsed = JSON.parse(cleanedJson);
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      let prev = '';
      return arr.map((item, idx) => {
        const sc = normalizeScene(item, idx, prev, 0);
        prev = sc.layout;
        return sc;
      });
    } catch (e) {}
  }

  const lines = trimmed.split(/\n+/).map(l => l.trim()).filter(Boolean);
  let prev = '';
  return lines.map((line, idx) => {
    if (line.includes('|')) {
      const parts = line.split('|').map(p => p.trim());
      const sc = normalizeScene({
        badge: parts[0] || `CẢNH ${idx + 1}`,
        title: parts[1] || parts[0],
        voice: parts[2] || parts[1],
        items: parts[3] ? parts[3].split(';') : []
      }, idx, prev, 0);
      prev = sc.layout;
      return sc;
    }
    const cleanLine = line.replace(/^[-*•\d.)]+\s*/, '');
    const sc = normalizeScene({
      badge: idx === 0 ? 'HOOK' : idx === lines.length - 1 ? 'CHỐT LẠI' : `Ý #${idx + 1}`,
      title: cleanLine.split(/\s+/).slice(0, 5).join(' '),
      voice: cleanLine,
      items: [cleanLine]
    }, idx, prev, 0);
    prev = sc.layout;
    return sc;
  });
}

function recalcTimeline() {
  let acc = 0;
  state.scenes.forEach(sc => {
    sc.startTime = acc;
    acc += Math.max(0.8, Number(sc.duration) || 2.8);
    sc.endTime = acc;
  });
  state.totalDuration = Math.max(0.1, acc);
  const el = document.getElementById('sceneCountBadge');
  if (el) el.textContent = `${state.scenes.length} cảnh • ${state.totalDuration.toFixed(1)}s`;
}

function syncScenesToAudioDuration(audioDurSec, rate) {
  const effectiveSec = audioDurSec / Math.max(0.7, rate);
  const totalChars = state.scenes.reduce((sum, s) => sum + Math.max(8, (s.voice || '').length), 0);
  state.scenes.forEach(s => {
    const share = Math.max(8, (s.voice || '').length) / totalChars;
    s.duration = Math.max(1.0, +(effectiveSec * share).toFixed(2));
  });
  recalcTimeline();
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function seekToTime(targetSec) {
  if (!state.scenes.length) return;
  const clamped = Math.max(0, Math.min(state.totalDuration - 0.001, targetSec));
  state.currentTime = clamped;
  let idx = state.scenes.findIndex(s => clamped >= s.startTime && clamped < s.endTime);
  if (idx === -1) idx = state.scenes.length - 1;
  state.activeSceneIdx = idx;
  const sc = state.scenes[idx];
  state.sceneProgress = clamp01((clamped - sc.startTime) / Math.max(0.1, sc.duration));
}

/* ==========================================================================
   REAL-TIME CLOCK LOOP & PLAYBACK (USER AUDIO + 8 SFX)
   ========================================================================== */
function animationLoop(ts) {
  if (!state.lastFrameTs) state.lastFrameTs = ts;
  const dt = Math.max(0, Math.min(0.1, (ts - state.lastFrameTs) / 1000));
  state.lastFrameTs = ts;

  if (state.isPlaying && state.scenes.length > 0) {
    let elapsed = (performance.now() - state.playStartWallMs) / 1000;
    if (state.voiceSource && state.audioCtx && state.audioCtx.state === 'running' && state.audioCtxStartedRunning) {
      elapsed = Math.max(0, state.audioCtx.currentTime - state.audioStartCtxTime);
    }
    state.currentTime = elapsed;

    if (state.currentTime >= state.totalDuration) {
      if (state.isExporting) {
        stopPlayback();
      } else {
        startPlayback();
        return requestAnimationFrame(animationLoop);
      }
    }

    if (state.isPlaying) {
      let idx = state.scenes.findIndex(s => state.currentTime >= s.startTime && state.currentTime < s.endTime);
      if (idx === -1) idx = state.scenes.length - 1;
      state.activeSceneIdx = idx;
      const sc = state.scenes[idx];
      state.sceneProgress = clamp01((state.currentTime - sc.startTime) / Math.max(0.1, sc.duration));
    }
  }

  try {
    renderCompositeFrame(ts, dt);
  } catch (err) {
    if (!state.renderErrorShown) {
      state.renderErrorShown = true;
      reportError(`⚠️ Lỗi khung hình: ${err.message || err}`);
    }
  }
  state.rafId = requestAnimationFrame(animationLoop);
}

function startPlayback(customAudioDest) {
  if (!state.scenes.length) {
    showToast('Chưa có kịch bản để phát!');
    return;
  }
  const ac = ensureAudioCtx();
  state.playbackRate = getSelectedSpeed();
  state.exportAudioDest = customAudioDest || null;
  state.isPlaying = true;
  state.currentTime = 0;
  state.activeSceneIdx = 0;
  state.sceneProgress = 0;
  state.lastTriggeredScene = -1;
  state.lastPopStep = -1;
  state.playStartWallMs = performance.now();
  state.audioCtxStartedRunning = Boolean(ac && ac.state === 'running');
  state.audioStartCtxTime = ac ? ac.currentTime : 0;

  if (customAudioDest && ac) {
    startSilentKeepAlive(ac, customAudioDest);
  }

  const btnPlay = document.getElementById('btnPlayPause');
  if (btnPlay) btnPlay.textContent = '⏸ Tạm dừng';

  if (state.audioBuffer && ac) {
    try {
      if (state.voiceSource) {
        try { state.voiceSource.stop(); } catch (e) {}
      }
      const src = ac.createBufferSource();
      src.buffer = state.audioBuffer;
      src.playbackRate.value = state.playbackRate;
      if (customAudioDest) src.connect(customAudioDest);
      src.connect(ac.destination);
      src.start(0);
      state.voiceSource = src;
      state.audioStartCtxTime = ac.currentTime;
      state.audioCtxStartedRunning = ac.state === 'running';
    } catch (e) {}
  }
}

function stopPlayback() {
  state.isPlaying = false;
  state.exportAudioDest = null;
  stopSilentKeepAlive();
  const btnPlay = document.getElementById('btnPlayPause');
  if (btnPlay) btnPlay.textContent = '▶ Phát thử';
  if (state.voiceSource) {
    try { state.voiceSource.stop(); } catch (e) {}
    state.voiceSource = null;
  }
}

function resetPlaybackView() {
  stopPlayback();
  state.currentTime = 0;
  state.activeSceneIdx = 0;
  state.sceneProgress = 0.55;
  state.lastTriggeredScene = -1;
  state.lastPopStep = -1;
}

/* ==========================================================================
   VIDEO EXPORT (1080x1920 + USER AUDIO + SFX + AUTO fMP4/WebM HEADER FIX)
   ========================================================================== */
function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 15000);
}

async function exportVideo1080p() {
  if (state.isExporting) return;
  if (!compositeCanvas || typeof MediaRecorder === 'undefined' || typeof compositeCanvas.captureStream !== 'function') {
    return showToast('Trình duyệt không hỗ trợ ghi hình từ Canvas.');
  }

  const wrap = document.getElementById('exportProgressWrap');
  const fill = document.getElementById('exportProgressFill');
  const txt = document.getElementById('exportProgressText');
  const btn = document.getElementById('btnExportVideo');
  let recorder;
  let timer;

  try {
    const ac = ensureAudioCtx();
    if (ac && ac.state === 'suspended') {
      try { await ac.resume(); } catch (e) {}
    }

    const dest = ac && typeof ac.createMediaStreamDestination === 'function' ? ac.createMediaStreamDestination() : null;
    const canvasStream = compositeCanvas.captureStream(30);
    const tracks = [...canvasStream.getVideoTracks()];
    if (dest) tracks.push(...dest.stream.getAudioTracks());
    const mixedStream = new MediaStream(tracks);

    const mimes = [
      'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
      'video/mp4;codecs=avc1',
      'video/mp4',
      'video/webm;codecs=vp9,opus',
      'video/webm'
    ];
    let mimeType = '';
    for (const m of mimes) {
      try { if (MediaRecorder.isTypeSupported(m)) { mimeType = m; break; } } catch (e) {}
    }
    const ext = mimeType.includes('mp4') ? 'mp4' : 'webm';
    const chunks = [];
    const opts = { videoBitsPerSecond: 6500000 };
    if (mimeType) opts.mimeType = mimeType;
    recorder = new MediaRecorder(mixedStream, opts);
    recorder.ondataavailable = e => { if (e.data && e.data.size > 0) chunks.push(e.data); };

    if (wrap) wrap.classList.remove('hidden');
    if (fill) fill.style.width = '0%';
    if (txt) txt.textContent = `Đang ghi hình 1080×1920 (.${ext})...`;
    if (btn) btn.disabled = true;
    const audioTag = state.audioBuffer ? `gộp "${state.audioFileName || 'audio'}" + SFX` : 'SFX';
    setExportStatus(`⏳ Đang ghi hình ${state.totalDuration.toFixed(1)}s (${audioTag})...`);

    recorder.onstop = async () => {
      stopSilentKeepAlive();
      state.isExporting = false;
      state.exportAudioDest = null;
      if (txt) txt.textContent = 'Đang vá header thời lượng MP4...';

      const rawBlob = new Blob(chunks, { type: mimeType || (ext === 'mp4' ? 'video/mp4' : 'video/webm') });
      const { blob: fixedBlob, info } = await patchExportedVideoBlob(rawBlob, rawBlob.type, state.totalDuration);
      const mb = (fixedBlob.size / (1024 * 1024)).toFixed(1);
      const filename = `reels_3d_${Date.now()}.${ext}`;
      triggerBlobDownload(fixedBlob, filename);

      if (wrap) wrap.classList.add('hidden');
      if (btn) btn.disabled = false;

      if (info && info.patched) {
        const durLabel = (info.maxDurationSec || state.totalDuration).toFixed(1);
        const extras = [info.insertedMehd ? '+mehd' : '', info.appendedMfra ? '+mfra' : ''].filter(Boolean).join(' ');
        setExportStatus(`✅ Đã xuất ${filename} (${durLabel}s • ${mb} MB • ${audioTag} • đã vá header${extras ? ' ' + extras : ''}).`);
        showToast(`Đã xuất & vá đủ ${durLabel}s (.${ext})!`);
      } else {
        setExportStatus(`✅ Đã xuất ${filename} (${mb} MB • ${audioTag}).`);
        showToast(`Đã tải xong video 1080×1920 (.${ext})!`);
      }
      resetPlaybackView();
    };

    state.isExporting = true;
    recorder.start();
    startPlayback(dest);

    timer = setInterval(() => {
      if (!state.isPlaying || !state.isExporting) {
        clearInterval(timer);
        if (recorder && recorder.state !== 'inactive') {
          try { recorder.stop(); } catch (e) {}
        }
        return;
      }
      const pct = Math.min(100, Math.round((state.currentTime / state.totalDuration) * 100));
      if (fill) fill.style.width = `${pct}%`;
      if (txt) txt.textContent = `Đang kết xuất 3D Depth 1080×1920... ${pct}%`;
    }, 150);
  } catch (err) {
    if (timer) clearInterval(timer);
    stopSilentKeepAlive();
    state.isExporting = false;
    state.exportAudioDest = null;
    if (wrap) wrap.classList.add('hidden');
    if (btn) btn.disabled = false;
    setExportStatus(`⚠️ Lỗi xuất video: ${err.message || err}`);
    showToast(`Không thể xuất video: ${err.message || err}`);
  }
}

async function handleFixOldVideoFile(file) {
  if (!file) return;
  setExportStatus(`⏳ Đang đọc & vá header cho ${file.name}...`);
  try {
    const ab = await file.arrayBuffer();
    const isWebm = file.name.toLowerCase().endsWith('.webm') || file.type.includes('webm');
    if (isWebm) {
      showToast('File WebM cần biết thời lượng gốc — ưu tiên dùng cho file .MP4 fMP4.');
      setExportStatus('⚠️ Công cụ tự dò thời lượng chính xác chỉ áp dụng cho tệp .MP4 phân đoạn (fMP4).');
      return;
    }
    const res = fixFmp4Duration(ab);
    if (!res.patched) {
      setExportStatus(`⚠️ Không vá được ${file.name}: ${res.reason}`);
      showToast(`Không vá được: ${res.reason}`);
      return;
    }
    const outName = file.name.replace(/\.mp4$/i, '') + '_fixed.mp4';
    const fixedBlob = new Blob([res.bytes], { type: 'video/mp4' });
    triggerBlobDownload(fixedBlob, outName);
    const mb = (fixedBlob.size / (1024 * 1024)).toFixed(1);
    setExportStatus(`✅ Đã vá xong ${outName} (${res.maxDurationSec.toFixed(2)}s • ${mb} MB • ${res.moofCount} phân đoạn moof${res.insertedMehd ? ' +mehd' : ''}${res.appendedMfra ? ' +mfra' : ''})!`);
    showToast(`Đã vá xong thời lượng ${res.maxDurationSec.toFixed(1)}s!`);
  } catch (err) {
    setExportStatus(`⚠️ Lỗi vá file: ${err.message || err}`);
    showToast(`Lỗi đọc file: ${err.message || err}`);
  }
}

/* ==========================================================================
   TAB 2 SCENE EDITOR (10 LAYOUTS + ALL 52 TOPIC ICONS)
   ========================================================================== */
function renderSceneEditorList() {
  const host = document.getElementById('sceneList');
  if (!host) return;
  host.innerHTML = '';

  state.scenes.forEach((sc, idx) => {
    const opts = ICON_CATALOG.map(ic =>
      `<option value="${ic.key}" ${sc.icon === ic.key ? 'selected' : ''}>${ic.label}</option>`
    ).join('');

    const div = document.createElement('div');
    div.className = 'scene-item';
    div.innerHTML = `
      <div class="scene-item-head">
        <span class="mini-badge">Cảnh #${idx + 1} (${Number(sc.duration).toFixed(1)}s)</span>
        <div class="scene-item-actions">
          <label class="btn btn-xs btn-ghost" style="cursor:pointer;">
            📷 ${sc.imageObj ? 'Đổi ảnh' : 'Chèn ảnh'}
            <input type="file" accept="image/*" data-img-idx="${idx}" style="display:none;" />
          </label>
          ${sc.imageObj ? `<button class="btn btn-xs btn-ghost" type="button" data-remove-img-idx="${idx}">✕ Gỡ</button>` : ''}
          <button class="btn btn-xs btn-ghost" type="button" data-preview-idx="${idx}">👁 Xem</button>
          ${state.scenes.length > 1 ? `<button class="btn btn-xs btn-danger-ghost" type="button" data-del-idx="${idx}">🗑</button>` : ''}
        </div>
      </div>
      <div class="scene-item-grid">
        <select data-field="layout" data-idx="${idx}">
          <option value="editorial_card" ${sc.layout === 'editorial_card' ? 'selected' : ''}>Thẻ nội dung + Minh họa</option>
          <option value="split_clash" ${sc.layout === 'split_clash' ? 'selected' : ''}>Đối chiếu 2 tầng (A/B)</option>
          <option value="tag_cloud" ${sc.layout === 'tag_cloud' ? 'selected' : ''}>Thẻ nổi + Từ khóa bay</option>
          <option value="mood_focus" ${sc.layout === 'mood_focus' ? 'selected' : ''}>Vòng quỹ đạo 3D + Icon</option>
          <option value="spotlight_stat" ${sc.layout === 'spotlight_stat' ? 'selected' : ''}>Con số / Chỉ số nổi bật</option>
          <option value="bar_3d" ${sc.layout === 'bar_3d' ? 'selected' : ''}>Biểu đồ cột 3D thật</option>
          <option value="node_3d" ${sc.layout === 'node_3d' ? 'selected' : ''}>Luồng bậc thang Z-Depth</option>
          <option value="ribbon_list" ${sc.layout === 'ribbon_list' ? 'selected' : ''}>Dải thẻ xếp lớp 3D</option>
          <option value="browser_frame" ${sc.layout === 'browser_frame' ? 'selected' : ''}>Khung trình duyệt 3D</option>
          <option value="wow_cta" ${sc.layout === 'wow_cta' ? 'selected' : ''}>Tia sáng + Thẻ chốt CTA</option>
        </select>
        <select data-field="icon" data-idx="${idx}">${opts}</select>
      </div>
      <div class="scene-item-grid-3">
        <input type="text" data-field="title" data-idx="${idx}" placeholder="Tiêu đề cảnh" value="${escapeAttr(sc.title)}" />
        <input type="number" step="0.1" min="0.8" max="20" data-field="duration" data-idx="${idx}" title="Thời lượng (giây)" value="${Number(sc.duration).toFixed(1)}" />
      </div>
      <input type="text" data-field="keywords" data-idx="${idx}" placeholder="Từ khóa nổi bật (cách nhau dấu phẩy)" value="${escapeAttr((sc.keywords || []).join(', '))}" />
      <details class="scene-details">
        <summary>Tuỳ chỉnh thêm (badge, stat, accent, tags, lời đọc)</summary>
        <div class="scene-item-grid">
          <input type="text" data-field="badge" data-idx="${idx}" placeholder="Nhãn cảnh (vd: CẢNH BÁO)" value="${escapeAttr(sc.badge)}" />
          <input type="text" data-field="stat" data-idx="${idx}" placeholder="Số liệu (vd: -90%, 40%)" value="${escapeAttr(sc.stat)}" />
        </div>
        <div class="scene-item-grid">
          <input type="text" data-field="accent" data-idx="${idx}" placeholder="Cụm từ tô sáng tiêu đề" value="${escapeAttr(sc.accent)}" />
          <input type="text" data-field="stamp" data-idx="${idx}" placeholder="Dấu mộc nghiêng" value="${escapeAttr(sc.stamp)}" />
        </div>
        <input type="text" data-field="tags" data-idx="${idx}" placeholder="Tags bay (dấu phẩy)" value="${escapeAttr((sc.tags || []).join(', '))}" style="margin-bottom:6px;" />
        <input type="text" data-field="voice" data-idx="${idx}" placeholder="Ghi chú lời đọc (tính nhịp khi chưa nạp file âm thanh)" value="${escapeAttr(sc.voice)}" />
      </details>
    `;
    host.appendChild(div);
  });

  host.querySelectorAll('select[data-field], input[data-field]').forEach(el => {
    el.addEventListener('change', e => {
      const target = e.currentTarget;
      const i = Number(target.dataset.idx);
      const f = target.dataset.field;
      if (!state.scenes[i]) return;
      if (f === 'keywords' || f === 'tags') {
        state.scenes[i][f] = target.value.split(',').map(s => s.trim()).filter(Boolean);
      } else if (f === 'duration') {
        const d = Math.max(0.8, Math.min(20, parseFloat(target.value) || 2.8));
        state.scenes[i].duration = d;
        target.value = d.toFixed(1);
        recalcTimeline();
      } else {
        state.scenes[i][f] = target.value;
      }
      if (f === 'voice' && !state.audioBuffer) {
        state.scenes[i].duration = estimateDuration(target.value);
        recalcTimeline();
      }
      activeSceneKey = '';
      state.activeSceneIdx = i;
      state.sceneProgress = 0.65;
      state.currentTime = state.scenes[i].startTime + state.scenes[i].duration * 0.65;
    });
  });

  host.querySelectorAll('input[data-img-idx]').forEach(inp => {
    inp.addEventListener('change', e => {
      const i = Number(e.currentTarget.dataset.imgIdx);
      const file = e.currentTarget.files && e.currentTarget.files[0];
      if (!file || !state.scenes[i]) return;
      const reader = new FileReader();
      reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
          state.scenes[i].imageObj = img;
          state.scenes[i].layout = 'browser_frame';
          activeSceneKey = '';
          state.activeSceneIdx = i;
          state.sceneProgress = 0.5;
          renderSceneEditorList();
          showToast(`Đã gắn ảnh vào Cảnh #${i + 1}!`);
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  });

  host.querySelectorAll('button[data-remove-img-idx]').forEach(btn => {
    btn.addEventListener('click', e => {
      const i = Number(e.currentTarget.dataset.removeImgIdx);
      if (!state.scenes[i]) return;
      state.scenes[i].imageObj = null;
      activeSceneKey = '';
      state.activeSceneIdx = i;
      renderSceneEditorList();
      showToast(`Đã gỡ ảnh ở Cảnh #${i + 1}.`);
    });
  });

  host.querySelectorAll('button[data-del-idx]').forEach(btn => {
    btn.addEventListener('click', e => {
      const i = Number(e.currentTarget.dataset.delIdx);
      if (state.scenes.length <= 1) return;
      state.scenes.splice(i, 1);
      state.activeSceneIdx = Math.min(state.activeSceneIdx, state.scenes.length - 1);
      activeSceneKey = '';
      recalcTimeline();
      renderSceneEditorList();
      showToast(`Đã xóa Cảnh #${i + 1}.`);
    });
  });

  host.querySelectorAll('button[data-preview-idx]').forEach(btn => {
    btn.addEventListener('click', e => {
      const i = Number(e.currentTarget.dataset.previewIdx);
      stopPlayback();
      activeSceneKey = '';
      state.activeSceneIdx = i;
      state.sceneProgress = 0.68;
      state.currentTime = state.scenes[i].startTime + state.scenes[i].duration * 0.68;
      triggerSceneCameraCut(i);
      playSfx('pop');
    });
  });
}

let shuffleSeed = 0;
function shufflePresentationVariety() {
  shuffleSeed++;
  let prev = '';
  state.scenes.forEach((sc, idx) => {
    if (!sc.imageObj) {
      sc.layout = pickDistinctLayout('', idx, prev, shuffleSeed);
    }
    const pool = `${sc.badge} ${sc.title} ${sc.voice} ${(sc.items || []).join(' ')} ${(sc.keywords || []).join(' ')}`;
    sc.icon = detectIconByKeywords(pool, idx + shuffleSeed * 11);
    prev = sc.layout;
  });
  activeSceneKey = '';
  renderSceneEditorList();
  showToast('Đã đổi cách trình bày & biểu tượng cho các cảnh!');
}

function loadPreset(presetKey) {
  const data = PRESETS[presetKey] || PRESETS.workslop_ai;
  const inputEl = document.getElementById('scriptInput');
  if (inputEl) inputEl.value = JSON.stringify(data, null, 2);
  applyScriptFromBox();
}

function applyScriptFromBox() {
  const inputEl = document.getElementById('scriptInput');
  const parsed = parseScriptText(inputEl ? inputEl.value : '');
  if (!parsed.length) return showToast('Chưa có nội dung kịch bản để nạp!');
  state.scenes = parsed;
  state.activeSceneIdx = 0;
  state.sceneProgress = 0.55;
  state.currentTime = 0;
  if (state.audioBuffer) {
    syncScenesToAudioDuration(state.audioBuffer.duration, getSelectedSpeed());
  } else {
    recalcTimeline();
  }
  activeSceneKey = '';
  renderSceneEditorList();
  showToast(`Đã nạp ${parsed.length} cảnh (tự dò biểu tượng & đổi bố cục)!`);
}

function copyTextWithFallback(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => legacyCopy(text));
  }
  return Promise.resolve(legacyCopy(text));
}

function legacyCopy(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.left = '-9999px';
    document.body.appendChild(ta); ta.focus(); ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch (e) { return false; }
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ==========================================================================
   BOOT (UI EVENTS FIRST SO CONTROLS NEVER FREEZE)
   ========================================================================== */
function bootApp() {
  initDomRefs();
  initFallbackParticles();

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const tb = e.currentTarget;
      const pane = document.getElementById(tb.dataset.tab);
      if (!pane) return;
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      tb.classList.add('active');
      pane.classList.add('active');
    });
  });

  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const tb = e.currentTarget;
      document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
      tb.classList.add('active');
      state.theme = tb.dataset.theme;
      updateThreeTheme(state.theme);
    });
  });

  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', e => loadPreset(e.currentTarget.dataset.preset));
  });

  const btnParse = document.getElementById('btnParseScript');
  if (btnParse) btnParse.addEventListener('click', applyScriptFromBox);

  const btnPlay = document.getElementById('btnPlayPause');
  if (btnPlay) btnPlay.addEventListener('click', () => state.isPlaying ? stopPlayback() : startPlayback());

  const btnStop = document.getElementById('btnStop');
  if (btnStop) btnStop.addEventListener('click', resetPlaybackView);

  const btnTestSfx = document.getElementById('btnTestSfx');
  if (btnTestSfx) btnTestSfx.addEventListener('click', () => {
    ensureAudioCtx();
    ['sub_hit', 'whoosh', 'pop', 'pulse', 'ticker', 'alert', 'riser', 'chime'].forEach((s, i) => setTimeout(() => playSfx(s), i * 240));
    showToast('Đang phát thử 8 hiệu ứng âm thanh SFX!');
  });

  const btnShuffle = document.getElementById('btnShuffleVariety');
  if (btnShuffle) btnShuffle.addEventListener('click', shufflePresentationVariety);

  const btnAddScene = document.getElementById('btnAddScene');
  if (btnAddScene) btnAddScene.addEventListener('click', () => {
    const prev = state.scenes.length ? state.scenes[state.scenes.length - 1].layout : '';
    const nextIdx = state.scenes.length;
    const sc = normalizeScene({
      badge: `CẢNH ${nextIdx + 1}`,
      title: 'Điểm nhấn mới cần nhớ',
      accent: 'mới cần nhớ',
      voice: 'Thêm lời đọc ngắn gọn khoảng mười từ cho cảnh này.',
      keywords: ['ĐIỂM NHẤN', 'MỚI'],
      items: ['Ý ngắn 1', 'Ý ngắn 2'],
      duration: 2.8
    }, nextIdx, prev, shuffleSeed);
    state.scenes.push(sc);
    state.activeSceneIdx = nextIdx;
    state.sceneProgress = 0.65;
    activeSceneKey = '';
    recalcTimeline();
    renderSceneEditorList();
    showToast(`Đã thêm Cảnh #${nextIdx + 1}!`);
  });

  const btnAutoTiming = document.getElementById('btnAutoTiming');
  if (btnAutoTiming) btnAutoTiming.addEventListener('click', () => {
    state.scenes.forEach(s => { s.duration = 2.8; });
    recalcTimeline();
    renderSceneEditorList();
    showToast('Đã siết chuẩn nhịp 2.8 giây/cảnh!');
  });

  const speedSel = document.getElementById('voiceSpeed');
  if (speedSel) speedSel.addEventListener('change', () => {
    state.playbackRate = getSelectedSpeed();
    if (state.audioBuffer) {
      syncScenesToAudioDuration(state.audioBuffer.duration, state.playbackRate);
      renderSceneEditorList();
      setAudioStatus(`✅ Đã nạp "${state.audioFileName || 'audio'}" (gốc ${state.audioBuffer.duration.toFixed(1)}s → phát ${(state.audioBuffer.duration / state.playbackRate).toFixed(1)}s @ ${state.playbackRate}x).`, true);
    }
  });

  const scrub = document.getElementById('timelineScrub');
  if (scrub) {
    scrub.addEventListener('pointerdown', () => { state.isScrubbing = true; });
    scrub.addEventListener('pointerup', () => { state.isScrubbing = false; });
    scrub.addEventListener('input', e => {
      if (state.isPlaying) stopPlayback();
      const frac = Number(e.target.value) / 1000;
      seekToTime(frac * state.totalDuration);
    });
  }

  const btnCopyPrompt = document.getElementById('btnCopyPrompt');
  if (btnCopyPrompt) btnCopyPrompt.addEventListener('click', async () => {
    const promptText = `Hãy viết kịch bản video ngắn 7-8 cảnh (lời đọc ngắn gọn 10-14 từ/cảnh) theo đúng mảng JSON sau, không thêm giải thích ngoài JSON. Hãy dùng đa dạng layout (editorial_card, split_clash, tag_cloud, mood_focus, spotlight_stat, bar_3d, node_3d, ribbon_list, wow_cta) và không lặp 2 cảnh liên tiếp cùng layout:
[
  {
    "badge": "NHÃN NGẮN",
    "title": "Tiêu đề ngắn gọn (4-6 từ)",
    "accent": "cụm từ nhấn",
    "layout": "editorial_card",
    "prompt": "Câu chữ hoặc mô tả ngắn trong thẻ",
    "subTitle": "Tiêu đề phụ",
    "subNote": "Ý giải thích ngắn",
    "stat": "-90%",
    "tags": ["[Tag 1]", "[Tag 2]"],
    "keywords": ["TỪ KHÓA 1", "TỪ KHÓA 2"],
    "items": ["Ý 1", "Ý 2", "Ý 3"],
    "voice": "Lời đọc tự nhiên 10-14 từ"
  }
]
Chủ đề: [ĐIỀN CHỦ ĐỀ CỦA BẠN VÀO ĐÂY]`;
    const ok = await copyTextWithFallback(promptText);
    showToast(ok ? 'Đã copy Prompt chuẩn v7!' : 'Không tự copy được — hãy cấp quyền.');
  });

  const audioInput = document.getElementById('audioFileInput');
  if (audioInput) audioInput.addEventListener('change', e => {
    const file = e.currentTarget.files && e.currentTarget.files[0];
    if (file) handleAudioFileUpload(file);
    e.currentTarget.value = '';
  });

  const btnClearAudio = document.getElementById('btnClearAudio');
  if (btnClearAudio) btnClearAudio.addEventListener('click', clearUserAudio);

  const btnExport = document.getElementById('btnExportVideo');
  if (btnExport) btnExport.addEventListener('click', exportVideo1080p);

  const fixInput = document.getElementById('fixOldMp4Input');
  if (fixInput) fixInput.addEventListener('change', e => {
    const file = e.currentTarget.files && e.currentTarget.files[0];
    if (file) handleFixOldVideoFile(file);
    e.currentTarget.value = '';
  });

  initThreeStage();
  try { loadPreset('workslop_ai'); } catch (e) { reportError(`⚠️ Lỗi nạp mẫu: ${e.message || e}`); }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { activeSceneKey = ''; }).catch(() => {});
  }

  window.addEventListener('error', e => reportError(`⚠️ Lỗi JS: ${e.message || 'Không rõ'}`));
  window.addEventListener('unhandledrejection', e => {
    const reason = e.reason && e.reason.message ? e.reason.message : String(e.reason || 'Lỗi tác vụ');
    reportError(`⚠️ Lỗi tác vụ: ${reason}`);
  });

  state.rafId = requestAnimationFrame(animationLoop);
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', bootApp);
} else {
  bootApp();
}
