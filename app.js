/* ==========================================================================
   REELS STUDIO 3D v8.3 Final — Audio-Synced Kinetic Engine + Pre-Export Audit
   - Deep multi-layer Three.js 3D space (dual floor+ceiling perspective grids,
     drifting volumetric light beams, 3D glass monoliths, expanding shockwave,
     foreground+background bokeh parallax, 2s hook punch & mid-video zoom)
   - Strictly 5 rotated non-slide kinetic layouts (big_stat, before_after,
     chat_prompt, checklist, closing_quote) — never repeating back-to-back
   - Strict unified theme color harmony (zero off-tone pink/red clashes)
   - Strict 18% top / 20% bottom platform safe zones (preview guide toggle)
   - Full contrast held to the very last frame of each scene (no fade-outs)
   - Real screen-recording video (.mp4/.webm) & image support per scene
   - Real human voice (in-browser mic recording OR audio file import)
   - Clean watermark-free export + 3–5 A/B Hook variants + fMP4 duration fix
   ========================================================================== */

const THEMES = {
  cyan: {
    name: 'Obsidian Cyan',
    bgOuter: '#020612',
    bgMid: '#061834',
    bgCenter: '#0d3b7a',
    fogHex: 0x030c1f,
    primary: '#38bdf8',
    primaryHex: 0x38bdf8,
    bright: '#7dd3fc',
    deep: '#0284c7',
    deepHex: 0x0284c7,
    slabHex: 0x08224a,
    cardBg: '#071329',
    cardBgTop: '#0d2244',
    cardBorder: 'rgba(56, 189, 248, 0.52)',
    mutedBg: '#0c1526',
    mutedBorder: 'rgba(148, 163, 184, 0.34)',
    mutedLabel: '#94a3b8',
    gridColor: 'rgba(56, 189, 248, 0.34)',
    beamColor: 'rgba(56, 189, 248, 0.14)'
  },
  emerald: {
    name: 'Emerald Slate',
    bgOuter: '#020b08',
    bgMid: '#05231a',
    bgCenter: '#0b523d',
    fogHex: 0x02140e,
    primary: '#10b981',
    primaryHex: 0x10b981,
    bright: '#6ee7b7',
    deep: '#059669',
    deepHex: 0x059669,
    slabHex: 0x083528,
    cardBg: '#051a14',
    cardBgTop: '#0a2d23',
    cardBorder: 'rgba(16, 185, 129, 0.54)',
    mutedBg: '#0d1916',
    mutedBorder: 'rgba(148, 163, 184, 0.34)',
    mutedLabel: '#94a3b8',
    gridColor: 'rgba(16, 185, 129, 0.34)',
    beamColor: 'rgba(16, 185, 129, 0.14)'
  },
  amber: {
    name: 'Amber Gold',
    bgOuter: '#0a0703',
    bgMid: '#211606',
    bgCenter: '#52340a',
    fogHex: 0x120c04,
    primary: '#f59e0b',
    primaryHex: 0xf59e0b,
    bright: '#fde68a',
    deep: '#d97706',
    deepHex: 0xd97706,
    slabHex: 0x3b2507,
    cardBg: '#171006',
    cardBgTop: '#261a09',
    cardBorder: 'rgba(245, 158, 11, 0.54)',
    mutedBg: '#191613',
    mutedBorder: 'rgba(168, 162, 158, 0.34)',
    mutedLabel: '#a8a29e',
    gridColor: 'rgba(245, 158, 11, 0.30)',
    beamColor: 'rgba(245, 158, 11, 0.13)'
  },
  cobalt: {
    name: 'Cobalt Indigo',
    bgOuter: '#050514',
    bgMid: '#101238',
    bgCenter: '#272a7a',
    fogHex: 0x090922,
    primary: '#818cf8',
    primaryHex: 0x818cf8,
    bright: '#c7d2fe',
    deep: '#4f46e5',
    deepHex: 0x4f46e5,
    slabHex: 0x1e205e,
    cardBg: '#0b0d26',
    cardBgTop: '#141742',
    cardBorder: 'rgba(129, 140, 248, 0.54)',
    mutedBg: '#121528',
    mutedBorder: 'rgba(148, 163, 184, 0.34)',
    mutedLabel: '#94a3b8',
    gridColor: 'rgba(129, 140, 248, 0.34)',
    beamColor: 'rgba(129, 140, 248, 0.14)'
  }
};

/* ==========================================================================
   5 STRICT LAYOUTS & PRESETS (20–30s • 1 Core Idea • Immediately Usable)
   ========================================================================== */
const LAYOUT_ORDER = ['big_stat', 'before_after', 'chat_prompt', 'checklist', 'closing_quote'];

const LAYOUT_LABELS = {
  big_stat: '1. Số lớn (nửa khung)',
  before_after: '2. Trước / Sau',
  chat_prompt: '3. Prompt thật (ô chat)',
  checklist: '4. Checklist tick từng mục',
  closing_quote: '5. Câu chốt & CTA Series'
};

const PRESETS = {
  prompt_formula: {
    series: 'Mẹo AI #12',
    nextTopic: 'Cách ép AI không bịa số liệu',
    theme: 'cyan',
    hookVariants: [
      {
        label: 'Số lớn (Mặc định)',
        layout: 'big_stat',
        stat: '80%',
        title: '80% viết sai prompt ngay dòng đầu',
        accent: 'sai prompt',
        note: 'Hỏi chung chung nên AI trả lời sáo rỗng',
        keywords: ['SAI DÒNG ĐẦU', 'QUÁ CHUNG'],
        voice: 'Tám mươi phần trăm viết sai prompt ngay từ dòng đầu tiên.'
      },
      {
        label: 'Câu hỏi chạm nỗi đau',
        layout: 'big_stat',
        stat: '3X?',
        title: 'Hỏi AI mãi vẫn phải tự sửa lại?',
        accent: 'tự sửa lại?',
        note: 'Thiếu đúng 3 dòng khóa ngữ cảnh này',
        keywords: ['HỎI CHUNG', 'SỬA MỆT'],
        voice: 'Sao hỏi AI mãi mà kết quả vẫn chung chung phải tự viết lại?'
      },
      {
        label: 'Phản trực giác',
        layout: 'big_stat',
        stat: '3 DÒNG',
        title: 'Đừng viết prompt dài cả trang!',
        accent: 'dài cả trang!',
        note: 'Chỉ cần đúng 3 dòng khóa là đủ sắc bén',
        keywords: ['NGẮN GỌN', 'ĐÚNG TRỌNG TÂM'],
        voice: 'Đừng viết prompt dài lê thê, chỉ cần đúng ba dòng khóa này.'
      },
      {
        label: 'Lợi ích trực diện',
        layout: 'big_stat',
        stat: '15 GIÂY',
        title: 'Chốt prompt chuẩn trong 15 giây',
        accent: '15 giây',
        note: 'Áp dụng được ngay cho mọi công cụ AI',
        keywords: ['15 GIÂY', 'DÙNG NGAY'],
        voice: 'Mười lăm giây để viết ra một câu prompt dùng được ngay.'
      }
    ],
    scenes: [
      {
        layout: 'big_stat',
        stat: '80%',
        title: '80% viết sai prompt ngay dòng đầu',
        accent: 'sai prompt',
        note: 'Hỏi chung chung nên AI trả lời sáo rỗng',
        keywords: ['SAI DÒNG ĐẦU', 'QUÁ CHUNG'],
        duration: 4.5,
        voice: 'Tám mươi phần trăm viết sai prompt ngay từ dòng đầu tiên.'
      },
      {
        layout: 'before_after',
        title: 'Đổi cách hỏi, khác hoàn toàn',
        accent: 'khác hoàn toàn',
        beforeLabel: 'PROMPT DỞ',
        beforeText: 'Viết bài quảng cáo giày nam thật hay cho tôi',
        afterLabel: 'PROMPT CHUẨN',
        afterText: 'Đóng vai copywriter, viết 3 hook cho nam 25–35 tuổi',
        keywords: ['PROMPT DỞ', 'PROMPT CHUẨN'],
        duration: 5.5,
        voice: 'Hỏi chung thì AI viết văn mẫu, khóa rõ vai trò và tệp khách mới ra việc.'
      },
      {
        layout: 'chat_prompt',
        title: 'Copy ngay khung prompt 3 dòng',
        accent: 'prompt 3 dòng',
        chatHeader: 'PROMPT DÙNG NGAY',
        prompt: 'Vai trò: [Chuyên gia X]\nMục tiêu: [Viết gì, cho ai]\nĐịnh dạng: [Bảng / 3 ý ngắn, cấm sáo rỗng]',
        keywords: ['CHỤP MÀN HÌNH', 'DÙNG NGAY'],
        duration: 6.5,
        voice: 'Lưu ngay mẫu ba dòng này: vai trò, mục tiêu và định dạng đầu ra.'
      },
      {
        layout: 'checklist',
        title: '3 bước rà lại trước khi gửi',
        accent: 'trước khi gửi',
        items: [
          'Nêu rõ đối tượng người đọc',
          'Chốt độ dài hoặc dạng bảng',
          'Cấm dùng từ ngữ sáo rỗng'
        ],
        keywords: ['RÕ TỆP', 'CHỐT ĐỊNH DẠNG'],
        duration: 5.0,
        voice: 'Kiểm tra đủ ba mục: rõ người đọc, rõ định dạng và cấm viết sáo rỗng.'
      },
      {
        layout: 'closing_quote',
        title: 'Prompt rõ, kết quả sắc.',
        accent: 'kết quả sắc.',
        keywords: ['PHẦN 2'],
        duration: 4.0,
        voice: 'Prompt càng rõ, đầu ra càng sắc. Theo dõi để xem phần hai cách ép AI không bịa số liệu.'
      }
    ]
  },

  workslop_fix: {
    series: 'Mẹo AI #13',
    nextTopic: '3 lệnh biến AI thành biên tập viên',
    theme: 'amber',
    hookVariants: [
      {
        label: 'Số lớn (Mặc định)',
        layout: 'big_stat',
        stat: '3 GIỜ',
        title: 'Mất 3 giờ/tuần chỉ để sửa lỗi AI?',
        accent: 'sửa lỗi AI?',
        note: 'Bẫy rác AI đẹp mã nhưng rỗng ruột',
        keywords: ['RÁC AI', 'MẤT 3 GIỜ'],
        voice: 'Dùng AI cho nhanh nhưng nhiều người lại mất ba tiếng mỗi tuần để sửa.'
      },
      {
        label: 'Cảnh báo trực diện',
        layout: 'big_stat',
        stat: '48%',
        title: 'Gần nửa văn phòng dính bẫy AI',
        accent: 'bẫy AI',
        note: 'Chép nguyên bản AI khiến báo cáo mất uy tín',
        keywords: ['48% DÍNH BẪY', 'MẤT UY TÍN'],
        voice: 'Gần một nửa dân văn phòng đang mất thêm giờ vì chép nguyên bản AI.'
      },
      {
        label: 'Câu hỏi gây tò mò',
        layout: 'big_stat',
        stat: '2X?',
        title: 'Email gửi sếp đang lộ mùi máy?',
        accent: 'lộ mùi máy?',
        note: 'Độ tin cậy tụt một nửa khi giao AI viết hết',
        keywords: ['MÙI MÁY', 'MẤT THIỆN CẢM'],
        voice: 'Email bạn gửi đi có đang bị sếp và khách nhận ra mùi AI không?'
      },
      {
        label: 'Giải pháp nhanh',
        layout: 'big_stat',
        stat: '3 BƯỚC',
        title: 'Dọn sạch rác AI trong 60 giây',
        accent: '60 giây',
        note: 'Giữ chất riêng mà vẫn tận dụng tốc độ AI',
        keywords: ['DỌN SẠCH', '60 GIÂY'],
        voice: 'Ba bước lọc nhanh giúp bản nháp AI sạch lỗi và tự nhiên hơn hẳn.'
      }
    ],
    scenes: [
      {
        layout: 'big_stat',
        stat: '3 GIỜ',
        title: 'Mất 3 giờ/tuần chỉ để sửa lỗi AI?',
        accent: 'sửa lỗi AI?',
        note: 'Bẫy rác AI đẹp mã nhưng rỗng ruột',
        keywords: ['RÁC AI', 'MẤT 3 GIỜ'],
        duration: 4.5,
        voice: 'Dùng AI cho nhanh nhưng nhiều người lại mất ba tiếng mỗi tuần để sửa.'
      },
      {
        layout: 'before_after',
        title: 'Giao hết vs Chỉ nhờ sửa nháp',
        accent: 'sửa nháp',
        beforeLabel: 'GIAO AI VIẾT 100%',
        beforeText: 'Khô khan, sáo rỗng, dễ bịa số liệu',
        afterLabel: 'TỰ GẠCH Ý, AI BIÊN TẬP',
        afterText: 'Giữ ý thật, tự nhiên và đáng tin gấp đôi',
        keywords: ['VIẾT HẾT', 'TỰ CHỐT Ý'],
        duration: 5.5,
        voice: 'Để AI viết từ đầu rất dễ giả, tự gạch ý rồi nhờ AI gọt mới giữ chất thật.'
      },
      {
        layout: 'chat_prompt',
        title: 'Lệnh chống bịa số liệu dùng ngay',
        accent: 'chống bịa',
        chatHeader: 'LỆNH LỌC RÁC AI',
        prompt: 'Chỉ dùng [dữ liệu tôi dán bên dưới].\nThiếu thông tin thì ghi rõ "Chưa có".\nTuyệt đối không tự suy diễn số liệu.',
        keywords: ['CẤM BỊA', 'DỮ LIỆU THẬT'],
        duration: 6.5,
        voice: 'Dán thêm ba dòng này vào cuối lệnh để khóa chặt không cho AI tự bịa.'
      },
      {
        layout: 'checklist',
        title: 'Checklist 3 bước trước khi gửi',
        accent: '3 bước',
        items: [
          'Đưa dữ liệu gốc của bạn vào trước',
          'Soi lại toàn bộ con số & tên riêng',
          'Đọc thành tiếng sửa câu nghe gượng'
        ],
        keywords: ['SOI SỐ LIỆU', 'ĐỌC LẠI'],
        duration: 5.0,
        voice: 'Nhớ kiểm đủ ba mục: đưa dữ liệu gốc, soi số liệu và đọc lại thành tiếng.'
      },
      {
        layout: 'closing_quote',
        title: 'AI làm nháp, bạn chốt ý.',
        accent: 'bạn chốt ý.',
        keywords: ['PHẦN 2'],
        duration: 4.0,
        voice: 'AI làm nháp, bạn là người chốt ý. Theo dõi để xem phần hai ba lệnh biến AI thành biên tập viên.'
      }
    ]
  },

  excel_ai: {
    series: 'Mẹo AI #14',
    nextTopic: 'Tự động hóa báo cáo tuần bằng Sheets',
    theme: 'emerald',
    hookVariants: [
      {
        label: 'Số lớn (Mặc định)',
        layout: 'big_stat',
        stat: '-90%',
        title: 'Cắt 90% thời gian tổng hợp bảng',
        accent: '90% thời gian',
        note: 'Từ 2 tiếng lọc tay xuống còn 10 phút',
        keywords: ['CẮT 90%', '10 PHÚT'],
        voice: 'Rút chín mươi phần trăm thời gian tổng hợp bảng tính chỉ bằng một quy trình gọn.'
      },
      {
        label: 'Câu hỏi thực tế',
        layout: 'big_stat',
        stat: '120p?',
        title: 'Vẫn lọc tay hàng trăm dòng Excel?',
        accent: 'hàng trăm dòng',
        note: 'Chỉ cần chuẩn hóa tiêu đề rồi thả vào AI',
        keywords: ['LỌC TAY', 'QUÁ LÂU'],
        voice: 'Chiều thứ sáu nào bạn cũng mất hai tiếng lọc tay từng dòng bảng tính à?'
      },
      {
        label: 'Cảnh báo lỗi',
        layout: 'big_stat',
        stat: '1 LỖI',
        title: '1 ô gộp làm AI đọc sai cả bảng',
        accent: 'đọc sai cả bảng',
        note: 'Làm sạch bảng trước khi đưa vào công cụ',
        keywords: ['BỎ Ô GỘP', 'BẢNG SẠCH'],
        voice: 'Chỉ một ô gộp tiêu đề cũng đủ làm AI đọc lệch sạch bảng số liệu của bạn.'
      }
    ],
    scenes: [
      {
        layout: 'big_stat',
        stat: '-90%',
        title: 'Cắt 90% thời gian tổng hợp bảng',
        accent: '90% thời gian',
        note: 'Từ 2 tiếng lọc tay xuống còn 10 phút',
        keywords: ['CẮT 90%', '10 PHÚT'],
        duration: 4.5,
        voice: 'Rút chín mươi phần trăm thời gian tổng hợp bảng tính chỉ bằng một quy trình gọn.'
      },
      {
        layout: 'before_after',
        title: 'Bảng rối vs Bảng chuẩn cho AI',
        accent: 'Bảng chuẩn',
        beforeLabel: 'BẢNG RỐI',
        beforeText: 'Gộp ô lung tung, trộn chữ và số chung cột',
        afterLabel: 'BẢNG PHẲNG CHUẨN',
        afterText: '1 dòng tiêu đề duy nhất, mỗi cột 1 kiểu dữ liệu',
        keywords: ['BỎ GỘP Ô', 'BẢNG PHẲNG'],
        duration: 5.5,
        voice: 'Bỏ hết ô gộp và giữ một dòng tiêu đề duy nhất để AI đọc chuẩn trăm phần trăm.'
      },
      {
        layout: 'chat_prompt',
        title: 'Prompt lọc bất thường dùng ngay',
        accent: 'lọc bất thường',
        chatHeader: 'PROMPT PHÂN TÍCH BẢNG',
        prompt: 'Đọc bảng [CSV/Sheets] này.\nTìm 3 mục tăng giảm bất thường nhất.\nXuất bảng gồm: [Mục | % Biến động | Hành động].',
        keywords: ['TÌM LỆCH', 'XUẤT BẢNG'],
        duration: 6.5,
        voice: 'Dùng nguyên câu lệnh này để AI tự chỉ ra ba điểm bất thường đáng chú ý nhất.'
      },
      {
        layout: 'checklist',
        title: '3 bước khóa độ chính xác',
        accent: 'độ chính xác',
        items: [
          'Xóa tên khách hàng & thông tin mật',
          'Yêu cầu AI xuất kèm công thức Excel',
          'Kiểm tra chéo tổng cuối trên file gốc'
        ],
        keywords: ['ẨN DỮ LIỆU MẬT', 'CHÉO TỔNG'],
        duration: 5.0,
        voice: 'Luôn ẩn thông tin mật, bắt xuất công thức và kiểm chéo lại tổng cuối.'
      },
      {
        layout: 'closing_quote',
        title: 'Dữ liệu sạch, AI mới giỏi.',
        accent: 'AI mới giỏi.',
        keywords: ['PHẦN 2'],
        duration: 4.0,
        voice: 'Dữ liệu sạch thì AI mới giỏi. Theo dõi để xem phần hai tự động hóa báo cáo tuần bằng Sheets.'
      }
    ]
  }
};

/* ==========================================================================
   STATE & DOM REFS
   ========================================================================== */
const state = {
  theme: 'cyan',
  seriesTag: 'Mẹo AI #12',
  nextTopic: 'Cách ép AI không bịa số liệu',
  hookVariants: [],
  activeHookIdx: 0,
  scenes: [],
  activeSceneIdx: 0,
  sceneProgress: 0.55,
  isPlaying: false,
  isExporting: false,
  totalDuration: 25.5,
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
  micRecorder: null,
  micStream: null,
  micChunks: [],
  isRecordingMic: false,
  rafId: null,
  lastFrameTs: 0,
  lastTriggeredScene: -1,
  lastPopStep: -1,
  isScrubbing: false,
  cameraImpulse: { z: 0, x: 0, y: 0, roll: 0 },
  camOrbitPhase: 0,
  shockwave: { active: false, startSec: 0 },
  webglReady: false,
  webglLost: false,
  renderErrorShown: false,
  fallbackParticles: []
};

let compositeCanvas = null;
let ctx = null;
let webglCanvas = null;

// Three.js objects
let renderer = null;
let scene3d = null;
let camera = null;
let backdropMesh = null;
let backdropCanvas = null;
let floorGridMesh = null;
let ceilingGridMesh = null;
let gridTileCanvas = null;
let bgMonoliths = [];
let shockRingMesh = null;
let bgBokehPoints = null;
let fgBokehPoints = null;
let bokehTex = null;
let shadowTex = null;
let stageRoot = null;
let activeSceneKey = '';
let activeController = null;

const CAM_Z = 11.2;
const CAM_FOV = 46;

// Strict platform safe zones (1080 x 1920)
const SAFE_TOP_Y = 346;    // Top 18% excluded (0..346)
const SAFE_BOT_Y = 1536;   // Bottom 20% excluded (1536..1920)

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
      vy: 16 + Math.random() * 38,
      alpha: 0.06 + Math.random() * 0.16
    });
  }
}

/* ==========================================================================
   HELPERS
   ========================================================================== */
function escapeAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;').replace(/"/g, '&quot;')
    .replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function clamp01(v) { return Math.max(0, Math.min(1, v)); }
function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }
function easeOutBack(t) {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}
function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}
function drawRoundRect(c, x, y, w, h, r) {
  const sw = Math.max(0, w), sh = Math.max(0, h);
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
  const paragraphs = String(text || '').split('\n');
  const all = [];
  paragraphs.forEach(par => {
    const words = par.trim().split(/\s+/).filter(Boolean);
    if (!words.length) return;
    let line = '';
    for (let i = 0; i < words.length; i++) {
      const test = line ? `${line} ${words[i]}` : words[i];
      if (c.measureText(test).width > maxWidth && line) {
        all.push(line);
        line = words[i];
      } else {
        line = test;
      }
    }
    if (line) all.push(line);
  });
  return all;
}
function slugify(str) {
  return String(str || 'reels')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 28) || 'reels';
}
function getSelectedSpeed() {
  const sel = document.getElementById('voiceSpeed');
  const v = sel ? parseFloat(sel.value) : 1.0;
  return Number.isFinite(v) && v >= 0.7 && v <= 1.6 ? v : 1.0;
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
    pill.textContent = attached ? `Giọng: ${state.audioFileName || 'Đã nạp'}` : 'Chưa nạp giọng đọc';
  }
}
function updateLibStatusBadge() {
  const el = document.getElementById('libStatus');
  if (!el) return;
  if (state.webglReady && !state.webglLost) {
    el.className = 'pill pill-ok';
    el.textContent = '3D Depth v8.3 Sẵn sàng';
  } else {
    el.className = 'pill pill-warn';
    el.textContent = 'Chế độ 2D Kinetic';
  }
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
   SMART TEXT, WORD-BY-WORD AUDIO SYNC & VIETNAMESE NUMBER PARSER (v8.1)
   - Zero character-level truncation (never cuts mid-word!)
   - Recognizes both digits (90%) and Vietnamese spoken numbers (chín mươi phần trăm)
   ========================================================================== */
const TRAILING_CONNECTORS = new Set([
  'là', 'của', 'và', 'nhưng', 'để', 'tự', 'cần', 'chỉ', 'với', 'mà', 'thì',
  'cho', 'vào', 'ra', 'bị', 'được', 'đều', 'ngay', 'các', 'những', 'một',
  'từ', 'khi', 'nếu', 'vì', 'nên', 'hay', 'hoặc', 'theo', 'trong', 'trên',
  'dưới', 'về', 'tại', 'qua', 'đến', 'rồi', 'sẽ', 'đã', 'đang', 'vẫn', 'còn'
]);

const PLACEHOLDER_DEFAULTS = [
  'cách cũ chưa tối ưu',
  'cách mới sắc gọn hơn',
  'bước 1: xác định mục tiêu',
  'bước 2: áp dụng mẫu',
  'bước 3: kiểm tra lại'
];

// Never cuts mid-word; breaks at natural clause or word boundary and strips dangling connectors
function smartClauseTrim(text, maxChars) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean || clean.length <= maxChars) return clean;

  // 1. Prefer complete first clause if it fits nicely
  const clauses = clean.split(/(?<=[.?!:;])\s+|,\s+/);
  if (clauses[0] && clauses[0].length <= maxChars && clauses[0].length >= 8) {
    return clauses[0].replace(/[,:;]+$/, '').trim();
  }

  // 2. Otherwise trim strictly on word boundary
  const words = clean.split(/\s+/);
  let out = [];
  let len = 0;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const nextLen = len + (out.length ? 1 : 0) + w.length;
    if (nextLen > maxChars && out.length >= 2) break;
    out.push(w);
    len = nextLen;
  }
  while (out.length > 2 && TRAILING_CONNECTORS.has(out[out.length - 1].toLowerCase().replace(/[.,!?:;]+$/, ''))) {
    out.pop();
  }
  return out.join(' ').replace(/[,:;]+$/, '').trim();
}

// Progressive word-by-word reveal synced to audio clock (never splits mid-word!)
function revealWordsByProgress(text, startP, endP, currentP) {
  const str = String(text || '').trim();
  if (!str) return '';
  if (!state.isPlaying && currentP >= 0.45) return str;
  const frac = clamp01((currentP - startP) / Math.max(0.05, endP - startP));
  if (frac <= 0) return '';
  if (frac >= 0.98) return str;
  // Preserve line breaks while revealing complete words
  const tokens = str.match(/\S+|\s+/g) || [];
  const wordIndices = [];
  tokens.forEach((tk, idx) => { if (!/^\s+$/.test(tk)) wordIndices.push(idx); });
  if (!wordIndices.length) return str;
  const showCount = Math.max(1, Math.ceil(wordIndices.length * frac));
  const lastTokenIdx = wordIndices[Math.min(wordIndices.length - 1, showCount - 1)];
  return tokens.slice(0, lastTokenIdx + 1).join('').trimEnd();
}

// Parse both numeric digits AND Vietnamese spelled-out numbers (e.g. "chín mươi phần trăm" -> 90%)
function extractNumbersFromVietnameseText(text) {
  const s = String(text || '').toLowerCase();
  const found = [];

  // 1. Explicit digits (e.g., 90%, -90%, 3X, 3 giờ, 15 giây)
  const digitRe = /(-?\d+(?:[.,]\d+)?)\s*(%|x|lần|giờ|phút|giây|bước|dòng|mục|điểm)?/gi;
  let m;
  while ((m = digitRe.exec(s)) !== null) {
    const val = parseFloat(m[1].replace(',', '.'));
    if (!Number.isFinite(val)) continue;
    const rawUnit = (m[2] || '').toLowerCase();
    const isPct = rawUnit === '%';
    found.push({ value: Math.abs(val), isPct, raw: m[0].trim() });
  }

  // 2. Spoken Vietnamese tens + units (e.g., "chín mươi phần trăm", "tám mươi lăm phần trăm", "mười lăm", "ba bước")
  const tensMap = {
    'hai mươi': 20, 'ba mươi': 30, 'bốn mươi': 40, 'năm mươi': 50,
    'sáu mươi': 60, 'bảy mươi': 70, 'tám mươi': 80, 'chín mươi': 90
  };
  const unitMap = {
    'mốt': 1, 'một': 1, 'hai': 2, 'ba': 3, 'bốn': 4, 'tư': 4,
    'năm': 5, 'lăm': 5, 'sáu': 6, 'bảy': 7, 'tám': 8, 'chín': 9
  };

  Object.keys(tensMap).forEach(tk => {
    const re = new RegExp(`\\b${tk}(?:\\s+(mốt|hai|ba|bốn|tư|lăm|sáu|bảy|tám|chín))?(\\s+phần\\s+trăm)?\\b`, 'gi');
    let tm;
    while ((tm = re.exec(s)) !== null) {
      const val = tensMap[tk] + (tm[1] ? (unitMap[tm[1].toLowerCase()] || 0) : 0);
      const isPct = Boolean(tm[2]);
      found.push({ value: val, isPct, raw: tm[0].trim() });
    }
  });

  // Teens ("mười", "mười lăm", "mười hai"...)
  const teenRe = /\bmười(?:\s+(một|hai|ba|bốn|lăm|sáu|bảy|tám|chín))?(\s+phần\s+trăm)?\b/gi;
  let tn;
  while ((tn = teenRe.exec(s)) !== null) {
    const val = 10 + (tn[1] ? (unitMap[tn[1].toLowerCase()] || 0) : 0);
    found.push({ value: val, isPct: Boolean(tn[2]), raw: tn[0].trim() });
  }

  // Single spoken numbers tied to clear units ("ba bước", "ba điểm", "hai phần", "một trăm phần trăm")
  if (/\bmột\s+trăm\s+phần\s+trăm\b/i.test(s)) {
    found.push({ value: 100, isPct: true, raw: 'một trăm phần trăm' });
  }
  const smallUnitRe = /\b(một|hai|ba|bốn|năm|sáu|bảy|tám|chín)\s+(bước|điểm|dòng|mục|giờ|tiếng|phút|giây|lần|cách|lỗi|phần)\b/gi;
  let su;
  while ((su = smallUnitRe.exec(s)) !== null) {
    const val = unitMap[su[1].toLowerCase()];
    if (val) found.push({ value: val, isPct: false, raw: su[0].trim() });
  }

  // Deduplicate by (value, isPct)
  const uniq = [];
  const seen = new Set();
  found.forEach(item => {
    const k = `${item.value}_${item.isPct ? '%' : ''}`;
    if (!seen.has(k)) { seen.add(k); uniq.push(item); }
  });
  return uniq;
}

function detectTruncatedTextIssue(text) {
  const s = String(text || '').trim();
  if (!s) return null;
  const words = s.split(/\s+/);
  const lastRaw = words[words.length - 1];
  const lastClean = lastRaw.toLowerCase().replace(/[.,!?:;"'()[\]…]+$/g, '');

  // 1. Dangling single-letter or impossible Vietnamese consonant-only fragment (e.g., "b", "ch", "ng", "tr", "nh", "th", "ph")
  if (/^(b|c|d|đ|g|h|k|l|m|n|p|q|r|s|t|v|x|ch|gh|gi|kh|ng|ngh|nh|ph|qu|th|tr)$/i.test(lastClean)) {
    return `Cụt chữ cuối "${lastRaw}"`;
  }
  // 2. Trailing incomplete tone-vowel cluster common when Vietnamese words are mid-sliced (e.g., "đầ", "tiê", "chuyê", "nguyê")
  if (/[ăâêôơư][àáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]?$/i.test(lastClean) &&
      /(đầ|đấ|tiê|chuyê|nguyê|khuyê|hiể|kiể|điể|biể|miễ|nhiề|chiề|thiế|chiế|giớ|mớ|lớ|nướ|bướ|trướ|đượ|lượ|tượ|phươ|thươ|chươ|hướ|sướ|cướ)$/i.test(lastClean)) {
    return `Từ cuối bị cắt dở "${lastRaw}"`;
  }
  // 3. Ends on a dangling Vietnamese connector / preposition
  if (words.length >= 3 && !/[.?!…]$/.test(s) && TRAILING_CONNECTORS.has(lastClean)) {
    return `Câu kết thúc lửng ở từ "${lastRaw}"`;
  }
  return null;
}

function runPreExportAudit() {
  const errors = [];
  const warnings = [];
  const measureCtx = ctx || makeCanvas(1080, 1920).getContext('2d');

  state.scenes.forEach((sc, idx) => {
    const tag = `Cảnh #${idx + 1} (${LAYOUT_LABELS[sc.layout] || sc.layout})`;

    // A. Check truncated / dangling text in all visible fields
    const fieldsToCheck = [
      { name: 'Tiêu đề', val: sc.title, maxChars: 42 },
      ...(sc.layout === 'big_stat' ? [{ name: 'Giải thích', val: sc.note, maxChars: 65 }] : []),
      ...(sc.layout === 'before_after' ? [
        { name: 'Thẻ Trước', val: sc.beforeText, maxChars: 65 },
        { name: 'Thẻ Sau', val: sc.afterText, maxChars: 65 }
      ] : []),
      ...(sc.layout === 'chat_prompt' ? [{ name: 'Prompt', val: sc.prompt, maxChars: 170 }] : []),
      ...(sc.layout === 'checklist' ? (sc.items || []).map((it, k) => ({ name: `Mục #${k + 1}`, val: it, maxChars: 60 })) : [])
    ];

    fieldsToCheck.forEach(f => {
      const trunc = detectTruncatedTextIssue(f.val);
      if (trunc) errors.push(`${tag} — ${f.name}: ${trunc} ("${String(f.val).slice(-24)}"). Hãy viết lại ngắn gọn hơn.`);
      if (String(f.val || '').length > f.maxChars) {
        warnings.push(`${tag} — ${f.name} dài ${String(f.val).length} ký tự (nên ≤ ${f.maxChars} ký tự để chữ to, dễ đọc).`);
      }
      // Check placeholder defaults left unchanged
      const low = String(f.val || '').trim().toLowerCase();
      if (PLACEHOLDER_DEFAULTS.includes(low)) {
        errors.push(`${tag} — ${f.name} vẫn đang là chữ mẫu mặc định ("${f.val}"). Hãy điền nội dung thật hoặc dán đúng JSON.`);
      }
    });

    // B. Actual Canvas line-overflow check (ensures zero text gets clipped at 2 lines!)
    if (sc.layout !== 'closing_quote' && sc.layout !== 'big_stat' && sc.title) {
      measureCtx.font = '900 44px "Be Vietnam Pro", sans-serif';
      const wrapped = wrapLines(measureCtx, sc.title, 910);
      if (wrapped.length > 2) {
        errors.push(`${tag} — Tiêu đề tràn quá 2 dòng (${wrapped.length} dòng), sẽ bị cắt mất chữ cuối. Hãy viết ngắn lại.`);
      }
    }
    if (sc.layout === 'big_stat' && sc.note) {
      measureCtx.font = '800 50px "Be Vietnam Pro", sans-serif';
      const wrapped = wrapLines(measureCtx, sc.note, 930);
      if (wrapped.length > 2) {
        errors.push(`${tag} — Dòng giải thích tràn quá 2 dòng (${wrapped.length} dòng), sẽ bị hụt chữ.`);
      }
    }

    // C. Number consistency audit: Voice vs Visual (catches 90% in voice vs 80% on screen!)
    const voiceNums = extractNumbersFromVietnameseText(sc.voice || '');
    const visualPool = sc.layout === 'big_stat'
      ? `${sc.stat || ''} ${sc.note || ''}`
      : sc.layout === 'before_after'
        ? `${sc.title} ${sc.beforeText} ${sc.afterText}`
        : sc.layout === 'chat_prompt'
          ? `${sc.title} ${sc.prompt}`
          : sc.layout === 'checklist'
            ? `${sc.title} ${(sc.items || []).join(' ')}`
            : `${sc.title} ${state.nextTopic || ''}`;
    const visualNums = extractNumbersFromVietnameseText(visualPool);

    if (sc.layout === 'big_stat') {
      const statNums = extractNumbersFromVietnameseText(sc.stat || '');
      const voicePcts = voiceNums.filter(n => n.isPct);
      const statPcts = statNums.filter(n => n.isPct);
      if (voicePcts.length && statPcts.length) {
        const match = statPcts.some(sp => voicePcts.some(vp => vp.value === sp.value));
        if (!match) {
          errors.push(`${tag} — LỆCH SỐ LIỆU: Hình hiện "${sc.stat}" nhưng lời đọc nói "${voicePcts.map(x => x.value + '%').join(', ')}".`);
        }
      } else if (voiceNums.length && statNums.length) {
        const match = statNums.some(sn => voiceNums.some(vn => vn.value === sn.value));
        if (!match) {
          errors.push(`${tag} — LỆCH SỐ LIỆU: Hình hiện "${sc.stat}" nhưng lời đọc nêu số "${voiceNums.map(x => x.raw).join(', ')}".`);
        }
      }
    } else if (voiceNums.length > 0 && visualNums.length > 0) {
      // Check percentage mismatches across other layouts too
      const vPcts = voiceNums.filter(n => n.isPct);
      const gPcts = visualNums.filter(n => n.isPct);
      if (vPcts.length && gPcts.length) {
        const anyMatch = gPcts.some(g => vPcts.some(v => v.value === g.value));
        if (!anyMatch) {
          errors.push(`${tag} — LỆCH SỐ %: Hình ghi ${gPcts.map(x => x.value + '%').join('/')} nhưng lời đọc nói ${vPcts.map(x => x.value + '%').join('/')}.`);
        }
      }
    }

    // D. Check Part 2 CTA consistency on closing_quote
    if (sc.layout === 'closing_quote' && sc.voice) {
      const mP2 = sc.voice.match(/phần\s*(?:2|hai)\s*[:,-]?\s*(.+)/i);
      if (mP2 && mP2[1]) {
        const voiceP2 = mP2[1].toLowerCase().replace(/[.,!?]+$/, '').trim();
        const uiP2 = String(state.nextTopic || '').toLowerCase().trim();
        const vWords = voiceP2.split(/\s+/).filter(w => w.length > 2);
        const overlap = vWords.filter(w => uiP2.includes(w)).length;
        if (vWords.length >= 3 && overlap / vWords.length < 0.35) {
          errors.push(`${tag} — LỆCH CTA PHẦN 2: Hình ghi "${state.nextTopic}" nhưng lời đọc nói "${mP2[1].trim()}". Hãy cập nhật ô "Phần 2 tiếp theo" ở Tab 1.`);
        }
      }
    }
  });

  // E. Check total duration guideline (20-30s)
  if (state.totalDuration < 18 || state.totalDuration > 33) {
    warnings.push(`Tổng thời lượng ${state.totalDuration.toFixed(1)}s (khuyên giữ 20–30s cho video ngắn).`);
  }

  return { ok: errors.length === 0, errors, warnings };
}

function renderAuditResult(res) {
  const box = document.getElementById('auditResultBox');
  const forceBtn = document.getElementById('btnForceExport');
  if (!box) return;
  if (res.ok && res.warnings.length === 0) {
    box.innerHTML = `<div class="audit-ok">✅ Đạt 100%: Không có câu cụt, không lệch số liệu giữa chữ và hình, đúng vùng an toàn!</div>`;
    if (forceBtn) forceBtn.classList.add('hidden');
    return;
  }
  const errHtml = res.errors.map(e => `<div class="audit-err">🔴 ${escapeAttr(e)}</div>`).join('');
  const warnHtml = res.warnings.map(w => `<div class="audit-warn">🟡 ${escapeAttr(w)}</div>`).join('');
  box.innerHTML = (res.ok ? `<div class="audit-ok">✅ Không có lỗi nghiêm trọng (có ${res.warnings.length} gợi ý):</div>` : '') + errHtml + warnHtml;
  if (forceBtn) forceBtn.classList.toggle('hidden', res.ok);
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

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
  return dv.getUint32(offset, false) * 4294967296 + dv.getUint32(offset + 4, false);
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

  let moov = null, hasSidx = false, hasMfra = false;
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

  let mvhdInfo = null, mvexBox = null, mehdInfo = null;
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


/* ==========================================================================
   PURE-JS fMP4 -> STANDARD PROGRESSIVE MP4 REMUXER (Fast-Start for Shorts!)
   Converts Chrome MediaRecorder fragmented MP4 (moof+mdat x N) into a
   single-mdat standard MP4 (ftyp + moov[stsd,stts,ctts,stss,stsc,stsz,stco]
   + mdat) accepted directly by YouTube Shorts, TikTok, Reels & CapCut mobile.
   ========================================================================== */
function makeMp4Box(typeStr, payload) {
  const out = new Uint8Array(8 + payload.length);
  const dv = new DataView(out.buffer);
  dv.setUint32(0, out.length, false);
  writeBoxType(out, 4, typeStr);
  out.set(payload, 8);
  return out;
}

function makeMp4FullBox(typeStr, version, flags, payload) {
  const out = new Uint8Array(12 + payload.length);
  const dv = new DataView(out.buffer);
  dv.setUint32(0, out.length, false);
  writeBoxType(out, 4, typeStr);
  out[8] = version & 0xFF;
  out[9] = (flags >>> 16) & 0xFF;
  out[10] = (flags >>> 8) & 0xFF;
  out[11] = flags & 0xFF;
  out.set(payload, 12);
  return out;
}

function concatUint8(arrays) {
  let total = 0;
  for (let i = 0; i < arrays.length; i++) total += arrays[i].length;
  const out = new Uint8Array(total);
  let off = 0;
  for (let i = 0; i < arrays.length; i++) {
    out.set(arrays[i], off);
    off += arrays[i].length;
  }
  return out;
}

function convertFmp4ToStandardMp4(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  const len = bytes.length;
  if (len < 64) return { converted: false, reason: 'Tệp quá nhỏ' };
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

  function walkRange(start, end, cb) {
    let p = start;
    while (p < end) {
      const b = readBoxHeader(bytes, dv, p, end);
      if (!b) break;
      cb(b);
      p = b.end;
    }
  }

  let moov = null;
  const moofBoxes = [];
  walkRange(0, len, b => {
    if (b.type === 'moov') moov = b;
    else if (b.type === 'moof') moofBoxes.push(b);
  });

  if (!moov || moofBoxes.length === 0) {
    return { converted: false, reason: 'Đã là MP4 chuẩn (không có phân đoạn moof)' };
  }

  // 1. Extract mvhd, trex defaults, and track templates (tkhd, mdhd, hdlr, vmhd/smhd, dinf, stsd)
  let mvhdRaw = null;
  let mvhdVer = 0;
  let mvhdTs = 1000;
  const trexDefaults = new Map();
  const traks = [];

  walkRange(moov.dataStart, moov.end, b => {
    if (b.type === 'mvhd') {
      mvhdRaw = bytes.slice(b.pos, b.end);
      mvhdVer = mvhdRaw[8];
      const mdv = new DataView(mvhdRaw.buffer);
      mvhdTs = mvhdVer === 0 ? mdv.getUint32(20, false) : mdv.getUint32(28, false);
    } else if (b.type === 'mvex') {
      walkRange(b.dataStart, b.end, sb => {
        if (sb.type === 'trex' && sb.size >= sb.hdrLen + 24) {
          const tid = dv.getUint32(sb.dataStart + 4, false);
          const defDur = dv.getUint32(sb.dataStart + 12, false);
          const defSize = dv.getUint32(sb.dataStart + 16, false);
          const defFlags = dv.getUint32(sb.dataStart + 20, false);
          trexDefaults.set(tid, { defDur, defSize, defFlags });
        }
      });
    } else if (b.type === 'trak') {
      const t = {
        tid: null, tkhd: null, tkhdVer: 0, mdhd: null, mdhdVer: 0, mdhdTs: 0,
        hdlr: null, handler: '', mediaHdr: null, dinf: null, stsd: null,
        chunks: [], chunkRelOffsets: [], sampleDurs: [], sampleSizes: [],
        sampleCtos: [], syncSamples: [], hasNonZeroCto: false, totalTicks: 0
      };
      walkRange(b.dataStart, b.end, sb => {
        if (sb.type === 'tkhd') {
          t.tkhd = bytes.slice(sb.pos, sb.end);
          t.tkhdVer = t.tkhd[8];
          const tdv = new DataView(t.tkhd.buffer);
          t.tid = t.tkhdVer === 0 ? tdv.getUint32(20, false) : tdv.getUint32(28, false);
        } else if (sb.type === 'mdia') {
          walkRange(sb.dataStart, sb.end, mb => {
            if (mb.type === 'mdhd') {
              t.mdhd = bytes.slice(mb.pos, mb.end);
              t.mdhdVer = t.mdhd[8];
              const mdv = new DataView(t.mdhd.buffer);
              t.mdhdTs = t.mdhdVer === 0 ? mdv.getUint32(20, false) : mdv.getUint32(28, false);
            } else if (mb.type === 'hdlr') {
              t.hdlr = bytes.slice(mb.pos, mb.end);
              if (mb.size >= mb.hdrLen + 12) t.handler = readAscii4(bytes, mb.dataStart + 8);
            } else if (mb.type === 'minf') {
              walkRange(mb.dataStart, mb.end, mnb => {
                if (mnb.type === 'vmhd' || mnb.type === 'smhd' || mnb.type === 'nmhd' || mnb.type === 'hmhd') {
                  t.mediaHdr = bytes.slice(mnb.pos, mnb.end);
                } else if (mnb.type === 'dinf') {
                  t.dinf = bytes.slice(mnb.pos, mnb.end);
                } else if (mnb.type === 'stbl') {
                  walkRange(mnb.dataStart, mnb.end, stb => {
                    if (stb.type === 'stsd') t.stsd = bytes.slice(stb.pos, stb.end);
                  });
                }
              });
            }
          });
        }
      });
      if (t.tid !== null && t.stsd && t.mdhd && t.tkhd && t.hdlr) traks.push(t);
    }
  });

  if (!mvhdRaw || mvhdTs <= 0 || traks.length === 0) {
    return { converted: false, reason: 'Thiếu thông tin moov/trak để gộp MP4 chuẩn' };
  }

  const byTid = new Map();
  traks.forEach(t => byTid.set(t.tid, t));
  const interleavedChunks = [];

  // 2. Walk every moof -> traf -> trun and collect interleaved chunks & sample metadata
  for (let mi = 0; mi < moofBoxes.length; mi++) {
    const moof = moofBoxes[mi];
    let prevDataEnd = moof.pos;

    let abortReason = '';
    walkRange(moof.dataStart, moof.end, ch => {
      if (abortReason || ch.type !== 'traf') return;
      let tid = null, baseOff = null, defaultBaseMoof = false;
      let tfhdDefDur = 0, tfhdDefSize = 0, tfhdDefFlags = null;
      const truns = [];

      walkRange(ch.dataStart, ch.end, sb => {
        if (sb.type === 'tfhd' && sb.size >= sb.hdrLen + 8) {
          const fl = readU24(bytes, sb.dataStart + 1);
          tid = dv.getUint32(sb.dataStart + 4, false);
          let cur = sb.dataStart + 8;
          if (fl & 0x000001) { baseOff = readU64(dv, cur); cur += 8; }
          if (fl & 0x000002) cur += 4;
          if (fl & 0x000008) { tfhdDefDur = dv.getUint32(cur, false); cur += 4; }
          if (fl & 0x000010) { tfhdDefSize = dv.getUint32(cur, false); cur += 4; }
          if (fl & 0x000020) { tfhdDefFlags = dv.getUint32(cur, false); cur += 4; }
          defaultBaseMoof = Boolean(fl & 0x020000);
        } else if (sb.type === 'trun' && sb.size >= sb.hdrLen + 8) {
          truns.push(sb);
        }
      });

      const t = tid !== null ? byTid.get(tid) : null;
      if (!t) return;
      const td = trexDefaults.get(tid) || { defDur: 0, defSize: 0, defFlags: 0 };
      const defDur = tfhdDefDur || td.defDur || 0;
      const defSize = tfhdDefSize || td.defSize || 0;
      const defFlags = tfhdDefFlags !== null ? tfhdDefFlags : td.defFlags;
      const trafBase = baseOff !== null ? baseOff : (defaultBaseMoof ? moof.pos : prevDataEnd);

      for (let ti = 0; ti < truns.length; ti++) {
        const trun = truns[ti];
        const fl = readU24(bytes, trun.dataStart + 1);
        const sc = dv.getUint32(trun.dataStart + 4, false);
        if (sc === 0) continue;
        let cur = trun.dataStart + 8;
        let dataOff = 0;
        if (fl & 0x000001) { dataOff = dv.getInt32(cur, false); cur += 4; }
        let firstFl = null;
        if (fl & 0x000004) { firstFl = dv.getUint32(cur, false); cur += 4; }
        const hd = Boolean(fl & 0x000100);
        const hs = Boolean(fl & 0x000200);
        const hf = Boolean(fl & 0x000400);
        const hc = Boolean(fl & 0x000800);

        const srcStart = trafBase + dataOff;
        let chunkBytes = 0;
        for (let s = 0; s < sc; s++) {
          const sd = hd ? dv.getUint32(cur, false) : defDur; if (hd) cur += 4;
          const ssz = hs ? dv.getUint32(cur, false) : defSize; if (hs) cur += 4;
          const sfl = hf ? dv.getUint32(cur, false) : ((s === 0 && firstFl !== null) ? firstFl : defFlags); if (hf) cur += 4;
          const scto = hc ? dv.getInt32(cur, false) : 0; if (hc) cur += 4;
          if (scto !== 0) t.hasNonZeroCto = true;

          const sampleNum1 = t.sampleSizes.length + 1;
          t.sampleDurs.push(sd);
          t.sampleSizes.push(ssz);
          t.sampleCtos.push(scto);
          if (t.handler === 'vide' && !(sfl & 0x00010000)) {
            t.syncSamples.push(sampleNum1);
          }
          chunkBytes += ssz;
        }

        if (srcStart < 0 || srcStart + chunkBytes > len) {
          abortReason = `Offset chunk vượt biên (${srcStart}+${chunkBytes})`;
          return;
        }
        t.chunks.push(sc);
        interleavedChunks.push({ track: t, srcStart, byteLen: chunkBytes });
        prevDataEnd = srcStart + chunkBytes;
      }
    });
    if (abortReason) return { converted: false, reason: abortReason };
  }

  // 3. Update mvhd, tkhd, mdhd durations
  let maxSec = 0;
  traks.forEach(t => {
    let sum = 0;
    for (let i = 0; i < t.sampleDurs.length; i++) sum += t.sampleDurs[i];
    t.totalTicks = sum;
    if (t.mdhdTs > 0 && sum > 0) maxSec = Math.max(maxSec, sum / t.mdhdTs);
  });
  if (maxSec <= 0 || interleavedChunks.length === 0) {
    return { converted: false, reason: 'Không tìm thấy sample để đóng gói MP4 chuẩn' };
  }

  const mvhdDur = Math.round(maxSec * mvhdTs);
  const mvhdDv = new DataView(mvhdRaw.buffer);
  if (mvhdVer === 0) mvhdDv.setUint32(24, Math.min(0xFFFFFFFF, mvhdDur), false);
  else writeU64(mvhdDv, 32, mvhdDur);

  traks.forEach(t => {
    const durSec = t.mdhdTs > 0 ? t.totalTicks / t.mdhdTs : 0;
    const tkhdDur = Math.round(durSec * mvhdTs);
    const tdv = new DataView(t.tkhd.buffer);
    if (t.tkhdVer === 0) tdv.setUint32(28, Math.min(0xFFFFFFFF, tkhdDur), false);
    else writeU64(tdv, 36, tkhdDur);
    const mdv = new DataView(t.mdhd.buffer);
    if (t.mdhdVer === 0) mdv.setUint32(24, Math.min(0xFFFFFFFF, t.totalTicks), false);
    else writeU64(mdv, 32, t.totalTicks);
  });

  // 4. Compute relative offsets inside unified mdat payload
  let relOff = 0;
  for (let i = 0; i < interleavedChunks.length; i++) {
    const item = interleavedChunks[i];
    item.track.chunkRelOffsets.push(relOff);
    relOff += item.byteLen;
  }
  const totalMdatPayload = relOff;
  if (totalMdatPayload > 0x70000000) {
    return { converted: false, reason: 'Tệp quá lớn cho stco 32-bit' };
  }

  function buildMoov(mdatPayloadAbsStart) {
    const trakBoxes = traks.map(t => {
      // stts (run-length encoded)
      const sttsRuns = [];
      for (let i = 0; i < t.sampleDurs.length; i++) {
        const d = t.sampleDurs[i];
        if (sttsRuns.length && sttsRuns[sttsRuns.length - 1][1] === d) sttsRuns[sttsRuns.length - 1][0]++;
        else sttsRuns.push([1, d]);
      }
      const sttsPl = new Uint8Array(4 + sttsRuns.length * 8);
      const sttsDv = new DataView(sttsPl.buffer);
      sttsDv.setUint32(0, sttsRuns.length, false);
      for (let i = 0; i < sttsRuns.length; i++) {
        sttsDv.setUint32(4 + i * 8, sttsRuns[i][0], false);
        sttsDv.setUint32(8 + i * 8, sttsRuns[i][1], false);
      }
      const stts = makeMp4FullBox('stts', 0, 0, sttsPl);

      // ctts (only if non-zero composition offsets exist)
      let ctts = new Uint8Array(0);
      if (t.hasNonZeroCto) {
        const cttsRuns = [];
        for (let i = 0; i < t.sampleCtos.length; i++) {
          const o = t.sampleCtos[i];
          if (cttsRuns.length && cttsRuns[cttsRuns.length - 1][1] === o) cttsRuns[cttsRuns.length - 1][0]++;
          else cttsRuns.push([1, o]);
        }
        const cttsPl = new Uint8Array(4 + cttsRuns.length * 8);
        const cttsDv = new DataView(cttsPl.buffer);
        cttsDv.setUint32(0, cttsRuns.length, false);
        for (let i = 0; i < cttsRuns.length; i++) {
          cttsDv.setUint32(4 + i * 8, cttsRuns[i][0], false);
          cttsDv.setInt32(8 + i * 8, cttsRuns[i][1], false);
        }
        ctts = makeMp4FullBox('ctts', 1, 0, cttsPl);
      }

      // stss (keyframes for video track)
      let stss = new Uint8Array(0);
      if (t.handler === 'vide' && t.syncSamples.length > 0) {
        const stssPl = new Uint8Array(4 + t.syncSamples.length * 4);
        const stssDv = new DataView(stssPl.buffer);
        stssDv.setUint32(0, t.syncSamples.length, false);
        for (let i = 0; i < t.syncSamples.length; i++) stssDv.setUint32(4 + i * 4, t.syncSamples[i], false);
        stss = makeMp4FullBox('stss', 0, 0, stssPl);
      }

      // stsc (run-length encoded chunk sample counts)
      const stscEntries = [];
      for (let i = 0; i < t.chunks.length; i++) {
        const spc = t.chunks[i];
        if (!stscEntries.length || stscEntries[stscEntries.length - 1][1] !== spc) {
          stscEntries.push([i + 1, spc, 1]);
        }
      }
      const stscPl = new Uint8Array(4 + stscEntries.length * 12);
      const stscDv = new DataView(stscPl.buffer);
      stscDv.setUint32(0, stscEntries.length, false);
      for (let i = 0; i < stscEntries.length; i++) {
        stscDv.setUint32(4 + i * 12, stscEntries[i][0], false);
        stscDv.setUint32(8 + i * 12, stscEntries[i][1], false);
        stscDv.setUint32(12 + i * 12, stscEntries[i][2], false);
      }
      const stsc = makeMp4FullBox('stsc', 0, 0, stscPl);

      // stsz
      const stszPl = new Uint8Array(8 + t.sampleSizes.length * 4);
      const stszDv = new DataView(stszPl.buffer);
      stszDv.setUint32(0, 0, false);
      stszDv.setUint32(4, t.sampleSizes.length, false);
      for (let i = 0; i < t.sampleSizes.length; i++) stszDv.setUint32(8 + i * 4, t.sampleSizes[i], false);
      const stsz = makeMp4FullBox('stsz', 0, 0, stszPl);

      // stco (32-bit absolute chunk offsets)
      const stcoPl = new Uint8Array(4 + t.chunkRelOffsets.length * 4);
      const stcoDv = new DataView(stcoPl.buffer);
      stcoDv.setUint32(0, t.chunkRelOffsets.length, false);
      for (let i = 0; i < t.chunkRelOffsets.length; i++) {
        stcoDv.setUint32(4 + i * 4, mdatPayloadAbsStart + t.chunkRelOffsets[i], false);
      }
      const stco = makeMp4FullBox('stco', 0, 0, stcoPl);

      const stbl = makeMp4Box('stbl', concatUint8([t.stsd, stts, ctts, stss, stsc, stsz, stco]));
      const minf = makeMp4Box('minf', concatUint8([t.mediaHdr || new Uint8Array(0), t.dinf || new Uint8Array(0), stbl]));
      const mdia = makeMp4Box('mdia', concatUint8([t.mdhd, t.hdlr, minf]));
      return makeMp4Box('trak', concatUint8([t.tkhd, mdia]));
    });

    return makeMp4Box('moov', concatUint8([mvhdRaw, ...trakBoxes]));
  }

  // Standard progressive MP4 ftyp (mp42 / isom / iso2 / avc1 / mp41 — no fragmented iso6!)
  const ftypPl = new Uint8Array(28);
  writeBoxType(ftypPl, 0, 'mp42');
  // minor_version = 0 at bytes 4..7
  writeBoxType(ftypPl, 8, 'isom');
  writeBoxType(ftypPl, 12, 'iso2');
  writeBoxType(ftypPl, 16, 'avc1');
  writeBoxType(ftypPl, 20, 'mp41');
  writeBoxType(ftypPl, 24, 'mp42');
  const ftyp = makeMp4Box('ftyp', ftypPl);

  // Two-pass Fast-Start assembly (moov right before single mdat!)
  const moovPass1 = buildMoov(0);
  const mdatPayloadStart = ftyp.length + moovPass1.length + 8;
  const moovFinal = buildMoov(mdatPayloadStart);

  const finalBytes = new Uint8Array(ftyp.length + moovFinal.length + 8 + totalMdatPayload);
  let cursor = 0;
  finalBytes.set(ftyp, cursor); cursor += ftyp.length;
  finalBytes.set(moovFinal, cursor); cursor += moovFinal.length;
  const fdv = new DataView(finalBytes.buffer);
  fdv.setUint32(cursor, 8 + totalMdatPayload, false);
  writeBoxType(finalBytes, cursor + 4, 'mdat');
  cursor += 8;
  for (let i = 0; i < interleavedChunks.length; i++) {
    const it = interleavedChunks[i];
    finalBytes.set(bytes.subarray(it.srcStart, it.srcStart + it.byteLen), cursor);
    cursor += it.byteLen;
  }

  return {
    converted: true,
    patched: true,
    isStandardMp4: true,
    bytes: finalBytes,
    maxDurationSec: maxSec,
    moofCount: moofBoxes.length
  };
}

async function patchExportedVideoBlob(blob, mimeType, fallbackDurationSec) {
  try {
    const ab = await blob.arrayBuffer();
    const headBytes = new Uint8Array(ab, 0, Math.min(12, ab.byteLength));
    const isMp4 = (headBytes.length >= 8 && readAscii4(headBytes, 4) === 'ftyp') || String(mimeType).includes('mp4');
    if (isMp4) {
      const stdRes = convertFmp4ToStandardMp4(ab);
      if (stdRes.converted) {
        return { blob: new Blob([stdRes.bytes], { type: 'video/mp4' }), info: stdRes };
      }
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
   DEEP MULTI-LAYER THREE.JS ENVIRONMENT (TRUE ARCHITECTURAL DEPTH!)
   ========================================================================== */
function buildSoftShadowTexture() {
  const c = makeCanvas(512, 384);
  const g = c.getContext('2d');
  for (let i = 0; i < 12; i++) {
    const pad = 16 + i * 5.2;
    g.fillStyle = `rgba(0, 2, 10, ${0.07 + (i / 12) * 0.04})`;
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
  grad.addColorStop(0.28, 'rgba(220,240,255,0.45)');
  grad.addColorStop(0.68, 'rgba(130,195,255,0.12)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function paintVolumetricBackdrop(c, th, phaseSec = 0) {
  const g = c.getContext('2d');
  const W = c.width, H = c.height;
  g.fillStyle = th.bgOuter;
  g.fillRect(0, 0, W, H);

  // Drifting central depth glow
  const cx = W * (0.5 + Math.sin(phaseSec * 0.35) * 0.08);
  const cy = H * (0.46 + Math.cos(phaseSec * 0.28) * 0.05);
  const halo = g.createRadialGradient(cx, cy, 18, cx, cy, W * 0.85);
  halo.addColorStop(0, th.bgCenter);
  halo.addColorStop(0.5, th.bgMid);
  halo.addColorStop(1, th.bgOuter);
  g.fillStyle = halo;
  g.fillRect(0, 0, W, H);

  // Diagonal volumetric light shafts sweeping softly across the corridor
  g.save();
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 2; i++) {
    const shift = Math.sin(phaseSec * 0.42 + i * 2.4) * W * 0.28;
    const beam = g.createLinearGradient(shift, 0, shift + W * 0.55, H);
    beam.addColorStop(0, 'rgba(0,0,0,0)');
    beam.addColorStop(0.42, th.beamColor);
    beam.addColorStop(0.58, th.beamColor);
    beam.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = beam;
    g.fillRect(0, 0, W, H);
  }
  g.restore();
}

function paintGridTile(c, th) {
  const g = c.getContext('2d');
  const W = c.width, H = c.height;
  g.clearRect(0, 0, W, H);
  g.strokeStyle = th.gridColor;
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(0, 2); g.lineTo(W, 2);
  g.moveTo(2, 0); g.lineTo(2, H);
  g.stroke();
  g.fillStyle = th.bright + 'AA';
  g.beginPath(); g.arc(2, 2, 5, 0, Math.PI * 2); g.fill();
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
    scene3d.fog = new THREE.FogExp2(th.fogHex, 0.056);

    camera = new THREE.PerspectiveCamera(CAM_FOV, 1080 / 1920, 0.1, 90);
    camera.position.set(0, 0, CAM_Z);
    camera.lookAt(0, 0, 0);

    // 3-point unified studio lighting
    scene3d.add(new THREE.AmbientLight(0xffffff, 0.72));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
    keyLight.position.set(5, 7, 10);
    scene3d.add(keyLight);

    const rimLight = new THREE.PointLight(th.primaryHex, 2.8, 36);
    rimLight.position.set(-5, 3, 5.5); rimLight.name = 'rimLight';
    scene3d.add(rimLight);

    const fillLight = new THREE.PointLight(th.deepHex, 2.0, 32);
    fillLight.position.set(5.2, -3.2, 4.5); fillLight.name = 'fillLight';
    scene3d.add(fillLight);

    shadowTex = buildSoftShadowTexture();
    bokehTex = buildBokehTexture();

    // Layer 0: Volumetric sweeping backdrop plane
    backdropCanvas = makeCanvas(540, 960);
    paintVolumetricBackdrop(backdropCanvas, th, 0);
    backdropMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(32, 56),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(backdropCanvas), fog: false, depthWrite: false })
    );
    backdropMesh.position.set(0, 0, -20);
    scene3d.add(backdropMesh);

    // Layer 1: Dual Perspective Corridor (Floor + Ceiling Grids!)
    gridTileCanvas = makeCanvas(128, 128);
    paintGridTile(gridTileCanvas, th);
    const floorTex = new THREE.CanvasTexture(gridTileCanvas);
    floorTex.wrapS = THREE.RepeatWrapping; floorTex.wrapT = THREE.RepeatWrapping;
    floorTex.repeat.set(14, 22);
    floorGridMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 34),
      new THREE.MeshBasicMaterial({ map: floorTex, transparent: true, opacity: 0.78, fog: true, depthWrite: false })
    );
    floorGridMesh.rotation.x = -Math.PI * 0.45;
    floorGridMesh.position.set(0, -3.55, -5.5);
    scene3d.add(floorGridMesh);

    const ceilTex = new THREE.CanvasTexture(gridTileCanvas);
    ceilTex.wrapS = THREE.RepeatWrapping; ceilTex.wrapT = THREE.RepeatWrapping;
    ceilTex.repeat.set(12, 18);
    ceilingGridMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 34),
      new THREE.MeshBasicMaterial({ map: ceilTex, transparent: true, opacity: 0.34, fog: true, depthWrite: false })
    );
    ceilingGridMesh.rotation.x = Math.PI * 0.45;
    ceilingGridMesh.position.set(0, 3.85, -6.2);
    scene3d.add(ceilingGridMesh);

    // Layer 2: 3D Architectural Glass Monoliths (deep & mid parallax pillars)
    bgMonoliths = [];
    const pillarSpecs = [
      { x: -3.2, y: 0.6, z: -6.2, w: 0.9, h: 6.4, d: 0.9, ry: 0.35 },
      { x: 3.35, y: -0.4, z: -7.4, w: 1.0, h: 7.0, d: 1.0, ry: -0.42 },
      { x: -4.4, y: -1.1, z: -10.8, w: 1.3, h: 8.2, d: 1.3, ry: 0.25 },
      { x: 4.5, y: 1.2, z: -11.6, w: 1.2, h: 7.8, d: 1.2, ry: -0.28 }
    ];
    pillarSpecs.forEach((sp, i) => {
      const pGrp = new THREE.Group();
      const boxGeo = new THREE.BoxGeometry(sp.w, sp.h, sp.d);
      const body = new THREE.Mesh(boxGeo, new THREE.MeshStandardMaterial({
        color: th.slabHex, roughness: 0.25, metalness: 0.7, transparent: true, opacity: 0.38
      }));
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(boxGeo),
        new THREE.LineBasicMaterial({ color: th.primaryHex, transparent: true, opacity: 0.36 })
      );
      pGrp.add(body); pGrp.add(edges);
      pGrp.position.set(sp.x, sp.y, sp.z);
      pGrp.rotation.y = sp.ry;
      pGrp.userData = { baseY: sp.y, baseRy: sp.ry, idx: i, body, edges };
      scene3d.add(pGrp);
      bgMonoliths.push(pGrp);
    });

    // Layer 3: Expanding 3D Hook & Mid-Rhythm Shockwave Ring
    shockRingMesh = new THREE.Mesh(
      new THREE.TorusGeometry(2.1, 0.04, 14, 72),
      new THREE.MeshBasicMaterial({ color: th.primaryHex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending })
    );
    shockRingMesh.position.set(0, 0.05, -0.5);
    scene3d.add(shockRingMesh);

    // Layer 4: Dual Depth Bokeh Dust (Background + Foreground Lens Parallax!)
    const makeDust = (count, zMin, zMax, size, opacity) => {
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 12;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
        pos[i * 3 + 2] = zMin + Math.random() * (zMax - zMin);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      return new THREE.Points(geo, new THREE.PointsMaterial({
        map: bokehTex, color: th.primaryHex, size, transparent: true,
        opacity, depthWrite: false, blending: THREE.AdditiveBlending
      }));
    };
    bgBokehPoints = makeDust(95, -13, -1.5, 0.44, 0.58);
    fgBokehPoints = makeDust(22, 2.2, 6.4, 0.85, 0.28);
    scene3d.add(bgBokehPoints);
    scene3d.add(fgBokehPoints);

    // Layer 5: Active Scene Stage Root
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
    if (backdropCanvas && backdropMesh) {
      paintVolumetricBackdrop(backdropCanvas, th, 0);
      backdropMesh.material.map.needsUpdate = true;
    }
    if (gridTileCanvas) {
      paintGridTile(gridTileCanvas, th);
      if (floorGridMesh) floorGridMesh.material.map.needsUpdate = true;
      if (ceilingGridMesh) ceilingGridMesh.material.map.needsUpdate = true;
    }
    bgMonoliths.forEach(p => {
      p.userData.body.material.color.setHex(th.slabHex);
      p.userData.edges.material.color.setHex(th.primaryHex);
    });
    if (shockRingMesh) shockRingMesh.material.color.setHex(th.primaryHex);
    if (bgBokehPoints) bgBokehPoints.material.color.setHex(th.primaryHex);
    if (fgBokehPoints) fgBokehPoints.material.color.setHex(th.primaryHex);
    const rim = scene3d.getObjectByName('rimLight');
    const fill = scene3d.getObjectByName('fillLight');
    if (rim) rim.color.setHex(th.primaryHex);
    if (fill) fill.color.setHex(th.deepHex);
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

function makeCardSlab(worldW, worldH, depth, colorHex, emissiveHex, emissiveIntensity = 0.22) {
  const slab = new THREE.Mesh(
    new THREE.BoxGeometry(worldW * 0.965, worldH * 0.96, depth),
    new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.24, metalness: 0.58, emissive: emissiveHex, emissiveIntensity })
  );
  slab.position.z = -(depth / 2 + 0.015);
  return slab;
}

/* ==========================================================================
   5 HIGH-IMPACT NON-SLIDE LAYOUTS + REAL SCREEN RECORDING VIEWPORT
   (All positioned cleanly inside 18% Top / 20% Bottom Safe Zones & 100% Contrast!)
   ========================================================================== */

// 0. Real Screen Recording (.mp4/.webm) OR Real Image inside 3D Bezel Frame
function buildRealMediaScene(sc, th) {
  const w = 4.45, h = 3.25;
  const canvas = makeCanvas(960, 700);
  const mesh = makeTexturedPlane(canvas, w, h);
  const sh = makeShadowPlane(w, h, 0.82); sh.position.set(0.18, -0.24, -0.36);

  const grp = new THREE.Group();
  grp.add(sh);
  grp.add(makeCardSlab(w, h, 0.16, th.slabHex, th.primaryHex, 0.22));
  grp.add(mesh);
  grp.position.set(0, -0.18, 0.2);
  stageRoot.add(grp);

  let lastDraw = -1;
  return {
    update(p, elapsedSec) {
      const enter = easeOutQuart(clamp01(p * 4.5));
      grp.scale.setScalar(0.86 + enter * 0.14);
      grp.rotation.y = (1 - enter) * 0.38 + Math.sin(elapsedSec * 0.75) * 0.10;
      grp.rotation.x = 0.05 + Math.cos(elapsedSec * 0.6) * 0.03;

      if (sc.mediaType === 'video' && sc.videoEl && sc.videoEl.readyState >= 2) {
        const vid = sc.videoEl;
        if (state.isPlaying) {
          if (vid.paused) vid.play().catch(() => {});
        } else {
          if (!vid.paused) vid.pause();
          if (Number.isFinite(vid.duration) && vid.duration > 0.1) {
            const target = (p * sc.duration) % vid.duration;
            if (Math.abs(vid.currentTime - target) > 0.15) {
              try { vid.currentTime = target; } catch (e) {}
            }
          }
        }
      }

      if (lastDraw >= 0 && Math.abs(elapsedSec - lastDraw) < 0.03 && p > 0.02) return;
      lastDraw = elapsedSec;

      const g = mesh.userData.ctx;
      const W = 960, H = 700;
      g.clearRect(0, 0, W, H);

      // Sleek dark obsidian bezel
      g.fillStyle = th.cardBg;
      drawRoundRect(g, 8, 8, W - 16, H - 16, 30); g.fill();
      g.strokeStyle = th.primary; g.lineWidth = 5; g.stroke();

      // Media viewport clipped
      const vx = 20, vy = 20, vw = W - 40, vh = H - 40;
      g.save();
      drawRoundRect(g, vx, vy, vw, vh, 22); g.clip();

      const src = sc.mediaType === 'video' ? sc.videoEl : sc.imageObj;
      if (src) {
        const iw = sc.mediaType === 'video' ? (src.videoWidth || 16) : (src.naturalWidth || src.width || 16);
        const ih = sc.mediaType === 'video' ? (src.videoHeight || 9) : (src.naturalHeight || src.height || 9);
        const zoom = sc.mediaType === 'video' ? 1.02 : (1.0 + p * 0.10);
        const ir = iw / ih, br = vw / vh;
        let dw = vw * zoom, dh = vh * zoom;
        if (ir > br) dw = dh * ir; else dh = dw / ir;
        g.drawImage(src, vx + (vw - dw) / 2, vy + (vh - dh) / 2, dw, dh);
      }
      g.restore();

      // Small corner pill badge: "QUAY THẬT"
      g.fillStyle = 'rgba(3, 7, 18, 0.86)';
      drawRoundRect(g, 38, 36, 178, 44, 22); g.fill();
      g.strokeStyle = th.primary; g.lineWidth = 2.5; g.stroke();
      g.fillStyle = th.primary;
      g.beginPath(); g.arc(62, 58, 7, 0, Math.PI * 2); g.fill();
      g.font = '800 22px "Be Vietnam Pro", sans-serif';
      g.fillStyle = '#ffffff'; g.textAlign = 'left';
      g.fillText(sc.mediaType === 'video' ? 'QUAY THẬT' : 'ẢNH THẬT', 78, 66);

      mesh.userData.tex.needsUpdate = true;
    }
  };
}

// 1. BIG STAT — Massive number occupying half the frame + 1 crisp explanation line (NO box!)
function buildBigStatScene(sc, th) {
  const grp = new THREE.Group();
  grp.position.set(0, -0.05, 0.25);
  stageRoot.add(grp);

  // Subtle 3D orbital energy ring behind giant number
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(2.15, 0.032, 14, 72),
    new THREE.MeshBasicMaterial({ color: th.primaryHex, transparent: true, opacity: 0.46 })
  );
  ring.rotation.x = Math.PI * 0.36;
  ring.position.set(0, 0.35, -0.6);
  grp.add(ring);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.65, 0.018, 12, 64),
    new THREE.MeshBasicMaterial({ color: th.deepHex, transparent: true, opacity: 0.32 })
  );
  ring2.rotation.set(Math.PI * 0.56, 0.3, 0);
  ring2.position.set(0, 0.35, -0.8);
  grp.add(ring2);

  // Giant open-air kinetic stat canvas (fills ~half the safe stage!)
  const statCanvas = makeCanvas(1020, 760);
  const statMesh = makeTexturedPlane(statCanvas, 4.7, 3.5);
  statMesh.position.set(0, 0.02, 0.15);
  grp.add(statMesh);

  let lastDraw = -1;
  return {
    update(p, elapsedSec) {
      // Strong kinetic slam in first 0.35s, then 100% solid contrast to the very end!
      const isHook = state.activeSceneIdx === 0;
      const slam = easeOutBack(clamp01(p * (isHook ? 4.2 : 4.8)));
      const hookShake = isHook && p < 0.22 ? Math.sin(elapsedSec * 55) * (1 - p / 0.22) * 0.06 : 0;
      grp.scale.setScalar(0.62 + slam * 0.38);
      grp.rotation.y = Math.sin(elapsedSec * 0.9) * 0.12 + hookShake;
      grp.rotation.x = Math.cos(elapsedSec * 0.7) * 0.04;
      ring.rotation.z = elapsedSec * (isHook ? 1.4 : 0.75);
      ring2.rotation.z = -elapsedSec * 0.55;

      if (lastDraw >= 0 && Math.abs(elapsedSec - lastDraw) < 0.04 && p > 0.02) return;
      lastDraw = elapsedSec;

      const g = statMesh.userData.ctx;
      const W = 1020, H = 760;
      g.clearRect(0, 0, W, H);

      // Massive glowing number
      const statStr = (sc.stat || '80%').trim().toUpperCase();
      let fSize = 270;
      g.font = `900 ${fSize}px "Be Vietnam Pro", sans-serif`;
      while (g.measureText(statStr).width > W - 70 && fSize > 110) {
        fSize -= 12;
        g.font = `900 ${fSize}px "Be Vietnam Pro", sans-serif`;
      }
      g.textAlign = 'center';
      g.textBaseline = 'middle';

      const numGrad = g.createLinearGradient(0, 80, 0, 420);
      numGrad.addColorStop(0, '#ffffff');
      numGrad.addColorStop(0.55, th.bright);
      numGrad.addColorStop(1, th.primary);

      g.shadowColor = th.primary;
      g.shadowBlur = 44;
      g.fillStyle = numGrad;
      g.fillText(statStr, W / 2, 265);
      g.shadowBlur = 0;

      // Crisp luminous horizontal bar separator
      g.fillStyle = th.primary;
      drawRoundRect(g, W / 2 - 90, 442, 180, 8, 4);
      g.fill();

      // Single bold explanation line revealing progressively word-by-word synced with audio (16%..78%), 100% contrast!
      const fullNote = (sc.note || sc.title || '').trim();
      const shownNote = revealWordsByProgress(fullNote, 0.16, 0.78, p);
      if (shownNote) {
        g.font = '800 50px "Be Vietnam Pro", sans-serif';
        g.fillStyle = '#ffffff';
        g.shadowColor = 'rgba(0,0,0,0.65)';
        g.shadowBlur = 16;
        const lines = wrapLines(g, shownNote, W - 90).slice(0, 2);
        lines.forEach((ln, i) => g.fillText(ln, W / 2, 535 + i * 68));
        g.shadowBlur = 0;
      }

      statMesh.userData.tex.needsUpdate = true;
    }
  };
}

// 2. BEFORE / AFTER — Unified theme harmony (Slate vs Luminous Primary, NO off-tone pink!)
function buildBeforeAfterScene(sc, th) {
  const w = 4.35, h = 1.44;

  // TOP: Before (Muted cool slate — harmonizes with theme, stays readable)
  const topGrp = new THREE.Group();
  const topSh = makeShadowPlane(w, h, 0.72); topSh.position.set(0.14, -0.18, -0.3);
  topGrp.add(topSh);
  topGrp.add(makeCardSlab(w, h, 0.13, 0x1e293b, 0x334155, 0.12));
  const topMesh = makeTexturedPlane(makeCanvas(960, 318), w, h);
  topGrp.add(topMesh);
  topGrp.position.set(0, 0.78, -0.25);
  stageRoot.add(topGrp);

  // BOTTOM: After (Luminous unified primary accent — pops forward in Z!)
  const botGrp = new THREE.Group();
  const botSh = makeShadowPlane(w, h, 0.85); botSh.position.set(0.16, -0.22, -0.32);
  botGrp.add(botSh);
  botGrp.add(makeCardSlab(w, h, 0.16, th.primaryHex, th.primaryHex, 0.30));
  const botMesh = makeTexturedPlane(makeCanvas(960, 318), w, h);
  botGrp.add(botMesh);
  botGrp.position.set(0, -1.02, 0.35);
  stageRoot.add(botGrp);

  // Crisp glowing downward transition arrow between Before -> After
  const arrowCanvas = makeCanvas(140, 140);
  const ag = arrowCanvas.getContext('2d');
  ag.fillStyle = th.cardBgTop;
  ag.beginPath(); ag.arc(70, 70, 52, 0, Math.PI * 2); ag.fill();
  ag.strokeStyle = th.primary; ag.lineWidth = 6; ag.stroke();
  ag.strokeStyle = '#ffffff'; ag.lineWidth = 9; ag.lineCap = 'round'; ag.lineJoin = 'round';
  ag.beginPath(); ag.moveTo(70, 44); ag.lineTo(70, 92); ag.moveTo(50, 74); ag.lineTo(70, 94); ag.lineTo(90, 74); ag.stroke();
  const arrowMesh = makeTexturedPlane(arrowCanvas, 0.58, 0.58);
  arrowMesh.position.set(0, -0.12, 0.92);
  stageRoot.add(arrowMesh);

  let lastDraw = -1;
  return {
    update(p, elapsedSec) {
      const topIn = easeOutQuart(clamp01(p * 5.2));
      const botIn = easeOutBack(clamp01((p - 0.42) * 5.0));
      const botPop = p >= 0.44;

      topGrp.scale.setScalar(0.84 + topIn * 0.16);
      topGrp.position.z = botPop ? -0.52 : 0.1;
      topGrp.rotation.y = Math.sin(elapsedSec * 0.75) * 0.08 + 0.10;
      topGrp.rotation.x = 0.05;

      botGrp.scale.setScalar(botIn > 0 ? (0.82 + botIn * 0.18) : 0.001);
      botGrp.position.z = botPop ? 0.56 : 0.05;
      botGrp.rotation.y = Math.sin(elapsedSec * 0.8 + 1) * 0.08 - 0.09;
      botGrp.rotation.x = -0.04;

      arrowMesh.scale.setScalar(botIn > 0 ? Math.min(1, botIn) : 0.001);
      arrowMesh.position.y = -0.12 + Math.sin(elapsedSec * 4.5) * 0.03;

      if (botPop && state.isPlaying && state.lastPopStep < 1) {
        state.lastPopStep = 1;
        playSfx('chime');
      }

      if (lastDraw >= 0 && Math.abs(elapsedSec - lastDraw) < 0.05 && p > 0.02) return;
      lastDraw = elapsedSec;

      // Paint BEFORE card (100% readable contrast, cool muted slate)
      const g1 = topMesh.userData.ctx;
      g1.clearRect(0, 0, 960, 318);
      g1.fillStyle = th.mutedBg;
      drawRoundRect(g1, 8, 8, 944, 302, 28); g1.fill();
      g1.strokeStyle = th.mutedBorder; g1.lineWidth = 4; g1.stroke();

      // Tag pill
      const bLbl = (sc.beforeLabel || 'TRƯỚC').toUpperCase();
      g1.font = '800 26px "Be Vietnam Pro", sans-serif';
      const bw = g1.measureText(bLbl).width + 40;
      g1.fillStyle = 'rgba(148, 163, 184, 0.18)';
      drawRoundRect(g1, 44, 36, bw, 46, 12); g1.fill();
      g1.fillStyle = th.mutedLabel; g1.textAlign = 'left';
      g1.fillText(bLbl, 64, 68);

      // Progressive word reveal during first half of audio (4%..42%)
      const shownBefore = revealWordsByProgress(sc.beforeText || '', 0.04, 0.42, p);
      g1.font = '700 44px "Be Vietnam Pro", sans-serif';
      g1.fillStyle = '#e2e8f0';
      wrapLines(g1, shownBefore, 872).slice(0, 2).forEach((ln, i) => {
        g1.fillText(ln, 44, 152 + i * 62);
      });
      topMesh.userData.tex.needsUpdate = true;

      // Paint AFTER card (Unified bright theme surface, crisp high contrast!)
      const g2 = botMesh.userData.ctx;
      g2.clearRect(0, 0, 960, 318);
      const aGrad = g2.createLinearGradient(0, 0, 960, 318);
      aGrad.addColorStop(0, th.cardBgTop);
      aGrad.addColorStop(1, th.cardBg);
      g2.fillStyle = aGrad;
      drawRoundRect(g2, 8, 8, 944, 302, 28); g2.fill();
      g2.strokeStyle = th.primary; g2.lineWidth = 6; g2.stroke();

      const aLbl = (sc.afterLabel || 'SAU').toUpperCase();
      g2.font = '900 26px "Be Vietnam Pro", sans-serif';
      const aw = g2.measureText(aLbl).width + 44;
      g2.fillStyle = th.primary;
      drawRoundRect(g2, 44, 36, aw, 46, 12); g2.fill();
      g2.fillStyle = '#030712'; g2.textAlign = 'left';
      g2.fillText(aLbl, 66, 68);

      const shownAfter = revealWordsByProgress(sc.afterText || '', 0.45, 0.85, p);
      g2.font = '800 44px "Be Vietnam Pro", sans-serif';
      g2.fillStyle = '#ffffff';
      wrapLines(g2, shownAfter, 872).slice(0, 2).forEach((ln, i) => {
        g2.fillText(ln, 44, 152 + i * 62);
      });
      botMesh.userData.tex.needsUpdate = true;
    }
  };
}

// 3. CHAT PROMPT — Real AI Chat Frame with Copyable Prompt & Highlighted [Variables]
function buildChatPromptScene(sc, th) {
  const w = 4.42, h = 2.95;
  const mesh = makeTexturedPlane(makeCanvas(960, 640), w, h);
  const sh = makeShadowPlane(w, h, 0.82); sh.position.set(0.18, -0.24, -0.36);

  const grp = new THREE.Group();
  grp.add(sh);
  grp.add(makeCardSlab(w, h, 0.16, th.slabHex, th.primaryHex, 0.24));
  grp.add(mesh);
  grp.position.set(0, -0.15, 0.22);
  stageRoot.add(grp);

  let lastDraw = -1;
  return {
    update(p, elapsedSec) {
      const enter = easeOutQuart(clamp01(p * 4.5));
      grp.scale.setScalar(0.84 + enter * 0.16);
      grp.rotation.y = (1 - enter) * -0.26 + Math.sin(elapsedSec * 0.55) * 0.035;
      grp.rotation.x = 0.02 + Math.cos(elapsedSec * 0.45) * 0.015;

      if (lastDraw >= 0 && Math.abs(elapsedSec - lastDraw) < 0.033 && p > 0.02) return;
      lastDraw = elapsedSec;

      const g = mesh.userData.ctx;
      const W = 960, H = 640;
      g.clearRect(0, 0, W, H);

      // Authentic Dark Chat App Shell
      const bg = g.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, th.cardBgTop); bg.addColorStop(1, th.cardBg);
      g.fillStyle = bg;
      drawRoundRect(g, 8, 8, W - 16, H - 16, 32); g.fill();
      g.strokeStyle = th.primary; g.lineWidth = 4; g.stroke();

      // Chat Header Bar
      g.fillStyle = 'rgba(255,255,255,0.04)';
      drawRoundRect(g, 10, 10, W - 20, 82, 30); g.fill();
      g.fillStyle = th.primary;
      g.beginPath(); g.arc(58, 52, 11, 0, Math.PI * 2); g.fill();
      g.font = '800 28px "Be Vietnam Pro", sans-serif';
      g.fillStyle = '#ffffff'; g.textAlign = 'left';
      g.fillText((sc.chatHeader || 'PROMPT DÙNG NGAY').toUpperCase(), 88, 62);

      // Copy pill on right
      g.fillStyle = th.primary + '28';
      drawRoundRect(g, W - 188, 28, 146, 46, 14); g.fill();
      g.strokeStyle = th.primary; g.lineWidth = 2; g.stroke();
      g.font = '800 22px "JetBrains Mono", monospace';
      g.fillStyle = th.bright; g.textAlign = 'center';
      g.fillText('COPY', W - 115, 58);

      // Main Chat Message Bubble with Snappy Typing (finishes by p = 0.45 so viewers can read!)
      g.fillStyle = 'rgba(3, 8, 20, 0.85)';
      drawRoundRect(g, 36, 118, W - 72, 384, 24); g.fill();
      g.strokeStyle = th.cardBorder; g.lineWidth = 2.5; g.stroke();

      const fullPrompt = (sc.prompt || sc.note || sc.voice || '').trim();
      const shown = revealWordsByProgress(fullPrompt, 0.06, 0.76, p);
      const caret = p < 0.78 && Math.floor(elapsedSec * 3.5) % 2 === 0 ? ' ▌' : '';

      g.font = '700 38px "Be Vietnam Pro", sans-serif';
      const lines = wrapLines(g, shown + caret, W - 136).slice(0, 5);
      g.textAlign = 'left';
      lines.forEach((ln, i) => {
        const ly = 186 + i * 62;
        // Highlight [bracketed placeholders] in luminous primary color!
        const parts = ln.split(/(\[[^\]]+\])/g);
        let cx = 68;
        parts.forEach(part => {
          if (!part) return;
          const isVar = part.startsWith('[') && part.endsWith(']');
          g.fillStyle = isVar ? th.primary : '#ffffff';
          g.fillText(part, cx, ly);
          cx += g.measureText(part).width;
        });
      });

      // Bottom Chat Input / Send Bar
      g.fillStyle = 'rgba(255,255,255,0.06)';
      drawRoundRect(g, 36, 526, W - 72, 76, 22); g.fill();
      g.font = '600 26px "Be Vietnam Pro", sans-serif';
      g.fillStyle = th.mutedLabel; g.textAlign = 'left';
      g.fillText('Thay chữ trong [ngoặc] rồi bấm gửi...', 64, 573);

      // Glowing Send Button (pulses once typing finishes)
      const sendPulse = p >= 0.46 ? 1 + Math.sin(elapsedSec * 7) * 0.06 : 1;
      g.save();
      g.translate(W - 84, 564);
      g.scale(sendPulse, sendPulse);
      g.fillStyle = th.primary;
      g.beginPath(); g.arc(0, 0, 28, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#030712';
      g.beginPath(); g.moveTo(-8, -10); g.lineTo(13, 0); g.lineTo(-8, 10); g.lineTo(-4, 0); g.closePath(); g.fill();
      g.restore();

      if (p >= 0.46 && state.isPlaying && state.lastPopStep < 1) {
        state.lastPopStep = 1;
        playSfx('pop');
      }
      mesh.userData.tex.needsUpdate = true;
    }
  };
}

// 4. CHECKLIST — Sequential Big Bold Steps with Animated Glowing Tick-Off!
function buildChecklistScene(sc, th) {
  const rawItems = (sc.items && sc.items.length ? sc.items : ['Bước 1', 'Bước 2', 'Bước 3']).slice(0, 4);
  const count = rawItems.length;
  const rowW = 4.35;
  const rowH = count >= 4 ? 0.82 : 0.96;
  const gap = count >= 4 ? 0.94 : 1.12;
  const topY = ((count - 1) * gap) / 2 - 0.14;

  const rows = rawItems.map((txt, idx) => {
    const c = makeCanvas(960, count >= 4 ? 180 : 210);
    const mesh = makeTexturedPlane(c, rowW, rowH);
    const grp = new THREE.Group();
    const sh = makeShadowPlane(rowW, rowH, 0.68); sh.position.set(0.12, -0.14, -0.22);
    grp.add(sh);
    grp.add(makeCardSlab(rowW, rowH, 0.12, th.slabHex, th.primaryHex, 0.18));
    grp.add(mesh);
    grp.position.set(0, topY - idx * gap, -0.25 + idx * 0.24);
    stageRoot.add(grp);
    return { grp, mesh, txt: String(txt).replace(/^\d+[\.)]\s*/, ''), lastTickState: -1 };
  });

  return {
    update(p, elapsedSec) {
      const stepSpan = 0.72 / Math.max(1, rows.length);
      rows.forEach((row, idx) => {
        const appearAt = 0.06 + idx * stepSpan;
        const tickAt = appearAt + stepSpan * 0.48;
        const enter = easeOutBack(clamp01((p - appearAt) * 5.2));
        const tickProg = clamp01((p - tickAt) * 5.5);

        row.grp.scale.setScalar(p >= appearAt ? (0.8 + enter * 0.2) : 0.001);
        row.grp.rotation.y = (idx % 2 === 0 ? -0.09 : 0.09) + Math.sin(elapsedSec * 0.8 + idx) * 0.05;

        if (tickProg > 0.25 && state.isPlaying && state.lastPopStep < idx) {
          state.lastPopStep = idx;
          playSfx(idx === rows.length - 1 ? 'chime' : 'pop');
        }

        const quantTick = Math.round(tickProg * 20);
        if (row.lastTickState === quantTick) return;
        row.lastTickState = quantTick;

        const g = row.mesh.userData.ctx;
        const W = row.mesh.userData.canvas.width;
        const H = row.mesh.userData.canvas.height;
        g.clearRect(0, 0, W, H);

        const ticked = tickProg > 0.05;
        g.fillStyle = ticked ? th.cardBgTop : th.cardBg;
        drawRoundRect(g, 8, 8, W - 16, H - 16, 26); g.fill();
        g.strokeStyle = ticked ? th.primary : th.cardBorder;
        g.lineWidth = ticked ? 5 : 3; g.stroke();

        // Checkbox Circle + Animated Checkmark Stroke
        const cx = 78, cy = H / 2, r = 36;
        g.fillStyle = ticked ? th.primary : 'rgba(255,255,255,0.06)';
        g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
        g.strokeStyle = th.primary; g.lineWidth = 4; g.stroke();

        if (ticked) {
          g.strokeStyle = '#030712';
          g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round';
          g.beginPath();
          const seg1 = clamp01(tickProg * 2);
          const seg2 = clamp01((tickProg - 0.5) * 2);
          const x0 = cx - 15, y0 = cy + 2;
          const x1 = cx - 4, y1 = cy + 14;
          const x2 = cx + 17, y2 = cy - 12;
          g.moveTo(x0, y0);
          g.lineTo(x0 + (x1 - x0) * seg1, y0 + (y1 - y0) * seg1);
          if (seg2 > 0) g.lineTo(x1 + (x2 - x1) * seg2, y1 + (y2 - y1) * seg2);
          g.stroke();
        } else {
          g.font = '800 32px "JetBrains Mono", monospace';
          g.fillStyle = th.bright; g.textAlign = 'center'; g.textBaseline = 'middle';
          g.fillText(`${idx + 1}`, cx, cy + 2);
        }

        // Large high-contrast item text (42px bold white!)
        g.font = '800 42px "Be Vietnam Pro", sans-serif';
        g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.textBaseline = 'middle';
        const lines = wrapLines(g, row.txt, W - 172).slice(0, 2);
        if (lines.length === 1) {
          g.fillText(lines[0], 144, cy + 2);
        } else {
          g.fillText(lines[0], 144, cy - 22);
          g.fillText(lines[1], 144, cy + 26);
        }

        row.mesh.userData.tex.needsUpdate = true;
      });
    }
  };
}

// 5. CLOSING QUOTE — Open Atmospheric 3D Space, 1 Huge Line + Specific Part 2 Series CTA!
function buildClosingQuoteScene(sc, th) {
  const grp = new THREE.Group();
  grp.position.set(0, 0.02, 0.25);
  stageRoot.add(grp);

  // Clean subtle glowing ring behind the closing statement (no heavy box!)
  const haloRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.35, 0.024, 12, 72),
    new THREE.MeshBasicMaterial({ color: th.primaryHex, transparent: true, opacity: 0.36 })
  );
  haloRing.position.z = -0.6;
  grp.add(haloRing);

  const canvas = makeCanvas(1000, 820);
  const mesh = makeTexturedPlane(canvas, 4.65, 3.8);
  grp.add(mesh);

  let lastDraw = -1;
  return {
    update(p, elapsedSec) {
      const enter = easeOutQuart(clamp01(p * 4.5));
      grp.scale.setScalar(0.84 + enter * 0.16);
      grp.rotation.y = Math.sin(elapsedSec * 0.7) * 0.08;
      haloRing.rotation.z = elapsedSec * 0.4;

      if (p > 0.35 && state.isPlaying && state.lastPopStep < 1) {
        state.lastPopStep = 1;
        playSfx('chime');
      }

      if (lastDraw >= 0 && Math.abs(elapsedSec - lastDraw) < 0.05 && p > 0.02) return;
      lastDraw = elapsedSec;

      const g = mesh.userData.ctx;
      const W = 1000, H = 820;
      g.clearRect(0, 0, W, H);

      // 1 Big Punchy Statement revealing progressively with audio (4%..44%)
      const fullQuote = (sc.title || 'Prompt rõ, kết quả sắc.').trim();
      const quoteStr = revealWordsByProgress(fullQuote, 0.04, 0.44, p);
      const accent = (sc.accent || '').trim();
      g.font = '900 72px "Be Vietnam Pro", sans-serif';
      g.shadowColor = 'rgba(0,0,0,0.75)'; g.shadowBlur = 22;
      const qLines = wrapLines(g, quoteStr, W - 80).slice(0, 3);
      const startY = 235 - (qLines.length - 1) * 32;

      qLines.forEach((ln, idx) => {
        const ly = startY + idx * 92;
        if (accent && ln.toLowerCase().includes(accent.toLowerCase())) {
          const pos = ln.toLowerCase().indexOf(accent.toLowerCase());
          const b = ln.slice(0, pos), m = ln.slice(pos, pos + accent.length), a = ln.slice(pos + accent.length);
          let cx = W / 2 - g.measureText(ln).width / 2;
          g.textAlign = 'left';
          g.fillStyle = '#ffffff'; g.fillText(b, cx, ly); cx += g.measureText(b).width;
          g.fillStyle = th.primary; g.fillText(m, cx, ly); cx += g.measureText(m).width;
          g.fillStyle = '#ffffff'; g.fillText(a, cx, ly);
        } else {
          g.textAlign = 'center';
          g.fillStyle = '#ffffff';
          g.fillText(ln, W / 2, ly);
        }
      });
      g.shadowBlur = 0;

      // Specific Part 2 Series CTA Pill pops in at 48% when voice reads "Theo dõi để xem phần 2..."
      const ctaIn = easeOutBack(clamp01((p - 0.48) * 5.0));
      if (ctaIn > 0.01) {
        const nextTopic = (state.nextTopic || 'Mẹo tiếp theo').trim();
        const ctaTitle = 'THEO DÕI ĐỂ XEM PHẦN 2:';
        g.save();
        g.translate(W / 2, 585);
        g.scale(0.85 + ctaIn * 0.15, 0.85 + ctaIn * 0.15);

        const boxW = 860, boxH = 178;
        const cGrad = g.createLinearGradient(-boxW / 2, 0, boxW / 2, 0);
        cGrad.addColorStop(0, th.deep);
        cGrad.addColorStop(1, th.primary);
        g.fillStyle = cGrad;
        drawRoundRect(g, -boxW / 2, -boxH / 2, boxW, boxH, 30); g.fill();
        g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 4; g.stroke();

        g.font = '800 28px "Be Vietnam Pro", sans-serif';
        g.fillStyle = 'rgba(255,255,255,0.92)'; g.textAlign = 'center';
        g.fillText(ctaTitle, 0, -34);

        g.font = '900 40px "Be Vietnam Pro", sans-serif';
        g.fillStyle = '#ffffff';
        const tLines = wrapLines(g, nextTopic, boxW - 70).slice(0, 2);
        tLines.forEach((ln, i) => g.fillText(ln, 0, (tLines.length === 1 ? 26 : 16) + i * 48));
        g.restore();
      }

      mesh.userData.tex.needsUpdate = true;
    }
  };
}

function buildSceneIn3D(sc, th) {
  disposeStageRoot();
  if (!stageRoot) return;
  if (sc.mediaType && (sc.videoEl || sc.imageObj)) {
    activeController = buildRealMediaScene(sc, th);
  } else if (sc.layout === 'big_stat') {
    activeController = buildBigStatScene(sc, th);
  } else if (sc.layout === 'before_after') {
    activeController = buildBeforeAfterScene(sc, th);
  } else if (sc.layout === 'chat_prompt') {
    activeController = buildChatPromptScene(sc, th);
  } else if (sc.layout === 'checklist') {
    activeController = buildChecklistScene(sc, th);
  } else {
    activeController = buildClosingQuoteScene(sc, th);
  }
}

/* ==========================================================================
   SAFE-ZONE 2D TYPOGRAPHY OVERLAY (18% TOP CLEAR • 20% BOTTOM CLEAR • 100% CONTRAST)
   ========================================================================== */
function drawSafeZoneTypography(context, sc, th) {
  const enter = easeOutQuart(clamp01(state.sceneProgress * 5.2));
  const dy = (1 - enter) * 18;

  context.save();
  // 1. Optional Watermark ONLY if user unchecked "Clean No Watermark"
  const chkClean = document.getElementById('chkCleanNoWatermark');
  const chInput = document.getElementById('channelName');
  const chName = (chInput && chInput.value || '').trim();
  if (chkClean && !chkClean.checked && chName) {
    context.font = '700 28px "Be Vietnam Pro", sans-serif';
    context.fillStyle = 'rgba(241, 245, 249, 0.72)';
    context.textAlign = 'center';
    context.fillText(chName, 540, SAFE_TOP_Y + 24);
  }

  // 2. Series Tag Pill (e.g., "MẸO AI #12") cleanly INSIDE safe zone (y = 372..424)
  const seriesText = (state.seriesTag || '').trim().toUpperCase();
  if (seriesText) {
    context.font = '800 28px "Be Vietnam Pro", sans-serif';
    const sw = context.measureText(seriesText).width + 54;
    const sy = SAFE_TOP_Y + 34 + dy;
    context.fillStyle = 'rgba(5, 12, 28, 0.88)';
    drawRoundRect(context, 540 - sw / 2, sy, sw, 50, 25); context.fill();
    context.strokeStyle = th.primary; context.lineWidth = 3; context.stroke();
    context.fillStyle = th.bright; context.textAlign = 'center';
    context.fillText(seriesText, 540, sy + 35);
  }

  // 3. Headline (cleanly omitted on big_stat & closing_quote so text never duplicates on screen!)
  if (sc.layout !== 'closing_quote' && sc.layout !== 'big_stat') {
    const titleStr = (sc.title || '').trim();
    const accent = (sc.accent || '').trim();
    if (titleStr) {
      let tSize = 58;
      context.font = `900 ${tSize}px "Be Vietnam Pro", sans-serif`;
      let lines = wrapLines(context, titleStr, 910);
      while (lines.length > 2 && tSize > 42) {
        tSize -= 4;
        context.font = `900 ${tSize}px "Be Vietnam Pro", sans-serif`;
        lines = wrapLines(context, titleStr, 910);
      }
      lines = lines.slice(0, 2);

      context.shadowColor = 'rgba(0,0,0,0.72)';
      context.shadowBlur = 18;
      lines.forEach((ln, idx) => {
        const ly = SAFE_TOP_Y + 146 + idx * (tSize + 14) + dy;
        if (accent && ln.toLowerCase().includes(accent.toLowerCase())) {
          const pos = ln.toLowerCase().indexOf(accent.toLowerCase());
          const b = ln.slice(0, pos), m = ln.slice(pos, pos + accent.length), a = ln.slice(pos + accent.length);
          let cx = 540 - context.measureText(ln).width / 2;
          context.textAlign = 'left';
          context.fillStyle = '#ffffff'; context.fillText(b, cx, ly); cx += context.measureText(b).width;
          context.fillStyle = th.primary; context.fillText(m, cx, ly); cx += context.measureText(m).width;
          context.fillStyle = '#ffffff'; context.fillText(a, cx, ly);
        } else {
          context.textAlign = 'center';
          context.fillStyle = '#ffffff';
          context.fillText(ln, 540, ly);
        }
      });
      context.shadowBlur = 0;
    }
  }

  // 4. Optional Bare Keyword Burst (100% Contrast — NEVER fades out at end of scene! Safely ABOVE 20% bottom zone!)
  const chkKw = document.getElementById('chkKeywords');
  if ((!chkKw || chkKw.checked) && sc.layout !== 'closing_quote') {
    const kws = (Array.isArray(sc.keywords) && sc.keywords.length ? sc.keywords : []).slice(0, 3);
    if (kws.length) {
      const idx = Math.min(kws.length - 1, Math.floor(state.sceneProgress * kws.length));
      const localP = state.sceneProgress * kws.length - idx;
      const text = String(kws[idx]).toUpperCase();
      const pop = easeOutBack(clamp01(localP * 6.0));
      const scale = 0.88 + pop * 0.12;

      context.save();
      context.translate(540, SAFE_BOT_Y - 56); // y = 1480, safely above 1536 (bottom 20%)
      context.scale(scale, scale);
      // Full contrast held to the very end (NO fade-out!)
      let kwSize = 54;
      context.font = `900 ${kwSize}px "Be Vietnam Pro", sans-serif`;
      while (context.measureText(text).width > 900 && kwSize > 34) {
        kwSize -= 4;
        context.font = `900 ${kwSize}px "Be Vietnam Pro", sans-serif`;
      }
      context.shadowColor = 'rgba(0,0,0,0.85)'; context.shadowBlur = 18;
      const kwModeEl = document.getElementById('keywordColorMode');
      const kwMode = (kwModeEl && kwModeEl.value) || 'white';
      const words = text.split(/\s+/);
      if (kwMode === 'split' && words.length >= 2) {
        const first = words.slice(0, -1).join(' ') + ' ';
        const last = words[words.length - 1];
        let cx = -context.measureText(first + last).width / 2;
        context.textAlign = 'left';
        context.fillStyle = '#ffffff'; context.fillText(first, cx, 0); cx += context.measureText(first).width;
        context.fillStyle = th.primary; context.fillText(last, cx, 0);
      } else {
        context.textAlign = 'center';
        context.fillStyle = kwMode === 'theme' ? th.primary : '#ffffff';
        context.fillText(text, 0, 0);
      }
      context.restore();
    }
  }

  // 5. Preview-ONLY Safe Zone Guide Overlay (NEVER drawn during export!)
  const chkSafe = document.getElementById('chkSafeZone');
  if (chkSafe && chkSafe.checked && !state.isExporting) {
    context.fillStyle = 'rgba(239, 68, 68, 0.16)';
    context.fillRect(0, 0, 1080, SAFE_TOP_Y);
    context.fillRect(0, SAFE_BOT_Y, 1080, 1920 - SAFE_BOT_Y);
    context.fillStyle = 'rgba(245, 158, 11, 0.12)';
    context.fillRect(955, 960, 125, SAFE_BOT_Y - 960);

    context.strokeStyle = 'rgba(248, 113, 113, 0.85)';
    context.lineWidth = 4;
    context.setLineDash([18, 12]);
    context.beginPath();
    context.moveTo(0, SAFE_TOP_Y); context.lineTo(1080, SAFE_TOP_Y);
    context.moveTo(0, SAFE_BOT_Y); context.lineTo(1080, SAFE_BOT_Y);
    context.stroke();
    context.setLineDash([]);

    context.font = '800 28px "JetBrains Mono", monospace';
    context.fillStyle = '#fca5a5'; context.textAlign = 'center';
    context.fillText('VÙNG TRỐNG 18% TRÊN (UI TIKTOK / REELS)', 540, 180);
    context.fillText('VÙNG TRỐNG 20% DƯỚI (CAPTION / NÚT)', 540, 1735);
  }

  context.restore();
}

function draw2DFallbackStage(context, sc, th, dt) {
  const grad = context.createRadialGradient(540, 900, 40, 540, 900, 1080);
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
}

/* ==========================================================================
   MASTER RENDER LOOP (WITH 2s HOOK PUNCH & MID-VIDEO ZOOM/RHYTHM SHIFT!)
   ========================================================================== */
let lastBackdropPaintSec = -1;

function triggerSceneCameraCut(sceneIndex) {
  const side = sceneIndex % 2 === 0 ? 1 : -1;
  if (sceneIndex === 0) {
    // Strong 2-second Hook impact punch!
    state.cameraImpulse.z = 3.8;
    state.cameraImpulse.x = 0;
    state.cameraImpulse.y = -0.3;
    state.cameraImpulse.roll = 0.045;
    state.shockwave = { active: true, startSec: performance.now() * 0.001 };
  } else {
    state.cameraImpulse.z = 1.65;
    state.cameraImpulse.x = side * 0.78;
    state.cameraImpulse.y = ((sceneIndex % 3) - 1) * 0.25;
    state.cameraImpulse.roll = side * 0.024;
  }

  if (window.gsap && typeof window.gsap.to === 'function') {
    try {
      window.gsap.killTweensOf(state.cameraImpulse);
      window.gsap.to(state.cameraImpulse, {
        z: 0, x: 0, y: 0, roll: 0,
        duration: sceneIndex === 0 ? 0.85 : 0.45,
        ease: sceneIndex === 0 ? 'back.out(1.4)' : 'power4.out'
      });
    } catch (e) {}
  }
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
    if (state.activeSceneIdx === 0) {
      playSfx('sub_hit');
      playSfx('riser');
    } else {
      playSfx('whoosh');
    }
  }

  if (!window.gsap) {
    const damp = Math.pow(0.04, Math.min(0.1, dt));
    state.cameraImpulse.z *= damp; state.cameraImpulse.x *= damp;
    state.cameraImpulse.y *= damp; state.cameraImpulse.roll *= damp;
  }

  ctx.clearRect(0, 0, 1080, 1920);

  // Mid-video zoom & rhythm shift (42% .. 76% of video duration!)
  const videoFrac = state.totalDuration > 0 ? clamp01(state.currentTime / state.totalDuration) : 0;
  const inHookBurst = state.isPlaying && state.currentTime < 2.0;
  const midShift = Math.sin(clamp01((videoFrac - 0.36) / 0.44) * Math.PI); // smooth 0 -> 1 -> 0 zoom arc at mid-video!

  if (state.webglReady && !state.webglLost && renderer && scene3d && camera) {
    try {
      const wantKey = `${state.theme}_${state.activeSceneIdx}_${sc.layout}_${sc.mediaType || 'none'}_${sc.title}_${sc.stat}_${sc.note}_${sc.beforeText}_${sc.afterText}_${sc.prompt}_${(sc.items || []).join('|')}_${state.nextTopic}`;
      if (activeSceneKey !== wantKey) {
        activeSceneKey = wantKey;
        buildSceneIn3D(sc, th);
      }

      // Gently animate volumetric light beams on backdrop (~12fps for silky efficiency)
      if (backdropCanvas && backdropMesh && (lastBackdropPaintSec < 0 || Math.abs(elapsedSec - lastBackdropPaintSec) > 0.11)) {
        lastBackdropPaintSec = elapsedSec;
        paintVolumetricBackdrop(backdropCanvas, th, elapsedSec);
        backdropMesh.material.map.needsUpdate = true;
      }

      // Dynamic camera: accumulate phase smoothly (ZERO FM jitter!) & stabilize chat_prompt for easy reading/screenshotting
      const isSteadyRead = sc.layout === 'chat_prompt' || Boolean(sc.mediaType);
      const orbitSpeed = isSteadyRead ? 0.24 : (0.52 + midShift * 0.16);
      state.camOrbitPhase += dt * orbitSpeed;
      const orbitAmp = isSteadyRead ? 0.16 : (0.42 + midShift * 0.28);
      const midZoomPull = isSteadyRead ? -midShift * 0.45 : -midShift * 1.05;
      const hookZoomKick = inHookBurst ? -Math.sin((state.currentTime / 2.0) * Math.PI) * 0.55 : 0;

      camera.position.x = Math.sin(state.camOrbitPhase) * orbitAmp + state.cameraImpulse.x;
      camera.position.y = Math.cos(state.camOrbitPhase * 0.82) * (isSteadyRead ? 0.10 : 0.22) + state.cameraImpulse.y;
      camera.position.z = CAM_Z + midZoomPull + hookZoomKick + state.cameraImpulse.z;
      camera.lookAt(0, 0.0, 0);
      camera.rotation.z += state.cameraImpulse.roll + (isSteadyRead ? 0 : midShift * Math.sin(state.camOrbitPhase * 0.9) * 0.012);

      // Dual corridor grids accelerate during 2s hook & mid-video rhythm shift
      const gridSpeed = state.isPlaying ? (inHookBurst ? 1.15 : (0.55 + midShift * 0.42)) : 0.16;
      if (floorGridMesh && floorGridMesh.material.map) floorGridMesh.material.map.offset.y -= dt * gridSpeed;
      if (ceilingGridMesh && ceilingGridMesh.material.map) ceilingGridMesh.material.map.offset.y += dt * gridSpeed * 0.75;

      // Drift 3D architectural glass monoliths
      bgMonoliths.forEach(p => {
        const u = p.userData;
        p.position.y = u.baseY + Math.sin(elapsedSec * 0.55 + u.idx * 1.6) * 0.28;
        p.rotation.y = u.baseRy + Math.sin(elapsedSec * 0.35 + u.idx) * 0.12;
      });

      // Expanding 3D shockwave ring on Hook burst
      if (shockRingMesh && state.shockwave.active) {
        const age = elapsedSec - state.shockwave.startSec;
        if (age >= 0 && age < 1.1) {
          const sp = easeOutCubic(age / 1.1);
          shockRingMesh.scale.setScalar(0.35 + sp * 2.4);
          shockRingMesh.material.opacity = (1 - sp) * 0.72;
        } else {
          shockRingMesh.material.opacity = 0;
          state.shockwave.active = false;
        }
      }

      // Dual parallax bokeh dust (background + foreground lens depth)
      const moveDust = (pts, spd, zMin, zMax) => {
        if (!pts) return;
        const arr = pts.geometry.attributes.position.array;
        for (let i = 2; i < arr.length; i += 3) {
          arr[i] += spd;
          if (arr[i] > zMax) arr[i] = zMin;
        }
        pts.geometry.attributes.position.needsUpdate = true;
      };
      const dustMult = state.isPlaying ? (inHookBurst ? 2.0 : (1.0 + midShift * 0.7)) : 0.28;
      moveDust(bgBokehPoints, 0.045 * dustMult, -13, -1.5);
      moveDust(fgBokehPoints, 0.075 * dustMult, 2.2, 6.6);

      if (activeController && typeof activeController.update === 'function') {
        activeController.update(state.sceneProgress, elapsedSec);
      }

      renderer.render(scene3d, camera);
      ctx.drawImage(webglCanvas, 0, 0, 1080, 1920);
    } catch (e) {
      state.webglLost = true;
      updateLibStatusBadge();
      draw2DFallbackStage(ctx, sc, th, dt);
    }
  } else {
    draw2DFallbackStage(ctx, sc, th, dt);
  }

  // Safe-zone typography (18% top clear, 20% bottom clear, 100% contrast to end)
  drawSafeZoneTypography(ctx, sc, th);

  // External preview controls (outside canvas)
  const overlayBadge = document.getElementById('sceneOverlayBadge');
  if (overlayBadge) overlayBadge.textContent = `${formatTime(state.currentTime)} / ${formatTime(state.totalDuration)}`;
  if (!state.isScrubbing) {
    const scrub = document.getElementById('timelineScrub');
    if (scrub && state.totalDuration > 0) scrub.value = String(Math.round((state.currentTime / state.totalDuration) * 1000));
  }
  const sLbl = document.getElementById('scrubSceneLabel');
  if (sLbl) sLbl.textContent = `Cảnh ${state.activeSceneIdx + 1}/${state.scenes.length}`;
  const cLbl = document.getElementById('scrubClockLabel');
  if (cLbl) cLbl.textContent = `${state.currentTime.toFixed(1)}s / ${state.totalDuration.toFixed(1)}s`;
}

/* ==========================================================================
   WEB AUDIO ENGINE (MIC RECORDING + AUDIO FILE IMPORT + 8 SFX + KEEP-ALIVE)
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
      osc.type = 'sine'; osc.frequency.setValueAtTime(145, now); osc.frequency.exponentialRampToValueAtTime(36, now + 0.38);
      g.gain.setValueAtTime(0.42, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.connect(g); connectAll(g); osc.start(now); osc.stop(now + 0.44);
    } else if (type === 'whoosh') {
      const sz = Math.max(1, Math.floor(ac.sampleRate * 0.2));
      const buf = ac.createBuffer(1, sz, ac.sampleRate);
      const d = buf.getChannelData(0); for (let i = 0; i < sz; i++) d[i] = Math.random() * 2 - 1;
      const n = ac.createBufferSource(); n.buffer = buf;
      const f = ac.createBiquadFilter(); f.type = 'bandpass';
      f.frequency.setValueAtTime(340, now); f.frequency.exponentialRampToValueAtTime(2200, now + 0.1); f.frequency.exponentialRampToValueAtTime(420, now + 0.2);
      const g = ac.createGain(); g.gain.setValueAtTime(0.01, now); g.gain.linearRampToValueAtTime(0.18, now + 0.07); g.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      n.connect(f); f.connect(g); connectAll(g); n.start(now);
    } else if (type === 'pop') {
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = 'triangle'; osc.frequency.setValueAtTime(520, now); osc.frequency.exponentialRampToValueAtTime(980, now + 0.08);
      g.gain.setValueAtTime(0.22, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(g); connectAll(g); osc.start(now); osc.stop(now + 0.1);
    } else if (type === 'chime') {
      [587.33, 880, 1174.66].forEach((fr, i) => {
        const osc = ac.createOscillator(), g = ac.createGain();
        osc.type = 'sine'; osc.frequency.setValueAtTime(fr, now + i * 0.05);
        g.gain.setValueAtTime(0.13, now + i * 0.05); g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.32);
        osc.connect(g); connectAll(g); osc.start(now + i * 0.05); osc.stop(now + i * 0.05 + 0.34);
      });
    } else if (type === 'riser') {
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(200, now); osc.frequency.exponentialRampToValueAtTime(620, now + 0.32);
      g.gain.setValueAtTime(0.02, now); g.gain.linearRampToValueAtTime(0.14, now + 0.26); g.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.connect(g); connectAll(g); osc.start(now); osc.stop(now + 0.35);
    }
  } catch (e) {}
}

async function decodeAndAttachAudio(arrayBuffer, labelName) {
  const ac = ensureAudioCtx();
  if (!ac) {
    setAudioStatus('⚠️ Trình duyệt không hỗ trợ AudioContext.', false);
    return;
  }
  if (ac.state === 'suspended') { try { await ac.resume(); } catch (e) {} }
  const decoded = await ac.decodeAudioData(arrayBuffer.slice(0));
  state.audioBuffer = decoded;
  state.audioFileName = labelName;
  const rate = getSelectedSpeed();
  state.playbackRate = rate;
  if (state.scenes.length > 0) {
    syncScenesToAudioDuration(decoded.duration, rate);
    renderSceneEditorList();
  }
  const effSec = decoded.duration / rate;
  setAudioStatus(`✅ Đã nạp "${labelName}" (${effSec.toFixed(1)}s @ ${rate}x). Xuất MP4 sẽ trộn sẵn giọng này + SFX.`, true);
  showToast(`Đã nạp giọng "${labelName}"!`);
}

async function handleAudioFileUpload(file) {
  if (!file) return;
  setAudioStatus(`⏳ Đang giải mã "${file.name}"...`, false);
  try {
    await decodeAndAttachAudio(await file.arrayBuffer(), file.name);
  } catch (err) {
    setAudioStatus(`⚠️ Không giải mã được "${file.name}": ${err.message || err}`, false);
    showToast('Không đọc được file âm thanh này.');
  }
}

async function toggleMicRecording() {
  const btn = document.getElementById('btnRecordMic');
  if (state.isRecordingMic && state.micRecorder) {
    try { state.micRecorder.stop(); } catch (e) {}
    return;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    return showToast('Trình duyệt không hỗ trợ thu âm micro trực tiếp.');
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    state.micStream = stream;
    state.micChunks = [];
    const rec = new MediaRecorder(stream);
    state.micRecorder = rec;
    state.isRecordingMic = true;
    rec.ondataavailable = e => { if (e.data && e.data.size > 0) state.micChunks.push(e.data); };
    rec.onstop = async () => {
      state.isRecordingMic = false;
      if (state.micStream) {
        state.micStream.getTracks().forEach(t => t.stop());
        state.micStream = null;
      }
      if (btn) { btn.className = 'btn btn-xs btn-primary'; btn.textContent = '🎙️ Thu giọng thật'; }
      const blob = new Blob(state.micChunks, { type: rec.mimeType || 'audio/webm' });
      try {
        await decodeAndAttachAudio(await blob.arrayBuffer(), 'Giọng thu trực tiếp');
      } catch (err) {
        setAudioStatus(`⚠️ Lỗi giải mã bản thu: ${err.message || err}`, false);
      }
    };
    rec.start();
    if (btn) { btn.className = 'btn btn-xs btn-recording'; btn.textContent = '⏹ Dừng thu'; }
    setAudioStatus('🔴 Đang thu giọng thật từ micro... bấm "Dừng thu" khi đọc xong.', false);
    showToast('Đang thu âm giọng thật!');
  } catch (err) {
    state.isRecordingMic = false;
    setAudioStatus(`⚠️ Không mở được micro: ${err.message || err}`, false);
    showToast('Hãy cấp quyền Micro cho trình duyệt để thu giọng.');
  }
}

function clearUserAudio() {
  stopPlayback();
  state.audioBuffer = null;
  state.audioFileName = '';
  fitScenesTo25s(false);
  setAudioStatus('Chưa nạp giọng — đang dùng nhịp chuẩn 20–30s + SFX.', false);
  showToast('Đã gỡ file giọng đọc.');
}

/* ==========================================================================
   SCRIPT PARSER, STRICT 5-LAYOUT ANTI-REPEAT & 3–5 HOOK VARIANTS ENGINE
   ========================================================================== */
const LEGACY_LAYOUT_MAP = {
  editorial_card: 'chat_prompt',
  ui_player: 'chat_prompt',
  tag_cloud: 'chat_prompt',
  split_clash: 'before_after',
  split_compare: 'before_after',
  bar_3d: 'big_stat',
  mood_focus: 'big_stat',
  spotlight_stat: 'big_stat',
  node_3d: 'checklist',
  ribbon_list: 'checklist',
  wow_cta: 'closing_quote'
};

function pickNonRepeatingLayout(rawLayout, idx, total, prevLayout) {
  let l = LEGACY_LAYOUT_MAP[rawLayout] || rawLayout || '';
  if (!LAYOUT_ORDER.includes(l)) {
    if (idx === 0) l = 'big_stat';
    else if (idx === total - 1) l = 'closing_quote';
    else l = LAYOUT_ORDER[1 + ((idx - 1) % 3)]; // rotate before_after, chat_prompt, checklist
  }
  if (l === prevLayout) {
    const midPool = ['big_stat', 'before_after', 'chat_prompt', 'checklist'];
    const pos = midPool.indexOf(l);
    l = midPool[(Math.max(0, pos) + 1) % midPool.length];
  }
  return l;
}

function normalizeScene(raw, idx, total, prevLayout) {
  const o = raw && typeof raw === 'object' ? raw : {};
  const layout = pickNonRepeatingLayout(o.layout, idx, total, prevLayout);
  const title = String(o.title || `Điểm nhấn ${idx + 1}`).trim();
  const voice = String(o.voice || o.text || title).trim();
  const items = Array.isArray(o.items)
    ? o.items.map(s => String(s).trim()).filter(Boolean)
    : typeof o.items === 'string'
      ? o.items.split(/[;|]/).map(s => s.trim()).filter(Boolean)
      : [];
  const keywords = Array.isArray(o.keywords)
    ? o.keywords.map(s => String(s).trim()).filter(Boolean)
    : typeof o.keywords === 'string'
      ? o.keywords.split(/[;|,]/).map(s => s.trim()).filter(Boolean)
      : [];

  return {
    layout,
    title,
    accent: o.accent ? String(o.accent).trim() : '',
    stat: o.stat ? String(o.stat).trim() : (() => {
      const nums = extractNumbersFromVietnameseText(`${title} ${voice}`);
      const pct = nums.find(n => n.isPct);
      if (pct) return `${pct.value}%`;
      if (nums.length) return String(nums[0].raw).toUpperCase();
      return '1 MẸO';
    })(),
    note: o.note ? String(o.note).trim() : (o.subNote ? String(o.subNote).trim() : (items[0] || smartClauseTrim(voice, 58))),
    beforeLabel: o.beforeLabel ? String(o.beforeLabel).trim() : (o.leftTitle || 'TRƯỚC'),
    beforeText: o.beforeText ? String(o.beforeText).trim() : (o.leftNote || items[0] || 'Cách cũ chưa tối ưu'),
    afterLabel: o.afterLabel ? String(o.afterLabel).trim() : (o.rightTitle || 'SAU'),
    afterText: o.afterText ? String(o.afterText).trim() : (o.rightNote || items[1] || 'Cách mới sắc gọn hơn'),
    chatHeader: o.chatHeader ? String(o.chatHeader).trim() : 'PROMPT DÙNG NGAY',
    prompt: o.prompt ? String(o.prompt).trim() : voice,
    items: items.length ? items.slice(0, 4) : ['Bước 1: Xác định mục tiêu', 'Bước 2: Áp dụng mẫu', 'Bước 3: Kiểm tra lại'],
    keywords,
    voice,
    duration: o.duration && Number(o.duration) > 0 ? Number(o.duration) : (idx === 0 ? 4.5 : idx === total - 1 ? 4.0 : 5.5),
    mediaType: o.mediaType || null,
    imageObj: o.imageObj || null,
    videoEl: o.videoEl || null
  };
}

function parseScriptText(rawText) {
  const trimmed = String(rawText || '').trim();
  if (!trimmed) return [];
  const cleaned = trimmed.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  if (cleaned.startsWith('[') || cleaned.startsWith('{')) {
    try {
      const parsed = JSON.parse(cleaned);
      const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.scenes) ? parsed.scenes : [parsed]);
      let prev = '';
      return arr.map((it, i) => {
        const sc = normalizeScene(it, i, arr.length, prev);
        prev = sc.layout;
        return sc;
      });
    } catch (e) {}
  }

  const lines = trimmed.split(/\n+/).map(l => l.trim()).filter(Boolean);
  let prev = '';
  return lines.map((ln, i) => {
    const clean = ln.replace(/^[-*•\d.)]+\s*/, '').trim();
    const parts = clean.split(/(?<=[.?!])\s+|:\s+/).map(s => s.trim()).filter(Boolean);
    const shortTitle = smartClauseTrim(parts[0] || clean, 38);
    const shortNote = smartClauseTrim(parts[1] || clean, 58);

    // If last line mentions "phần 2", auto-sync state.nextTopic cleanly!
    const p2Match = clean.match(/phần\s*(?:2|hai)\s*[:,-]?\s*(.+)/i);
    if (i === lines.length - 1 && p2Match && p2Match[1]) {
      const autoNext = p2Match[1].replace(/[.!?]+$/, '').trim();
      state.nextTopic = autoNext;
      const nInp = document.getElementById('nextTopicInput');
      if (nInp) nInp.value = autoNext;
    }

    // Extract comma/colon items for checklist or before/after so plain-text paste never shows dummy placeholders
    const commaParts = (parts[1] || clean).split(/,|;|\bvà\b/i).map(s => s.replace(/[.!?]+$/, '').trim()).filter(s => s.length >= 4);
    const sc = normalizeScene({
      title: shortTitle,
      note: shortNote,
      beforeText: smartClauseTrim(parts[0] || commaParts[0] || clean, 58),
      afterText: smartClauseTrim(parts[1] || commaParts[1] || clean, 58),
      prompt: clean,
      items: commaParts.length >= 2 ? commaParts.slice(0, 3).map(c => smartClauseTrim(c, 52)) : [shortTitle, shortNote],
      voice: clean
    }, i, lines.length, prev);
    prev = sc.layout;
    return sc;
  });
}

function recalcTimeline() {
  let acc = 0;
  state.scenes.forEach(sc => {
    sc.startTime = acc;
    acc += Math.max(1.5, Number(sc.duration) || 5.0);
    sc.endTime = acc;
  });
  state.totalDuration = Math.max(0.1, acc);
  const cntBadge = document.getElementById('sceneCountBadge');
  if (cntBadge) cntBadge.textContent = `${state.scenes.length} cảnh`;
  const durBadge = document.getElementById('durationWarnBadge');
  if (durBadge) {
    const ok = state.totalDuration >= 19.5 && state.totalDuration <= 30.5;
    durBadge.className = ok ? 'mini-badge' : 'mini-badge mini-badge-warn';
    durBadge.textContent = `${state.totalDuration.toFixed(1)}s • ${ok ? 'Chuẩn 20–30s' : 'Nên giữ 20–30s'}`;
  }
}

function fitScenesTo25s(notify = true) {
  if (!state.scenes.length) return;
  const target = 25.0;
  const per = +(target / state.scenes.length).toFixed(1);
  state.scenes.forEach((s, i) => {
    s.duration = i === 0 ? 4.5 : (i === state.scenes.length - 1 ? 4.0 : Math.max(3.5, per));
  });
  // Normalize cleanly to ~25s
  const sum = state.scenes.reduce((a, b) => a + b.duration, 0);
  const scale = target / Math.max(1, sum);
  state.scenes.forEach(s => { s.duration = Math.max(2.5, +(s.duration * scale).toFixed(1)); });
  recalcTimeline();
  renderSceneEditorList();
  if (notify) showToast('Đã căn chuẩn tổng thời lượng ~25 giây!');
}

function syncScenesToAudioDuration(audioDurSec, rate) {
  const eff = audioDurSec / Math.max(0.7, rate);
  const totalChars = state.scenes.reduce((sum, s) => sum + Math.max(8, (s.voice || s.title || '').length), 0);
  state.scenes.forEach(s => {
    const share = Math.max(8, (s.voice || s.title || '').length) / totalChars;
    s.duration = Math.max(1.8, +(eff * share).toFixed(2));
  });
  recalcTimeline();
}

function generateHookVariantsFromCurrentScript() {
  const s0 = state.scenes[0];
  if (!s0) return;
  const coreTitle = (s0.title || 'Mẹo làm nhanh hơn').slice(0, 36);
  const stat = s0.stat || '80%';
  const note = (s0.note || 'Thử đổi đúng 1 bước này ngay hôm nay').slice(0, 58);

  state.hookVariants = [
    {
      label: 'Hook #1 • Số lớn',
      layout: 'big_stat',
      stat,
      title: coreTitle,
      accent: s0.accent || stat,
      note,
      keywords: s0.keywords && s0.keywords.length ? s0.keywords : [stat, 'XEM NGAY'],
      voice: s0.voice || coreTitle
    },
    {
      label: 'Hook #2 • Câu hỏi trực diện',
      layout: 'big_stat',
      stat: 'TẠI SAO?',
      title: `Vẫn tốn giờ vì làm theo cách cũ?`,
      accent: 'cách cũ?',
      note: coreTitle,
      keywords: ['CÁCH CŨ', 'ĐỔI NGAY'],
      voice: `Tại sao làm mãi theo cách cũ vẫn tốn thời gian? ${s0.voice || ''}`.trim()
    },
    {
      label: 'Hook #3 • Phản trực giác',
      layout: 'big_stat',
      stat: 'DỪNG LẠI',
      title: `Đừng làm thủ công kiểu này nữa!`,
      accent: 'kiểu này nữa!',
      note: note,
      keywords: ['DỪNG LẠI', 'CÁCH MỚI'],
      voice: `Dừng làm thủ công kiểu này đi, chỉ cần đổi đúng một bước.`
    },
    {
      label: 'Hook #4 • Lợi ích dùng ngay',
      layout: 'big_stat',
      stat: '30 GIÂY',
      title: `1 mẹo dùng ngay hôm nay`,
      accent: 'dùng ngay',
      note: coreTitle,
      keywords: ['30 GIÂY', 'ÁP DỤNG'],
      voice: `Ba mươi giây để nắm gọn một mẹo áp dụng được ngay hôm nay.`
    }
  ];
  state.activeHookIdx = 0;
  renderHookVariants();
  showToast('Đã sinh 4 biến thể Hook để đăng thử A/B!');
}

function applyHookVariant(idx) {
  const hv = state.hookVariants[idx];
  if (!hv || !state.scenes.length) return;
  state.activeHookIdx = idx;
  const s0 = state.scenes[0];
  s0.layout = hv.layout || 'big_stat';
  s0.stat = hv.stat || s0.stat;
  s0.title = hv.title || s0.title;
  s0.accent = hv.accent || '';
  s0.note = hv.note || s0.note;
  s0.keywords = hv.keywords || s0.keywords;
  s0.voice = hv.voice || s0.voice;
  activeSceneKey = '';
  state.activeSceneIdx = 0;
  state.sceneProgress = 0.55;
  state.currentTime = 0;
  renderHookVariants();
  renderSceneEditorList();
  triggerSceneCameraCut(0);
  playSfx('sub_hit');
}

function renderHookVariants() {
  const host = document.getElementById('hookVariantList');
  if (!host) return;
  host.innerHTML = '';
  state.hookVariants.forEach((hv, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `hook-card ${idx === state.activeHookIdx ? 'active' : ''}`;
    btn.innerHTML = `
      <div class="hook-card-main">
        <div class="hook-card-tag">${escapeAttr(hv.label || `Hook #${idx + 1}`)}</div>
        <div class="hook-card-text">[${escapeAttr(hv.stat)}] ${escapeAttr(hv.title)}</div>
      </div>
      <span class="mini-badge">${idx === state.activeHookIdx ? 'Đang chọn' : 'Chọn'}</span>
    `;
    btn.addEventListener('click', () => applyHookVariant(idx));
    host.appendChild(btn);
  });

  const badge = document.getElementById('activeHookExportBadge');
  if (badge) {
    const cur = state.hookVariants[state.activeHookIdx];
    badge.textContent = cur ? `Hook #${state.activeHookIdx + 1} (${cur.stat})` : 'Hook #1';
  }
}

/* ==========================================================================
   PLAYBACK, SEEKING & REAL MEDIA SYNC
   ========================================================================== */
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
      if (state.isExporting) stopPlayback();
      else { startPlayback(); return requestAnimationFrame(animationLoop); }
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
      setExportStatus(`⚠️ Lỗi khung hình: ${err.message || err}`);
    }
  }
  state.rafId = requestAnimationFrame(animationLoop);
}

function startPlayback(customAudioDest) {
  if (!state.scenes.length) return showToast('Chưa có kịch bản để phát!');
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

  // Reset any uploaded screen-recording videos to 0
  state.scenes.forEach(s => {
    if (s.videoEl) { try { s.videoEl.currentTime = 0; } catch (e) {} }
  });

  if (customAudioDest && ac) startSilentKeepAlive(ac, customAudioDest);

  const btnPlay = document.getElementById('btnPlayPause');
  if (btnPlay) btnPlay.textContent = '⏸ Tạm dừng';

  if (state.audioBuffer && ac) {
    try {
      if (state.voiceSource) { try { state.voiceSource.stop(); } catch (e) {} }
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
  state.scenes.forEach(s => { if (s.videoEl && !s.videoEl.paused) s.videoEl.pause(); });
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
   CLEAN EXPORT (NO WATERMARK + HOOK TAG + fMP4 HEADER PATCH)
   ========================================================================== */
function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 15000);
}

async function exportVideo1080p(forceOverride = false) {
  if (state.isExporting) return;
  const audit = runPreExportAudit();
  renderAuditResult(audit);
  if (!audit.ok && !forceOverride) {
    setExportStatus(`🛑 Đã chặn xuất: phát hiện ${audit.errors.length} lỗi (xem danh sách đỏ ở trên). Sửa xong rồi xuất lại!`);
    showToast(`Phát hiện ${audit.errors.length} lỗi câu cụt / lệch số liệu!`);
    return;
  }
  if (!compositeCanvas || typeof MediaRecorder === 'undefined' || typeof compositeCanvas.captureStream !== 'function') {
    return showToast('Trình duyệt không hỗ trợ ghi hình từ Canvas.');
  }

  const wrap = document.getElementById('exportProgressWrap');
  const fill = document.getElementById('exportProgressFill');
  const txt = document.getElementById('exportProgressText');
  const btn = document.getElementById('btnExportVideo');
  let recorder, timer;

  try {
    const ac = ensureAudioCtx();
    if (ac && ac.state === 'suspended') { try { await ac.resume(); } catch (e) {} }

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
    const opts = { videoBitsPerSecond: 8000000, audioBitsPerSecond: 128000 };
    if (mimeType) opts.mimeType = mimeType;
    recorder = new MediaRecorder(mixedStream, opts);
    recorder.ondataavailable = e => { if (e.data && e.data.size > 0) chunks.push(e.data); };

    if (wrap) wrap.classList.remove('hidden');
    if (fill) fill.style.width = '0%';
    if (txt) txt.textContent = `Đang ghi bản sạch 1080×1920 (.${ext})...`;
    if (btn) btn.disabled = true;

    const hookNum = state.activeHookIdx + 1;
    const seriesSlug = slugify(state.seriesTag || 'reels');
    setExportStatus(`⏳ Đang ghi ${state.totalDuration.toFixed(1)}s (Hook #${hookNum} • bản sạch)...`);

    recorder.onstop = async () => {
      stopSilentKeepAlive();
      state.isExporting = false;
      state.exportAudioDest = null;
      if (txt) txt.textContent = 'Đang đóng gói MP4 chuẩn Shorts / Reels...';

      const rawBlob = new Blob(chunks, { type: mimeType || (ext === 'mp4' ? 'video/mp4' : 'video/webm') });
      const { blob: fixedBlob, info } = await patchExportedVideoBlob(rawBlob, rawBlob.type, state.totalDuration);
      const mb = (fixedBlob.size / (1024 * 1024)).toFixed(1);
      const filename = `${seriesSlug}_hook${hookNum}_clean.${ext}`;
      triggerBlobDownload(fixedBlob, filename);

      if (wrap) wrap.classList.add('hidden');
      if (btn) btn.disabled = false;

      if (info && info.patched) {
        const durLabel = (info.maxDurationSec || state.totalDuration).toFixed(1);
        const fmtTag = info.isStandardMp4 ? 'MP4 chuẩn Fast-Start (Shorts/Reels)' : 'đã vá fMP4';
        setExportStatus(`✅ Đã xuất ${filename} (${durLabel}s • ${mb} MB • ${fmtTag}).`);
        showToast(`Đã xuất bản sạch Hook #${hookNum} (${durLabel}s)!`);
      } else {
        setExportStatus(`✅ Đã xuất ${filename} (${mb} MB).`);
        showToast(`Đã tải xong ${filename}!`);
      }
      resetPlaybackView();
    };

    state.isExporting = true;
    recorder.start();
    startPlayback(dest);

    timer = setInterval(() => {
      if (!state.isPlaying || !state.isExporting) {
        clearInterval(timer);
        if (recorder && recorder.state !== 'inactive') { try { recorder.stop(); } catch (e) {} }
        return;
      }
      const pct = Math.min(100, Math.round((state.currentTime / state.totalDuration) * 100));
      if (fill) fill.style.width = `${pct}%`;
      if (txt) txt.textContent = `Đang kết xuất bản sạch 1080×1920... ${pct}%`;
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
  setExportStatus(`⏳ Đang đóng gói lại ${file.name} sang MP4 chuẩn Shorts/Reels...`);
  try {
    const ab = await file.arrayBuffer();
    const stdRes = convertFmp4ToStandardMp4(ab);
    if (stdRes.converted) {
      const outName = file.name.replace(/\.mp4$/i, '') + '_shorts.mp4';
      const mb = (stdRes.bytes.length / (1024 * 1024)).toFixed(1);
      triggerBlobDownload(new Blob([stdRes.bytes], { type: 'video/mp4' }), outName);
      setExportStatus(`✅ Đã đổi thành công ${outName} (${stdRes.maxDurationSec.toFixed(2)}s • ${mb} MB • MP4 chuẩn Fast-Start)!`);
      showToast(`Đã đổi sang MP4 chuẩn Shorts (${stdRes.maxDurationSec.toFixed(1)}s)!`);
      return;
    }
    const res = fixFmp4Duration(ab);
    if (!res.patched) {
      setExportStatus(`⚠️ Không xử lý được ${file.name}: ${stdRes.reason || res.reason}`);
      return showToast(`Không xử lý được: ${stdRes.reason || res.reason}`);
    }
    const outName = file.name.replace(/\.mp4$/i, '') + '_fixed.mp4';
    triggerBlobDownload(new Blob([res.bytes], { type: 'video/mp4' }), outName);
    setExportStatus(`✅ Đã vá xong ${outName} (${res.maxDurationSec.toFixed(2)}s).`);
    showToast(`Đã vá xong thời lượng ${res.maxDurationSec.toFixed(1)}s!`);
  } catch (err) {
    setExportStatus(`⚠️ Lỗi xử lý file: ${err.message || err}`);
  }
}

/* ==========================================================================
   TAB 2 SCENE EDITOR (5 LAYOUTS • CHAR COUNTERS • VIDEO/IMAGE UPLOAD)
   ========================================================================== */
function renderSceneEditorList() {
  const host = document.getElementById('sceneList');
  if (!host) return;
  host.innerHTML = '';

  state.scenes.forEach((sc, idx) => {
    const hasMedia = Boolean(sc.mediaType && (sc.videoEl || sc.imageObj));
    const tLen = (sc.title || '').length;
    const bodyStr = sc.layout === 'big_stat' ? sc.note
      : sc.layout === 'chat_prompt' ? sc.prompt
      : sc.layout === 'before_after' ? `${sc.beforeText} / ${sc.afterText}`
      : (sc.items || []).join('; ');
    const bLen = bodyStr.length;

    const layoutOpts = LAYOUT_ORDER.map(k =>
      `<option value="${k}" ${sc.layout === k ? 'selected' : ''}>${LAYOUT_LABELS[k]}</option>`
    ).join('');

    let bodyEditorHtml = '';
    if (sc.layout === 'big_stat') {
      bodyEditorHtml = `
        <div class="scene-item-grid">
          <input type="text" data-field="stat" data-idx="${idx}" placeholder="Con số lớn (vd: 80%, -90%)" value="${escapeAttr(sc.stat)}" />
          <input type="text" data-field="note" data-idx="${idx}" placeholder="1 dòng giải thích (≤60 kt)" value="${escapeAttr(sc.note)}" />
        </div>`;
    } else if (sc.layout === 'before_after') {
      bodyEditorHtml = `
        <div class="scene-item-grid">
          <input type="text" data-field="beforeLabel" data-idx="${idx}" placeholder="Nhãn Trước" value="${escapeAttr(sc.beforeLabel)}" />
          <input type="text" data-field="afterLabel" data-idx="${idx}" placeholder="Nhãn Sau" value="${escapeAttr(sc.afterLabel)}" />
        </div>
        <div class="scene-item-grid">
          <input type="text" data-field="beforeText" data-idx="${idx}" placeholder="Nội dung Trước (≤60 kt)" value="${escapeAttr(sc.beforeText)}" />
          <input type="text" data-field="afterText" data-idx="${idx}" placeholder="Nội dung Sau (≤60 kt)" value="${escapeAttr(sc.afterText)}" />
        </div>`;
    } else if (sc.layout === 'chat_prompt') {
      bodyEditorHtml = `
        <input type="text" data-field="chatHeader" data-idx="${idx}" placeholder="Tiêu đề khung chat" value="${escapeAttr(sc.chatHeader)}" style="margin-bottom:6px;" />
        <textarea rows="3" data-field="prompt" data-idx="${idx}" placeholder="Câu lệnh mẫu dùng ngay (dùng [ngoặc vuông] để tô sáng)">${escapeAttr(sc.prompt)}</textarea>`;
    } else if (sc.layout === 'checklist') {
      bodyEditorHtml = `
        <input type="text" data-field="items" data-idx="${idx}" placeholder="Các mục cách nhau dấu chấm phẩy (;)" value="${escapeAttr((sc.items || []).join('; '))}" />`;
    } else {
      bodyEditorHtml = `<p class="hint" style="margin:2px 0 6px;">Dùng câu tiêu đề ở trên làm câu chốt lớn + tự động gắn CTA Phần 2 từ Tab 1.</p>`;
    }

    const div = document.createElement('div');
    div.className = 'scene-item';
    div.innerHTML = `
      <div class="scene-item-head">
        <span class="mini-badge">Cảnh #${idx + 1} (${Number(sc.duration).toFixed(1)}s)${idx === 0 ? ' • HOOK' : ''}</span>
        <div class="scene-item-actions">
          <label class="btn btn-xs btn-ghost" style="cursor:pointer;">
            🎬 ${hasMedia ? (sc.mediaType === 'video' ? 'Đổi clip' : 'Đổi ảnh') : 'Video/Ảnh'}
            <input type="file" accept="video/*,image/*" data-media-idx="${idx}" style="display:none;" />
          </label>
          ${hasMedia ? `<button class="btn btn-xs btn-ghost" type="button" data-remove-media-idx="${idx}">✕ Gỡ</button>` : ''}
          <button class="btn btn-xs btn-ghost" type="button" data-preview-idx="${idx}">👁 Xem</button>
          ${state.scenes.length > 2 ? `<button class="btn btn-xs btn-danger-ghost" type="button" data-del-idx="${idx}">🗑</button>` : ''}
        </div>
      </div>
      <div class="scene-item-grid">
        <select data-field="layout" data-idx="${idx}">${layoutOpts}</select>
        <input type="text" data-field="accent" data-idx="${idx}" placeholder="Cụm tô sáng trong tiêu đề" value="${escapeAttr(sc.accent)}" />
      </div>
      <div class="scene-item-grid-3">
        <input type="text" data-field="title" data-idx="${idx}" placeholder="Tiêu đề (≤ 40 ký tự)" value="${escapeAttr(sc.title)}" />
        <input type="number" step="0.1" min="1.5" max="12" data-field="duration" data-idx="${idx}" title="Thời lượng (giây)" value="${Number(sc.duration).toFixed(1)}" />
      </div>
      <div class="char-hint">
        <span class="${tLen > 40 ? 'char-over' : ''}">Tiêu đề: ${tLen}/40 ký tự</span>
        <span class="${bLen > 60 && sc.layout !== 'chat_prompt' && sc.layout !== 'checklist' ? 'char-over' : ''}">Thẻ: ${bLen} kt</span>
      </div>
      ${bodyEditorHtml}
      <div style="margin-top:6px;">
        <label class="field-lbl" style="margin-bottom:3px;">Từ khóa nổi bật phía dưới (cách nhau dấu phẩy):</label>
        <input type="text" data-field="keywords" data-idx="${idx}" placeholder="Vd: CHỤP MÀN HÌNH, DÙNG NGAY (để trống nếu muốn ẩn)" value="${escapeAttr((sc.keywords || []).join(', '))}" />
      </div>
      <details class="scene-details">
        <summary>Ghi chú lời đọc (để đối chiếu kiểm lỗi tự động)</summary>
        <input type="text" data-field="voice" data-idx="${idx}" placeholder="Lời đọc cảnh này" value="${escapeAttr(sc.voice)}" />
      </details>
    `;
    host.appendChild(div);
  });

  host.querySelectorAll('select[data-field], input[data-field], textarea[data-field]').forEach(el => {
    el.addEventListener('change', e => {
      const target = e.currentTarget;
      const i = Number(target.dataset.idx);
      const f = target.dataset.field;
      if (!state.scenes[i]) return;
      if (f === 'keywords') {
        state.scenes[i].keywords = target.value.split(',').map(s => s.trim()).filter(Boolean);
      } else if (f === 'items') {
        state.scenes[i].items = target.value.split(/[;|]/).map(s => s.trim()).filter(Boolean).slice(0, 4);
      } else if (f === 'duration') {
        const d = Math.max(1.5, Math.min(12, parseFloat(target.value) || 4.5));
        state.scenes[i].duration = d;
        recalcTimeline();
      } else {
        state.scenes[i][f] = target.value;
      }
      activeSceneKey = '';
      state.activeSceneIdx = i;
      state.sceneProgress = 0.65;
      state.currentTime = state.scenes[i].startTime + state.scenes[i].duration * 0.65;
      if (f === 'layout' || f === 'title' || f === 'duration') renderSceneEditorList();
    });
  });

  // Upload real screen-recording video OR real screenshot image
  host.querySelectorAll('input[data-media-idx]').forEach(inp => {
    inp.addEventListener('change', e => {
      const i = Number(e.currentTarget.dataset.mediaIdx);
      const file = e.currentTarget.files && e.currentTarget.files[0];
      if (!file || !state.scenes[i]) return;
      if (file.type.startsWith('video/')) {
        const url = URL.createObjectURL(file);
        const vid = document.createElement('video');
        vid.src = url;
        vid.muted = true;
        vid.loop = true;
        vid.playsInline = true;
        vid.setAttribute('playsinline', '');
        vid.onloadeddata = () => {
          state.scenes[i].mediaType = 'video';
          state.scenes[i].videoEl = vid;
          state.scenes[i].imageObj = null;
          activeSceneKey = '';
          state.activeSceneIdx = i;
          state.sceneProgress = 0.5;
          renderSceneEditorList();
          showToast(`Đã gắn clip quay màn hình thật vào Cảnh #${i + 1}!`);
        };
        vid.load();
      } else {
        const reader = new FileReader();
        reader.onload = ev => {
          const img = new Image();
          img.onload = () => {
            state.scenes[i].mediaType = 'image';
            state.scenes[i].imageObj = img;
            state.scenes[i].videoEl = null;
            activeSceneKey = '';
            state.activeSceneIdx = i;
            state.sceneProgress = 0.5;
            renderSceneEditorList();
            showToast(`Đã gắn ảnh thật vào Cảnh #${i + 1}!`);
          };
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
  });

  host.querySelectorAll('button[data-remove-media-idx]').forEach(btn => {
    btn.addEventListener('click', e => {
      const i = Number(e.currentTarget.dataset.removeMediaIdx);
      const sc = state.scenes[i];
      if (!sc) return;
      if (sc.videoEl) { try { sc.videoEl.pause(); URL.revokeObjectURL(sc.videoEl.src); } catch (err) {} }
      sc.mediaType = null; sc.videoEl = null; sc.imageObj = null;
      activeSceneKey = '';
      renderSceneEditorList();
      showToast(`Đã gỡ clip/ảnh ở Cảnh #${i + 1}.`);
    });
  });

  host.querySelectorAll('button[data-del-idx]').forEach(btn => {
    btn.addEventListener('click', e => {
      const i = Number(e.currentTarget.dataset.delIdx);
      if (state.scenes.length <= 2) return;
      state.scenes.splice(i, 1);
      state.activeSceneIdx = Math.min(state.activeSceneIdx, state.scenes.length - 1);
      activeSceneKey = '';
      recalcTimeline();
      renderSceneEditorList();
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

let rotateOffset = 0;
function rotateAllLayoutsWithoutRepeat() {
  rotateOffset++;
  const midPool = ['before_after', 'chat_prompt', 'checklist', 'big_stat'];
  let prev = '';
  state.scenes.forEach((sc, idx) => {
    if (idx === state.scenes.length - 1) {
      sc.layout = 'closing_quote';
    } else if (idx === 0) {
      sc.layout = 'big_stat';
    } else {
      let cand = midPool[(idx + rotateOffset) % midPool.length];
      if (cand === prev) cand = midPool[(idx + rotateOffset + 1) % midPool.length];
      sc.layout = cand;
    }
    prev = sc.layout;
  });
  activeSceneKey = '';
  renderSceneEditorList();
  showToast('Đã xoay vòng 5 layout (không lặp 2 cảnh liền kề)!');
}

function loadPreset(presetKey) {
  const p = PRESETS[presetKey] || PRESETS.prompt_formula;
  state.seriesTag = p.series;
  state.nextTopic = p.nextTopic;
  state.hookVariants = p.hookVariants.map(v => Object.assign({}, v));
  state.activeHookIdx = 0;

  const sInp = document.getElementById('seriesTagInput');
  const nInp = document.getElementById('nextTopicInput');
  if (sInp) sInp.value = p.series;
  if (nInp) nInp.value = p.nextTopic;

  // Apply preset's unified theme
  if (p.theme && THEMES[p.theme]) {
    state.theme = p.theme;
    document.querySelectorAll('.theme-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.theme === p.theme);
    });
    updateThreeTheme(p.theme);
  }

  const scInp = document.getElementById('scriptInput');
  if (scInp) scInp.value = JSON.stringify(p.scenes, null, 2);

  let prev = '';
  state.scenes = p.scenes.map((raw, i) => {
    const sc = normalizeScene(raw, i, p.scenes.length, prev);
    prev = sc.layout;
    return sc;
  });
  state.activeSceneIdx = 0;
  state.sceneProgress = 0.55;
  state.currentTime = 0;
  activeSceneKey = '';

  if (state.audioBuffer) syncScenesToAudioDuration(state.audioBuffer.duration, getSelectedSpeed());
  else recalcTimeline();

  renderHookVariants();
  renderSceneEditorList();
  showToast(`Đã nạp ${p.series} (${state.totalDuration.toFixed(0)}s • ${p.hookVariants.length} Hook)!`);
}

function applyScriptFromBox() {
  const inputEl = document.getElementById('scriptInput');
  const parsed = parseScriptText(inputEl ? inputEl.value : '');
  if (!parsed.length) return showToast('Chưa có nội dung kịch bản để nạp!');
  state.scenes = parsed;
  state.activeSceneIdx = 0;
  state.sceneProgress = 0.55;
  state.currentTime = 0;
  activeSceneKey = '';
  if (state.audioBuffer) syncScenesToAudioDuration(state.audioBuffer.duration, getSelectedSpeed());
  else recalcTimeline();
  generateHookVariantsFromCurrentScript();
  renderSceneEditorList();
  showToast(`Đã nạp ${parsed.length} cảnh & tự sinh 4 Hook A/B!`);
}

function copyTextWithFallback(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.left = '-9999px';
        document.body.appendChild(ta); ta.focus(); ta.select();
        const ok = document.execCommand('copy'); ta.remove();
        return ok;
      } catch (e) { return false; }
    });
  }
  return Promise.resolve(false);
}

/* ==========================================================================
   BOOT (UI EVENTS FIRST)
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
      tb.classList.add('active'); pane.classList.add('active');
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

  const sInp = document.getElementById('seriesTagInput');
  if (sInp) sInp.addEventListener('input', e => { state.seriesTag = e.target.value; });

  const nInp = document.getElementById('nextTopicInput');
  if (nInp) nInp.addEventListener('input', e => { state.nextTopic = e.target.value; activeSceneKey = ''; });

  const chkClean = document.getElementById('chkCleanNoWatermark');
  const wmRow = document.getElementById('optionalWatermarkRow');
  if (chkClean && wmRow) {
    chkClean.addEventListener('change', () => {
      wmRow.classList.toggle('hidden', chkClean.checked);
    });
  }

  const btnGenHooks = document.getElementById('btnGenHooks');
  if (btnGenHooks) btnGenHooks.addEventListener('click', generateHookVariantsFromCurrentScript);

  const btnParse = document.getElementById('btnParseScript');
  if (btnParse) btnParse.addEventListener('click', applyScriptFromBox);

  const btnPlay = document.getElementById('btnPlayPause');
  if (btnPlay) btnPlay.addEventListener('click', () => state.isPlaying ? stopPlayback() : startPlayback());

  const btnStop = document.getElementById('btnStop');
  if (btnStop) btnStop.addEventListener('click', resetPlaybackView);

  const btnTestSfx = document.getElementById('btnTestSfx');
  if (btnTestSfx) btnTestSfx.addEventListener('click', () => {
    ensureAudioCtx();
    ['sub_hit', 'riser', 'whoosh', 'pop', 'chime'].forEach((s, i) => setTimeout(() => playSfx(s), i * 240));
    showToast('Đang phát thử SFX!');
  });

  const btnRotate = document.getElementById('btnRotateLayouts');
  if (btnRotate) btnRotate.addEventListener('click', rotateAllLayoutsWithoutRepeat);

  const btnFit25 = document.getElementById('btnFit25s');
  if (btnFit25) btnFit25.addEventListener('click', () => fitScenesTo25s(true));

  const btnAdd = document.getElementById('btnAddScene');
  if (btnAdd) btnAdd.addEventListener('click', () => {
    const insertAt = Math.max(1, state.scenes.length - 1);
    const prev = state.scenes[insertAt - 1]?.layout || '';
    const sc = normalizeScene({
      title: 'Mục mới ngắn gọn (≤40 kt)',
      note: 'Giải thích ngắn dưới 60 ký tự',
      items: ['Bước 1 ngắn gọn', 'Bước 2 áp dụng', 'Bước 3 kiểm tra'],
      duration: 4.5
    }, insertAt, state.scenes.length + 1, prev);
    state.scenes.splice(insertAt, 0, sc);
    state.activeSceneIdx = insertAt;
    activeSceneKey = '';
    recalcTimeline();
    renderSceneEditorList();
  });

  const speedSel = document.getElementById('voiceSpeed');
  if (speedSel) speedSel.addEventListener('change', () => {
    state.playbackRate = getSelectedSpeed();
    if (state.audioBuffer) {
      syncScenesToAudioDuration(state.audioBuffer.duration, state.playbackRate);
      renderSceneEditorList();
      setAudioStatus(`✅ Đã nạp "${state.audioFileName}" (${(state.audioBuffer.duration / state.playbackRate).toFixed(1)}s @ ${state.playbackRate}x).`, true);
    }
  });

  const scrub = document.getElementById('timelineScrub');
  if (scrub) {
    scrub.addEventListener('pointerdown', () => { state.isScrubbing = true; });
    scrub.addEventListener('pointerup', () => { state.isScrubbing = false; });
    scrub.addEventListener('input', e => {
      if (state.isPlaying) stopPlayback();
      seekToTime((Number(e.target.value) / 1000) * state.totalDuration);
    });
  }

  const btnCopyPrompt = document.getElementById('btnCopyPrompt');
  if (btnCopyPrompt) btnCopyPrompt.addEventListener('click', async () => {
    const promptText = `Hãy viết kịch bản video ngắn 20-30 giây (đúng 1 ý chính, gồm 4-5 cảnh, tiêu đề mỗi cảnh ≤ 40 ký tự, nội dung thẻ ≤ 60 ký tự, có 1 prompt mẫu hoặc checklist dùng được ngay). Chỉ dùng 5 layout sau và KHÔNG lặp 2 cảnh liền kề: big_stat, before_after, chat_prompt, checklist, closing_quote. Trả về đúng mảng JSON:
[
  { "layout": "big_stat", "stat": "80%", "title": "Tiêu đề hook ≤40 ký tự", "accent": "từ nhấn", "note": "1 dòng giải thích ≤60 ký tự", "keywords": ["TỪ KHÓA 1", "TỪ KHÓA 2"], "duration": 4.5, "voice": "Lời đọc 10-13 từ" },
  { "layout": "before_after", "title": "Tiêu đề ≤40 kt", "accent": "từ nhấn", "beforeLabel": "TRƯỚC", "beforeText": "≤60 kt", "afterLabel": "SAU", "afterText": "≤60 kt", "duration": 5.5, "voice": "Lời đọc" },
  { "layout": "chat_prompt", "title": "Tiêu đề ≤40 kt", "accent": "từ nhấn", "chatHeader": "PROMPT DÙNG NGAY", "prompt": "Câu prompt có [biến] để copy ngay", "duration": 6.5, "voice": "Lời đọc" },
  { "layout": "checklist", "title": "Tiêu đề ≤40 kt", "accent": "từ nhấn", "items": ["Mục 1", "Mục 2", "Mục 3"], "duration": 5.0, "voice": "Lời đọc" },
  { "layout": "closing_quote", "title": "1 câu chốt mạnh ≤35 kt", "accent": "từ nhấn", "duration": 4.0, "voice": "Câu chốt + Theo dõi để xem phần 2..." }
]
Chủ đề: [ĐIỀN CHỦ ĐỀ]`;
    const ok = await copyTextWithFallback(promptText);
    showToast(ok ? 'Đã copy Prompt chuẩn v8!' : 'Không tự copy được.');
  });

  const btnMic = document.getElementById('btnRecordMic');
  if (btnMic) btnMic.addEventListener('click', toggleMicRecording);

  const audioInput = document.getElementById('audioFileInput');
  if (audioInput) audioInput.addEventListener('change', e => {
    const file = e.currentTarget.files && e.currentTarget.files[0];
    if (file) handleAudioFileUpload(file);
    e.currentTarget.value = '';
  });

  const btnClearAudio = document.getElementById('btnClearAudio');
  if (btnClearAudio) btnClearAudio.addEventListener('click', clearUserAudio);

  const btnAudit = document.getElementById('btnRunAudit');
  if (btnAudit) btnAudit.addEventListener('click', () => {
    const res = runPreExportAudit();
    renderAuditResult(res);
    showToast(res.ok ? 'Kiểm tra đạt chuẩn!' : `Phát hiện ${res.errors.length} lỗi cần sửa!`);
  });

  const btnExport = document.getElementById('btnExportVideo');
  if (btnExport) btnExport.addEventListener('click', () => exportVideo1080p(false));

  const btnForce = document.getElementById('btnForceExport');
  if (btnForce) btnForce.addEventListener('click', () => exportVideo1080p(true));

  const fixInput = document.getElementById('fixOldMp4Input');
  if (fixInput) fixInput.addEventListener('change', e => {
    const file = e.currentTarget.files && e.currentTarget.files[0];
    if (file) handleFixOldVideoFile(file);
    e.currentTarget.value = '';
  });

  // 1-click Copy Voiceover for ElevenLabs
  const btnCopyVoice = document.getElementById('btnCopyVoiceover');
  if (btnCopyVoice) btnCopyVoice.addEventListener('click', async () => {
    if (!state.scenes.length) return showToast('Chưa có kịch bản để copy thoại!');
    const voiceText = state.scenes.map(s => (s.voice || s.title || '').trim()).filter(Boolean).join('\n\n');
    const ok = await copyTextWithFallback(voiceText);
    showToast(ok ? 'Đã copy toàn bộ lời thoại (dán thẳng vào ElevenLabs)!' : 'Không tự copy được.');
  });

  // Safe localStorage auto-save so refreshing Chrome never loses your script
  function saveDraftSafe() {
    try {
      const payload = {
        theme: state.theme,
        seriesTag: state.seriesTag,
        nextTopic: state.nextTopic,
        kwColor: document.getElementById('keywordColorMode')?.value || 'white',
        scriptRaw: document.getElementById('scriptInput')?.value || ''
      };
      localStorage.setItem('rs3d_v8_draft', JSON.stringify(payload));
    } catch (e) {}
  }
  ['seriesTagInput', 'nextTopicInput', 'scriptInput', 'keywordColorMode'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', saveDraftSafe);
  });
  document.querySelectorAll('.theme-btn').forEach(b => b.addEventListener('click', saveDraftSafe));

  initThreeStage();
  let restored = false;
  try {
    const rawDraft = localStorage.getItem('rs3d_v8_draft');
    if (rawDraft) {
      const d = JSON.parse(rawDraft);
      if (d && d.scriptRaw && d.scriptRaw.trim().length > 10) {
        if (d.theme && THEMES[d.theme]) {
          state.theme = d.theme;
          document.querySelectorAll('.theme-btn').forEach(b => b.classList.toggle('active', b.dataset.theme === d.theme));
          updateThreeTheme(d.theme);
        }
        if (d.seriesTag) {
          state.seriesTag = d.seriesTag;
          if (sInp) sInp.value = d.seriesTag;
        }
        if (d.nextTopic) {
          state.nextTopic = d.nextTopic;
          if (nInp) nInp.value = d.nextTopic;
        }
        const kwSel = document.getElementById('keywordColorMode');
        if (kwSel && d.kwColor) kwSel.value = d.kwColor;
        const scInp = document.getElementById('scriptInput');
        if (scInp) scInp.value = d.scriptRaw;
        applyScriptFromBox();
        restored = true;
      }
    }
  } catch (e) {}
  if (!restored) {
    try { loadPreset('prompt_formula'); } catch (e) { setExportStatus(`⚠️ Lỗi nạp mẫu: ${e.message || e}`); }
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { activeSceneKey = ''; }).catch(() => {});
  }

  window.addEventListener('error', e => setExportStatus(`⚠️ Lỗi JS: ${e.message || 'Không rõ'}`));
  window.addEventListener('unhandledrejection', e => {
    const reason = e.reason && e.reason.message ? e.reason.message : String(e.reason || 'Lỗi tác vụ');
    setExportStatus(`⚠️ Lỗi tác vụ: ${reason}`);
  });

  state.rafId = requestAnimationFrame(animationLoop);
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', bootApp);
} else {
  bootApp();
}
