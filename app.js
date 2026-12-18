/* ==========================================================================
   REELS STUDIO 3D v10.3 — Clean High-Perf + Chat Duel & Stamp
   - Ultra-smooth mobile performance: 540x960 WebGL 3D depth background
     (ZERO per-frame texture uploads) + native 1080x1920 crisp 2D motion
     graphics foreground (ZERO Z-fighting, silky 30fps even during recording)
   - 8 visual non-slide layouts: big_stat, bar_chart, growth_line,
     tree_branch, before_after, chat_prompt, checklist, closing_quote
   - Unlimited scenes & duration (supports 20s Shorts to 2-3+ minute videos)
   - Strict 4-side platform safe zone (18% top, 20% bottom, 7% left, 12% right)
   - NO bottom keywords (removed completely as requested)
   - Automatic audio waveform silence detection to snap scene cuts to pauses
   - Standard Progressive MP4 (Fast-Start) remuxer for YouTube Shorts/Reels
   - Pre-export audit for truncated text & number mismatches + Auto-save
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
    cardBg: 'rgba(7, 19, 41, 0.90)',
    cardBgTop: 'rgba(13, 34, 68, 0.94)',
    cardBorder: 'rgba(56, 189, 248, 0.50)',
    mutedBg: 'rgba(12, 21, 38, 0.88)',
    mutedBorder: 'rgba(148, 163, 184, 0.34)',
    mutedLabel: '#94a3b8',
    gridColor: 'rgba(56, 189, 248, 0.32)',
    beamColor: 'rgba(56, 189, 248, 0.16)'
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
    cardBg: 'rgba(5, 26, 20, 0.90)',
    cardBgTop: 'rgba(10, 45, 35, 0.94)',
    cardBorder: 'rgba(16, 185, 129, 0.52)',
    mutedBg: 'rgba(13, 25, 22, 0.88)',
    mutedBorder: 'rgba(148, 163, 184, 0.34)',
    mutedLabel: '#94a3b8',
    gridColor: 'rgba(16, 185, 129, 0.32)',
    beamColor: 'rgba(16, 185, 129, 0.16)'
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
    cardBg: 'rgba(23, 16, 6, 0.90)',
    cardBgTop: 'rgba(38, 26, 9, 0.94)',
    cardBorder: 'rgba(245, 158, 11, 0.52)',
    mutedBg: 'rgba(25, 22, 19, 0.88)',
    mutedBorder: 'rgba(168, 162, 158, 0.34)',
    mutedLabel: '#a8a29e',
    gridColor: 'rgba(245, 158, 11, 0.28)',
    beamColor: 'rgba(245, 158, 11, 0.15)'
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
    cardBg: 'rgba(11, 13, 38, 0.90)',
    cardBgTop: 'rgba(20, 23, 66, 0.94)',
    cardBorder: 'rgba(129, 140, 248, 0.52)',
    mutedBg: 'rgba(18, 21, 40, 0.88)',
    mutedBorder: 'rgba(148, 163, 184, 0.34)',
    mutedLabel: '#94a3b8',
    gridColor: 'rgba(129, 140, 248, 0.32)',
    beamColor: 'rgba(129, 140, 248, 0.16)'
  }
};

/* ==========================================================================
   8 VISUAL MOTION-GRAPHICS LAYOUTS (NON-SLIDE, UNLIMITED SCENES)
   ========================================================================== */
const LAYOUT_ORDER = [
  'big_stat',
  'bar_chart',
  'growth_line',
  'tree_branch',
  'before_after',
  'chat_prompt',
  'checklist',
  'comparison_table',
  'multi_panel',
  'timeline',
  'chat_duel',
  'closing_quote'
];

const LAYOUT_LABELS = {
  big_stat: '1. Số lớn đếm tăng (Hook)',
  bar_chart: '2. Biểu đồ cột (So sánh)',
  growth_line: '3. Biểu đồ đường tăng trưởng',
  tree_branch: '4. Sơ đồ nhánh cây (Mindmap)',
  before_after: '5. Trước / Sau',
  chat_prompt: '6. Prompt thật (ô chat)',
  checklist: '7. Checklist tick từng mục',
  comparison_table: '8. Bảng so sánh (Đa cột)',
  multi_panel: '9. Nhiều bảng xếp tầng (2–3 bảng)',
  timeline: '10. Lộ trình / Timeline dọc',
  chat_duel: '11. Đấu khẩu chat (Hỏi thường vs Hỏi phản biện)',
  closing_quote: '12. Câu chốt & CTA Series'
};

// Strict 4-side Safe Zone on 1080x1920 (clears top UI, bottom captions, AND right-side TikTok/Shorts buttons!)
const SAFE = {
  left: 84,       // ~7.8% left clear
  right: 946,     // ~12.4% right clear for TikTok/Shorts Like/Comment/Share icons
  top: 346,       // 18% top clear
  rawBottom: 1536, // 20% bottom clear
  get bottom() { return (typeof state !== 'undefined' && state.captionsOn) ? 1408 : this.rawBottom; },
  get width() { return this.right - this.left; },   // 862px
  get cx() { return (this.left + this.right) / 2; } // 515px
};

const PRESETS = {
  ai_khen_ao_v2: {
    series: 'TRAMAI #1',
    nextTopic: 'Bộ 5 câu lệnh ép AI nói thật',
    ctaLabel: 'BÌNH LUẬN “CHÊ” ĐỂ NHẬN:',
    theme: 'cobalt',
    hookVariants: [
      {
        label: 'Hook #1 • Dấu đỏ',
        layout: 'big_stat', stat: '100%', stamp: 'BỊ NỊNH',
        title: 'AI khen ý tưởng nào cũng hay?', accent: 'cũng hay?',
        note: 'Một câu lệnh để nó chê thật',
        voice: 'AI khen mọi thứ? Một câu lệnh, nó chê thật.'
      },
      {
        label: 'Hook #2 • Bằng chứng',
        layout: 'big_stat', stat: '10/10', stamp: 'ĐÁNG NGỜ',
        title: 'AI chấm 10/10 ý tưởng dở?', accent: 'ý tưởng dở?',
        note: 'Đây là cách bắt nó nói thật',
        voice: 'AI chấm mười trên mười cho ý tưởng dở? Đây là cách bắt nó nói thật.'
      }
    ],
    scenes: [
      {
        layout: 'big_stat', stat: '100%', stamp: 'BỊ NỊNH',
        title: 'AI khen ý tưởng nào cũng hay?', accent: 'cũng hay?',
        note: 'Một câu lệnh để nó chê thật',
        hookCards: ['Ý này hay đấy!', 'Rất tiềm năng!', 'Khen lấy lòng'],
        voice: 'AI khen mọi thứ? Một câu lệnh, nó chê thật.'
      },
      {
        layout: 'chat_duel',
        title: 'Cùng một ý tưởng, hai cách hỏi', accent: 'hai cách hỏi',
        duel: [
          { label: 'HỎI THƯỜNG', ask: 'Ý tưởng bán khóa học này thế nào?', reply: 'Ý tưởng tuyệt vời! Rất tiềm năng, bạn cứ làm đi!', good: false, tag: '✗ BỊ NỊNH' },
          { label: 'HỎI PHẢN BIỆN', ask: 'Đóng vai khách khó tính, chỉ 3 điểm yếu nhất.', reply: '1) Giá cao, khó tin 2) Chưa có kết quả thật 3) Giống đối thủ.', good: true, tag: '✓ NÓI THẬT' }
        ],
        voice: 'Hỏi thường thì được khen. Hỏi phản biện thì lộ ngay ba điểm yếu.'
      },
      {
        layout: 'before_after',
        title: 'AI mặc định đồng tình với bạn', accent: 'đồng tình',
        beforeLabel: 'MẶC ĐỊNH', beforeText: 'Đồng tình, khen chung chung',
        afterLabel: 'KHI ÉP VAI', afterText: 'Chỉ thẳng rủi ro, nêu lý do',
        voice: 'AI mặc định đồng tình. Ép nó vào vai khách khó tính là xong.'
      },
      {
        layout: 'chat_prompt',
        title: 'Copy đúng câu lệnh đóng vai này', accent: 'đóng vai',
        chatHeader: 'LỆNH ÉP AI NÓI THẬT',
        prompt: 'Đóng vai [khách hàng khó tính].\nCấm khen, chỉ ra [3 điểm yếu nhất].\nĐề xuất cách sửa [ngắn gọn, thực tế].',
        voice: 'Copy câu lệnh này, thay chữ trong ngoặc rồi gửi.'
      },
      {
        layout: 'checklist',
        title: '3 lúc dùng đắt giá nhất', accent: 'đắt giá',
        items: ['Kiểm tra kịch bản trước khi quay', 'Chốt ý tưởng bán hàng mới', 'Soi lỗi bài viết quan trọng'],
        voice: 'Dùng nó trước khi quay, trước khi bán, và trước khi đăng bài.'
      },
      {
        layout: 'closing_quote',
        title: 'Nghe lời chê sớm, đỡ sửa về sau.', accent: 'đỡ sửa về sau.',
        voice: 'Nghe lời chê sớm, đỡ sửa về sau. Bình luận CHÊ, mình gửi bộ đầy đủ.'
      }
    ]
  },
  table_multipanel_demo: {
    series: 'TRAMAI #v10.1',
    nextTopic: 'Cách ép AI không bịa số liệu',
    theme: 'cyan',
    hookVariants: [
      {
        label: 'Hook #1 • So sánh bảng',
        layout: 'big_stat',
        stat: '3X',
        title: 'Khác biệt giữa hỏi thô và có hệ thống',
        accent: 'có hệ thống',
        note: 'Cùng 1 công cụ AI, nhưng kết quả khác nhau hoàn toàn',
        hookCards: ['Prompt thô', 'Bảng so sánh', 'Nhiều bảng'],
        voice: 'Cùng một công cụ AI, nhưng chỉ cần đổi cấu trúc câu hỏi là kết quả đã khác hẳn.'
      }
    ],
    scenes: [
      {
        layout: 'big_stat',
        stat: '3X',
        title: 'Khác biệt giữa hỏi thô và có hệ thống',
        accent: 'có hệ thống',
        note: 'Cùng 1 công cụ AI, nhưng kết quả khác nhau hoàn toàn',
        hookCards: ['Prompt thô', 'Context', 'Quy trình'],
        duration: 5.0,
        voice: 'Cùng một công cụ AI, nhưng chỉ cần đổi cấu trúc câu hỏi là kết quả đã khác hẳn.'
      },
      {
        layout: 'comparison_table',
        title: 'So sánh Prompt cũ và Context chuẩn',
        accent: 'Context chuẩn',
        tableHeaders: ['Tiêu chí', 'Hỏi thô', 'Context chuẩn'],
        tableRows: [
          ['Đầu vào', '1 câu ngắn', '4 lớp bối cảnh'],
          ['Độ sát ý', 'Hay văn mẫu', 'Đúng tệp khách'],
          ['Tốc độ sửa', '~20 phút', 'Dưới 5 phút'],
          ['Tái sử dụng', 'Viết lại mỗi lần', 'Lưu dùng cả năm']
        ],
        duration: 8.0,
        voice: 'Nhìn thẳng vào bảng so sánh này: hỏi thô chỉ có một câu ngắn nên dễ dính văn mẫu và tốn gần hai mươi phút sửa. Dùng bối cảnh chuẩn thì sát ý ngay và lưu lại dùng cả năm.'
      },
      {
        layout: 'multi_panel',
        title: '3 nhóm thông tin nên tách bảng riêng',
        accent: '3 nhóm',
        panels: [
          { title: 'Bảng 1: Hồ sơ việc', items: ['Ngành nghề & sản phẩm', 'Tệp người đọc mục tiêu'] },
          { title: 'Bảng 2: Dữ liệu gốc', items: ['Số liệu thật có nguồn', 'Tình huống thực tế'] },
          { title: 'Bảng 3: Ràng buộc cấm', items: ['Cấm sáo rỗng, văn mẫu', 'Cấm tự bịa con số'] }
        ],
        duration: 8.5,
        voice: 'Để AI hiểu chuẩn nhất, hãy tách thành ba bảng ngắn: bảng một là hồ sơ công việc, bảng hai là dữ liệu gốc thật, bảng ba là các ràng buộc cần cấm.'
      },
      {
        layout: 'timeline',
        title: 'Lộ trình 4 bước từ nháp tới chốt',
        accent: '4 bước',
        timelineSteps: [
          { tag: 'B1', title: 'Nạp bối cảnh', desc: 'Dán đủ 3 bảng dữ liệu chuẩn' },
          { tag: 'B2', title: 'Dựng khung ý', desc: 'Chỉ lấy ý chính, chưa cần văn hay' },
          { tag: 'B3', title: 'Ép tự phản biện', desc: 'Tìm 3 điểm yếu nhất để sửa' },
          { tag: 'B4', title: 'Chốt giọng thật', desc: 'Đọc to và gọt 10% cuối cùng' }
        ],
        duration: 8.5,
        voice: 'Đi đúng lộ trình bốn bước: nạp bối cảnh, dựng khung ý chính, ép AI tự phản biện rồi chốt lại theo giọng thật của bạn.'
      },
      {
        layout: 'chat_prompt',
        title: 'Copy ngay lệnh tạo bảng so sánh',
        accent: 'bảng so sánh',
        chatHeader: 'LỆNH PHÂN TÍCH DẠNG BẢNG',
        prompt: 'So sánh [A] và [B] dưới dạng bảng 3 cột.\nTiêu chí: [chi phí, tốc độ, rủi ro].\nKết luận ngắn gọn [1 câu khuyên dùng].',
        duration: 7.0,
        voice: 'Lưu ngay lệnh này để bắt AI trình bày mọi so sánh dưới dạng bảng ba cột cực dễ nhìn.'
      },
      {
        layout: 'closing_quote',
        title: 'Cấu trúc rõ, kết quả sắc.',
        accent: 'kết quả sắc.',
        duration: 5.0,
        voice: 'Cấu trúc rõ thì kết quả mới sắc. Theo dõi kênh để xem thêm nhiều mẫu thực chiến ở bài tiếp theo nhé.'
      }
    ]
  },
  ai_growth_demo: {
    series: 'Mẹo AI #1',
    nextTopic: 'Cách ép AI không bịa số liệu',
    theme: 'cyan',
    hookVariants: [
      {
        label: 'Hook #1 • Số lớn',
        layout: 'big_stat',
        stat: '3X',
        title: 'Tăng 3 lần tốc độ xử lý việc',
        accent: '3 lần',
        note: 'Chỉ cần đổi đúng quy trình hỏi AI',
        voice: 'Tăng gấp ba lần tốc độ xử lý công việc mà không cần biết lập trình.'
      },
      {
        label: 'Hook #2 • Câu hỏi trực diện',
        layout: 'big_stat',
        stat: '90%?',
        title: 'Dùng AI mà vẫn làm chậm?',
        accent: 'làm chậm?',
        note: 'Vì 90% bỏ qua bước tách nhánh và phản biện',
        voice: 'Sao dùng AI mỗi ngày mà việc vẫn không nhanh hơn mấy?'
      },
      {
        label: 'Hook #3 • Tiết kiệm thời gian',
        layout: 'big_stat',
        stat: '-75%',
        title: 'Cắt 75% thời gian sửa bản nháp',
        accent: '75% thời gian',
        note: 'Áp dụng quy trình 3 nhánh chuẩn ngay hôm nay',
        voice: 'Cắt bảy mươi lăm phần trăm thời gian ngồi sửa lại bài của AI.'
      }
    ],
    scenes: [
      {
        layout: 'big_stat',
        stat: '3X',
        title: 'Tăng 3 lần tốc độ xử lý việc',
        accent: '3 lần',
        note: 'Chỉ cần đổi đúng quy trình hỏi AI',
        duration: 4.5,
        voice: 'Tăng gấp ba lần tốc độ xử lý công việc mà không cần biết lập trình.'
      },
      {
        layout: 'bar_chart',
        title: 'Thời gian hoàn thành 1 báo cáo',
        accent: '1 báo cáo',
        chartData: [
          { label: 'Làm tay', value: 120, unit: 'p' },
          { label: 'Hỏi chung', value: 65, unit: 'p' },
          { label: 'Đúng khung', value: 20, unit: 'p' }
        ],
        duration: 5.5,
        voice: 'Làm tay mất trăm hai mươi phút, hỏi chung còn sáu lăm phút, dùng đúng khung chỉ mất hai mươi phút.'
      },
      {
        layout: 'tree_branch',
        title: 'Cấu trúc nhánh của 1 lệnh chuẩn',
        accent: 'nhánh',
        rootLabel: 'LỆNH AI CHUẨN',
        branches: [
          { title: 'Vai trò', sub: 'Chuyên gia lĩnh vực nào' },
          { title: 'Dữ liệu gốc', sub: 'Số liệu & bối cảnh thật' },
          { title: 'Định dạng', sub: 'Bảng, 3 ý, cấm sáo rỗng' }
        ],
        duration: 6.0,
        voice: 'Một câu lệnh chuẩn luôn tách làm ba nhánh: vai trò rõ, dữ liệu gốc thật và định dạng đầu ra cụ thể.'
      },
      {
        layout: 'growth_line',
        title: 'Độ chuẩn tăng rõ sau mỗi vòng lặp',
        accent: 'tăng rõ',
        trendBadge: '+115% ĐỘ SẮC',
        chartData: [
          { label: 'Bản 1', value: 42, unit: '%' },
          { label: 'Soi lỗi', value: 68, unit: '%' },
          { label: 'Gọt ý', value: 84, unit: '%' },
          { label: 'Chốt', value: 96, unit: '%' }
        ],
        duration: 5.5,
        voice: 'Đừng lấy bản đầu tiên. Qua mỗi vòng soi lỗi và gọt ý, độ chuẩn tăng vọt từ bốn hai lên chín sáu phần trăm.'
      },
      {
        layout: 'chat_prompt',
        title: 'Copy ngay lệnh tự phản biện',
        accent: 'tự phản biện',
        chatHeader: 'PROMPT NÂNG CẤP BẢN NHÁP',
        prompt: 'Chấm bản nháp trên mấy điểm/10.\nChỉ ra [3 điểm yếu nhất].\nViết lại bản mới [gọn, sắc, cấm văn mẫu].',
        duration: 5.5,
        voice: 'Chụp ngay lệnh này để ép AI tự chấm điểm, chỉ ra ba lỗi yếu nhất rồi viết lại gọn và sắc hơn.'
      },
      {
        layout: 'closing_quote',
        title: 'Đổi quy trình, nhân tốc độ.',
        accent: 'nhân tốc độ.',
        duration: 4.0,
        voice: 'Đổi quy trình, nhân tốc độ. Theo dõi để xem phần hai: cách ép AI không bịa số liệu.'
      }
    ]
  },

  tree_mindmap_demo: {
    series: 'Mẹo AI #2',
    nextTopic: 'Tự động hóa bảng tính bằng AI',
    theme: 'emerald',
    hookVariants: [
      {
        label: 'Hook #1 • 3 Bước',
        layout: 'big_stat',
        stat: '3 BƯỚC',
        title: '3 bước dạy AI viết đúng giọng bạn',
        accent: 'đúng giọng bạn',
        note: 'Bỏ ngay kiểu văn mẫu rập khuôn',
        voice: 'Chỉ cần ba bước này để dạy AI viết đúng giọng văn của bạn.'
      },
      {
        label: 'Hook #2 • Tỷ lệ tin cậy',
        layout: 'big_stat',
        stat: '83%',
        title: '83% tin bài viết giữ giọng thật',
        accent: 'giọng thật',
        note: 'So với chỉ 40% khi để AI tự viết toàn bộ',
        voice: 'Tám mươi ba phần trăm người đọc tin tưởng hơn khi bài viết giữ được giọng thật của bạn.'
      }
    ],
    scenes: [
      {
        layout: 'big_stat',
        stat: '3 BƯỚC',
        title: '3 bước dạy AI viết đúng giọng bạn',
        accent: 'đúng giọng bạn',
        note: 'Bỏ ngay kiểu văn mẫu rập khuôn',
        duration: 4.5,
        voice: 'Chỉ cần ba bước này để dạy AI viết đúng giọng văn của bạn.'
      },
      {
        layout: 'tree_branch',
        title: '3 thứ cần đưa cho AI học trước',
        accent: 'học trước',
        rootLabel: 'BỘ GIỌNG VĂN',
        branches: [
          { title: '2 bài mẫu', sub: 'Bài bạn viết ưng ý nhất' },
          { title: 'Từ hay dùng', sub: 'Cách xưng hô & nhịp câu' },
          { title: 'Từ cần cấm', sub: 'Bỏ sạch câu sáo rỗng' }
        ],
        duration: 6.0,
        voice: 'Đưa cho AI ba thứ: hai bài mẫu ưng nhất, cách xưng hô quen dùng và danh sách từ sáo rỗng cần cấm.'
      },
      {
        layout: 'chat_prompt',
        title: 'Copy lệnh dạy AI học giọng',
        accent: 'học giọng',
        chatHeader: 'PROMPT HỌC GIỌNG VĂN',
        prompt: 'Đọc [2 bài mẫu] bên dưới.\nRút ra nhịp câu và cách xưng hô.\nViết về [chủ đề] theo đúng giọng đó.',
        duration: 5.5,
        voice: 'Chụp ngay lệnh này: đưa hai bài mẫu, bảo AI học nhịp câu rồi viết lại theo đúng giọng của bạn.'
      },
      {
        layout: 'checklist',
        title: 'Rà nhanh 30 giây trước khi đăng',
        accent: '30 giây',
        items: [
          'Đọc thành tiếng rà nhịp câu',
          'Cắt gọn câu mở bài dài dòng',
          'Thêm 1 ví dụ thật của bạn'
        ],
        duration: 5.5,
        voice: 'Trước khi đăng, rà nhanh ba mươi giây: đọc thành tiếng, cắt câu mở bài dài và thêm một ví dụ thật.'
      },
      {
        layout: 'closing_quote',
        title: 'AI viết nhanh, giọng vẫn là bạn.',
        accent: 'vẫn là bạn.',
        duration: 4.0,
        voice: 'AI viết nhanh, nhưng giọng vẫn là của bạn. Theo dõi để xem phần hai tự động hóa bảng tính bằng AI.'
      }
    ]
  },

  long_explainer_2m: {
    series: 'Hệ Thống AI #01',
    nextTopic: 'Xây kho prompt cá nhân trên Sheets',
    theme: 'cobalt',
    hookVariants: [
      {
        label: 'Hook #1 • Video dài phân tích sâu',
        layout: 'big_stat',
        stat: '5 TẦNG',
        title: 'Lộ trình dùng AI bài bản trong 2 phút',
        accent: '2 phút',
        note: 'Từ người mới hỏi rời rạc đến xây hệ thống tự chạy',
        voice: 'Trong gần hai phút này, đây là lộ trình năm tầng giúp bạn dùng AI bài bản từ con số không.'
      }
    ],
    scenes: [
      { layout: 'big_stat', stat: '5 TẦNG', title: 'Lộ trình dùng AI bài bản', accent: 'bài bản', note: 'Từ hỏi rời rạc đến xây quy trình tự chạy mỗi ngày', duration: 6.0, voice: 'Trong gần hai phút này, đây là lộ trình năm tầng giúp bạn dùng AI bài bản từ con số không.' },
      { layout: 'bar_chart', title: 'Phân bổ thời gian dân văn phòng', accent: 'thời gian', chartData: [{ label: 'Tìm file', value: 35, unit: '%' }, { label: 'Sửa nháp', value: 40, unit: '%' }, { label: 'Quyết định', value: 25, unit: '%' }], duration: 8.5, voice: 'Phần lớn thời gian mỗi ngày bị nuốt vào việc tìm tài liệu và sửa nháp lặp lại, chỉ còn hai mươi lăm phần trăm cho quyết định thật.' },
      { layout: 'tree_branch', title: 'Tầng 1: Chuẩn hóa đầu vào', accent: 'đầu vào', rootLabel: 'ĐẦU VÀO SẠCH', branches: [{ title: 'Tài liệu gốc', sub: 'Gom về 1 thư mục chung' }, { title: 'Bảng phẳng', sub: 'Không gộp ô, rõ cột' }, { title: 'Mẫu chuẩn', sub: 'Lưu sẵn 3 ví dụ tốt' }], duration: 9.0, voice: 'Tầng một là chuẩn hóa đầu vào: gom tài liệu gốc về một chỗ, giữ bảng phẳng không gộp ô và lưu sẵn ba ví dụ chuẩn.' },
      { layout: 'before_after', title: 'Tầng 2: Đổi cách giao việc', accent: 'giao việc', beforeLabel: 'HỎI MỘT CÂU', beforeText: 'Viết báo cáo tuần giúp tôi đi', afterLabel: 'GIAO ĐỦ NGỮ CẢNH', afterText: 'Đóng vai quản lý, lọc 3 rủi ro chính từ bảng số này', duration: 9.0, voice: 'Tầng hai là đổi cách giao việc. Thay vì hỏi một câu chung chung, hãy nêu rõ vai trò, số liệu gốc và mục tiêu cụ thể.' },
      { layout: 'chat_prompt', title: 'Khung lệnh cốt lõi tầng 2', accent: 'tầng 2', chatHeader: 'KHUNG LỆNH CỐT LÕI', prompt: 'Vai trò: [Chuyên gia]\nĐầu vào: [Dán dữ liệu thật]\nYêu cầu: [3 phát hiện chính]\nRàng buộc: [Cấm tự bịa số]', duration: 10.0, voice: 'Đây là khung bốn dòng cốt lõi bạn có thể lưu lại dùng cho mọi công cụ AI: vai trò, đầu vào, yêu cầu và ràng buộc cấm bịa số.' },
      { layout: 'checklist', title: 'Tầng 3: Quy tắc tự kiểm lỗi', accent: 'kiểm lỗi', items: ['Bắt AI trích dẫn đúng dòng gốc', 'Kiểm tra chéo mọi con số quan trọng', 'Tự viết lại câu mở đầu và kết luận'], duration: 9.5, voice: 'Tầng ba là khóa chất lượng: luôn bắt AI trích dẫn dòng gốc, kiểm tra chéo các con số và tự gọt lại câu mở đầu.' },
      { layout: 'growth_line', title: 'Hiệu suất tích lũy theo từng tuần', accent: 'từng tuần', trendBadge: 'X3.2 HIỆU SUẤT', chartData: [{ label: 'Tuần 1', value: 30, unit: '%' }, { label: 'Tuần 2', value: 55, unit: '%' }, { label: 'Tuần 4', value: 78, unit: '%' }, { label: 'Tuần 8', value: 96, unit: '%' }], duration: 9.5, voice: 'Khi áp dụng đều qua tám tuần, hiệu suất không tăng nhảy cóc một ngày mà tích lũy ổn định lên gấp hơn ba lần.' },
      { layout: 'tree_branch', title: 'Tầng 4: Tự động hóa việc lặp', accent: 'việc lặp', rootLabel: 'TỰ ĐỘNG HÓA', branches: [{ title: 'Google Sheets', sub: 'Kho lưu ý tưởng & prompt' }, { title: 'Mẫu kịch bản', sub: 'Tái sử dụng theo series' }, { title: 'Kiểm định', sub: 'Chặn lỗi trước khi xuất' }], duration: 9.5, voice: 'Tầng bốn là tự động hóa những khâu lặp đi lặp lại bằng bảng tính lưu prompt, mẫu kịch bản theo series và bước kiểm định tự động.' },
      { layout: 'bar_chart', title: 'So sánh giờ làm việc mỗi tuần', accent: 'mỗi tuần', chartData: [{ label: 'Chưa tối ưu', value: 45, unit: 'h' }, { label: 'Dùng rời rạc', value: 38, unit: 'h' }, { label: 'Có hệ thống', value: 26, unit: 'h' }], duration: 8.5, voice: 'Kết quả rõ nhất là số giờ xử lý việc sự vụ giảm từ bốn mươi lăm giờ xuống còn hai mươi sáu giờ mỗi tuần.' },
      { layout: 'before_after', title: 'Tầng 5: Chuyển vai người dùng', accent: 'chuyển vai', beforeLabel: 'NGƯỜI GÕ THUÊ', beforeText: 'Mất sức vào việc gõ nháp và sửa lỗi vặt', afterLabel: 'NGƯỜI CHỈ HUY', afterText: 'Tập trung chọn ý tưởng, chiến lược và chốt bản cuối', duration: 9.0, voice: 'Tầng năm là thay đổi vai trò: bạn không còn là người gõ nháp mệt mỏi mà là người chỉ huy chọn hướng đi và chốt chất lượng cuối.' },
      { layout: 'checklist', title: 'Bắt đầu ngay trong hôm nay', accent: 'hôm nay', items: ['Chọn 1 việc lặp lại tốn giờ nhất', 'Tạo đúng 1 khung prompt cố định', 'Đo lại thời gian sau 7 ngày dùng'], duration: 9.0, voice: 'Để bắt đầu ngay hôm nay, hãy chọn đúng một việc tốn giờ nhất, đóng khung một câu lệnh chuẩn và đo lại sau bảy ngày.' },
      { layout: 'closing_quote', title: 'Hệ thống nhỏ, lợi thế lớn.', accent: 'lợi thế lớn.', duration: 6.5, voice: 'Một hệ thống nhỏ dùng đều mỗi ngày sẽ tạo ra lợi thế rất lớn. Theo dõi để xem phần tiếp theo: xây kho prompt cá nhân trên Sheets.' }
    ]
  }
};

/* ==========================================================================
   STATE & DOM REFS
   ========================================================================== */
const state = {
  theme: 'cyan',
  seriesTag: 'Mẹo AI #1',
  ctaLabel: 'BÌNH LUẬN NGAY:',
  nextTopic: 'Mẹo AI bạn muốn tôi làm tiếp theo',
  hookVariants: [],
  activeHookIdx: 0,
  scenes: [],
  activeSceneIdx: 0,
  sceneProgress: 0.55,
  isPlaying: false,
  isExporting: false,
  totalDuration: 30,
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
  cameraImpulse: { z: 0, x: 0, y: 0 },
  camOrbitPhase: 0,
  shockwave: { active: false, startSec: 0 },
  webglReady: false,
  webglLost: false,
  renderErrorShown: false,
  fallbackParticles: [],
  captionsOn: false,
  stampPlayed: false,
  ctaLabelPreset: null
};

let compositeCanvas = null;
let ctx = null;
let webglCanvas = null;

// Three.js lightweight 540x960 background engine (ZERO per-frame texture uploads!)
let renderer = null;
let scene3d = null;
let camera = null;
let backdropMesh = null;
let backdropCanvas = null;
let beamMeshes = [];
let floorGridMesh = null;
let ceilingGridMesh = null;
let gridTileCanvas = null;
let bgMonoliths = [];
let shockRingMesh = null;
let bgBokehPoints = null;
let fgBokehPoints = null;
let bokehTex = null;

const CAM_Z = 11.2;
const CAM_FOV = 46;

function initDomRefs() {
  compositeCanvas = document.getElementById('compositeCanvas');
  ctx = compositeCanvas ? compositeCanvas.getContext('2d') : null;
  webglCanvas = document.getElementById('webglCanvas');
}

function initFallbackParticles() {
  state.fallbackParticles = [];
  for (let i = 0; i < 42; i++) {
    state.fallbackParticles.push({
      x: Math.random() * 1080,
      y: Math.random() * 1920,
      r: 4 + Math.random() * 14,
      vy: 16 + Math.random() * 34,
      alpha: 0.06 + Math.random() * 0.14
    });
  }
}

/* ==========================================================================
   HELPERS & SMART TEXT / AUDIO SILENCE DETECTION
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
function balanceTwoLines(c, text, maxWidth) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  if (words.length < 4) return wrapLines(c, text, maxWidth);
  let best = null, bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const l1 = words.slice(0, i).join(' ');
    const l2 = words.slice(i).join(' ');
    const w1 = c.measureText(l1).width;
    const w2 = c.measureText(l2).width;
    if (w1 <= maxWidth && w2 <= maxWidth) {
      const diff = Math.abs(w1 - w2);
      if (diff < bestDiff) { bestDiff = diff; best = [l1, l2]; }
    }
  }
  return best || wrapLines(c, text, maxWidth);
}

function fitLinesToBox(c, text, maxWidth, maxLines, startSize, minSize, weight = 800, family = '"Be Vietnam Pro", sans-serif', balance = true) {
  const clean = String(text || '').trim();
  let size = startSize;
  c.font = `${weight} ${size}px ${family}`;
  let lines = wrapLines(c, clean, maxWidth);
  while (size > minSize && (lines.length > maxLines || lines.some(ln => c.measureText(ln).width > maxWidth))) {
    size -= 2;
    c.font = `${weight} ${size}px ${family}`;
    lines = wrapLines(c, clean, maxWidth);
  }
  if (balance && maxLines >= 2 && lines.length === 2 && !clean.includes('\n')) {
    lines = balanceTwoLines(c, clean, maxWidth);
  }
  return { size, lines: lines.slice(0, maxLines) };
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
function getGraphicPace() {
  const sel = document.getElementById('graphicPace');
  const v = sel ? parseFloat(sel.value) : 1.0;
  return Number.isFinite(v) && v >= 0.5 && v <= 1.6 ? v : 1.0;
}
function getExportFps() {
  const sel = document.getElementById('exportFps');
  const v = sel ? parseInt(sel.value, 10) : 24;
  return v === 30 ? 30 : 24;
}
function isLight2dMode() {
  const sel = document.getElementById('renderEngineMode');
  return !sel || sel.value !== 'webgl';
}
function isHeavyBlurDisabled() {
  const chk = document.getElementById('chkNoHeavyBlur');
  return !chk || chk.checked;
}

// Split Hook note into 2 visual beats (e.g. "Lỗi không nằm ở câu lệnh, mà ở thiếu bối cảnh")
function splitHookNote(noteText) {
  const raw = String(noteText || '').trim();
  if (!raw) return { beat2: '', beat3: '' };
  const parts = raw.split(/,\s+|\s+[—–-]\s+|\.\s+/).map(s => s.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return { beat2: parts[0], beat3: parts.slice(1).join(', ') };
  }
  return { beat2: raw, beat3: '' };
}

// Automatic real-time sub-item reveal timing scaled by Graphic Pace selector
function getSubCueProgress(sc, cueIdx, defaultStartP, currentP, sceneElapsedSec, animDur = 0.36, isGhost = false) {
  if (isGhost) return 1.0;
  if (!state.isPlaying && currentP >= 0.25) return 1.0;
  const startP = Math.min(0.86, defaultStartP * getGraphicPace());
  if (currentP < startP) return 0;
  const durP = Math.max(0.05, animDur / Math.max(1.2, sc.duration || 5.0));
  return clamp01((currentP - startP) / durP);
}

function getPromptDisplayLines(sc) {
  const mCtx = ctx || makeCanvas(1080, 1920).getContext('2d');
  const fullPrompt = (sc.prompt || sc.voice || '').trim();
  const boxW = SAFE.width - 12;
  return fitLinesToBox(mCtx, fullPrompt, boxW - 112, 5, 44, 26, 700, '"Be Vietnam Pro", sans-serif', false);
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
    el.textContent = '3D Smooth v10.3 Sẵn sàng';
  } else {
    el.className = 'pill pill-warn';
    el.textContent = '3D Perspective v10.3';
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
function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

const TRAILING_CONNECTORS = new Set([
  'là', 'của', 'và', 'nhưng', 'để', 'với', 'mà', 'thì',
  'bị', 'các', 'những', 'một', 'khi', 'nếu', 'vì', 'hoặc',
  'tại', 'sẽ', 'đã', 'đang'
]);
const PLACEHOLDER_DEFAULTS = [
  'cách cũ chưa tối ưu',
  'cách mới sắc gọn hơn',
  'bước 1: xác định mục tiêu',
  'bước 2: áp dụng mẫu',
  'bước 3: kiểm tra lại'
];

function smartClauseTrim(text, maxChars) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean || clean.length <= maxChars) return clean;
  const clauses = clean.split(/(?<=[.?!:;])\s+|,\s+/);
  if (clauses[0] && clauses[0].length <= maxChars && clauses[0].length >= 8) {
    return clauses[0].replace(/[,:;]+$/, '').trim();
  }
  const words = clean.split(/\s+/);
  let out = [], len = 0;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const nextLen = len + (out.length ? 1 : 0) + w.length;
    if (nextLen > maxChars && out.length >= 2) break;
    out.push(w); len = nextLen;
  }
  while (out.length > 2 && TRAILING_CONNECTORS.has(out[out.length - 1].toLowerCase().replace(/[.,!?:;]+$/, ''))) {
    out.pop();
  }
  return out.join(' ').replace(/[,:;]+$/, '').trim();
}

function revealWordsByProgress(text, startP, endP, currentP) {
  const str = String(text || '').trim();
  if (!str) return '';
  if (!state.isPlaying && currentP >= 0.35) return str;
  const frac = clamp01((currentP - startP) / Math.max(0.05, endP - startP));
  if (frac <= 0) return '';
  if (frac >= 0.96) return str;
  const tokens = str.match(/\S+|\s+/g) || [];
  const wordIndices = [];
  tokens.forEach((tk, idx) => { if (!/^\s+$/.test(tk)) wordIndices.push(idx); });
  if (!wordIndices.length) return str;
  const showCount = Math.max(1, Math.ceil(wordIndices.length * frac));
  const lastIdx = wordIndices[Math.min(wordIndices.length - 1, showCount - 1)];
  return tokens.slice(0, lastIdx + 1).join('').trimEnd();
}

function extractNumbersFromVietnameseText(text) {
  const s = String(text || '').toLowerCase();
  const found = [];
  const digitRe = /(-?\d+(?:[.,]\d+)?)\s*(%|x|lần|giờ|phút|giây|bước|dòng|mục|điểm|tầng)?/gi;
  let m;
  while ((m = digitRe.exec(s)) !== null) {
    const val = parseFloat(m[1].replace(',', '.'));
    if (!Number.isFinite(val)) continue;
    found.push({ value: Math.abs(val), isPct: (m[2] || '') === '%', raw: m[0].trim() });
  }
  const tensMap = { 'hai mươi': 20, 'ba mươi': 30, 'bốn mươi': 40, 'năm mươi': 50, 'sáu mươi': 60, 'bảy mươi': 70, 'tám mươi': 80, 'chín mươi': 90 };
  const unitMap = { 'mốt': 1, 'một': 1, 'hai': 2, 'ba': 3, 'bốn': 4, 'tư': 4, 'năm': 5, 'lăm': 5, 'sáu': 6, 'bảy': 7, 'tám': 8, 'chín': 9 };
  Object.keys(tensMap).forEach(tk => {
    const re = new RegExp(`\\b${tk}(?:\\s+(mốt|hai|ba|bốn|tư|lăm|sáu|bảy|tám|chín))?(\\s+phần\\s+trăm)?\\b`, 'gi');
    let tm;
    while ((tm = re.exec(s)) !== null) {
      found.push({ value: tensMap[tk] + (tm[1] ? (unitMap[tm[1].toLowerCase()] || 0) : 0), isPct: Boolean(tm[2]), raw: tm[0].trim() });
    }
  });
  const teenRe = /\bmười(?:\s+(một|hai|ba|bốn|lăm|sáu|bảy|tám|chín))?(\s+phần\s+trăm)?\b/gi;
  let tn;
  while ((tn = teenRe.exec(s)) !== null) {
    found.push({ value: 10 + (tn[1] ? (unitMap[tn[1].toLowerCase()] || 0) : 0), isPct: Boolean(tn[2]), raw: tn[0].trim() });
  }
  if (/\bmột\s+trăm\s+phần\s+trăm\b/i.test(s)) found.push({ value: 100, isPct: true, raw: 'một trăm phần trăm' });
  const smallUnitRe = /\b(một|hai|ba|bốn|năm|sáu|bảy|tám|chín)\s+(bước|điểm|dòng|mục|giờ|tiếng|phút|giây|lần|cách|lỗi|phần|tầng)\b/gi;
  let su;
  while ((su = smallUnitRe.exec(s)) !== null) {
    const val = unitMap[su[1].toLowerCase()];
    if (val) found.push({ value: val, isPct: false, raw: su[0].trim() });
  }
  const uniq = [], seen = new Set();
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
  if (/^(b|c|d|đ|g|h|k|l|m|n|p|q|r|s|t|v|x|ch|gh|gi|kh|ng|ngh|nh|ph|qu|th|tr)$/i.test(lastClean)) {
    return { level: 'error', msg: `Cụt chữ cuối "${lastRaw}"` };
  }
  if (/(đầ|đấ|tiê|chuyê|nguyê|khuyê|hiể|kiể|điể|biể|miễ|nhiề|chiề|thiế|chiế|giớ|mớ|lớ|nướ|bướ|trướ|đượ|lượ|tượ|phươ|thươ|chươ|hướ|sướ|cướ)$/i.test(lastClean)) {
    return { level: 'error', msg: `Từ cuối bị cắt dở "${lastRaw}"` };
  }
  if (words.length >= 3 && !/[.?!…]$/.test(s) && TRAILING_CONNECTORS.has(lastClean)) {
    return { level: 'warn', msg: `Gợi ý xem lại từ cuối "${lastRaw}" (nếu cố ý thì bỏ qua)` };
  }
  return null;
}

// AUTOMATIC AUDIO PAUSE DETECTION: snaps scene boundaries to real spoken pauses!
function autoSyncScenesBySilence(audioBuffer, rate) {
  if (!audioBuffer || state.scenes.length < 2) return false;
  const sr = audioBuffer.sampleRate;
  const data = audioBuffer.getChannelData(0);
  const totalSec = audioBuffer.duration;
  const effTotal = totalSec / Math.max(0.7, rate);

  // Compute RMS energy in 25ms windows
  const winSec = 0.025;
  const winSamples = Math.max(1, Math.floor(sr * winSec));
  const numWins = Math.floor(data.length / winSamples);
  if (numWins < 20) return false;

  const rms = new Float32Array(numWins);
  let maxRms = 0;
  for (let w = 0; w < numWins; w++) {
    let sum = 0;
    const base = w * winSamples;
    for (let j = 0; j < winSamples; j += 4) {
      const v = data[base + j];
      sum += v * v;
    }
    const r = Math.sqrt(sum / (winSamples / 4));
    rms[w] = r;
    if (r > maxRms) maxRms = r;
  }
  if (maxRms < 0.005) return false;

  // Find silence runs (energy < 10% of peak for at least 150ms = 6 windows)
  const thresh = maxRms * 0.10;
  const silences = [];
  let inSil = false, silStart = 0;
  for (let w = 0; w < numWins; w++) {
    if (rms[w] < thresh) {
      if (!inSil) { inSil = true; silStart = w; }
    } else if (inSil) {
      const durW = w - silStart;
      if (durW >= 6) {
        const midSec = ((silStart + w) * 0.5) * winSec;
        silences.push({ midSec, lenSec: durW * winSec });
      }
      inSil = false;
    }
  }

  // Expected proportional split points from scene voice lengths
  const totalChars = state.scenes.reduce((s, sc) => s + Math.max(8, (sc.voice || sc.title || '').length), 0);
  let accChar = 0;
  const cuts = [0];
  for (let i = 0; i < state.scenes.length - 1; i++) {
    accChar += Math.max(8, (state.scenes[i].voice || state.scenes[i].title || '').length);
    const expectedSec = (accChar / totalChars) * totalSec;
    const prevCut = cuts[cuts.length - 1];
    // Search for the best silence pause within ±2.2s of expected split
    let bestSec = expectedSec;
    let bestScore = -1;
    for (let k = 0; k < silences.length; k++) {
      const sil = silences[k];
      if (sil.midSec <= prevCut + 1.2 || sil.midSec >= totalSec - 1.2) continue;
      const dist = Math.abs(sil.midSec - expectedSec);
      if (dist <= 2.2) {
        const score = sil.lenSec * 3.0 - dist * 0.6;
        if (score > bestScore) { bestScore = score; bestSec = sil.midSec; }
      }
    }
    cuts.push(bestSec);
  }
  cuts.push(totalSec);

  for (let i = 0; i < state.scenes.length; i++) {
    const rawDur = Math.max(1.2, cuts[i + 1] - cuts[i]);
    state.scenes[i].duration = +(rawDur / Math.max(0.7, rate)).toFixed(2);
  }
  recalcTimeline();
  return silences.length > 0;
}

function estimateSpeechDuration(voiceText, extraSec = 0) {
  const words = String(voiceText || '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2.8, +(words / 3.05 + 0.75 + extraSec).toFixed(1));
}

function runPreExportAudit() {
  const errors = [];
  const warnings = [];
  const mCtx = ctx || makeCanvas(1080, 1920).getContext('2d');

  state.scenes.forEach((sc, idx) => {
    const tag = `Cảnh #${idx + 1} (${LAYOUT_LABELS[sc.layout] || sc.layout})`;
    const fields = [{ name: 'Tiêu đề', val: sc.title, maxChars: 44 }];
    if (sc.layout === 'big_stat') fields.push({ name: 'Giải thích', val: sc.note, maxChars: 68 });
    if (sc.layout === 'before_after') {
      fields.push({ name: 'Thẻ Trước', val: sc.beforeText, maxChars: 68 });
      fields.push({ name: 'Thẻ Sau', val: sc.afterText, maxChars: 68 });
    }
    if (sc.layout === 'chat_prompt') fields.push({ name: 'Prompt', val: sc.prompt, maxChars: 170 });
    if (sc.layout === 'checklist') (sc.items || []).forEach((it, k) => fields.push({ name: `Mục #${k + 1}`, val: it, maxChars: 60 }));
    if (sc.layout === 'tree_branch') (sc.branches || []).forEach((br, k) => fields.push({ name: `Nhánh #${k + 1}`, val: `${br.title} ${br.sub}`, maxChars: 68 }));

    fields.forEach(f => {
      const trunc = detectTruncatedTextIssue(f.val);
      if (trunc) {
        if (trunc.level === 'error') errors.push(`${tag} — ${f.name}: ${trunc.msg}. Hãy viết gọn lại.`);
        else warnings.push(`${tag} — ${f.name}: ${trunc.msg}.`);
      }
      if (PLACEHOLDER_DEFAULTS.includes(String(f.val || '').trim().toLowerCase())) {
        errors.push(`${tag} — ${f.name} vẫn là chữ mẫu mặc định ("${f.val}").`);
      }
      if (String(f.val || '').length > f.maxChars) {
        warnings.push(`${tag} — ${f.name} dài ${String(f.val).length} ký tự (nên ≤ ${f.maxChars} ký tự).`);
      }
    });

    if (sc.layout !== 'closing_quote' && sc.layout !== 'big_stat' && sc.title) {
      mCtx.font = '900 44px "Be Vietnam Pro", sans-serif';
      const w = wrapLines(mCtx, sc.title, SAFE.width - 20);
      if (w.length > 2) errors.push(`${tag} — Tiêu đề tràn ${w.length} dòng. Hãy rút ngắn lại.`);
    }

    // Nhịp giữ chân: cảnh quá dài dễ bị vuốt đi (riêng chat_prompt cho giữ lâu hơn để chụp màn hình)
    const dur = Number(sc.duration) || 0;
    if (idx === 0 && dur > 4.5) warnings.push(`${tag} — Hook dài ${dur.toFixed(1)}s. Nên ≤ 4s để người xem không vuốt đi.`);
    else if (idx > 0 && sc.layout === 'chat_prompt' && dur > 9.5) warnings.push(`${tag} — Khung Prompt dài ${dur.toFixed(1)}s (nên khoảng 6–9s là vừa đủ đọc và chụp).`);
    else if (idx > 0 && sc.layout !== 'chat_prompt' && dur > 6.5 && !sc.mediaType) warnings.push(`${tag} — Cảnh dài ${dur.toFixed(1)}s. Nên chia nhỏ hoặc rút lời thoại (mục tiêu 3–5s/cảnh).`);
    if (sc.layout === 'chat_duel') (sc.duel || []).forEach((d, k) => {
      if ((d.ask || '').length > 70) warnings.push(`${tag} — Câu hỏi #${k + 1} dài ${d.ask.length} ký tự (nên ≤ 70).`);
      if ((d.reply || '').length > 110) warnings.push(`${tag} — Câu trả lời #${k + 1} dài ${d.reply.length} ký tự (nên ≤ 110).`);
    });

    // Number mismatch check
    const voiceNums = extractNumbersFromVietnameseText(sc.voice || '');
    if (sc.layout === 'big_stat') {
      const statNums = extractNumbersFromVietnameseText(sc.stat || '');
      const vPcts = voiceNums.filter(n => n.isPct);
      const sPcts = statNums.filter(n => n.isPct);
      if (vPcts.length && sPcts.length && !sPcts.some(sp => vPcts.some(vp => vp.value === sp.value))) {
        errors.push(`${tag} — LỆCH SỐ LIỆU: Hình hiện "${sc.stat}" nhưng thoại nói "${vPcts.map(x => x.value + '%').join(', ')}".`);
      }
    }

    // Only check Part 2 mismatch if user chose a "PHẦN 2" CTA header
    if (sc.layout === 'closing_quote' && sc.voice && /phần\s*(?:2|tiếp)/i.test(state.ctaLabel || '')) {
      const mP2 = sc.voice.match(/phần\s*(?:2|hai|tiếp theo)\s*[:,-]?\s*(.+)/i);
      if (mP2 && mP2[1]) {
        const vp2 = mP2[1].toLowerCase().replace(/[.,!?]+$/, '').trim();
        const uiP2 = String(state.nextTopic || '').toLowerCase().trim();
        const vWords = vp2.split(/\s+/).filter(w => w.length > 2);
        const overlap = vWords.filter(w => uiP2.includes(w)).length;
        if (vWords.length >= 3 && overlap / vWords.length < 0.35) {
          warnings.push(`${tag} — Gợi ý đồng bộ CTA: Hình ghi "${state.nextTopic}" còn thoại nhắc "${mP2[1].trim()}".`);
        }
      }
    }
  });

  return { ok: errors.length === 0, errors, warnings };
}

function renderAuditResult(res) {
  const box = document.getElementById('auditResultBox');
  const forceBtn = document.getElementById('btnForceExport');
  if (!box) return;
  if (res.ok && res.warnings.length === 0) {
    box.innerHTML = `<div class="audit-ok">✅ Đạt chuẩn 100%: Không câu cụt, không lệch số liệu, nằm gọn trong khung an toàn 4 cạnh!</div>`;
    if (forceBtn) forceBtn.classList.add('hidden');
    return;
  }
  const errHtml = res.errors.map(e => `<div class="audit-err">🔴 ${escapeAttr(e)}</div>`).join('');
  const warnHtml = res.warnings.map(w => `<div class="audit-warn">🟡 ${escapeAttr(w)}</div>`).join('');
  box.innerHTML = (res.ok ? `<div class="audit-ok">✅ Không có lỗi nghiêm trọng (${res.warnings.length} gợi ý):</div>` : '') + errHtml + warnHtml;
  if (forceBtn) forceBtn.classList.toggle('hidden', res.ok);
}

/* ==========================================================================
   PURE-JS fMP4 -> STANDARD PROGRESSIVE MP4 REMUXER (Fast-Start for Shorts!)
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
function makeMp4Box(typeStr, payload) {
  const out = new Uint8Array(8 + payload.length);
  new DataView(out.buffer).setUint32(0, out.length, false);
  writeBoxType(out, 4, typeStr);
  out.set(payload, 8);
  return out;
}
function makeMp4FullBox(typeStr, version, flags, payload) {
  const out = new Uint8Array(12 + payload.length);
  new DataView(out.buffer).setUint32(0, out.length, false);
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
  for (let i = 0; i < arrays.length; i++) { out.set(arrays[i], off); off += arrays[i].length; }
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

  let mvhdRaw = null, mvhdVer = 0, mvhdTs = 1000;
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
          trexDefaults.set(dv.getUint32(sb.dataStart + 4, false), {
            defDur: dv.getUint32(sb.dataStart + 12, false),
            defSize: dv.getUint32(sb.dataStart + 16, false),
            defFlags: dv.getUint32(sb.dataStart + 20, false)
          });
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
                if (mnb.type === 'vmhd' || mnb.type === 'smhd' || mnb.type === 'nmhd' || mnb.type === 'hmhd') t.mediaHdr = bytes.slice(mnb.pos, mnb.end);
                else if (mnb.type === 'dinf') t.dinf = bytes.slice(mnb.pos, mnb.end);
                else if (mnb.type === 'stbl') {
                  walkRange(mnb.dataStart, mnb.end, stb => { if (stb.type === 'stsd') t.stsd = bytes.slice(stb.pos, stb.end); });
                }
              });
            }
          });
        }
      });
      if (t.tid !== null && t.stsd && t.mdhd && t.tkhd && t.hdlr) traks.push(t);
    }
  });

  if (!mvhdRaw || mvhdTs <= 0 || traks.length === 0) return { converted: false, reason: 'Thiếu moov/trak hợp lệ' };

  const byTid = new Map();
  traks.forEach(t => byTid.set(t.tid, t));
  const interleavedChunks = [];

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
        const hd = Boolean(fl & 0x000100), hs = Boolean(fl & 0x000200), hf = Boolean(fl & 0x000400), hc = Boolean(fl & 0x000800);
        const srcStart = trafBase + dataOff;
        let chunkBytes = 0;
        for (let s = 0; s < sc; s++) {
          const sd = hd ? dv.getUint32(cur, false) : defDur; if (hd) cur += 4;
          const ssz = hs ? dv.getUint32(cur, false) : defSize; if (hs) cur += 4;
          const sfl = hf ? dv.getUint32(cur, false) : ((s === 0 && firstFl !== null) ? firstFl : defFlags); if (hf) cur += 4;
          const scto = hc ? dv.getInt32(cur, false) : 0; if (hc) cur += 4;
          if (scto !== 0) t.hasNonZeroCto = true;
          const sampleNum1 = t.sampleSizes.length + 1;
          t.sampleDurs.push(sd); t.sampleSizes.push(ssz); t.sampleCtos.push(scto);
          if (t.handler === 'vide' && !(sfl & 0x00010000)) t.syncSamples.push(sampleNum1);
          chunkBytes += ssz;
        }
        if (srcStart < 0 || srcStart + chunkBytes > len) { abortReason = 'Offset chunk vượt biên'; return; }
        t.chunks.push(sc);
        interleavedChunks.push({ track: t, srcStart, byteLen: chunkBytes });
        prevDataEnd = srcStart + chunkBytes;
      }
    });
    if (abortReason) return { converted: false, reason: abortReason };
  }

  let maxSec = 0;
  traks.forEach(t => {
    let sum = 0; for (let i = 0; i < t.sampleDurs.length; i++) sum += t.sampleDurs[i];
    t.totalTicks = sum;
    if (t.mdhdTs > 0 && sum > 0) maxSec = Math.max(maxSec, sum / t.mdhdTs);
  });
  if (maxSec <= 0 || !interleavedChunks.length) return { converted: false, reason: 'Không tìm thấy sample' };

  const mvhdDur = Math.round(maxSec * mvhdTs);
  const mvhdDv = new DataView(mvhdRaw.buffer);
  if (mvhdVer === 0) mvhdDv.setUint32(24, Math.min(0xFFFFFFFF, mvhdDur), false);
  else writeU64(mvhdDv, 32, mvhdDur);

  traks.forEach(t => {
    const tkhdDur = Math.round((t.mdhdTs > 0 ? t.totalTicks / t.mdhdTs : 0) * mvhdTs);
    const tdv = new DataView(t.tkhd.buffer);
    if (t.tkhdVer === 0) tdv.setUint32(28, Math.min(0xFFFFFFFF, tkhdDur), false);
    else writeU64(tdv, 36, tkhdDur);
    const mdv = new DataView(t.mdhd.buffer);
    if (t.mdhdVer === 0) mdv.setUint32(24, Math.min(0xFFFFFFFF, t.totalTicks), false);
    else writeU64(mdv, 32, t.totalTicks);
  });

  let relOff = 0;
  for (let i = 0; i < interleavedChunks.length; i++) {
    interleavedChunks[i].track.chunkRelOffsets.push(relOff);
    relOff += interleavedChunks[i].byteLen;
  }
  const totalMdatPayload = relOff;

  function buildMoov(mdatStart) {
    const trakBoxes = traks.map(t => {
      const sttsRuns = [];
      for (let i = 0; i < t.sampleDurs.length; i++) {
        const d = t.sampleDurs[i];
        if (sttsRuns.length && sttsRuns[sttsRuns.length - 1][1] === d) sttsRuns[sttsRuns.length - 1][0]++;
        else sttsRuns.push([1, d]);
      }
      const sttsPl = new Uint8Array(4 + sttsRuns.length * 8);
      const sttsDv = new DataView(sttsPl.buffer);
      sttsDv.setUint32(0, sttsRuns.length, false);
      for (let i = 0; i < sttsRuns.length; i++) { sttsDv.setUint32(4 + i * 8, sttsRuns[i][0], false); sttsDv.setUint32(8 + i * 8, sttsRuns[i][1], false); }
      const stts = makeMp4FullBox('stts', 0, 0, sttsPl);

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
        for (let i = 0; i < cttsRuns.length; i++) { cttsDv.setUint32(4 + i * 8, cttsRuns[i][0], false); cttsDv.setInt32(8 + i * 8, cttsRuns[i][1], false); }
        ctts = makeMp4FullBox('ctts', 1, 0, cttsPl);
      }

      let stss = new Uint8Array(0);
      if (t.handler === 'vide' && t.syncSamples.length) {
        const stssPl = new Uint8Array(4 + t.syncSamples.length * 4);
        const stssDv = new DataView(stssPl.buffer);
        stssDv.setUint32(0, t.syncSamples.length, false);
        for (let i = 0; i < t.syncSamples.length; i++) stssDv.setUint32(4 + i * 4, t.syncSamples[i], false);
        stss = makeMp4FullBox('stss', 0, 0, stssPl);
      }

      const stscEntries = [];
      for (let i = 0; i < t.chunks.length; i++) {
        if (!stscEntries.length || stscEntries[stscEntries.length - 1][1] !== t.chunks[i]) stscEntries.push([i + 1, t.chunks[i], 1]);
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

      const stszPl = new Uint8Array(8 + t.sampleSizes.length * 4);
      const stszDv = new DataView(stszPl.buffer);
      stszDv.setUint32(0, 0, false); stszDv.setUint32(4, t.sampleSizes.length, false);
      for (let i = 0; i < t.sampleSizes.length; i++) stszDv.setUint32(8 + i * 4, t.sampleSizes[i], false);
      const stsz = makeMp4FullBox('stsz', 0, 0, stszPl);

      const stcoPl = new Uint8Array(4 + t.chunkRelOffsets.length * 4);
      const stcoDv = new DataView(stcoPl.buffer);
      stcoDv.setUint32(0, t.chunkRelOffsets.length, false);
      for (let i = 0; i < t.chunkRelOffsets.length; i++) stcoDv.setUint32(4 + i * 4, mdatStart + t.chunkRelOffsets[i], false);
      const stco = makeMp4FullBox('stco', 0, 0, stcoPl);

      const stbl = makeMp4Box('stbl', concatUint8([t.stsd, stts, ctts, stss, stsc, stsz, stco]));
      const minf = makeMp4Box('minf', concatUint8([t.mediaHdr || new Uint8Array(0), t.dinf || new Uint8Array(0), stbl]));
      const mdia = makeMp4Box('mdia', concatUint8([t.mdhd, t.hdlr, minf]));
      return makeMp4Box('trak', concatUint8([t.tkhd, mdia]));
    });
    return makeMp4Box('moov', concatUint8([mvhdRaw, ...trakBoxes]));
  }

  const ftypPl = new Uint8Array(28);
  writeBoxType(ftypPl, 0, 'mp42');
  writeBoxType(ftypPl, 8, 'isom'); writeBoxType(ftypPl, 12, 'iso2');
  writeBoxType(ftypPl, 16, 'avc1'); writeBoxType(ftypPl, 20, 'mp41'); writeBoxType(ftypPl, 24, 'mp42');
  const ftyp = makeMp4Box('ftyp', ftypPl);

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
  return { converted: true, patched: true, isStandardMp4: true, bytes: finalBytes, maxDurationSec: maxSec, moofCount: moofBoxes.length };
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
        let val = 0; for (let k = 0; k < sz; k++) val = val * 256 + bytes[i + 4 + k];
        if (val > 0) timecodeScaleNs = val;
      }
      break;
    }
  }
  const targetVal = (durationMs * 1000000) / timecodeScaleNs;
  for (let i = 0; i < limit; i++) {
    if (bytes[i] === 0x44 && bytes[i + 1] === 0x89) {
      if (bytes[i + 2] === 0x84 && i + 7 <= bytes.length) { dv.setFloat32(i + 3, targetVal, false); return { patched: true, bytes, maxDurationSec: durationMs / 1000 }; }
      if (bytes[i + 2] === 0x88 && i + 11 <= bytes.length) { dv.setFloat64(i + 3, targetVal, false); return { patched: true, bytes, maxDurationSec: durationMs / 1000 }; }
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
      const stdRes = convertFmp4ToStandardMp4(ab);
      if (stdRes.converted) return { blob: new Blob([stdRes.bytes], { type: 'video/mp4' }), info: stdRes };
    }
    const isWebm = (headBytes.length >= 4 && headBytes[0] === 0x1A && headBytes[1] === 0x45 && headBytes[2] === 0xDF && headBytes[3] === 0xA3) || String(mimeType).includes('webm');
    if (isWebm) {
      const res = fixWebmDuration(ab, Math.max(100, fallbackDurationSec * 1000));
      if (res.patched) return { blob: new Blob([res.bytes], { type: mimeType || 'video/webm' }), info: res };
    }
    return { blob, info: { patched: false, reason: 'Giữ nguyên header gốc' } };
  } catch (err) {
    return { blob, info: { patched: false, reason: err.message || String(err) } };
  }
}

/* ==========================================================================
   ULTRA-FAST 540x960 THREE.JS 3D DEPTH BACKGROUND (ZERO PER-FRAME UPLOADS!)
   ========================================================================== */
function buildBokehTexture() {
  const c = makeCanvas(96, 96);
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(48, 48, 2, 48, 48, 44);
  grad.addColorStop(0, 'rgba(255,255,255,0.95)');
  grad.addColorStop(0.32, 'rgba(215,238,255,0.42)');
  grad.addColorStop(0.7, 'rgba(120,190,255,0.1)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 96, 96);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function paintStaticBackdrop(c, th) {
  const g = c.getContext('2d');
  const W = c.width, H = c.height;
  g.fillStyle = th.bgOuter; g.fillRect(0, 0, W, H);
  const halo = g.createRadialGradient(W * 0.5, H * 0.46, 12, W * 0.5, H * 0.46, W * 0.88);
  halo.addColorStop(0, th.bgCenter); halo.addColorStop(0.52, th.bgMid); halo.addColorStop(1, th.bgOuter);
  g.fillStyle = halo; g.fillRect(0, 0, W, H);
}

function buildBeamTexture(th) {
  const c = makeCanvas(128, 256);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 128, 0);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(0.5, th.beamColor);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 128, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function paintGridTile(c, th) {
  const g = c.getContext('2d');
  const W = c.width, H = c.height;
  g.clearRect(0, 0, W, H);
  g.strokeStyle = th.gridColor; g.lineWidth = 4;
  g.beginPath(); g.moveTo(0, 2); g.lineTo(W, 2); g.moveTo(2, 0); g.lineTo(2, H); g.stroke();
  g.fillStyle = th.bright + '99'; g.beginPath(); g.arc(2, 2, 4, 0, Math.PI * 2); g.fill();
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

    // 540x960 internal resolution = 4x fewer pixels -> silky smooth 30fps on mobile!
    renderer = new THREE.WebGLRenderer({ canvas: webglCanvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'default' });
    renderer.setPixelRatio(1);
    renderer.setSize(540, 960, false);

    scene3d = new THREE.Scene();
    const th = THEMES[state.theme] || THEMES.cyan;
    scene3d.background = new THREE.Color(th.bgOuter);
    scene3d.fog = new THREE.FogExp2(th.fogHex, 0.056);

    camera = new THREE.PerspectiveCamera(CAM_FOV, 540 / 960, 0.1, 80);
    camera.position.set(0, 0, CAM_Z);
    camera.lookAt(0, 0, 0);

    scene3d.add(new THREE.AmbientLight(0xffffff, 0.75));
    const rimLight = new THREE.PointLight(th.primaryHex, 2.6, 36);
    rimLight.position.set(-5, 3, 5.5); rimLight.name = 'rimLight';
    scene3d.add(rimLight);

    bokehTex = buildBokehTexture();

    // Static pre-baked backdrop (NEVER re-uploaded per frame!)
    backdropCanvas = makeCanvas(270, 480);
    paintStaticBackdrop(backdropCanvas, th);
    backdropMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(30, 54),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(backdropCanvas), fog: false, depthWrite: false })
    );
    backdropMesh.position.set(0, 0, -19);
    scene3d.add(backdropMesh);

    // 2 drifting volumetric light beams (pure GPU transform — ZERO texture upload!)
    beamMeshes = [];
    const bTex = buildBeamTexture(th);
    for (let i = 0; i < 2; i++) {
      const bm = new THREE.Mesh(
        new THREE.PlaneGeometry(7.5, 36),
        new THREE.MeshBasicMaterial({ map: bTex, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending })
      );
      bm.position.set(i === 0 ? -2.5 : 2.5, 0, -14 - i);
      bm.rotation.z = -0.35;
      scene3d.add(bm);
      beamMeshes.push(bm);
    }

    // Dual perspective corridor grids
    gridTileCanvas = makeCanvas(128, 128);
    paintGridTile(gridTileCanvas, th);
    const floorTex = new THREE.CanvasTexture(gridTileCanvas);
    floorTex.wrapS = THREE.RepeatWrapping; floorTex.wrapT = THREE.RepeatWrapping; floorTex.repeat.set(14, 22);
    floorGridMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 34),
      new THREE.MeshBasicMaterial({ map: floorTex, transparent: true, opacity: 0.72, fog: true, depthWrite: false })
    );
    floorGridMesh.rotation.x = -Math.PI * 0.45;
    floorGridMesh.position.set(0, -3.55, -5.5);
    scene3d.add(floorGridMesh);

    const ceilTex = new THREE.CanvasTexture(gridTileCanvas);
    ceilTex.wrapS = THREE.RepeatWrapping; ceilTex.wrapT = THREE.RepeatWrapping; ceilTex.repeat.set(12, 18);
    ceilingGridMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 34),
      new THREE.MeshBasicMaterial({ map: ceilTex, transparent: true, opacity: 0.28, fog: true, depthWrite: false })
    );
    ceilingGridMesh.rotation.x = Math.PI * 0.45;
    ceilingGridMesh.position.set(0, 3.85, -6.2);
    scene3d.add(ceilingGridMesh);

    // 4 architectural glass monolith pillars (far background)
    bgMonoliths = [];
    const specs = [
      { x: -3.4, y: 0.6, z: -6.8, w: 0.85, h: 6.2, d: 0.85, ry: 0.35 },
      { x: 3.55, y: -0.4, z: -7.8, w: 0.95, h: 6.8, d: 0.95, ry: -0.4 },
      { x: -4.6, y: -1.1, z: -11.2, w: 1.2, h: 8.0, d: 1.2, ry: 0.25 },
      { x: 4.6, y: 1.2, z: -12.0, w: 1.15, h: 7.6, d: 1.15, ry: -0.28 }
    ];
    specs.forEach((sp, i) => {
      const pGrp = new THREE.Group();
      const boxGeo = new THREE.BoxGeometry(sp.w, sp.h, sp.d);
      const body = new THREE.Mesh(boxGeo, new THREE.MeshStandardMaterial({
        color: th.slabHex, roughness: 0.25, metalness: 0.65, transparent: true, opacity: 0.32
      }));
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(boxGeo),
        new THREE.LineBasicMaterial({ color: th.primaryHex, transparent: true, opacity: 0.32 })
      );
      pGrp.add(body); pGrp.add(edges);
      pGrp.position.set(sp.x, sp.y, sp.z);
      pGrp.rotation.y = sp.ry;
      pGrp.userData = { baseY: sp.y, baseRy: sp.ry, idx: i, body, edges };
      scene3d.add(pGrp);
      bgMonoliths.push(pGrp);
    });

    shockRingMesh = new THREE.Mesh(
      new THREE.TorusGeometry(2.0, 0.038, 12, 56),
      new THREE.MeshBasicMaterial({ color: th.primaryHex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending })
    );
    shockRingMesh.position.set(0, 0.05, -0.8);
    scene3d.add(shockRingMesh);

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
        map: bokehTex, color: th.primaryHex, size, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending
      }));
    };
    bgBokehPoints = makeDust(75, -13, -1.5, 0.44, 0.52);
    fgBokehPoints = makeDust(16, 2.2, 6.2, 0.78, 0.24);
    scene3d.add(bgBokehPoints);
    scene3d.add(fgBokehPoints);

    state.webglReady = true;
    state.webglLost = false;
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
    if (backdropCanvas && backdropMesh) { paintStaticBackdrop(backdropCanvas, th); backdropMesh.material.map.needsUpdate = true; }
    const newBeamTex = buildBeamTexture(th);
    beamMeshes.forEach((bm, idx) => {
      if (idx === 0 && bm.material.map) bm.material.map.dispose();
      bm.material.map = newBeamTex;
      bm.material.needsUpdate = true;
    });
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
    if (rim) rim.color.setHex(th.primaryHex);
  } catch (e) {}
}

/* ==========================================================================
   CRISP 1080x1920 NATIVE 2D MOTION GRAPHICS FOREGROUND (8 RICH LAYOUTS)
   Zero Z-fighting, zero texture upload stalls, 100% locked inside 4-side SAFE!
   ========================================================================== */
function drawGlassCard(g, x, y, w, h, r, bg, border, borderW = 3, glowColor = '') {
  const fast = isHeavyBlurDisabled();
  g.save();
  if (!fast) {
    g.shadowColor = glowColor || 'rgba(0, 4, 16, 0.62)';
    g.shadowBlur = glowColor ? 24 : 20;
    g.shadowOffsetY = glowColor ? 0 : 10;
  } else if (glowColor) {
    g.strokeStyle = glowColor + '38';
    g.lineWidth = borderW + 8;
    drawRoundRect(g, x, y, w, h, r);
    g.stroke();
  }
  g.fillStyle = bg;
  drawRoundRect(g, x, y, w, h, r);
  g.fill();
  g.shadowBlur = 0; g.shadowOffsetY = 0;
  g.strokeStyle = border;
  g.lineWidth = borderW;
  drawRoundRect(g, x, y, w, h, r);
  g.stroke();
  g.restore();
}

function drawSceneHeader(g, sc, th, p, px, py) {
  const enter = easeOutQuart(clamp01(p * 7.0));
  const dy = (1 - enter) * 16;

  // Optional Watermark ONLY if user unchecked clean export
  const chkClean = document.getElementById('chkCleanNoWatermark');
  const chName = (document.getElementById('channelName')?.value || '').trim();
  if (chkClean && !chkClean.checked && chName) {
    g.font = '700 26px "Be Vietnam Pro", sans-serif';
    g.fillStyle = 'rgba(241, 245, 249, 0.72)';
    g.textAlign = 'center';
    g.fillText(chName, SAFE.cx + px * 0.25, SAFE.top + 18);
  }

  // Series Pill cleanly inside top safe zone
  const seriesText = (state.seriesTag || '').trim().toUpperCase();
  let curY = SAFE.top + 28 + dy;
  if (seriesText) {
    g.font = '800 26px "Be Vietnam Pro", sans-serif';
    const sw = g.measureText(seriesText).width + 48;
    drawGlassCard(g, SAFE.cx - sw / 2 + px * 0.3, curY, sw, 46, 23, 'rgba(5, 12, 28, 0.88)', th.primary, 2.5);
    g.fillStyle = th.bright; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(seriesText, SAFE.cx + px * 0.3, curY + 24);
    curY += 68;
  }

  // Scene Title (skipped on big_stat & closing_quote to avoid clutter)
  if (sc.layout !== 'big_stat' && sc.layout !== 'closing_quote') {
    const titleStr = (sc.title || '').trim();
    const accent = (sc.accent || '').trim();
    if (titleStr) {
      const maxTitleW = SAFE.width - 28;
      // Try fitting cleanly on 1 line first (50px -> 40px), otherwise balanced 2 lines (48px -> 36px)
      let tSize = 50;
      g.font = `900 ${tSize}px "Be Vietnam Pro", sans-serif`;
      let lines = [titleStr];
      if (g.measureText(titleStr).width > maxTitleW) {
        let singleFit = false;
        for (let s = 48; s >= 40; s -= 2) {
          g.font = `900 ${s}px "Be Vietnam Pro", sans-serif`;
          if (g.measureText(titleStr).width <= maxTitleW) { tSize = s; lines = [titleStr]; singleFit = true; break; }
        }
        if (!singleFit) {
          const fitted = fitLinesToBox(g, titleStr, maxTitleW, 2, 48, 34, 900, '"Be Vietnam Pro", sans-serif', true);
          tSize = fitted.size;
          lines = fitted.lines;
        }
      }
      g.font = `900 ${tSize}px "Be Vietnam Pro", sans-serif`;

      g.save();
      if (!isHeavyBlurDisabled()) { g.shadowColor = 'rgba(0,0,0,0.72)'; g.shadowBlur = 12; }
      g.textBaseline = 'alphabetic';
      lines.forEach((ln, idx) => {
        const ly = curY + 54 + idx * (tSize + 14);
        if (accent && ln.toLowerCase().includes(accent.toLowerCase())) {
          const pos = ln.toLowerCase().indexOf(accent.toLowerCase());
          const b = ln.slice(0, pos), m = ln.slice(pos, pos + accent.length), a = ln.slice(pos + accent.length);
          let cx = SAFE.cx - g.measureText(ln).width / 2 + px * 0.35;
          g.textAlign = 'left';
          g.fillStyle = '#ffffff'; g.fillText(b, cx, ly); cx += g.measureText(b).width;
          g.fillStyle = th.primary; g.fillText(m, cx, ly); cx += g.measureText(m).width;
          g.fillStyle = '#ffffff'; g.fillText(a, cx, ly);
        } else {
          g.textAlign = 'center';
          g.fillStyle = '#ffffff';
          g.fillText(ln, SAFE.cx + px * 0.35, ly);
        }
      });
      g.restore();
      curY += 54 + lines.length * (tSize + 14) + 18;
    }
  }
  return curY;
}

// 0. Real Screen Recording / Image Viewport
function drawRealMediaForeground(g, sc, th, p, contentTop, px, py) {
  const enter = easeOutQuart(clamp01(p * 6.0));
  const boxW = SAFE.width - 16;
  const boxH = Math.min(720, SAFE.bottom - contentTop - 36);
  const bx = SAFE.cx - boxW / 2 + px;
  const by = contentTop + (SAFE.bottom - contentTop - boxH) / 2 + py;

  if (sc.mediaType === 'video' && sc.videoEl && sc.videoEl.readyState >= 2) {
    const vid = sc.videoEl;
    if (state.isPlaying) { if (vid.paused) vid.play().catch(() => {}); }
    else {
      if (!vid.paused) vid.pause();
      if (Number.isFinite(vid.duration) && vid.duration > 0.1) {
        const target = (p * sc.duration) % vid.duration;
        if (Math.abs(vid.currentTime - target) > 0.15) { try { vid.currentTime = target; } catch (e) {} }
      }
    }
  }

  g.save();
  g.translate(bx + boxW / 2, by + boxH / 2);
  g.scale(0.88 + enter * 0.12, 0.88 + enter * 0.12);
  g.translate(-boxW / 2, -boxH / 2);
  drawGlassCard(g, 0, 0, boxW, boxH, 28, th.cardBg, th.primary, 4);

  const pad = 12, vw = boxW - pad * 2, vh = boxH - pad * 2;
  g.save();
  drawRoundRect(g, pad, pad, vw, vh, 20); g.clip();
  const src = sc.mediaType === 'video' ? sc.videoEl : sc.imageObj;
  if (src) {
    const iw = sc.mediaType === 'video' ? (src.videoWidth || 16) : (src.naturalWidth || src.width || 16);
    const ih = sc.mediaType === 'video' ? (src.videoHeight || 9) : (src.naturalHeight || src.height || 9);
    const zoom = sc.mediaType === 'video' ? 1.02 : (1.0 + p * 0.08);
    const ir = iw / ih, br = vw / vh;
    let dw = vw * zoom, dh = vh * zoom;
    if (ir > br) dw = dh * ir; else dh = dw / ir;
    g.drawImage(src, pad + (vw - dw) / 2, pad + (vh - dh) / 2, dw, dh);
  }
  g.restore();

  drawGlassCard(g, 28, 28, 168, 42, 21, 'rgba(3,7,18,0.86)', th.primary, 2);
  g.fillStyle = th.primary; g.beginPath(); g.arc(50, 49, 6, 0, Math.PI * 2); g.fill();
  g.font = '800 20px "Be Vietnam Pro", sans-serif'; g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillText(sc.mediaType === 'video' ? 'QUAY THẬT' : 'ẢNH THẬT', 64, 50);
  g.restore();
}

// 1. BIG STAT — Viral 3-Beat Kinetic Visual Hook (Floating Chips + Dual Tech Reticle + Punch + Reveal!)
function drawBigStatForeground(g, sc, scIdx, th, p, elapsedSec, px, py, sceneElapsedSec, isGhost) {
  const isHook = scIdx === 0;
  const slam = easeOutBack(clamp01(p * 5.2));
  const cx = SAFE.cx + px;

  // BEAT 1A: Top Hook Headline Question (visible immediately so viewers read the hook in 0.5s!)
  const hookTitle = (sc.title || '').trim();
  const accent = (sc.accent || '').trim();
  if (hookTitle) {
    const tFit = fitLinesToBox(g, hookTitle, SAFE.width - 36, 2, 48, 32, 900, '"Be Vietnam Pro", sans-serif', true);
    g.save();
    g.font = `900 ${tFit.size}px "Be Vietnam Pro", sans-serif`;
    if (!isHeavyBlurDisabled()) { g.shadowColor = 'rgba(0,0,0,0.74)'; g.shadowBlur = 14; }
    g.textBaseline = 'alphabetic';
    tFit.lines.forEach((ln, i) => {
      const ly = SAFE.top + 138 + i * (tFit.size + 14) + py * 0.35;
      if (accent && ln.toLowerCase().includes(accent.toLowerCase())) {
        const pos = ln.toLowerCase().indexOf(accent.toLowerCase());
        const b = ln.slice(0, pos), m = ln.slice(pos, pos + accent.length), a = ln.slice(pos + accent.length);
        let tx = cx - g.measureText(ln).width / 2;
        g.textAlign = 'left';
        g.fillStyle = '#ffffff'; g.fillText(b, tx, ly); tx += g.measureText(b).width;
        g.fillStyle = th.primary; g.fillText(m, tx, ly); tx += g.measureText(m).width;
        g.fillStyle = '#ffffff'; g.fillText(a, tx, ly);
      } else {
        g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.fillText(ln, cx, ly);
      }
    });
    g.restore();
  }

  // BEAT 1B: Contextual Floating Mini-Cards drifting behind the hero reticle (breaks flat slide look!)
  const isProblemHook = /nhạt|sai|lỗi|chậm|bẫy|rác|mất|hết|không/i.test(`${sc.title} ${sc.note}`);
  const chips = sc.hookCards && sc.hookCards.length
    ? sc.hookCards
    : (/prompt|lệnh/i.test(`${sc.title} ${sc.voice}`)
      ? ['Prompt #12', 'Prompt #58', 'Prompt #99']
      : ['Cách cũ #1', 'Mẫu #2', 'Thử lại #3']);

  const chipSpecs = [
    { ox: -255, oy: -125, rot: -0.11, d: 0.04 },
    { ox: 245, oy: -95, rot: 0.10, d: 0.12 },
    { ox: -230, oy: 95, rot: 0.08, d: 0.18 }
  ];
  const centerY = (state.captionsOn ? 802 : 855) + py;
  chips.slice(0, 3).forEach((lbl, idx) => {
    const sp = chipSpecs[idx];
    const cp = easeOutBack(clamp01((p - sp.d) * 5.0));
    if (cp <= 0.02) return;
    const fx = cx + sp.ox * (0.75 + cp * 0.25) + Math.sin(elapsedSec * 1.4 + idx * 2) * 8;
    const fy = centerY + sp.oy + Math.cos(elapsedSec * 1.2 + idx * 1.7) * 9;
    g.save();
    g.translate(fx, fy);
    g.rotate(sp.rot + Math.sin(elapsedSec * 0.9 + idx) * 0.03);
    g.scale(0.8 + cp * 0.2, 0.8 + cp * 0.2);
    g.globalAlpha = 0.78 * cp;
    drawGlassCard(g, -96, -28, 192, 56, 16, th.cardBg, isProblemHook ? th.mutedBorder : th.cardBorder, 2);
    g.font = '700 22px "JetBrains Mono", monospace';
    g.fillStyle = '#cbd5e1'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(lbl, isProblemHook ? -10 : 0, 1);
    if (isProblemHook) {
      g.fillStyle = th.primary;
      g.font = '900 22px "Be Vietnam Pro", sans-serif';
      g.fillText('✕', 72, 1);
    }
    g.restore();
  });

  // BEAT 1C: Hero Tech Reticle (Dual Counter-Rotating Rings + Tick Marks + Giant Counting Stat)
  g.save();
  g.translate(cx, centerY);
  g.scale(0.72 + slam * 0.28, 0.72 + slam * 0.28);

  const ringR = 186;
  // Outer dashed rotating ring
  g.save();
  g.rotate(elapsedSec * 0.45);
  g.strokeStyle = th.primary + '55'; g.lineWidth = 4; g.setLineDash([16, 18]);
  g.beginPath(); g.arc(0, 0, ringR + 28, 0, Math.PI * 2); g.stroke();
  g.restore();

  // Inner radial tick marks
  g.save();
  g.rotate(-elapsedSec * 0.25);
  for (let i = 0; i < 24; i++) {
    const a = (Math.PI * 2 * i) / 24;
    const isMajor = i % 6 === 0;
    g.strokeStyle = isMajor ? th.bright : th.primary + '55';
    g.lineWidth = isMajor ? 4 : 2;
    g.beginPath();
    g.moveTo(Math.cos(a) * (ringR - 12), Math.sin(a) * (ringR - 12));
    g.lineTo(Math.cos(a) * (ringR + (isMajor ? 8 : 0)), Math.sin(a) * (ringR + (isMajor ? 8 : 0)));
    g.stroke();
  }
  g.restore();

  // Main luminous progress arc
  g.strokeStyle = 'rgba(255,255,255,0.09)'; g.lineWidth = 10;
  g.beginPath(); g.arc(0, 0, ringR, 0, Math.PI * 2); g.stroke();
  const arcSpan = easeOutQuart(clamp01(p * 3.8)) * Math.PI * 1.75;
  g.strokeStyle = th.primary; g.lineWidth = 10; g.lineCap = 'round';
  if (!isHeavyBlurDisabled()) { g.shadowColor = th.primary; g.shadowBlur = 18; }
  g.beginPath(); g.arc(0, 0, ringR, -Math.PI * 0.5, -Math.PI * 0.5 + arcSpan); g.stroke();
  g.shadowBlur = 0;

  // Giant counting number
  const rawStat = (sc.stat || '100+').trim().toUpperCase();
  const numMatch = rawStat.match(/^(-?)(\d+(?:[.,]\d+)?)(.*)$/);
  let displayStat = rawStat;
  if (numMatch && state.isPlaying && !isGhost && p < 0.16) {
    const sign = numMatch[1];
    const targetVal = parseFloat(numMatch[2].replace(',', '.'));
    const suffix = numMatch[3];
    const curVal = targetVal * easeOutCubic(clamp01(p / 0.16));
    const formatted = Number.isInteger(targetVal) ? Math.round(curVal) : curVal.toFixed(1);
    displayStat = `${sign}${formatted}${suffix}`;
  }
  let fSize = 158;
  g.font = `900 ${fSize}px "Be Vietnam Pro", sans-serif`;
  while (g.measureText(displayStat).width > ringR * 1.56 && fSize > 68) {
    fSize -= 6;
    g.font = `900 ${fSize}px "Be Vietnam Pro", sans-serif`;
  }
  const numGrad = g.createLinearGradient(0, -90, 0, 90);
  numGrad.addColorStop(0, '#ffffff');
  numGrad.addColorStop(0.55, th.bright);
  numGrad.addColorStop(1, th.primary);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (!isHeavyBlurDisabled()) { g.shadowColor = th.primary; g.shadowBlur = 22; }
  g.fillStyle = numGrad;
  g.fillText(displayStat, 0, 4);
  g.shadowBlur = 0;
  g.restore();

  // BEAT 2: Problem / Key-Fact Punch Card (pops at ~30% or exact tapped Cue #0!)
  const { beat2, beat3 } = splitHookNote(sc.note || '');
  const b2Prog = getSubCueProgress(sc, 0, 0.28, p, sceneElapsedSec, 0.34, isGhost);
  if (beat2 && b2Prog > 0.01) {
    if (!isGhost && b2Prog > 0.2 && state.isPlaying && state.lastPopStep < 1) {
      state.lastPopStep = 1; playSfx('pop');
    }
    const b2Ease = easeOutBack(b2Prog);
    const cardW = SAFE.width - 44;
    const f2 = fitLinesToBox(g, beat2, cardW - 64, 2, 38, 26, 800, '"Be Vietnam Pro", sans-serif', true);
    const cardH = f2.lines.length > 1 ? 128 : 96;
    const b2Y = centerY + ringR + 82;

    g.save();
    g.translate(cx, b2Y + cardH / 2);
    g.scale(0.84 + b2Ease * 0.16, 0.84 + b2Ease * 0.16);
    drawGlassCard(g, -cardW / 2, -cardH / 2, cardW, cardH, 22, th.cardBgTop, th.primary, 3.5);
    // Left glowing accent bar
    g.fillStyle = th.primary;
    drawRoundRect(g, -cardW / 2 + 16, -cardH / 2 + 18, 8, cardH - 36, 4); g.fill();
    g.font = `800 ${f2.size}px "Be Vietnam Pro", sans-serif`;
    g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const st2 = f2.size + 10;
    const sy2 = f2.lines.length === 1 ? 2 : -st2 * 0.48;
    f2.lines.forEach((ln, i) => g.fillText(ln, 6, sy2 + i * st2));
    g.restore();
  }

  // BEAT 3: Curiosity-Gap Reveal Pill (pops at ~62% or exact tapped Cue #1 — pulls straight into Scene 2!)
  const b3Text = beat3 || (isHook ? 'VÌ SAO? XEM NGAY ↓' : '');
  const b3Prog = getSubCueProgress(sc, 1, 0.62, p, sceneElapsedSec, 0.34, isGhost);
  if (b3Text && b3Prog > 0.01) {
    if (!isGhost && b3Prog > 0.2 && state.isPlaying && state.lastPopStep < 2) {
      state.lastPopStep = 2; playSfx('chime');
    }
    const b3Ease = easeOutBack(b3Prog);
    const pillMaxW = SAFE.width - 60;
    const f3 = fitLinesToBox(g, b3Text.toUpperCase(), pillMaxW - 56, 1, 30, 21, 900, '"Be Vietnam Pro", sans-serif', false);
    g.font = `900 ${f3.size}px "Be Vietnam Pro", sans-serif`;
    const pillW = Math.min(pillMaxW, Math.max(320, Math.ceil(g.measureText(f3.lines[0] || b3Text).width) + 64));
    const pillH = 74;
    const b3Y = Math.min(SAFE.bottom - 52, centerY + ringR + 248);

    g.save();
    g.translate(cx, b3Y);
    g.scale(0.84 + b3Ease * 0.16, 0.84 + b3Ease * 0.16);
    const pGrad = g.createLinearGradient(-pillW / 2, 0, pillW / 2, 0);
    pGrad.addColorStop(0, th.deep); pGrad.addColorStop(1, th.primary);
    drawGlassCard(g, -pillW / 2, -pillH / 2, pillW, pillH, 37, pGrad, 'rgba(255,255,255,0.65)', 3, th.primary);
    g.font = `900 ${f3.size}px "Be Vietnam Pro", sans-serif`;
    g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(f3.lines[0] || b3Text.toUpperCase(), 0, 2);
    g.restore();
  }
}

// 2. BAR CHART — Animated Vertical Bars with Gridlines, Value Pills & Labels
function drawBarChartForeground(g, sc, th, p, contentTop, px, py, sceneElapsedSec, isGhost) {
  const data = (Array.isArray(sc.chartData) && sc.chartData.length ? sc.chartData : [
    { label: 'Cách cũ', value: 100, unit: 'p' },
    { label: 'Hỏi chung', value: 55, unit: 'p' },
    { label: 'Đúng khung', value: 18, unit: 'p' }
  ]).slice(0, 4);

  const boxW = SAFE.width - 10;
  const boxH = Math.min(680, SAFE.bottom - contentTop - 44);
  const bx = SAFE.cx - boxW / 2 + px;
  const by = contentTop + (SAFE.bottom - contentTop - boxH) / 2 + py;

  drawGlassCard(g, bx, by, boxW, boxH, 28, th.cardBg, th.cardBorder, 3);

  const padX = 56, padTop = 92, padBot = 104;
  const plotX = bx + padX, plotY = by + padTop;
  const plotW = boxW - padX * 2, plotH = boxH - padTop - padBot;
  const maxVal = Math.max(...data.map(d => Math.abs(Number(d.value) || 0)), 1);

  // Subtle horizontal reference grid lines
  g.strokeStyle = 'rgba(148, 163, 184, 0.16)'; g.lineWidth = 2;
  for (let i = 0; i <= 3; i++) {
    const gy = plotY + (plotH * i) / 3;
    g.beginPath(); g.moveTo(plotX, gy); g.lineTo(plotX + plotW, gy); g.stroke();
  }
  // Baseline axis
  g.strokeStyle = th.primary + '99'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(plotX, plotY + plotH); g.lineTo(plotX + plotW, plotY + plotH); g.stroke();

  const count = data.length;
  const slotW = plotW / count;
  const barW = Math.min(138, slotW * 0.56);

  data.forEach((d, idx) => {
    const rawGrow = idx === 0
      ? (isGhost ? 1 : clamp01(p * 4.5))
      : getSubCueProgress(sc, idx - 1, 0.18 + (idx - 1) * (0.58 / Math.max(1, count - 1)), p, sceneElapsedSec, 0.45, isGhost);
    const grow = easeOutQuart(rawGrow);
    const val = Math.abs(Number(d.value) || 0);
    const targetH = Math.max(24, (val / maxVal) * (plotH - 28));
    const curH = targetH * grow;
    const x = plotX + idx * slotW + (slotW - barW) / 2;
    const y = plotY + plotH - curH;
    const isBest = idx === count - 1;

    if (!isGhost && grow > 0.15 && state.isPlaying && state.lastPopStep < idx) {
      state.lastPopStep = idx;
      playSfx(isBest ? 'chime' : 'pop');
    }

    // Bar gradient (strictly unified theme: muted slate -> deep theme -> luminous primary!)
    const bGrad = g.createLinearGradient(x, y, x, plotY + plotH);
    if (isBest) {
      bGrad.addColorStop(0, th.bright);
      bGrad.addColorStop(0.45, th.primary);
      bGrad.addColorStop(1, th.deep);
    } else if (idx === 0) {
      bGrad.addColorStop(0, '#64748b');
      bGrad.addColorStop(1, '#1e293b');
    } else {
      bGrad.addColorStop(0, th.deep);
      bGrad.addColorStop(1, '#0f294a');
    }

    if (curH > 2) {
      g.save();
      if (isBest) { if (!isHeavyBlurDisabled()) { if (!isHeavyBlurDisabled()) { if (!isHeavyBlurDisabled()) { g.shadowColor = th.primary; g.shadowBlur = 10; } } } }
      g.fillStyle = bGrad;
      drawRoundRect(g, x, y, barW, curH, 16);
      g.fill();
      g.restore();
    }

    // Value label floating above bar
    if (grow > 0.05) {
      const dispVal = `${Math.round(val * grow)}${d.unit || ''}`;
      g.font = `900 36px "JetBrains Mono", monospace`;
      g.fillStyle = isBest ? th.bright : '#f1f5f9';
      g.textAlign = 'center'; g.textBaseline = 'bottom';
      g.fillText(dispVal, x + barW / 2, y - 14);
    }

    // Category label below axis
    g.font = `700 30px "Be Vietnam Pro", sans-serif`;
    g.fillStyle = isBest ? '#ffffff' : '#cbd5e1';
    g.textAlign = 'center'; g.textBaseline = 'top';
    const lblLines = wrapLines(g, d.label || `Mục ${idx + 1}`, slotW - 10).slice(0, 2);
    lblLines.forEach((ln, li) => g.fillText(ln, x + barW / 2, plotY + plotH + 18 + li * 34));
  });
}

// 3. GROWTH LINE — Animated Glowing Curve + Area Fill + Milestone Nodes + Trend Badge
function drawGrowthLineForeground(g, sc, th, p, contentTop, px, py, sceneElapsedSec, isGhost) {
  const data = (Array.isArray(sc.chartData) && sc.chartData.length >= 2 ? sc.chartData : [
    { label: 'Bản 1', value: 35, unit: '%' },
    { label: 'Soi lỗi', value: 62, unit: '%' },
    { label: 'Gọt ý', value: 84, unit: '%' },
    { label: 'Chốt', value: 96, unit: '%' }
  ]).slice(0, 5);

  const boxW = SAFE.width - 10;
  const boxH = Math.min(680, SAFE.bottom - contentTop - 44);
  const bx = SAFE.cx - boxW / 2 + px;
  const by = contentTop + (SAFE.bottom - contentTop - boxH) / 2 + py;

  drawGlassCard(g, bx, by, boxW, boxH, 28, th.cardBg, th.cardBorder, 3);

  // Trend pill top-right
  const badgeTxt = (sc.trendBadge || 'TĂNG TRƯỞNG').toUpperCase();
  g.font = '900 26px "JetBrains Mono", monospace';
  const tw = g.measureText(badgeTxt).width + 42;
  drawGlassCard(g, bx + boxW - tw - 28, by + 26, tw, 46, 23, th.primary + '2A', th.primary, 2);
  g.fillStyle = th.bright; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(badgeTxt, bx + boxW - tw / 2 - 28, by + 50);

  const padX = 96, padTop = 112, padBot = 104;
  const plotX = bx + padX, plotY = by + padTop;
  const plotW = boxW - padX * 2, plotH = boxH - padTop - padBot;
  const vals = data.map(d => Number(d.value) || 0);
  const minV = Math.min(0, ...vals);
  const maxV = Math.max(...vals, 1) * 1.12;

  // Grid lines
  g.strokeStyle = 'rgba(148, 163, 184, 0.16)'; g.lineWidth = 2;
  for (let i = 0; i <= 3; i++) {
    const gy = plotY + (plotH * i) / 3;
    g.beginPath(); g.moveTo(plotX, gy); g.lineTo(plotX + plotW, gy); g.stroke();
  }

  const pts = data.map((d, i) => ({
    x: plotX + (plotW * i) / Math.max(1, data.length - 1),
    y: plotY + plotH - (((Number(d.value) || 0) - minV) / Math.max(1, maxV - minV)) * plotH,
    d
  }));

  // Progressive line draw (follows exact tapped cues if present, otherwise smooth pace!)
  const totalSegs = pts.length - 1;
  let segFloat = 0;
  if (isGhost) {
    segFloat = totalSegs;
  } else {
    for (let s = 0; s < totalSegs; s++) {
      const sp = getSubCueProgress(sc, s, 0.14 + s * (0.62 / Math.max(1, totalSegs)), p, sceneElapsedSec, 0.42, isGhost);
      segFloat += easeOutCubic(sp);
    }
  }
  const fullSegs = Math.floor(segFloat);
  const partial = segFloat - fullSegs;

  const activePts = [pts[0]];
  for (let i = 0; i < fullSegs && i < totalSegs; i++) activePts.push(pts[i + 1]);
  if (fullSegs < totalSegs && partial > 0.001) {
    const a = pts[fullSegs], b = pts[fullSegs + 1];
    activePts.push({ x: a.x + (b.x - a.x) * partial, y: a.y + (b.y - a.y) * partial });
  }

  if (activePts.length >= 2) {
    // Glowing area fill under curve
    const areaGrad = g.createLinearGradient(0, plotY, 0, plotY + plotH);
    areaGrad.addColorStop(0, th.primary + '55');
    areaGrad.addColorStop(1, th.primary + '00');
    g.fillStyle = areaGrad;
    g.beginPath();
    g.moveTo(activePts[0].x, plotY + plotH);
    activePts.forEach(pt => g.lineTo(pt.x, pt.y));
    g.lineTo(activePts[activePts.length - 1].x, plotY + plotH);
    g.closePath();
    g.fill();

    // Crisp luminous growth stroke
    g.save();
    g.strokeStyle = th.primary;
    g.lineWidth = 8; g.lineCap = 'round'; g.lineJoin = 'round';
    if (!isHeavyBlurDisabled()) { g.shadowColor = th.primary; g.shadowBlur = 14; }
    g.beginPath();
    g.moveTo(activePts[0].x, activePts[0].y);
    for (let i = 1; i < activePts.length; i++) g.lineTo(activePts[i].x, activePts[i].y);
    g.stroke();
    g.restore();
  }

  // Milestone nodes & labels
  pts.forEach((pt, idx) => {
    const reached = segFloat >= idx - 0.05;
    if (reached) {
      if (!isGhost && state.isPlaying && state.lastPopStep < idx) {
        state.lastPopStep = idx;
        playSfx(idx === pts.length - 1 ? 'chime' : 'pop');
      }
      g.save();
      g.fillStyle = '#030712'; g.strokeStyle = th.bright; g.lineWidth = 6;
      if (!isHeavyBlurDisabled()) { if (!isHeavyBlurDisabled()) { g.shadowColor = th.primary; g.shadowBlur = 10; } }
      g.beginPath(); g.arc(pt.x, pt.y, idx === pts.length - 1 ? 15 : 11, 0, Math.PI * 2); g.fill(); g.stroke();
      g.restore();

      g.font = `900 32px "JetBrains Mono", monospace`;
      g.fillStyle = idx === pts.length - 1 ? th.bright : '#ffffff';
      g.textAlign = 'center'; g.textBaseline = 'bottom';
      g.fillText(`${pt.d.value}${pt.d.unit || ''}`, pt.x, pt.y - 20);
    }

    const maxLblW = Math.max(120, plotW / Math.max(1, pts.length - 1) - 10);
    const lFit = fitLinesToBox(g, pt.d.label || '', maxLblW, 2, 26, 19, 700, '"Be Vietnam Pro", sans-serif', false);
    g.font = `700 ${lFit.size}px "Be Vietnam Pro", sans-serif`;
    g.fillStyle = reached ? '#ffffff' : '#64748b';
    g.textAlign = 'center'; g.textBaseline = 'top';
    lFit.lines.forEach((ln, li) => g.fillText(ln, pt.x, plotY + plotH + 20 + li * (lFit.size + 4)));
  });
}

// 4. TREE BRANCH — Animated Mindmap / Branching Tree with Smooth Bezier Connectors!
function drawTreeBranchForeground(g, sc, th, p, contentTop, px, py, sceneElapsedSec, isGhost) {
  const branches = (Array.isArray(sc.branches) && sc.branches.length ? sc.branches : [
    { title: 'Nhánh 1', sub: 'Vai trò & bối cảnh' },
    { title: 'Nhánh 2', sub: 'Dữ liệu gốc thật' },
    { title: 'Nhánh 3', sub: 'Định dạng đầu ra' }
  ]).slice(0, 4);

  const rootTxt = (sc.rootLabel || 'GỐC HỆ THỐNG').toUpperCase().trim();
  const maxRootW = SAFE.width - 40;
  const rFit = fitLinesToBox(g, rootTxt, maxRootW - 72, 1, 32, 22, 900, '"Be Vietnam Pro", sans-serif', false);
  g.font = `900 ${rFit.size}px "Be Vietnam Pro", sans-serif`;
  const rootW = Math.min(maxRootW, Math.max(380, Math.ceil(g.measureText(rFit.lines[0] || rootTxt).width) + 76));
  const rootH = 82;
  const rootX = SAFE.cx - rootW / 2 + px;
  const rootY = contentTop + 22 + py;

  // Root Node (auto-sized pill — text NEVER overflows!)
  const rootIn = easeOutBack(clamp01(p * 6.5));
  g.save();
  g.translate(rootX + rootW / 2, rootY + rootH / 2);
  g.scale(0.84 + rootIn * 0.16, 0.84 + rootIn * 0.16);
  const rGrad = g.createLinearGradient(-rootW / 2, 0, rootW / 2, 0);
  rGrad.addColorStop(0, th.deep); rGrad.addColorStop(1, th.primary);
  drawGlassCard(g, -rootW / 2, -rootH / 2, rootW, rootH, 24, rGrad, '#ffffff', 3, th.primary);
  g.font = `900 ${rFit.size}px "Be Vietnam Pro", sans-serif`;
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(rFit.lines[0] || rootTxt, 0, 2);
  g.restore();

  // Trunk stem + curved Bezier branches to child cards
  const count = branches.length;
  const trunkX = SAFE.left + 44 + px;
  const startNodeY = rootY + rootH + 54;
  const cardH = count >= 4 ? 124 : 148;
  const cardGap = count >= 4 ? 22 : 30;
  const cardX = trunkX + 58;
  const cardW = SAFE.right - cardX - 10 + px * 0.4;

  // Connect root bottom-center to trunk start
  const stemProg = easeOutCubic(clamp01((p - 0.02) * 7.5));
  if (stemProg > 0.01) {
    g.save();
    g.strokeStyle = th.primary; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath();
    const rx = rootX + rootW / 2, ry = rootY + rootH;
    const midY = ry + 26;
    g.moveTo(rx, ry);
    g.lineTo(rx, ry + (midY - ry) * Math.min(1, stemProg * 2));
    if (stemProg > 0.5) {
      const f = (stemProg - 0.5) * 2;
      g.lineTo(rx + (trunkX - rx) * f, midY);
    }
    g.stroke();
    g.restore();
  }

  const defaultSpan = 0.68 / Math.max(1, count);
  branches.forEach((br, idx) => {
    const prog = getSubCueProgress(sc, idx, 0.08 + idx * defaultSpan, p, sceneElapsedSec, 0.36, isGhost);
    const enter = easeOutBack(prog);
    const cy = startNodeY + idx * (cardH + cardGap) + cardH / 2;
    const topStemY = rootY + rootH + 26;

    if (!isGhost && prog > 0.15 && state.isPlaying && state.lastPopStep < idx) {
      state.lastPopStep = idx;
      playSfx(idx === count - 1 ? 'chime' : 'pop');
    }

    if (prog > 0.01) {
      // Smooth curved Bezier branch from trunk into child card!
      g.save();
      g.strokeStyle = th.primary; g.lineWidth = 5; g.lineCap = 'round';
      if (!isHeavyBlurDisabled()) { g.shadowColor = th.primary; g.shadowBlur = 10; }
      g.beginPath();
      g.moveTo(trunkX, topStemY);
      g.lineTo(trunkX, cy - 28);
      g.quadraticCurveTo(trunkX, cy, trunkX + 58 * Math.min(1, prog * 1.4), cy);
      g.stroke();
      // Branch junction glowing dot
      g.fillStyle = th.bright;
      g.beginPath(); g.arc(cardX, cy, 8, 0, Math.PI * 2); g.fill();
      g.restore();

      // Child Branch Card
      g.save();
      g.translate(cardX + cardW / 2, cy);
      g.scale(0.84 + enter * 0.16, 0.84 + enter * 0.16);
      drawGlassCard(g, -cardW / 2, -cardH / 2, cardW, cardH, 22, th.cardBgTop, th.primary, 3.5);

      // Step badge on left
      g.fillStyle = th.primary + '2E';
      drawRoundRect(g, -cardW / 2 + 24, -28, 56, 56, 16); g.fill();
      g.font = '900 30px "JetBrains Mono", monospace';
      g.fillStyle = th.bright; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(`${idx + 1}`, -cardW / 2 + 52, 2);

      // Branch Title (strip duplicate leading "1. ") + Subtitle — BOTH auto-fitted cleanly!
      const cleanBrTitle = String(br.title || `Nhánh ${idx + 1}`).replace(/^\d+[\.)]\s*/, '').trim();
      const textX = -cardW / 2 + 100;
      const textMaxW = cardW - 126;
      const tFit = fitLinesToBox(g, cleanBrTitle, textMaxW, 1, 34, 22, 800, '"Be Vietnam Pro", sans-serif', false);
      g.textAlign = 'left'; g.textBaseline = 'middle';
      g.font = `800 ${tFit.size}px "Be Vietnam Pro", sans-serif`;
      g.fillStyle = '#ffffff';
      if (br.sub) {
        const sFit = fitLinesToBox(g, br.sub, textMaxW, 2, 25, 19, 600, '"Be Vietnam Pro", sans-serif', false);
        const titleY = sFit.lines.length > 1 ? -28 : -20;
        g.fillText(tFit.lines[0] || cleanBrTitle, textX, titleY);
        g.font = `600 ${sFit.size}px "Be Vietnam Pro", sans-serif`;
        g.fillStyle = th.bright;
        sFit.lines.forEach((ln, li) => g.fillText(ln, textX, (sFit.lines.length > 1 ? 10 : 22) + li * (sFit.size + 5)));
      } else {
        g.fillText(tFit.lines[0] || cleanBrTitle, textX, 2);
      }
      g.restore();
    }
  });
}

// 5. BEFORE / AFTER — Unified Theme Harmony
function drawBeforeAfterForeground(g, sc, th, p, contentTop, px, py, sceneElapsedSec, isGhost) {
  const cardW = SAFE.width - 14;
  const cardH = 264;
  const cx = SAFE.cx + px;
  const topY = contentTop + 42 + py;
  const botY = topY + cardH + 68;

  const topIn = isGhost ? 1 : easeOutQuart(clamp01(p * 6.0));
  const botRaw = getSubCueProgress(sc, 0, 0.50, p, sceneElapsedSec, 0.36, isGhost);
  const botIn = botRaw > 0.001 ? easeOutBack(botRaw) : 0;

  // BEFORE card
  g.save();
  g.translate(cx, topY + cardH / 2);
  g.scale(0.88 + topIn * 0.12, 0.88 + topIn * 0.12);
  drawGlassCard(g, -cardW / 2, -cardH / 2, cardW, cardH, 26, th.mutedBg, th.mutedBorder, 3.5);
  const bLbl = (sc.beforeLabel || 'TRƯỚC').toUpperCase();
  g.font = '800 24px "Be Vietnam Pro", sans-serif';
  const bw = g.measureText(bLbl).width + 36;
  g.fillStyle = 'rgba(148,163,184,0.18)'; drawRoundRect(g, -cardW / 2 + 34, -cardH / 2 + 28, bw, 42, 12); g.fill();
  g.fillStyle = th.mutedLabel; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillText(bLbl, -cardW / 2 + 52, -cardH / 2 + 50);

  // Full BEFORE text pops in immediately with balanced auto-fit (zero slow dribbling!)
  const bFit = fitLinesToBox(g, sc.beforeText || '', cardW - 72, 2, 38, 26, 700, '"Be Vietnam Pro", sans-serif', true);
  g.font = `700 ${bFit.size}px "Be Vietnam Pro", sans-serif`; g.fillStyle = '#e2e8f0';
  const bStep = bFit.size + 14;
  const bStartY = bFit.lines.length === 1 ? 26 : (26 - bStep * 0.45);
  bFit.lines.forEach((ln, i) => g.fillText(ln, -cardW / 2 + 36, bStartY + i * bStep));
  g.restore();

  // Transition Arrow + AFTER card (pops in cleanly as a complete block!)
  if (botIn > 0.02) {
    if (!isGhost && state.isPlaying && state.lastPopStep < 1) { state.lastPopStep = 1; playSfx('chime'); }
    const ay = topY + cardH + 34;
    g.save(); g.translate(cx, ay); g.scale(Math.min(1, botIn), Math.min(1, botIn));
    g.fillStyle = th.cardBgTop; g.strokeStyle = th.primary; g.lineWidth = 4;
    g.beginPath(); g.arc(0, 0, 28, 0, Math.PI * 2); g.fill(); g.stroke();
    g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(0, -11); g.lineTo(0, 11); g.moveTo(-9, 3); g.lineTo(0, 12); g.lineTo(9, 3); g.stroke();
    g.restore();

    // AFTER card
    g.save();
    g.translate(cx, botY + cardH / 2);
    g.scale(0.86 + botIn * 0.14, 0.86 + botIn * 0.14);
    drawGlassCard(g, -cardW / 2, -cardH / 2, cardW, cardH, 26, th.cardBgTop, th.primary, 5, th.primary);
    const aLbl = (sc.afterLabel || 'SAU').toUpperCase();
    g.font = '900 24px "Be Vietnam Pro", sans-serif';
    const aw = g.measureText(aLbl).width + 40;
    g.fillStyle = th.primary; drawRoundRect(g, -cardW / 2 + 34, -cardH / 2 + 28, aw, 42, 12); g.fill();
    g.fillStyle = '#030712'; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText(aLbl, -cardW / 2 + 54, -cardH / 2 + 50);

    const aFit = fitLinesToBox(g, sc.afterText || '', cardW - 72, 2, 38, 26, 800, '"Be Vietnam Pro", sans-serif', true);
    g.font = `800 ${aFit.size}px "Be Vietnam Pro", sans-serif`; g.fillStyle = '#ffffff';
    const aStep = aFit.size + 14;
    const aStartY = aFit.lines.length === 1 ? 26 : (26 - aStep * 0.45);
    aFit.lines.forEach((ln, i) => g.fillText(ln, -cardW / 2 + 36, aStartY + i * aStep));
    g.restore();
  }
}

// 6. CHAT PROMPT — Crisp Steady AI Chat Box (Easy to Screenshot!)
function drawChatPromptForeground(g, sc, th, p, elapsedSec, contentTop, px, py, sceneElapsedSec, isGhost) {
  const enter = easeOutQuart(clamp01(p * 6.0));
  const boxW = SAFE.width - 12;
  const boxH = 590;
  const bx = SAFE.cx - boxW / 2 + px * 0.4;
  const by = contentTop + (SAFE.bottom - contentTop - boxH) / 2 + py * 0.4;

  g.save();
  g.translate(bx + boxW / 2, by + boxH / 2);
  g.scale(0.88 + enter * 0.12, 0.88 + enter * 0.12);
  g.translate(-boxW / 2, -boxH / 2);

  drawGlassCard(g, 0, 0, boxW, boxH, 28, th.cardBgTop, th.primary, 4);

  // Header
  g.fillStyle = 'rgba(255,255,255,0.04)'; drawRoundRect(g, 4, 4, boxW - 8, 76, 26); g.fill();
  g.fillStyle = th.primary; g.beginPath(); g.arc(46, 42, 10, 0, Math.PI * 2); g.fill();
  g.font = '800 26px "Be Vietnam Pro", sans-serif'; g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillText((sc.chatHeader || 'PROMPT DÙNG NGAY').toUpperCase(), 72, 43);

  // Copy pill
  g.fillStyle = th.primary + '28'; drawRoundRect(g, boxW - 144, 20, 114, 44, 14); g.fill();
  g.strokeStyle = th.primary; g.lineWidth = 2; g.stroke();
  g.font = '800 20px "JetBrains Mono", monospace'; g.fillStyle = th.bright; g.textAlign = 'center';
  g.fillText('COPY', boxW - 87, 43);

  // Inner chat message box
  g.fillStyle = 'rgba(3, 8, 20, 0.86)'; drawRoundRect(g, 28, 102, boxW - 56, 376, 22); g.fill();
  g.strokeStyle = th.cardBorder; g.lineWidth = 2; g.stroke();

  const fullPrompt = (sc.prompt || sc.voice || '').trim();
  const pFit = fitLinesToBox(g, fullPrompt, boxW - 112, 5, 44, 26, 700, '"Be Vietnam Pro", sans-serif', false);
  const allLines = pFit.lines;
  const lineStep = pFit.size + 20;
  // Reveal line-by-line synced to exact tapped cues (Line 1 visible at start, Lines 2..N on cue!)
  let visibleCount = 1;
  if (isGhost || (!state.isPlaying && p >= 0.25)) {
    visibleCount = allLines.length;
  } else {
    for (let li = 1; li < allLines.length; li++) {
      const lp = getSubCueProgress(sc, li - 1, 0.16 + (li - 1) * (0.60 / Math.max(1, allLines.length - 1)), p, sceneElapsedSec, 0.25, isGhost);
      if (lp > 0.02) visibleCount = li + 1;
    }
  }
  if (!isGhost && state.isPlaying && visibleCount > state.lastPopStep + 1) {
    state.lastPopStep = visibleCount - 1;
    playSfx('pop');
  }
  const blockH = allLines.length * lineStep;
  const startLy = 102 + Math.max(54, (376 - blockH) / 2 + pFit.size * 0.85);

  g.font = `700 ${pFit.size}px "Be Vietnam Pro", sans-serif`; g.textBaseline = 'alphabetic';
  allLines.slice(0, visibleCount).forEach((ln, i) => {
    const ly = startLy + i * lineStep;
    const parts = ln.split(/(\[[^\]]+\])/g);
    let cx = 56;
    g.textAlign = 'left';
    parts.forEach(part => {
      if (!part) return;
      g.fillStyle = (part.startsWith('[') && part.endsWith(']')) ? th.primary : '#ffffff';
      g.fillText(part, cx, ly);
      cx += g.measureText(part).width;
    });
  });

  // Bottom bar
  g.fillStyle = 'rgba(255,255,255,0.06)'; drawRoundRect(g, 28, 498, boxW - 56, 66, 20); g.fill();
  g.font = '600 24px "Be Vietnam Pro", sans-serif'; g.fillStyle = th.mutedLabel; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillText('Thay chữ trong [ngoặc] rồi gửi...', 52, 532);

  g.fillStyle = th.primary; g.beginPath(); g.arc(boxW - 68, 531, 24, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#030712'; g.beginPath(); g.moveTo(boxW - 75, 522); g.lineTo(boxW - 57, 531); g.lineTo(boxW - 75, 540); g.closePath(); g.fill();

  g.restore();
}

// 7. CHECKLIST — Zero Z-Fighting Crisp Animated Checkboxes!
function drawChecklistForeground(g, sc, th, p, contentTop, px, py, sceneElapsedSec, isGhost) {
  const items = (sc.items && sc.items.length ? sc.items : ['Bước 1', 'Bước 2', 'Bước 3']).slice(0, 4);
  const count = items.length;
  const rowW = SAFE.width - 14;
  const rowH = count >= 4 ? 142 : 168;
  const gap = count >= 4 ? 22 : 28;
  const totalH = count * rowH + (count - 1) * gap;
  const startY = contentTop + (SAFE.bottom - contentTop - totalH) / 2 + py;
  const defaultSpan = 0.68 / Math.max(1, count);

  items.forEach((rawTxt, idx) => {
    const txt = String(rawTxt).replace(/^\d+[\.)]\s*/, '');
    const itemProg = getSubCueProgress(sc, idx, 0.06 + idx * defaultSpan, p, sceneElapsedSec, 0.34, isGhost);
    if (itemProg <= 0.005) return;
    const enter = easeOutBack(itemProg);
    const tickProg = isGhost ? 1 : clamp01((itemProg - 0.35) / 0.55);

    if (!isGhost && tickProg > 0.25 && state.isPlaying && state.lastPopStep < idx) {
      state.lastPopStep = idx;
      playSfx(idx === count - 1 ? 'chime' : 'pop');
    }

    const ry = startY + idx * (rowH + gap);
    const ticked = tickProg > 0.05;

    g.save();
    g.translate(SAFE.cx + px, ry + rowH / 2);
    g.scale(0.84 + enter * 0.16, 0.84 + enter * 0.16);
    drawGlassCard(g, -rowW / 2, -rowH / 2, rowW, rowH, 24, ticked ? th.cardBgTop : th.cardBg, ticked ? th.primary : th.cardBorder, ticked ? 4.5 : 3);

    // Checkbox Circle (pure 2D vector = ZERO diagonal glitch!)
    const ccx = -rowW / 2 + 64, ccy = 0, r = 32;
    g.fillStyle = ticked ? th.primary : 'rgba(255,255,255,0.06)';
    g.beginPath(); g.arc(ccx, ccy, r, 0, Math.PI * 2); g.fill();
    g.strokeStyle = th.primary; g.lineWidth = 4; g.stroke();

    if (ticked) {
      g.strokeStyle = '#030712'; g.lineWidth = 8; g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath();
      const s1 = clamp01(tickProg * 2), s2 = clamp01((tickProg - 0.5) * 2);
      const x0 = ccx - 13, y0 = ccy + 1, x1 = ccx - 3, y1 = ccy + 12, x2 = ccx + 15, y2 = ccy - 10;
      g.moveTo(x0, y0); g.lineTo(x0 + (x1 - x0) * s1, y0 + (y1 - y0) * s1);
      if (s2 > 0) g.lineTo(x1 + (x2 - x1) * s2, y1 + (y2 - y1) * s2);
      g.stroke();
    } else {
      g.font = '800 28px "JetBrains Mono", monospace';
      g.fillStyle = th.bright; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(`${idx + 1}`, ccx, ccy + 1);
    }

    // Auto-fitted bold key-point text (never overflows card!)
    const fitted = fitLinesToBox(g, txt, rowW - 156, 2, 36, 26, 800);
    g.font = `800 ${fitted.size}px "Be Vietnam Pro", sans-serif`;
    g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.textBaseline = 'middle';
    if (fitted.lines.length === 1) g.fillText(fitted.lines[0], -rowW / 2 + 118, 2);
    else {
      const half = Math.round(fitted.size * 0.62);
      g.fillText(fitted.lines[0], -rowW / 2 + 118, -half);
      g.fillText(fitted.lines[1], -rowW / 2 + 118, half);
    }
    g.restore();
  });
}

// 8. CLOSING QUOTE — Open 3D Space, Immediate Quote Reveal + Next Part CTA!
function drawClosingQuoteForeground(g, sc, th, p, px, py, sceneElapsedSec, isGhost) {
  const cx = SAFE.cx + px;
  const fullQuote = (sc.title || 'Prompt rõ, kết quả sắc.').trim();
  const accent = (sc.accent || '').trim();

  // Full quote pops in IMMEDIATELY in one balanced block (no slow word-by-word lag!)
  g.save();
  const qIn = easeOutQuart(clamp01(p * 6.5));
  const qFit = fitLinesToBox(g, fullQuote, SAFE.width - 56, 3, 60, 36, 900, '"Be Vietnam Pro", sans-serif', true);
  g.globalAlpha = 0.25 + qIn * 0.75;
  g.translate(0, (1 - qIn) * 16);
  g.font = `900 ${qFit.size}px "Be Vietnam Pro", sans-serif`;
  if (!isHeavyBlurDisabled()) { g.shadowColor = 'rgba(0,0,0,0.72)'; g.shadowBlur = 16; }
  g.textBaseline = 'alphabetic';
  const qLines = qFit.lines;
  const lineStep = qFit.size + 18;
  const startY = 760 - (qLines.length - 1) * (lineStep * 0.42) + py;

  qLines.forEach((ln, idx) => {
    const ly = startY + idx * lineStep;
    if (accent && ln.toLowerCase().includes(accent.toLowerCase())) {
      const pos = ln.toLowerCase().indexOf(accent.toLowerCase());
      const b = ln.slice(0, pos), m = ln.slice(pos, pos + accent.length), a = ln.slice(pos + accent.length);
      let x = cx - g.measureText(ln).width / 2;
      g.textAlign = 'left';
      g.fillStyle = '#ffffff'; g.fillText(b, x, ly); x += g.measureText(b).width;
      g.fillStyle = th.primary; g.fillText(m, x, ly); x += g.measureText(m).width;
      g.fillStyle = '#ffffff'; g.fillText(a, x, ly);
    } else {
      g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.fillText(ln, cx, ly);
    }
  });
  g.restore();

  // Flexible CTA Card (Comment / Follow / Save — fully customizable, auto-fits cleanly!)
  const ctaRaw = getSubCueProgress(sc, 0, 0.56, p, sceneElapsedSec, 0.36, isGhost);
  const ctaIn = ctaRaw > 0.001 ? easeOutBack(ctaRaw) : 0;
  const ctaBody = (state.nextTopic || '').trim();
  const ctaHdr = (state.ctaLabel || '').trim().toUpperCase();
  if (ctaIn > 0.01 && (ctaBody || ctaHdr)) {
    if (!isGhost && state.isPlaying && state.lastPopStep < 1) { state.lastPopStep = 1; playSfx('chime'); }
    const boxW = SAFE.width - 40;
    const tFit = fitLinesToBox(g, ctaBody || ctaHdr, boxW - 64, 2, 36, 24, 900);
    const hasBoth = Boolean(ctaHdr && ctaBody);
    const boxH = hasBoth ? (tFit.lines.length > 1 ? 184 : 152) : 128;

    g.save();
    g.translate(cx, 1140 + py);
    g.scale(0.86 + ctaIn * 0.14, 0.86 + ctaIn * 0.14);
    const cGrad = g.createLinearGradient(-boxW / 2, 0, boxW / 2, 0);
    cGrad.addColorStop(0, th.deep); cGrad.addColorStop(1, th.primary);
    drawGlassCard(g, -boxW / 2, -boxH / 2, boxW, boxH, 28, cGrad, 'rgba(255,255,255,0.65)', 3.5, th.primary);

    g.textAlign = 'center'; g.textBaseline = 'middle';
    if (hasBoth) {
      g.font = '800 24px "Be Vietnam Pro", sans-serif';
      g.fillStyle = 'rgba(255,255,255,0.90)';
      g.fillText(ctaHdr, 0, -boxH / 2 + 40);

      g.font = `900 ${tFit.size}px "Be Vietnam Pro", sans-serif`;
      g.fillStyle = '#ffffff';
      const baseY = tFit.lines.length === 1 ? 22 : 4;
      tFit.lines.forEach((ln, i) => g.fillText(ln, 0, baseY + i * (tFit.size + 10)));
    } else {
      g.font = `900 ${tFit.size}px "Be Vietnam Pro", sans-serif`;
      g.fillStyle = '#ffffff';
      const startLineY = tFit.lines.length === 1 ? 2 : -(tFit.size * 0.55);
      tFit.lines.forEach((ln, i) => g.fillText(ln, 0, startLineY + i * (tFit.size + 10)));
    }
    g.restore();
  }
}


// 9. COMPARISON TABLE — Dynamic Multi-Column Table (Auto-sized rows/cols inside SAFE!)
function drawComparisonTableForeground(g, sc, th, p, contentTop, px, py, sceneElapsedSec, isGhost) {
  const headers = (Array.isArray(sc.tableHeaders) && sc.tableHeaders.length >= 2)
    ? sc.tableHeaders.slice(0, 4)
    : ['Tiêu chí', 'Cách cũ', 'Cách mới'];
  const rows = (Array.isArray(sc.tableRows) && sc.tableRows.length >= 1)
    ? sc.tableRows.slice(0, 6)
    : [
        ['Đầu vào', '1 câu ngắn', 'Đủ bối cảnh'],
        ['Chất lượng', 'Hay văn mẫu', 'Sát thực tế'],
        ['Thời gian', '~20 phút', 'Dưới 5 phút']
      ];

  const colCount = headers.length;
  const rowCount = rows.length;
  const boxW = SAFE.width - 10;
  const headerH = 74;
  const availH = Math.min(720, SAFE.bottom - contentTop - 48);
  const rowH = Math.min(118, Math.max(76, Math.floor((availH - headerH - 24) / Math.max(1, rowCount))));
  const boxH = headerH + rowCount * rowH + 16;
  const bx = SAFE.cx - boxW / 2 + px * 0.4;
  const by = contentTop + (SAFE.bottom - contentTop - boxH) / 2 + py * 0.4;

  const enter = isGhost ? 1 : easeOutQuart(clamp01(p * 6.0));
  g.save();
  g.translate(bx + boxW / 2, by + boxH / 2);
  g.scale(0.92 + enter * 0.08, 0.92 + enter * 0.08);
  g.translate(-boxW / 2, -boxH / 2);

  drawGlassCard(g, 0, 0, boxW, boxH, 24, th.cardBg, th.cardBorder, 3);

  const colWidths = [];
  if (colCount === 2) { colWidths.push(boxW * 0.44, boxW * 0.56); }
  else if (colCount === 3) { colWidths.push(boxW * 0.28, boxW * 0.34, boxW * 0.38); }
  else { const w = boxW / colCount; for (let i = 0; i < colCount; i++) colWidths.push(w); }

  const colX = [0];
  for (let i = 1; i < colCount; i++) colX.push(colX[i - 1] + colWidths[i - 1]);

  g.fillStyle = th.deep + 'DD';
  drawRoundRect(g, 4, 4, boxW - 8, headerH, 20);
  g.fill();
  g.fillStyle = th.primary + '55';
  drawRoundRect(g, colX[colCount - 1] + 2, 4, colWidths[colCount - 1] - 6, headerH, 16);
  g.fill();

  headers.forEach((h, ci) => {
    const hFit = fitLinesToBox(g, String(h || '').toUpperCase(), colWidths[ci] - 18, 2, 23, 17, 900, '"Be Vietnam Pro", sans-serif', false);
    g.font = `900 ${hFit.size}px "Be Vietnam Pro", sans-serif`;
    g.fillStyle = ci === colCount - 1 ? th.bright : '#f8fafc';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const step = hFit.size + 4;
    const sy = headerH / 2 + 2 - (hFit.lines.length - 1) * (step * 0.5);
    hFit.lines.forEach((ln, li) => g.fillText(ln, colX[ci] + colWidths[ci] / 2, sy + li * step));
  });

  const defaultSpan = 0.64 / Math.max(1, rowCount);
  rows.forEach((row, ri) => {
    const rProg = getSubCueProgress(sc, ri, 0.08 + ri * defaultSpan, p, sceneElapsedSec, 0.30, isGhost);
    if (rProg <= 0.01) return;
    if (!isGhost && rProg > 0.25 && state.isPlaying && state.lastPopStep < ri) {
      state.lastPopStep = ri; playSfx('pop');
    }

    const ry = headerH + 8 + ri * rowH;
    g.save();
    g.globalAlpha = rProg;
    if (ri % 2 === 1) {
      g.fillStyle = 'rgba(255,255,255,0.035)';
      g.fillRect(6, ry, boxW - 12, rowH);
    }
    g.fillStyle = th.primary + '14';
    g.fillRect(colX[colCount - 1], ry, colWidths[colCount - 1] - 4, rowH);

    g.strokeStyle = 'rgba(148, 163, 184, 0.16)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(14, ry + rowH); g.lineTo(boxW - 14, ry + rowH); g.stroke();

    for (let ci = 0; ci < colCount; ci++) {
      const cellTxt = String(Array.isArray(row) ? (row[ci] || '') : '').trim();
      const isLast = ci === colCount - 1;
      const isFirst = ci === 0;
      const cFit = fitLinesToBox(g, cellTxt, colWidths[ci] - 20, 2, isFirst ? 24 : 25, 18, isLast ? 800 : 700, '"Be Vietnam Pro", sans-serif', false);
      g.font = `${isLast ? 800 : 700} ${cFit.size}px "Be Vietnam Pro", sans-serif`;
      g.fillStyle = isLast ? th.bright : (isFirst ? '#e2e8f0' : '#cbd5e1');
      g.textAlign = 'center'; g.textBaseline = 'middle';
      const step = cFit.size + 5;
      const sy = ry + rowH / 2 - (cFit.lines.length - 1) * (step * 0.5);
      cFit.lines.forEach((ln, li) => g.fillText(ln, colX[ci] + colWidths[ci] / 2, sy + li * step));
    }
    g.restore();
  });

  g.strokeStyle = 'rgba(148, 163, 184, 0.14)'; g.lineWidth = 1.5;
  for (let i = 1; i < colCount; i++) {
    g.beginPath(); g.moveTo(colX[i], 10); g.lineTo(colX[i], boxH - 10); g.stroke();
  }
  g.restore();
}

// 10. MULTI-PANEL — 2 or 3 Stacked Mini-Tables / Cards (Auto-splits height!)
function drawMultiPanelForeground(g, sc, th, p, contentTop, px, py, sceneElapsedSec, isGhost) {
  const panels = (Array.isArray(sc.panels) && sc.panels.length >= 1)
    ? sc.panels.slice(0, 3)
    : [
        { title: 'Bảng 1: Đầu vào', items: ['Tài liệu gốc', 'Số liệu thật'] },
        { title: 'Bảng 2: Ràng buộc', items: ['Cấm văn mẫu', 'Cấm bịa số'] }
      ];

  const count = panels.length;
  const cardW = SAFE.width - 12;
  const gap = count === 3 ? 20 : 28;
  const availH = Math.min(820, SAFE.bottom - contentTop - 40);
  const panelH = Math.floor((availH - gap * (count - 1)) / count);
  const startY = contentTop + (SAFE.bottom - contentTop - (panelH * count + gap * (count - 1))) / 2 + py * 0.4;
  const defaultSpan = 0.62 / Math.max(1, count);

  panels.forEach((pn, idx) => {
    const pProg = getSubCueProgress(sc, idx, 0.05 + idx * defaultSpan, p, sceneElapsedSec, 0.34, isGhost);
    if (pProg <= 0.01) return;
    if (!isGhost && pProg > 0.25 && state.isPlaying && state.lastPopStep < idx) {
      state.lastPopStep = idx;
      playSfx(idx === count - 1 ? 'chime' : 'pop');
    }

    const enter = easeOutBack(pProg);
    const pyPos = startY + idx * (panelH + gap);
    g.save();
    g.translate(SAFE.cx + px * 0.4, pyPos + panelH / 2);
    g.scale(0.9 + enter * 0.1, 0.9 + enter * 0.1);
    drawGlassCard(g, -cardW / 2, -panelH / 2, cardW, panelH, 22, idx === count - 1 ? th.cardBgTop : th.cardBg, idx === count - 1 ? th.primary : th.cardBorder, idx === count - 1 ? 3.5 : 2.5);

    const hdrH = Math.min(58, Math.max(46, Math.floor(panelH * 0.28)));
    g.fillStyle = th.primary + '22';
    drawRoundRect(g, -cardW / 2 + 4, -panelH / 2 + 4, cardW - 8, hdrH, 18);
    g.fill();

    const pTitle = String(pn.title || `Bảng ${idx + 1}`).trim();
    const tFit = fitLinesToBox(g, pTitle, cardW - 60, 1, 28, 21, 900, '"Be Vietnam Pro", sans-serif', false);
    g.font = `900 ${tFit.size}px "Be Vietnam Pro", sans-serif`;
    g.fillStyle = th.bright; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText(tFit.lines[0] || pTitle, -cardW / 2 + 26, -panelH / 2 + 4 + hdrH / 2);

    const items = (Array.isArray(pn.items) ? pn.items : []).slice(0, 4);
    const bodyTop = -panelH / 2 + hdrH + 14;
    const bodyH = panelH - hdrH - 22;
    const rowStep = bodyH / Math.max(1, items.length);

    items.forEach((it, k) => {
      const iy = bodyTop + rowStep * (k + 0.5);
      g.fillStyle = th.primary;
      g.beginPath(); g.arc(-cardW / 2 + 34, iy, 6, 0, Math.PI * 2); g.fill();
      const iFit = fitLinesToBox(g, String(it || ''), cardW - 84, 1, 27, 20, 700, '"Be Vietnam Pro", sans-serif', false);
      g.font = `700 ${iFit.size}px "Be Vietnam Pro", sans-serif`;
      g.fillStyle = '#f1f5f9'; g.textAlign = 'left'; g.textBaseline = 'middle';
      g.fillText(iFit.lines[0] || String(it), -cardW / 2 + 54, iy + 1);
    });
    g.restore();
  });
}

// 11. TIMELINE — Vertical Connected Milestone Flow
function drawTimelineForeground(g, sc, th, p, contentTop, px, py, sceneElapsedSec, isGhost) {
  const steps = (Array.isArray(sc.timelineSteps) && sc.timelineSteps.length >= 2)
    ? sc.timelineSteps.slice(0, 5)
    : [
        { tag: 'B1', title: 'Chuẩn bị dữ liệu', desc: 'Gom tài liệu gốc sạch' },
        { tag: 'B2', title: 'Áp dụng khung', desc: 'Nạp bối cảnh trước khi hỏi' },
        { tag: 'B3', title: 'Kiểm lỗi & chốt', desc: 'Gọt gọn giữ giọng thật' }
      ];

  const count = steps.length;
  const lineX = SAFE.left + 58 + px * 0.4;
  const cardX = lineX + 64;
  const cardW = SAFE.right - cardX - 10 + px * 0.4;
  const availH = Math.min(820, SAFE.bottom - contentTop - 44);
  const gap = count >= 4 ? 22 : 30;
  const cardH = Math.min(150, Math.floor((availH - gap * (count - 1)) / count));
  const totalH = count * cardH + (count - 1) * gap;
  const startY = contentTop + (SAFE.bottom - contentTop - totalH) / 2 + py * 0.4;

  const lineProg = isGhost ? 1 : easeOutCubic(clamp01(p * 1.45));
  g.save();
  g.strokeStyle = 'rgba(148, 163, 184, 0.22)'; g.lineWidth = 6;
  g.beginPath(); g.moveTo(lineX, startY + cardH / 2); g.lineTo(lineX, startY + totalH - cardH / 2); g.stroke();
  g.strokeStyle = th.primary; g.lineWidth = 6;
  g.beginPath(); g.moveTo(lineX, startY + cardH / 2); g.lineTo(lineX, startY + cardH / 2 + (totalH - cardH) * lineProg); g.stroke();
  g.restore();

  const defaultSpan = 0.68 / Math.max(1, count);
  steps.forEach((st, idx) => {
    const sProg = getSubCueProgress(sc, idx, 0.05 + idx * defaultSpan, p, sceneElapsedSec, 0.34, isGhost);
    if (sProg <= 0.01) return;
    if (!isGhost && sProg > 0.25 && state.isPlaying && state.lastPopStep < idx) {
      state.lastPopStep = idx;
      playSfx(idx === count - 1 ? 'chime' : 'pop');
    }

    const enter = easeOutBack(sProg);
    const cy = startY + idx * (cardH + gap) + cardH / 2;

    g.save();
    g.translate(lineX, cy);
    g.scale(0.8 + enter * 0.2, 0.8 + enter * 0.2);
    g.fillStyle = idx === count - 1 ? th.primary : th.cardBgTop;
    g.strokeStyle = th.bright; g.lineWidth = 4;
    g.beginPath(); g.arc(0, 0, 34, 0, Math.PI * 2); g.fill(); g.stroke();
    g.font = '900 23px "JetBrains Mono", monospace';
    g.fillStyle = idx === count - 1 ? '#030712' : '#ffffff';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText((st.tag || `B${idx + 1}`).toUpperCase().slice(0, 4), 0, 1);
    g.restore();

    g.strokeStyle = th.primary + 'AA'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(lineX + 34, cy); g.lineTo(cardX, cy); g.stroke();

    g.save();
    g.translate(cardX + cardW / 2, cy);
    g.scale(0.88 + enter * 0.12, 0.88 + enter * 0.12);
    drawGlassCard(g, -cardW / 2, -cardH / 2, cardW, cardH, 20, th.cardBgTop, idx === count - 1 ? th.primary : th.cardBorder, idx === count - 1 ? 3.5 : 2.5);

    const tFit = fitLinesToBox(g, st.title || `Bước ${idx + 1}`, cardW - 48, 1, 32, 22, 800, '"Be Vietnam Pro", sans-serif', false);
    g.textAlign = 'left'; g.textBaseline = 'middle';
    g.font = `800 ${tFit.size}px "Be Vietnam Pro", sans-serif`;
    g.fillStyle = '#ffffff';
    if (st.desc) {
      const dFit = fitLinesToBox(g, st.desc, cardW - 48, 2, 24, 18, 600, '"Be Vietnam Pro", sans-serif', false);
      g.fillText(tFit.lines[0] || st.title, -cardW / 2 + 24, dFit.lines.length > 1 ? -24 : -17);
      g.font = `600 ${dFit.size}px "Be Vietnam Pro", sans-serif`;
      g.fillStyle = th.bright;
      dFit.lines.forEach((ln, li) => g.fillText(ln, -cardW / 2 + 24, (dFit.lines.length > 1 ? 10 : 20) + li * (dFit.size + 4)));
    } else {
      g.fillText(tFit.lines[0] || st.title, -cardW / 2 + 24, 2);
    }
    g.restore();
  });
}

// 11. CHAT DUEL — "Hỏi thường" vs "Hỏi phản biện": bằng chứng trực quan kiểu quay màn hình chat
function drawChatDuelForeground(g, sc, th, p, contentTop, px, py, sceneElapsedSec, isGhost) {
  const duel = (sc.duel && sc.duel.length === 2) ? sc.duel : normalizeDuel(null);
  const cardW = SAFE.width - 14;
  const topPad = 14;
  const avail = SAFE.bottom - 18 - (contentTop + topPad);
  const gap = 26;
  const cardH = Math.max(340, Math.min(392, Math.floor((avail - gap) / 2)));
  const cx = SAFE.cx + px * 0.5;
  const y0 = contentTop + topPad + py * 0.4;
  const pace = getGraphicPace();
  const pp = isGhost ? 1 : p;

  duel.forEach((d, i) => {
    let enter;
    if (i === 0) enter = isGhost ? 1 : easeOutQuart(clamp01(p * 6.0));
    else {
      const raw = getSubCueProgress(sc, 0, 0.42, p, sceneElapsedSec, 0.36, isGhost);
      enter = raw > 0.001 ? easeOutBack(raw) : 0;
    }
    if (enter <= 0.02) return;
    if (i === 1 && !isGhost && state.isPlaying && state.lastPopStep < 1) { state.lastPopStep = 1; playSfx('chime'); }

    const typeStart = (i === 0 ? 0.12 : 0.52) * pace;
    const typeEnd = Math.min(0.95, (i === 0 ? 0.36 : 0.84) * pace);
    const replyShown = revealWordsByProgress(d.reply, typeStart, typeEnd, pp);
    const good = d.good;
    const cy = y0 + i * (cardH + gap) + cardH / 2;

    g.save();
    g.translate(cx, cy);
    const sc2 = 0.9 + Math.min(1.08, enter) * 0.1;
    g.scale(sc2, sc2);
    g.globalAlpha *= clamp01(enter * 2.2);
    const x0 = -cardW / 2, yT = -cardH / 2;
    drawGlassCard(g, x0, yT, cardW, cardH, 26,
      good ? th.cardBgTop : th.mutedBg,
      good ? th.primary : 'rgba(239,68,68,0.78)', good ? 5 : 3.5, good ? th.primary : '');

    // header: label + verdict badge
    g.textBaseline = 'middle'; g.textAlign = 'left';
    g.font = '800 26px "Be Vietnam Pro", sans-serif';
    g.fillStyle = good ? th.bright : th.mutedLabel;
    g.fillText(d.label.toUpperCase(), x0 + 34, yT + 40);
    g.font = '900 24px "Be Vietnam Pro", sans-serif';
    const bw = g.measureText(d.tag).width + 40;
    g.fillStyle = good ? th.primary : 'rgba(239,68,68,0.9)';
    drawRoundRect(g, x0 + cardW - bw - 28, yT + 16, bw, 46, 14); g.fill();
    g.fillStyle = good ? '#030712' : '#ffffff'; g.textAlign = 'center';
    g.fillText(d.tag, x0 + cardW - bw / 2 - 28, yT + 40);

    // user bubble (right aligned)
    const askMaxW = cardW * 0.74;
    const askFit = fitLinesToBox(g, d.ask, askMaxW - 44, 2, 32, 24, 700, '"Be Vietnam Pro", sans-serif', true);
    g.font = `700 ${askFit.size}px "Be Vietnam Pro", sans-serif`;
    const askTextW = Math.max(...askFit.lines.map(l => g.measureText(l).width));
    const askBW = Math.min(askMaxW, askTextW + 44);
    const askStep = askFit.size + 8;
    const askBH = askFit.lines.length * askStep + 26;
    const askX = x0 + cardW - 28 - askBW, askY = yT + 82;
    g.fillStyle = th.deep; drawRoundRect(g, askX, askY, askBW, askBH, 22); g.fill();
    g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    askFit.lines.forEach((ln, k) => g.fillText(ln, askX + 22, askY + 13 + askFit.size * 0.95 + k * askStep));

    // AI bubble (left aligned, typed)
    const aiY = askY + askBH + 14;
    const aiH = Math.max(90, yT + cardH - 22 - aiY);
    const aiW = cardW - 56;
    g.fillStyle = 'rgba(3, 8, 20, 0.88)'; drawRoundRect(g, x0 + 28, aiY, aiW, aiH, 22); g.fill();
    g.strokeStyle = good ? th.primary : th.mutedBorder; g.lineWidth = 2; g.stroke();
    const rFit = fitLinesToBox(g, d.reply, aiW - 48, 3, 36, 24, 700, '"Be Vietnam Pro", sans-serif', false);
    g.font = `700 ${rFit.size}px "Be Vietnam Pro", sans-serif`;
    const rStep = rFit.size + 10;
    const rBlock = rFit.lines.length * rStep;
    let ry = aiY + Math.max(8, (aiH - rBlock) / 2) + rFit.size * 0.88;
    g.fillStyle = good ? '#ffffff' : '#e2e8f0';
    let consumed = 0;
    rFit.lines.forEach(ln => {
      const remain = replyShown.length - consumed;
      if (remain > 0) g.fillText(ln.slice(0, remain), x0 + 52, ry);
      consumed += ln.length + 1;
      ry += rStep;
    });
    g.restore();
  });
}

// STAMP — dấu đỏ "đóng" lên cảnh (hook pattern-interrupt)
function drawSceneStamp(g, sc, th, p, scElapsed, isGhost) {
  const txt = String(sc.stamp || '').trim().toUpperCase();
  if (!txt) return;
  let t;
  if (isGhost) t = 1;
  else if (!state.isPlaying) t = p >= 0.25 ? 1 : 0;
  else t = clamp01((scElapsed - 0.55) / 0.2);
  if (t <= 0.01) return;
  if (!isGhost && state.isPlaying && !state.stampPlayed) { state.stampPlayed = true; playSfx(state.activeSceneIdx === 0 ? 'pop' : 'sub_hit'); }
  const slam = 1 + (1 - easeOutCubic(t)) * 0.9;
  let size = 72;
  g.save();
  g.font = `900 ${size}px "Be Vietnam Pro", sans-serif`;
  while (size > 40 && g.measureText(txt).width > SAFE.width - 150) { size -= 4; g.font = `900 ${size}px "Be Vietnam Pro", sans-serif`; }
  const w = g.measureText(txt).width + 76, h = size + 48;
  g.translate(SAFE.cx - 12, Number(sc.stampY) || 985);
  g.rotate(-0.13);
  g.scale(slam, slam);
  g.globalAlpha *= clamp01(t * 2.6);
  g.fillStyle = 'rgba(60, 8, 8, 0.86)';
  drawRoundRect(g, -w / 2, -h / 2, w, h, 16); g.fill();
  g.strokeStyle = '#ef4444'; g.lineWidth = 9; g.stroke();
  g.strokeStyle = 'rgba(254,202,202,0.55)'; g.lineWidth = 2;
  drawRoundRect(g, -w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 10); g.stroke();
  g.fillStyle = '#fecaca'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(txt, 0, 4);
  g.restore();
}

// CAPTION TRACK — phụ đề nhảy từng từ theo lời thoại của cảnh
function drawCaptionTrack(g, sc, th) {
  if (!state.captionsOn || !sc) return;
  const text = String(sc.voice || '').replace(/\s+/g, ' ').trim();
  if (!text) return;
  const words = text.split(' ');
  const phrases = [];
  let cur = [];
  words.forEach((w, i) => {
    cur.push(i);
    const endClause = /[.!?,;:]$/.test(w);
    if ((endClause && cur.length >= 2) || cur.length >= 5) { phrases.push(cur); cur = []; }
  });
  if (cur.length) {
    if (phrases.length && cur.length < 2) phrases[phrases.length - 1].push(...cur);
    else phrases.push(cur);
  }
  const weights = words.map(w => Math.max(2, w.length) + (/[.!?]$/.test(w) ? 3 : (/[,;:]$/.test(w) ? 1.5 : 0)));
  const total = weights.reduce((a, b) => a + b, 0);
  const f = clamp01(state.sceneProgress / 0.93);
  let acc = 0, active = words.length - 1;
  for (let i = 0; i < words.length; i++) {
    acc += weights[i];
    if (f * total <= acc) { active = i; break; }
  }
  const phrase = phrases.find(ph => ph.includes(active)) || phrases[phrases.length - 1];
  const maxW = SAFE.width - 36;

  g.save();
  g.textBaseline = 'alphabetic';
  let size = 50;
  const measureLine = (idxs, sz) => {
    g.font = `900 ${sz}px "Be Vietnam Pro", sans-serif`;
    return idxs.reduce((sum, wi, k) => sum + g.measureText(words[wi]).width + (k ? g.measureText(' ').width : 0), 0);
  };
  let lines = [phrase];
  while (size > 34 && measureLine(phrase, size) > maxW) size -= 2;
  if (measureLine(phrase, size) > maxW) {
    const half = Math.ceil(phrase.length / 2);
    lines = [phrase.slice(0, half), phrase.slice(half)];
    size = 38;
    while (size > 30 && lines.some(l => measureLine(l, size) > maxW)) size -= 2;
  }
  const lineH = size + 10;
  const blockH = lines.length * lineH;
  const baseY = SAFE.rawBottom - 36 - (lines.length - 1) * lineH;
  const widest = Math.max(...lines.map(l => measureLine(l, size)));
  g.fillStyle = 'rgba(3, 7, 18, 0.66)';
  drawRoundRect(g, SAFE.cx - widest / 2 - 26, baseY - size - 10, widest + 52, blockH + 22, 22);
  g.fill();
  g.font = `900 ${size}px "Be Vietnam Pro", sans-serif`;
  g.lineJoin = 'round'; g.lineWidth = 8; g.strokeStyle = 'rgba(0,0,0,0.85)';
  g.textAlign = 'left';
  lines.forEach((idxs, li) => {
    let x = SAFE.cx - measureLine(idxs, size) / 2;
    const y = baseY + li * lineH;
    const spW = g.measureText(' ').width;
    idxs.forEach(wi => {
      const wd = words[wi];
      g.strokeText(wd, x, y);
      g.fillStyle = wi === active ? th.primary : '#ffffff';
      g.fillText(wd, x, y);
      x += g.measureText(wd).width + spW;
    });
  });
  g.restore();
}

function drawSafeZoneGuide(g) {
  const chkSafe = document.getElementById('chkSafeZone');
  if (!chkSafe || !chkSafe.checked || state.isExporting) return;
  g.save();
  g.fillStyle = 'rgba(239, 68, 68, 0.18)';
  g.fillRect(0, 0, 1080, SAFE.top);
  g.fillRect(0, SAFE.rawBottom, 1080, 1920 - SAFE.rawBottom);
  g.fillStyle = 'rgba(245, 158, 11, 0.16)';
  g.fillRect(0, SAFE.top, SAFE.left, SAFE.rawBottom - SAFE.top);
  g.fillRect(SAFE.right, SAFE.top, 1080 - SAFE.right, SAFE.rawBottom - SAFE.top);

  g.strokeStyle = '#34d399'; g.lineWidth = 4; g.setLineDash([16, 10]);
  g.strokeRect(SAFE.left, SAFE.top, SAFE.width, SAFE.rawBottom - SAFE.top);
  g.setLineDash([]);

  g.font = '800 26px "JetBrains Mono", monospace';
  g.fillStyle = '#fca5a5'; g.textAlign = 'center';
  g.fillText('TRỐNG 18% TRÊN', 540, 180);
  g.fillText('TRỐNG 20% DƯỚI (CAPTION / NÚT)', 540, 1730);
  g.restore();
}


function hashStringSeed(str) {
  let h = 2166136261 >>> 0;
  const s = String(str || 'TRAMAI_01');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function createSeededRng(seedStr) {
  let a = hashStringSeed(seedStr) || 123456789;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function getEpisodeVisualProfile() {
  const rng = createSeededRng(state.seriesTag || 'TRAMAI_01');
  const beamPhase = rng() * Math.PI * 2;
  const beamDrift = 140 + rng() * 140;
  const gridSpeedMult = 0.82 + rng() * 0.45;
  const horizonOffsetY = (rng() - 0.5) * 90;
  const pillarShiftX = (rng() - 0.5) * 44;
  return { beamPhase, beamDrift, gridSpeedMult, horizonOffsetY, pillarShiftX };
}

let fallbackGridScroll = 0;
function draw2DFallbackBg(g, th, dt, elapsedSec = 0, camX = 0, camY = 0, gridSpd = 0.5) {
  const W = 1080, H = 1920;
  const ep = getEpisodeVisualProfile();
  const breath = Math.sin(elapsedSec * 1.35 + ep.beamPhase);
  const vx = W * 0.5 - camX * 75;
  const vy = H * 0.48 + camY * 58 + ep.horizonOffsetY * 0.45 + breath * 14;

  // 1. Deep radial atmosphere with gentle breathing center glow
  const rInner = 34 + breath * 12;
  const rOuter = 1170 + breath * 45;
  const grad = g.createRadialGradient(vx, vy, rInner, W * 0.5, H * 0.5, rOuter);
  grad.addColorStop(0, th.bgCenter);
  grad.addColorStop(0.52, th.bgMid);
  grad.addColorStop(1, th.bgOuter);
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);

  // Subtle breathing ambient ring around center focal zone
  g.save();
  g.strokeStyle = th.primary;
  g.globalAlpha = 0.08 + (breath + 1) * 0.045;
  g.lineWidth = 3;
  g.beginPath();
  g.arc(vx, vy, 250 + breath * 18, 0, Math.PI * 2);
  g.stroke();
  g.restore();

  // 2. Sweeping diagonal volumetric light beams (seeded per episode)
  g.save();
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 2; i++) {
    const bx = W * (i === 0 ? 0.25 : 0.75) + Math.sin(elapsedSec * 0.42 + ep.beamPhase + i * 2.4) * ep.beamDrift;
    const bGrad = g.createLinearGradient(bx - 180, 0, bx + 260, H);
    bGrad.addColorStop(0, 'rgba(0,0,0,0)');
    bGrad.addColorStop(0.45, th.beamColor);
    bGrad.addColorStop(0.55, th.beamColor);
    bGrad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = bGrad;
    g.fillRect(0, 0, W, H);
  }
  g.restore();

  // 3. True 3D perspective Floor & Ceiling Corridor Grids (crisper + episode speed)
  fallbackGridScroll = (fallbackGridScroll + dt * gridSpd * ep.gridSpeedMult * 0.85) % 1;
  const drawPerspectiveGrid = (isCeiling) => {
    const horizonY = (isCeiling ? vy - 255 : vy + 255) + ep.horizonOffsetY * 0.35;
    const edgeY = isCeiling ? -40 : H + 40;
    const baseAlpha = isCeiling ? 0.26 : 0.52;
    g.save();
    g.strokeStyle = th.primary;
    g.lineWidth = isCeiling ? 2.0 : 2.6;

    for (let i = -7; i <= 7; i++) {
      const endX = vx + i * 230;
      const rayGrad = g.createLinearGradient(vx, horizonY, endX, edgeY);
      rayGrad.addColorStop(0, 'rgba(0,0,0,0)');
      rayGrad.addColorStop(0.32, th.primary + (isCeiling ? '30' : '66'));
      rayGrad.addColorStop(1, th.primary + (isCeiling ? '55' : '99'));
      g.strokeStyle = rayGrad;
      g.beginPath();
      g.moveTo(vx + i * 16, horizonY);
      g.lineTo(endX, edgeY);
      g.stroke();
    }

    const rungs = 12;
    for (let r = 0; r < rungs; r++) {
      const tLinear = (r + fallbackGridScroll) / rungs;
      const tDepth = Math.pow(tLinear, 2.15);
      const y = horizonY + (edgeY - horizonY) * tDepth;
      g.globalAlpha = baseAlpha * Math.min(1, tDepth * 1.65);
      g.strokeStyle = th.primary;
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(W, y);
      g.stroke();
    }
    g.restore();
  };
  drawPerspectiveGrid(false);
  drawPerspectiveGrid(true);

  // 4. 4 Floating 3D Architectural Glass Monoliths with parallax & seed shift
  const pillars = [
    { x: 96 + ep.pillarShiftX * 0.5, y: 680, w: 92, h: 620, depth: 0.9, side: 1 },
    { x: 892 - ep.pillarShiftX * 0.5, y: 740, w: 98, h: 660, depth: 0.85, side: -1 },
    { x: 24 + ep.pillarShiftX * 0.8, y: 920, w: 72, h: 520, depth: 0.45, side: 1 },
    { x: 984 - ep.pillarShiftX * 0.8, y: 620, w: 72, h: 540, depth: 0.45, side: -1 }
  ];
  pillars.forEach((pl, idx) => {
    const px = pl.x - camX * 42 * pl.depth;
    const py = pl.y + Math.sin(elapsedSec * 0.6 + ep.beamPhase + idx * 1.6) * 28 + camY * 24 * pl.depth;
    g.save();
    g.globalAlpha = 0.25 + pl.depth * 0.14;
    const pGrad = g.createLinearGradient(px, py, px + pl.w, py + pl.h);
    pGrad.addColorStop(0, th.cardBgTop);
    pGrad.addColorStop(1, th.bgOuter);
    g.fillStyle = pGrad;
    g.fillRect(px, py, pl.w, pl.h);
    g.fillStyle = th.primary + '24';
    g.fillRect(pl.side > 0 ? px + pl.w - 18 : px, py, 18, pl.h);
    g.strokeStyle = th.primary + '7A';
    g.lineWidth = 2;
    g.strokeRect(px, py, pl.w, pl.h);
    g.restore();
  });

  // 5. Expanding Hook shockwave ring
  if (state.shockwave.active) {
    const age = elapsedSec - state.shockwave.startSec;
    if (age >= 0 && age < 1.0) {
      const sp = easeOutCubic(age);
      g.save();
      g.strokeStyle = th.primary;
      g.globalAlpha = (1 - sp) * 0.55;
      g.lineWidth = 6;
      g.beginPath();
      g.arc(vx, vy, 120 + sp * 520, 0, Math.PI * 2);
      g.stroke();
      g.restore();
    } else {
      state.shockwave.active = false;
    }
  }

  // 6. Twinkling + drifting depth bokeh particles
  g.fillStyle = th.primary;
  state.fallbackParticles.forEach((pt, i) => {
    pt.y -= pt.vy * dt * (state.isPlaying ? 1.55 : 0.45);
    if (pt.y < -20) { pt.y = 1940; pt.x = Math.random() * 1080; }
    const twinkle = 0.6 + 0.4 * Math.sin(elapsedSec * 2.6 + i * 1.37 + ep.beamPhase);
    g.save();
    g.globalAlpha = Math.min(0.32, pt.alpha * twinkle * 1.35);
    g.beginPath();
    g.arc(pt.x - camX * pt.r * 1.5, pt.y, pt.r * (0.88 + 0.16 * twinkle), 0, Math.PI * 2);
    g.fill();
    g.restore();
  });
}

/* ==========================================================================
   MASTER RENDER LOOP (ZERO LAG — 3D BG @ 540x960 + NATIVE 1080x1920 2D FG)
   ========================================================================== */
function triggerSceneCameraCut(sceneIndex) {
  const side = sceneIndex % 2 === 0 ? 1 : -1;
  if (sceneIndex === 0) {
    state.cameraImpulse.z = 3.2; state.cameraImpulse.x = 0; state.cameraImpulse.y = -0.25;
    state.shockwave = { active: true, startSec: performance.now() * 0.001 };
  } else {
    state.cameraImpulse.z = 1.4; state.cameraImpulse.x = side * 0.65; state.cameraImpulse.y = ((sceneIndex % 3) - 1) * 0.2;
  }
  if (window.gsap && typeof window.gsap.to === 'function') {
    try {
      window.gsap.killTweensOf(state.cameraImpulse);
      window.gsap.to(state.cameraImpulse, { z: 0, x: 0, y: 0, duration: sceneIndex === 0 ? 0.8 : 0.42, ease: 'power3.out' });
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
    state.stampPlayed = false;
    triggerSceneCameraCut(state.activeSceneIdx);
    if (state.activeSceneIdx === 0) { playSfx('sub_hit'); playSfx('riser'); }
    else playSfx('whoosh');
  }

  if (!window.gsap) {
    const damp = Math.pow(0.05, Math.min(0.1, dt));
    state.cameraImpulse.z *= damp; state.cameraImpulse.x *= damp; state.cameraImpulse.y *= damp;
  }

  const videoFrac = state.totalDuration > 0 ? clamp01(state.currentTime / state.totalDuration) : 0;
  const inHook = state.isPlaying && state.currentTime < 2.0;
  const midShift = Math.sin(clamp01((videoFrac - 0.35) / 0.45) * Math.PI);

  // Smooth phase accumulation (ZERO camera jitter!)
  const isSteady = sc.layout === 'chat_prompt' || Boolean(sc.mediaType);
  state.camOrbitPhase += dt * (isSteady ? 0.22 : (0.48 + midShift * 0.14));
  const camX = Math.sin(state.camOrbitPhase) * (isSteady ? 0.18 : (0.42 + midShift * 0.22)) + state.cameraImpulse.x;
  const camY = Math.cos(state.camOrbitPhase * 0.8) * (isSteady ? 0.08 : 0.18) + state.cameraImpulse.y;

  // 1. Render lightweight 3D depth background
  if (!isLight2dMode() && state.webglReady && !state.webglLost && renderer && scene3d && camera) {
    try {
      camera.position.set(camX, camY, CAM_Z - midShift * 0.85 + state.cameraImpulse.z);
      camera.lookAt(0, 0, 0);

      beamMeshes.forEach((bm, i) => {
        bm.position.x = (i === 0 ? -2.2 : 2.2) + Math.sin(elapsedSec * 0.35 + i * 2.5) * 2.8;
      });

      const gridSpd = state.isPlaying ? (inHook ? 1.1 : (0.52 + midShift * 0.35)) : 0.14;
      if (floorGridMesh && floorGridMesh.material.map) floorGridMesh.material.map.offset.y -= dt * gridSpd;
      if (ceilingGridMesh && ceilingGridMesh.material.map) ceilingGridMesh.material.map.offset.y += dt * gridSpd * 0.7;

      bgMonoliths.forEach(p => {
        const u = p.userData;
        p.position.y = u.baseY + Math.sin(elapsedSec * 0.5 + u.idx * 1.5) * 0.24;
        p.rotation.y = u.baseRy + Math.sin(elapsedSec * 0.3 + u.idx) * 0.10;
      });

      if (shockRingMesh && state.shockwave.active) {
        const age = elapsedSec - state.shockwave.startSec;
        if (age >= 0 && age < 1.0) {
          const sp = easeOutCubic(age);
          shockRingMesh.scale.setScalar(0.35 + sp * 2.4);
          shockRingMesh.material.opacity = (1 - sp) * 0.65;
        } else {
          shockRingMesh.material.opacity = 0;
          state.shockwave.active = false;
        }
      }

      const moveDust = (pts, spd, zMin, zMax) => {
        if (!pts) return;
        const arr = pts.geometry.attributes.position.array;
        for (let i = 2; i < arr.length; i += 3) { arr[i] += spd; if (arr[i] > zMax) arr[i] = zMin; }
        pts.geometry.attributes.position.needsUpdate = true;
      };
      const mult = state.isPlaying ? (inHook ? 1.8 : 1.0) : 0.25;
      moveDust(bgBokehPoints, 0.042 * mult, -13, -1.5);
      moveDust(fgBokehPoints, 0.068 * mult, 2.2, 6.2);

      renderer.render(scene3d, camera);
      ctx.drawImage(webglCanvas, 0, 0, 1080, 1920);
    } catch (e) {
      state.webglLost = true;
      updateLibStatusBadge();
      draw2DFallbackBg(ctx, th, dt, elapsedSec, camX, camY, state.isPlaying ? (inHook ? 1.1 : (0.55 + midShift * 0.35)) : 0.14);
    }
  } else {
    draw2DFallbackBg(ctx, th, dt, elapsedSec, camX, camY, state.isPlaying ? (inHook ? 1.1 : (0.55 + midShift * 0.35)) : 0.14);
  }

  // 2. Render crisp 1080x1920 foreground with SMOOTH CROSS-FADE DISSOLVE (ZERO empty background flash!)
  const px = -camX * (isSteady ? 5 : 14);
  const py = camY * (isSteady ? 5 : 14);

  const renderSingleSceneForeground = (targetSc, targetIdx, prog, scElapsed, alpha, exitScale, isGhost, offsetX = 0, offsetY = 0) => {
    if (!targetSc || alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = clamp01(alpha);
    const zoomSpan = targetSc.layout === 'chat_prompt' ? 0.018 : 0.042;
    const kbZoom = 1.0 + clamp01(prog) * zoomSpan;
    const totalScale = exitScale * kbZoom;
    if (totalScale !== 1.0 || offsetX !== 0 || offsetY !== 0) {
      ctx.translate(SAFE.cx + offsetX, 960 + offsetY);
      ctx.scale(totalScale, totalScale);
      ctx.translate(-SAFE.cx, -960);
    }
    const cTop = drawSceneHeader(ctx, targetSc, th, prog, px, py);
    if (targetSc.mediaType && (targetSc.videoEl || targetSc.imageObj)) {
      drawRealMediaForeground(ctx, targetSc, th, prog, cTop, px, py);
    } else if (targetSc.layout === 'big_stat') {
      drawBigStatForeground(ctx, targetSc, targetIdx, th, prog, elapsedSec, px, py, scElapsed, isGhost);
    } else if (targetSc.layout === 'bar_chart') {
      drawBarChartForeground(ctx, targetSc, th, prog, cTop, px, py, scElapsed, isGhost);
    } else if (targetSc.layout === 'growth_line') {
      drawGrowthLineForeground(ctx, targetSc, th, prog, cTop, px, py, scElapsed, isGhost);
    } else if (targetSc.layout === 'tree_branch') {
      drawTreeBranchForeground(ctx, targetSc, th, prog, cTop, px, py, scElapsed, isGhost);
    } else if (targetSc.layout === 'before_after') {
      drawBeforeAfterForeground(ctx, targetSc, th, prog, cTop, px, py, scElapsed, isGhost);
    } else if (targetSc.layout === 'chat_prompt') {
      drawChatPromptForeground(ctx, targetSc, th, prog, elapsedSec, cTop, px, py, scElapsed, isGhost);
    } else if (targetSc.layout === 'chat_duel') {
      drawChatDuelForeground(ctx, targetSc, th, prog, cTop, px, py, scElapsed, isGhost);
    } else if (targetSc.layout === 'checklist') {
      drawChecklistForeground(ctx, targetSc, th, prog, cTop, px, py, scElapsed, isGhost);
    } else if (targetSc.layout === 'comparison_table') {
      drawComparisonTableForeground(ctx, targetSc, th, prog, cTop, px, py, scElapsed, isGhost);
    } else if (targetSc.layout === 'multi_panel') {
      drawMultiPanelForeground(ctx, targetSc, th, prog, cTop, px, py, scElapsed, isGhost);
    } else if (targetSc.layout === 'timeline') {
      drawTimelineForeground(ctx, targetSc, th, prog, cTop, px, py, scElapsed, isGhost);
    } else {
      drawClosingQuoteForeground(ctx, targetSc, th, prog, px, py, scElapsed, isGhost);
    }
    drawSceneStamp(ctx, targetSc, th, prog, scElapsed, isGhost);
    ctx.restore();
  };

  const scElapsedSec = Math.max(0, state.currentTime - (sc.startTime || 0));

  const transMode = state.activeSceneIdx % 3; // 0: cross-dissolve, 1: horizontal glide, 2: zoom-punch
  const TRANSITION_SEC = transMode === 2 ? 0.28 : 0.36;
  if (state.isPlaying && state.activeSceneIdx > 0 && scElapsedSec < TRANSITION_SEC) {
    const prevSc = state.scenes[state.activeSceneIdx - 1];
    const tf = easeOutCubic(clamp01(scElapsedSec / TRANSITION_SEC));
    if (transMode === 1) {
      const dir = (state.activeSceneIdx % 2 === 1) ? 1 : -1;
      renderSingleSceneForeground(prevSc, state.activeSceneIdx - 1, 1.0, prevSc.duration || 5, 1.0 - tf, 1.0, true, -dir * 120 * tf, 0);
      renderSingleSceneForeground(sc, state.activeSceneIdx, state.sceneProgress, scElapsedSec, tf, 1.0, false, dir * 120 * (1 - tf), 0);
    } else if (transMode === 2) {
      renderSingleSceneForeground(prevSc, state.activeSceneIdx - 1, 1.0, prevSc.duration || 5, (1.0 - tf) * 0.65, 1.0 + tf * 0.05, true, 0, 0);
      renderSingleSceneForeground(sc, state.activeSceneIdx, state.sceneProgress, scElapsedSec, tf, 1.05 - tf * 0.05, false, 0, 0);
    } else {
      renderSingleSceneForeground(prevSc, state.activeSceneIdx - 1, 1.0, prevSc.duration || 5, 1.0 - tf, 1.0 - tf * 0.04, true, 0, 0);
      renderSingleSceneForeground(sc, state.activeSceneIdx, state.sceneProgress, scElapsedSec, tf, 1.0, false, 0, 0);
    }
  } else {
    renderSingleSceneForeground(sc, state.activeSceneIdx, state.sceneProgress, scElapsedSec, 1.0, 1.0, false, 0, 0);
  }

  // Subtle theme-tinted opening pulse (gentle on OLED, 0.18s)
  if (state.isPlaying && state.activeSceneIdx === 0 && scElapsedSec < 0.18) {
    ctx.save();
    ctx.globalAlpha = (1 - scElapsedSec / 0.18) * 0.18;
    ctx.fillStyle = th.primary;
    ctx.fillRect(0, 0, 1080, 1920);
    ctx.restore();
  }

  drawCaptionTrack(ctx, sc, th);

  // Thin crisp retention progress bar at top of safe zone during playback
  if (state.isPlaying && state.totalDuration > 0) {
    const barW = SAFE.width;
    const barH = 5;
    const bx = SAFE.left;
    const by = SAFE.top + 6;
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    drawRoundRect(ctx, bx, by, barW, barH, 3);
    ctx.fill();
    ctx.fillStyle = th.primary;
    drawRoundRect(ctx, bx, by, Math.max(8, barW * videoFrac), barH, 3);
    ctx.fill();
    ctx.restore();
  }

  drawSafeZoneGuide(ctx);

  // External preview controls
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
   WEB AUDIO ENGINE (MIC + AUDIO IMPORT + SILENCE AUTO-SYNC + 5 CLEAN SFX)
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
    const targets = destNode ? [destNode]
      : (state.exportAudioDest && state.exportAudioDest !== ac.destination ? [ac.destination, state.exportAudioDest] : [ac.destination]);
    const connectAll = node => targets.forEach(t => node.connect(t));
    const now = ac.currentTime;

    if (type === 'sub_hit') {
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(140, now); osc.frequency.exponentialRampToValueAtTime(38, now + 0.36);
      g.gain.setValueAtTime(0.38, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.connect(g); connectAll(g); osc.start(now); osc.stop(now + 0.42);
    } else if (type === 'whoosh') {
      const sz = Math.max(1, Math.floor(ac.sampleRate * 0.18));
      const buf = ac.createBuffer(1, sz, ac.sampleRate);
      const d = buf.getChannelData(0); for (let i = 0; i < sz; i++) d[i] = Math.random() * 2 - 1;
      const n = ac.createBufferSource(); n.buffer = buf;
      const f = ac.createBiquadFilter(); f.type = 'bandpass';
      f.frequency.setValueAtTime(340, now); f.frequency.exponentialRampToValueAtTime(2000, now + 0.09); f.frequency.exponentialRampToValueAtTime(420, now + 0.18);
      const g = ac.createGain(); g.gain.setValueAtTime(0.01, now); g.gain.linearRampToValueAtTime(0.16, now + 0.06); g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      n.connect(f); f.connect(g); connectAll(g); n.start(now);
    } else if (type === 'pop') {
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = 'triangle'; osc.frequency.setValueAtTime(520, now); osc.frequency.exponentialRampToValueAtTime(960, now + 0.07);
      g.gain.setValueAtTime(0.2, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(g); connectAll(g); osc.start(now); osc.stop(now + 0.09);
    } else if (type === 'chime') {
      [587.33, 880, 1174.66].forEach((fr, i) => {
        const osc = ac.createOscillator(), g = ac.createGain();
        osc.type = 'sine'; osc.frequency.setValueAtTime(fr, now + i * 0.05);
        g.gain.setValueAtTime(0.12, now + i * 0.05); g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.3);
        osc.connect(g); connectAll(g); osc.start(now + i * 0.05); osc.stop(now + i * 0.05 + 0.32);
      });

    } else if (type === 'riser') {
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(200, now); osc.frequency.exponentialRampToValueAtTime(600, now + 0.3);
      g.gain.setValueAtTime(0.02, now); g.gain.linearRampToValueAtTime(0.13, now + 0.24); g.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.connect(g); connectAll(g); osc.start(now); osc.stop(now + 0.34);
    }
  } catch (e) {}
}

async function decodeAndAttachAudio(arrayBuffer, labelName) {
  const ac = ensureAudioCtx();
  if (!ac) return setAudioStatus('⚠️ Trình duyệt không hỗ trợ AudioContext.', false);
  if (ac.state === 'suspended') { try { await ac.resume(); } catch (e) {} }
  const decoded = await ac.decodeAudioData(arrayBuffer.slice(0));
  state.audioBuffer = decoded;
  state.audioFileName = labelName;
  const rate = getSelectedSpeed();
  state.playbackRate = rate;

  let snapped = false;
  if (state.scenes.length > 0) {
    snapped = autoSyncScenesBySilence(decoded, rate);
    if (!snapped) syncScenesToAudioDuration(decoded.duration, rate);
    renderSceneEditorList();
  }
  const effSec = decoded.duration / rate;
  setAudioStatus(`✅ Đã nạp "${labelName}" (${effSec.toFixed(1)}s @ ${rate}x • ${snapped ? 'đã tự khớp theo khoảng lặng thoại' : 'chia tỷ lệ theo độ dài câu'}).`, true);
  showToast(`Đã nạp giọng & khớp ${state.scenes.length} cảnh!`);
}

async function handleAudioFileUpload(file) {
  if (!file) return;
  setAudioStatus(`⏳ Đang giải mã "${file.name}"...`, false);
  try { await decodeAndAttachAudio(await file.arrayBuffer(), file.name); }
  catch (err) { setAudioStatus(`⚠️ Không đọc được "${file.name}": ${err.message || err}`, false); }
}

async function toggleMicRecording() {
  const btn = document.getElementById('btnRecordMic');
  if (state.isRecordingMic && state.micRecorder) { try { state.micRecorder.stop(); } catch (e) {} return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return showToast('Trình duyệt không hỗ trợ thu âm micro.');
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    state.micStream = stream; state.micChunks = [];
    const rec = new MediaRecorder(stream);
    state.micRecorder = rec; state.isRecordingMic = true;
    rec.ondataavailable = e => { if (e.data && e.data.size > 0) state.micChunks.push(e.data); };
    rec.onstop = async () => {
      state.isRecordingMic = false;
      if (state.micStream) { state.micStream.getTracks().forEach(t => t.stop()); state.micStream = null; }
      if (btn) { btn.className = 'btn btn-xs btn-primary'; btn.textContent = '🎙️ Thu giọng'; }
      const blob = new Blob(state.micChunks, { type: rec.mimeType || 'audio/webm' });
      try { await decodeAndAttachAudio(await blob.arrayBuffer(), 'Giọng thu trực tiếp'); }
      catch (err) { setAudioStatus(`⚠️ Lỗi giải mã bản thu: ${err.message || err}`, false); }
    };
    rec.start();
    if (btn) { btn.className = 'btn btn-xs btn-recording'; btn.textContent = '⏹ Dừng thu'; }
    setAudioStatus('🔴 Đang thu giọng thật... bấm "Dừng thu" khi đọc xong.', false);
  } catch (err) {
    state.isRecordingMic = false;
    setAudioStatus(`⚠️ Không mở được micro: ${err.message || err}`, false);
  }
}

function clearUserAudio() {
  stopPlayback();
  state.audioBuffer = null; state.audioFileName = '';
  state.scenes.forEach(s => { s.duration = estimateSpeechDuration(s.voice || s.title); });
  recalcTimeline(); renderSceneEditorList();
  setAudioStatus('Chưa nạp giọng — đang dùng nhịp tự tính theo số từ lời thoại + SFX.', false);
  showToast('Đã gỡ file giọng đọc.');
}

/* ==========================================================================
   SCRIPT PARSER (UNLIMITED SCENES • 8 VISUAL LAYOUTS • NO LENGTH LIMITS)
   ========================================================================== */
function pickNonRepeatingLayout(rawLayout, idx, total, prevLayout) {
  let l = rawLayout || '';
  if (!LAYOUT_ORDER.includes(l)) {
    if (idx === 0) l = 'big_stat';
    else if (idx === total - 1) l = 'closing_quote';
    else {
      const visualPool = ['bar_chart', 'tree_branch', 'growth_line', 'before_after', 'chat_prompt', 'chat_duel', 'checklist', 'comparison_table', 'multi_panel', 'timeline'];
      l = visualPool[(idx - 1) % visualPool.length];
    }
  }
  if (l === prevLayout) {
    const altPool = ['bar_chart', 'tree_branch', 'growth_line', 'before_after', 'chat_prompt', 'chat_duel', 'checklist', 'comparison_table', 'multi_panel', 'timeline'];
    const pos = altPool.indexOf(l);
    l = altPool[(Math.max(0, pos) + 1) % altPool.length];
  }
  return l;
}

function defaultDuel() {
  return [
    { label: 'HỎI THƯỜNG', ask: 'Ý tưởng này thế nào?', reply: 'Ý tưởng tuyệt vời! Rất tiềm năng, bạn cứ làm đi!', good: false, tag: '✗ BỊ NỊNH' },
    { label: 'HỎI PHẢN BIỆN', ask: 'Đóng vai khách khó tính, chỉ 3 điểm yếu nhất.', reply: '1) Giá cao, khó tin 2) Chưa có kết quả thật 3) Giống đối thủ.', good: true, tag: '✓ NÓI THẬT' }
  ];
}

function normalizeDuel(raw) {
  const arr = Array.isArray(raw) ? raw : [];
  const base = defaultDuel();
  return [0, 1].map(i => {
    const r = arr[i] && typeof arr[i] === 'object' ? arr[i] : {};
    const b = base[i];
    const good = r.good === undefined ? b.good : (r.good === true || r.good === 'true' || r.good === 'tốt');
    return {
      label: String(r.label || b.label).trim(),
      ask: String(r.ask || b.ask).trim(),
      reply: String(r.reply || b.reply).trim(),
      good,
      tag: String(r.tag || (good ? '✓ NÓI THẬT' : '✗ BỊ NỊNH')).trim()
    };
  });
}

function normalizeScene(raw, idx, total, prevLayout) {
  const o = raw && typeof raw === 'object' ? raw : {};
  const layout = pickNonRepeatingLayout(o.layout, idx, total, prevLayout);
  const title = String(o.title || `Điểm nhấn ${idx + 1}`).trim();
  const voice = String(o.voice || o.text || title).trim();
  const items = Array.isArray(o.items) ? o.items.map(s => String(s).trim()).filter(Boolean)
    : typeof o.items === 'string' ? o.items.split(/[;|]/).map(s => s.trim()).filter(Boolean) : [];

  const chartData = Array.isArray(o.chartData) && o.chartData.length
    ? o.chartData.map(d => ({ label: String(d.label || '').trim(), value: Number(d.value) || 0, unit: String(d.unit || '') }))
    : [
        { label: 'Mức 1', value: 35, unit: '%' },
        { label: 'Mức 2', value: 65, unit: '%' },
        { label: 'Mức 3', value: 92, unit: '%' }
      ];

  const branches = Array.isArray(o.branches) && o.branches.length
    ? o.branches.map(b => typeof b === 'string' ? { title: b, sub: '' } : { title: String(b.title || '').trim(), sub: String(b.sub || '').trim() })
    : (items.length >= 2 ? items.slice(0, 4).map(it => ({ title: smartClauseTrim(it, 22), sub: '' })) : [
        { title: 'Nhánh 1', sub: 'Ý cốt lõi thứ nhất' },
        { title: 'Nhánh 2', sub: 'Ý cốt lõi thứ hai' },
        { title: 'Nhánh 3', sub: 'Ý cốt lõi thứ ba' }
      ]);

  return {
    layout,
    title,
    accent: o.accent ? String(o.accent).trim() : '',
    stat: o.stat ? String(o.stat).trim() : (() => {
      const nums = extractNumbersFromVietnameseText(`${title} ${voice}`);
      const pct = nums.find(n => n.isPct);
      if (pct) return `${pct.value}%`;
      if (nums.length) return String(nums[0].raw).toUpperCase();
      return '3X';
    })(),
    note: o.note ? String(o.note).trim() : (o.subNote ? String(o.subNote).trim() : smartClauseTrim(voice, 60)),
    beforeLabel: o.beforeLabel ? String(o.beforeLabel).trim() : 'TRƯỚC',
    beforeText: o.beforeText ? String(o.beforeText).trim() : (items[0] || smartClauseTrim(voice, 56)),
    afterLabel: o.afterLabel ? String(o.afterLabel).trim() : 'SAU',
    afterText: o.afterText ? String(o.afterText).trim() : (items[1] || smartClauseTrim(voice, 56)),
    chatHeader: o.chatHeader ? String(o.chatHeader).trim() : 'PROMPT DÙNG NGAY',
    prompt: o.prompt ? String(o.prompt).trim() : voice,
    items: items.length ? items.slice(0, 4) : ['Mục 1', 'Mục 2', 'Mục 3'],
    chartData,
    trendBadge: o.trendBadge ? String(o.trendBadge).trim() : '+100% TĂNG',
    rootLabel: o.rootLabel ? String(o.rootLabel).trim() : 'CHỦ ĐỀ CHÍNH',
    branches,
    tableHeaders: Array.isArray(o.tableHeaders) ? o.tableHeaders.map(s => String(s).trim()).filter(Boolean).slice(0, 4) : ['Tiêu chí', 'Cách cũ', 'Cách mới'],
    tableRows: Array.isArray(o.tableRows) && o.tableRows.length ? o.tableRows.map(r => Array.isArray(r) ? r.map(c => String(c).trim()) : [String(r)]).slice(0, 6) : [['Đầu vào', '1 câu ngắn', 'Đủ bối cảnh'], ['Chất lượng', 'Hay văn mẫu', 'Sát thực tế']],
    panels: Array.isArray(o.panels) && o.panels.length ? o.panels.map(pn => ({ title: String(pn.title || '').trim(), items: Array.isArray(pn.items) ? pn.items.map(s => String(s).trim()).filter(Boolean) : [] })).slice(0, 3) : [{ title: 'Bảng 1', items: ['Ý 1', 'Ý 2'] }, { title: 'Bảng 2', items: ['Ý 3', 'Ý 4'] }],
    timelineSteps: Array.isArray(o.timelineSteps) && o.timelineSteps.length ? o.timelineSteps.map((st, k) => ({ tag: String(st.tag || `B${k+1}`).trim(), title: String(st.title || '').trim(), desc: String(st.desc || '').trim() })).slice(0, 5) : [{ tag: 'B1', title: 'Bước đầu', desc: 'Chuẩn bị đầu vào' }, { tag: 'B2', title: 'Thực hiện', desc: 'Chạy quy trình' }, { tag: 'B3', title: 'Chốt bài', desc: 'Kiểm lỗi & hoàn thiện' }],
    voice,
    duration: o.duration && Number(o.duration) > 0 ? (layout === 'chat_prompt' ? Math.max(Number(o.duration), +(estimateSpeechDuration(voice, 1.5)).toFixed(1)) : Number(o.duration)) : estimateSpeechDuration(voice, layout === 'chat_prompt' ? 1.5 : 0),
    cues: Array.isArray(o.cues) ? o.cues.map(Number).filter(Number.isFinite) : null,
    duel: normalizeDuel(o.duel),
    stamp: o.stamp ? String(o.stamp).trim().slice(0, 16) : '',
    hookCards: Array.isArray(o.hookCards) ? o.hookCards.map(s => String(s).trim()).filter(Boolean).slice(0, 3) : null,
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
    const shortTitle = smartClauseTrim(parts[0] || clean, 40);
    const shortNote = smartClauseTrim(parts[1] || clean, 60);
    const p2Match = clean.match(/phần\s*(?:2|hai|tiếp theo)\s*[:,-]?\s*(.+)/i);
    if (i === lines.length - 1 && p2Match && p2Match[1]) {
      const autoNext = p2Match[1].replace(/[.!?]+$/, '').trim();
      state.nextTopic = autoNext;
      const nInp = document.getElementById('nextTopicInput');
      if (nInp) nInp.value = autoNext;
    }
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
    acc += Math.max(1.2, Number(sc.duration) || 4.5);
    sc.endTime = acc;
  });
  state.totalDuration = Math.max(0.1, acc);
  const cntBadge = document.getElementById('sceneCountBadge');
  if (cntBadge) cntBadge.textContent = `${state.scenes.length} cảnh`;
  const durBadge = document.getElementById('durationWarnBadge');
  if (durBadge) {
    const mins = Math.floor(state.totalDuration / 60);
    const remSec = (state.totalDuration % 60).toFixed(1);
    const label = mins > 0 ? `${mins}p ${remSec}s` : `${state.totalDuration.toFixed(1)}s`;
    durBadge.className = 'mini-badge';
    durBadge.textContent = `${state.scenes.length} cảnh • ${label}`;
  }
}

function syncScenesToAudioDuration(audioDurSec, rate) {
  const eff = audioDurSec / Math.max(0.7, rate);
  const totalChars = state.scenes.reduce((sum, s) => sum + Math.max(8, (s.voice || s.title || '').length), 0);
  state.scenes.forEach(s => {
    const share = Math.max(8, (s.voice || s.title || '').length) / totalChars;
    s.duration = Math.max(1.4, +(eff * share).toFixed(2));
  });
  recalcTimeline();
}

function generateHookVariantsFromCurrentScript() {
  const s0 = state.scenes[0];
  if (!s0) return;
  const coreTitle = smartClauseTrim(s0.title || 'Mẹo làm nhanh hơn', 38);
  const stat = s0.stat || '3X';
  const note = smartClauseTrim(s0.note || 'Thử đổi đúng quy trình này hôm nay', 58);

  state.hookVariants = [
    { label: 'Hook #1 • Số lớn', layout: 'big_stat', stat, title: coreTitle, accent: s0.accent || stat, note, voice: s0.voice || coreTitle },
    { label: 'Hook #2 • Câu hỏi', layout: 'big_stat', stat: 'TẠI SAO?', title: 'Vẫn tốn giờ vì làm cách cũ?', accent: 'cách cũ?', note: coreTitle, voice: `Tại sao làm mãi theo cách cũ vẫn tốn giờ? ${s0.voice || ''}`.trim() },
    { label: 'Hook #3 • Phản trực giác', layout: 'big_stat', stamp: 'SAI CÁCH', stat: 'DỪNG LẠI', title: 'Đừng làm thủ công kiểu này nữa!', accent: 'kiểu này nữa!', note, voice: 'Dừng làm thủ công kiểu này nữa, hãy đổi ngay quy trình.' },
    { label: 'Hook #5 • Dấu đỏ cảnh báo', layout: 'big_stat', stat: 'CHÚ Ý', stamp: 'ĐỪNG BỎ QUA', title: coreTitle, accent: s0.accent || '', note, voice: s0.voice || coreTitle },
    { label: 'Hook #4 • Lợi ích nhanh', layout: 'big_stat', stat: '30 GIÂY', title: '1 quy trình áp dụng ngay', accent: 'áp dụng ngay', note: coreTitle, voice: 'Ba mươi giây để nắm gọn quy trình áp dụng được ngay.' }
  ];
  state.activeHookIdx = 0;
  renderHookVariants();
  showToast('Đã sinh 5 biến thể Hook!');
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
  s0.voice = hv.voice || s0.voice;
  s0.stamp = hv.stamp || '';
  state.activeSceneIdx = 0; state.sceneProgress = 0.55; state.currentTime = 0;
  renderHookVariants(); renderSceneEditorList();
  triggerSceneCameraCut(0); playSfx('sub_hit');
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
   PLAYBACK, SEEKING & CLEAN STANDARD MP4 EXPORT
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
      else {
        startPlayback(null, true);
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

  try { renderCompositeFrame(ts, dt); }
  catch (err) {
    if (!state.renderErrorShown) { state.renderErrorShown = true; setExportStatus(`⚠️ Lỗi khung hình: ${err.message || err}`); }
  }
  state.rafId = requestAnimationFrame(animationLoop);
}

function startPlayback(customAudioDest, fromStart = false) {
  if (!state.scenes.length) return showToast('Chưa có kịch bản để phát!');
  const ac = ensureAudioCtx();
  state.playbackRate = getSelectedSpeed();
  state.exportAudioDest = customAudioDest || null;
  state.isPlaying = true;

  // Resume from currentTime unless explicitly restarting from 0 (Export / Loop / End of video)
  const shouldRestart = Boolean(fromStart || customAudioDest || state.currentTime <= 0.05 || state.currentTime >= state.totalDuration - 0.15);
  const startAt = shouldRestart ? 0 : state.currentTime;

  if (shouldRestart) {
    state.currentTime = 0; state.activeSceneIdx = 0; state.sceneProgress = 0;
    state.lastTriggeredScene = -1; state.lastPopStep = -1;
    state.scenes.forEach(s => { if (s.videoEl) { try { s.videoEl.currentTime = 0; } catch (e) {} } });
  } else {
    seekToTime(startAt);
    // Prevent re-firing scene entry whoosh mid-scene when resuming
    state.lastTriggeredScene = state.activeSceneIdx;
    state.lastPopStep = 99;
  }

  state.playStartWallMs = performance.now() - startAt * 1000;
  state.audioCtxStartedRunning = Boolean(ac && ac.state === 'running');
  state.audioStartCtxTime = ac ? (ac.currentTime - startAt) : 0;

  if (customAudioDest && ac) startSilentKeepAlive(ac, customAudioDest);

  const btnPlay = document.getElementById('btnPlayPause');
  if (btnPlay) btnPlay.textContent = '⏸ Tạm dừng';

  if (state.audioBuffer && ac) {
    try {
      if (state.voiceSource) { try { state.voiceSource.stop(); } catch (e) {} state.voiceSource = null; }
      const audioOffsetSec = startAt * state.playbackRate;
      if (audioOffsetSec < state.audioBuffer.duration - 0.05) {
        const src = ac.createBufferSource();
        src.buffer = state.audioBuffer;
        src.playbackRate.value = state.playbackRate;
        if (customAudioDest) src.connect(customAudioDest);
        src.connect(ac.destination);
        src.start(0, Math.max(0, audioOffsetSec));
        state.voiceSource = src;
        state.audioStartCtxTime = ac.currentTime - startAt;
        state.audioCtxStartedRunning = ac.state === 'running';
      }
    } catch (e) {}
  }
}

function stopPlayback() {
  state.isPlaying = false;
  state.exportAudioDest = null;
  stopSilentKeepAlive();
  state.scenes.forEach(s => { if (s.videoEl && !s.videoEl.paused) s.videoEl.pause(); });
  const btnPlay = document.getElementById('btnPlayPause');
  if (btnPlay) btnPlay.textContent = (state.currentTime > 0.1 && state.currentTime < state.totalDuration - 0.15) ? '▶ Tiếp tục' : '▶ Phát thử';
  if (state.voiceSource) { try { state.voiceSource.stop(); } catch (e) {} state.voiceSource = null; }
}

function resetPlaybackView() {
  stopPlayback();
  state.currentTime = 0; state.activeSceneIdx = 0; state.sceneProgress = 0.55;
  state.lastTriggeredScene = -1; state.lastPopStep = -1;
  const btnPlay = document.getElementById('btnPlayPause');
  if (btnPlay) btnPlay.textContent = '▶ Phát thử';
}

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
    setExportStatus(`🛑 Đã chặn xuất: phát hiện ${audit.errors.length} lỗi (xem danh sách đỏ ở trên).`);
    return showToast(`Phát hiện ${audit.errors.length} lỗi cần sửa!`);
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
    const targetFps = getExportFps();
    const canvasStream = compositeCanvas.captureStream(targetFps);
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
    for (const m of mimes) { try { if (MediaRecorder.isTypeSupported(m)) { mimeType = m; break; } } catch (e) {} }
    const ext = mimeType.includes('mp4') ? 'mp4' : 'webm';
    const chunks = [];
    const opts = { videoBitsPerSecond: targetFps === 24 ? 5500000 : 7000000, audioBitsPerSecond: 128000 };
    if (mimeType) opts.mimeType = mimeType;
    recorder = new MediaRecorder(mixedStream, opts);
    recorder.ondataavailable = e => { if (e.data && e.data.size > 0) chunks.push(e.data); };

    if (wrap) wrap.classList.remove('hidden');
    if (fill) fill.style.width = '0%';
    if (txt) txt.textContent = `Đang ghi ${targetFps} FPS 1080×1920 (.${ext})...`;
    if (btn) btn.disabled = true;

    const hookNum = state.activeHookIdx + 1;
    const seriesSlug = slugify(state.seriesTag || 'reels');
    setExportStatus(`⏳ Đang ghi ${state.totalDuration.toFixed(1)}s (${state.scenes.length} cảnh)...`);

    recorder.onstop = async () => {
      stopSilentKeepAlive();
      state.isExporting = false; state.exportAudioDest = null;
      if (txt) txt.textContent = 'Đang đóng gói MP4 chuẩn nguyên khối (Shorts/Reels)...';

      const rawBlob = new Blob(chunks, { type: mimeType || (ext === 'mp4' ? 'video/mp4' : 'video/webm') });
      const { blob: fixedBlob, info } = await patchExportedVideoBlob(rawBlob, rawBlob.type, state.totalDuration);
      const mb = (fixedBlob.size / (1024 * 1024)).toFixed(1);
      const filename = `${seriesSlug}_hook${hookNum}_v10.3.${ext}`;
      triggerBlobDownload(fixedBlob, filename);

      if (wrap) wrap.classList.add('hidden');
      if (btn) btn.disabled = false;

      if (info && info.isStandardMp4) {
        setExportStatus(`✅ Đã xuất ${filename} (${info.maxDurationSec.toFixed(1)}s • ${mb} MB • MP4 chuẩn Fast-Start Shorts/Reels).`);
        showToast(`Đã xuất MP4 chuẩn (${info.maxDurationSec.toFixed(1)}s)!`);
      } else {
        setExportStatus(`✅ Đã xuất ${filename} (${mb} MB).`);
        showToast(`Đã tải xong ${filename}!`);
      }
      resetPlaybackView();
    };

    state.isExporting = true;
    recorder.start();
    startPlayback(dest, true);

    timer = setInterval(() => {
      if (!state.isPlaying || !state.isExporting) {
        clearInterval(timer);
        if (recorder && recorder.state !== 'inactive') { try { recorder.stop(); } catch (e) {} }
        return;
      }
      const pct = Math.min(100, Math.round((state.currentTime / state.totalDuration) * 100));
      if (fill) fill.style.width = `${pct}%`;
      if (txt) txt.textContent = `Đang kết xuất 1080×1920... ${pct}%`;
    }, 150);
  } catch (err) {
    if (timer) clearInterval(timer);
    stopSilentKeepAlive();
    state.isExporting = false; state.exportAudioDest = null;
    if (wrap) wrap.classList.add('hidden');
    if (btn) btn.disabled = false;
    setExportStatus(`⚠️ Lỗi xuất video: ${err.message || err}`);
  }
}

async function handleFixOldVideoFile(file) {
  if (!file) return;
  setExportStatus(`⏳ Đang đóng gói lại ${file.name} sang MP4 chuẩn Shorts/Reels...`);
  try {
    const stdRes = convertFmp4ToStandardMp4(await file.arrayBuffer());
    if (!stdRes.converted) {
      setExportStatus(`⚠️ ${stdRes.reason}`);
      return showToast(stdRes.reason);
    }
    const outName = file.name.replace(/\.mp4$/i, '') + '_shorts.mp4';
    const mb = (stdRes.bytes.length / (1024 * 1024)).toFixed(1);
    triggerBlobDownload(new Blob([stdRes.bytes], { type: 'video/mp4' }), outName);
    setExportStatus(`✅ Đã đổi thành công ${outName} (${stdRes.maxDurationSec.toFixed(2)}s • ${mb} MB • MP4 chuẩn Fast-Start)!`);
    showToast(`Đã đổi sang MP4 chuẩn Shorts!`);
  } catch (err) {
    setExportStatus(`⚠️ Lỗi xử lý file: ${err.message || err}`);
  }
}

/* ==========================================================================
   TAB 2 SCENE EDITOR (8 VISUAL LAYOUTS • UNLIMITED SCENES)
   ========================================================================== */
function serializeChartData(arr) {
  return (arr || []).map(d => `${d.label}:${d.value}${d.unit || ''}`).join('; ');
}
function parseChartData(str) {
  return String(str || '').split(/[;|]/).map(s => s.trim()).filter(Boolean).slice(0, 5).map((part, i) => {
    const idx = part.lastIndexOf(':');
    const label = idx > 0 ? part.slice(0, idx).trim() : `Mục ${i + 1}`;
    const valPart = idx > 0 ? part.slice(idx + 1).trim() : part;
    const m = valPart.match(/(-?\d+(?:[.,]\d+)?)\s*(.*)/);
    return { label, value: m ? parseFloat(m[1].replace(',', '.')) : 0, unit: m ? (m[2] || '').trim() : '' };
  });
}
function serializeBranches(arr) {
  return (arr || []).map(b => b.sub ? `${b.title}:${b.sub}` : b.title).join('; ');
}
function parseBranches(str) {
  return String(str || '').split(/[;|]/).map(s => s.trim()).filter(Boolean).slice(0, 4).map(part => {
    const idx = part.indexOf(':');
    return idx > 0
      ? { title: part.slice(0, idx).trim(), sub: part.slice(idx + 1).trim() }
      : { title: part, sub: '' };
  });
}

function renderSceneEditorList() {
  const host = document.getElementById('sceneList');
  if (!host) return;
  host.innerHTML = '';

  state.scenes.forEach((sc, idx) => {
    const hasMedia = Boolean(sc.mediaType && (sc.videoEl || sc.imageObj));
    const layoutOpts = LAYOUT_ORDER.map(k =>
      `<option value="${k}" ${sc.layout === k ? 'selected' : ''}>${LAYOUT_LABELS[k]}</option>`
    ).join('');

    let bodyHtml = '';
    if (sc.layout === 'big_stat') {
      bodyHtml = `<div class="scene-item-grid">
        <input type="text" data-field="stat" data-idx="${idx}" placeholder="Số lớn (vd: 3X, 90%)" value="${escapeAttr(sc.stat)}" />
        <input type="text" data-field="note" data-idx="${idx}" placeholder="1 dòng giải thích ngắn" value="${escapeAttr(sc.note)}" />
      </div>`;
    } else if (sc.layout === 'bar_chart') {
      bodyHtml = `<input type="text" data-field="chartData" data-idx="${idx}" placeholder="Dạng Nhãn:Số (vd: Làm tay:120p; Hỏi chung:65p; Đúng khung:20p)" value="${escapeAttr(serializeChartData(sc.chartData))}" />`;
    } else if (sc.layout === 'growth_line') {
      bodyHtml = `<div class="scene-item-grid">
        <input type="text" data-field="trendBadge" data-idx="${idx}" placeholder="Nhãn xu hướng (vd: +115% ĐỘ SẮC)" value="${escapeAttr(sc.trendBadge)}" />
        <input type="text" data-field="chartData" data-idx="${idx}" placeholder="Nhãn:Số (vd: Bản 1:40%; Chốt:96%)" value="${escapeAttr(serializeChartData(sc.chartData))}" />
      </div>`;
    } else if (sc.layout === 'tree_branch') {
      bodyHtml = `<input type="text" data-field="rootLabel" data-idx="${idx}" placeholder="Nút gốc trên cùng" value="${escapeAttr(sc.rootLabel)}" style="margin-bottom:6px;" />
        <input type="text" data-field="branches" data-idx="${idx}" placeholder="Các nhánh (Nhánh:Mô tả; Nhánh 2:Mô tả)" value="${escapeAttr(serializeBranches(sc.branches))}" />`;
    } else if (sc.layout === 'before_after') {
      bodyHtml = `<div class="scene-item-grid">
          <input type="text" data-field="beforeLabel" data-idx="${idx}" placeholder="Nhãn Trước" value="${escapeAttr(sc.beforeLabel)}" />
          <input type="text" data-field="afterLabel" data-idx="${idx}" placeholder="Nhãn Sau" value="${escapeAttr(sc.afterLabel)}" />
        </div>
        <div class="scene-item-grid">
          <input type="text" data-field="beforeText" data-idx="${idx}" placeholder="Nội dung Trước" value="${escapeAttr(sc.beforeText)}" />
          <input type="text" data-field="afterText" data-idx="${idx}" placeholder="Nội dung Sau" value="${escapeAttr(sc.afterText)}" />
        </div>`;
    } else if (sc.layout === 'chat_prompt') {
      bodyHtml = `<input type="text" data-field="chatHeader" data-idx="${idx}" placeholder="Tiêu đề khung chat" value="${escapeAttr(sc.chatHeader)}" style="margin-bottom:6px;" />
        <textarea rows="3" data-field="prompt" data-idx="${idx}" placeholder="Câu lệnh mẫu (dùng [ngoặc] để tô sáng)">${escapeAttr(sc.prompt)}</textarea>`;
    } else if (sc.layout === 'chat_duel') {
      bodyHtml = `<textarea rows="4" data-field="duel" data-idx="${idx}" placeholder="2 dòng: Nhãn | Câu hỏi | Trả lời AI | tốt hoặc xấu">${escapeAttr((sc.duel || []).map(d => `${d.label} | ${d.ask} | ${d.reply} | ${d.good ? 'tốt' : 'xấu'}`).join('\n'))}</textarea>
        <p class="hint" style="margin:4px 0 0;">Nội dung chat là ví dụ minh họa. Muốn bằng chứng thật: bấm 🎬 Video/Ảnh để gắn clip quay màn hình chat thật.</p>`;
    } else if (sc.layout === 'checklist') {
      bodyHtml = `<input type="text" data-field="items" data-idx="${idx}" placeholder="Các mục cách nhau dấu chấm phẩy (;)" value="${escapeAttr((sc.items || []).join('; '))}" />`;
    } else if (sc.layout === 'comparison_table') {
      bodyHtml = `<input type="text" data-field="tableHeaders" data-idx="${idx}" placeholder="Tiêu đề cột (vd: Tiêu chí | Cũ | Mới)" value="${escapeAttr((sc.tableHeaders || []).join(' | '))}" style="margin-bottom:6px;" />
        <textarea rows="3" data-field="tableRows" data-idx="${idx}" placeholder="Mỗi dòng 1 hàng, các ô cách nhau dấu |">${escapeAttr((sc.tableRows || []).map(r => r.join(' | ')).join('\n'))}</textarea>`;
    } else if (sc.layout === 'multi_panel') {
      bodyHtml = `<textarea rows="3" data-field="panels" data-idx="${idx}" placeholder="Mỗi dòng 1 bảng: Tên bảng :: Ý 1; Ý 2">${escapeAttr((sc.panels || []).map(pn => `${pn.title} :: ${(pn.items || []).join('; ')}`).join('\n'))}</textarea>`;
    } else if (sc.layout === 'timeline') {
      bodyHtml = `<textarea rows="3" data-field="timelineSteps" data-idx="${idx}" placeholder="Mỗi dòng 1 mốc: B1 | Tiêu đề | Mô tả ngắn">${escapeAttr((sc.timelineSteps || []).map(st => `${st.tag} | ${st.title} | ${st.desc}`).join('\n'))}</textarea>`;
    } else {
      bodyHtml = `<p class="hint" style="margin:2px 0 4px;">Dùng tiêu đề làm câu chốt + tự gắn CTA Phần tiếp theo ở Tab 1.</p>`;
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
        <input type="text" data-field="title" data-idx="${idx}" placeholder="Tiêu đề cảnh" value="${escapeAttr(sc.title)}" />
        <input type="number" step="0.1" min="1.2" max="45" data-field="duration" data-idx="${idx}" title="Thời lượng (giây)" value="${Number(sc.duration).toFixed(1)}" />
      </div>
      ${bodyHtml}
      <details class="scene-details">
        <summary>Lời thoại cảnh #${idx + 1} (dùng để chia nhịp &amp; kiểm lỗi số liệu)</summary>
        <input type="text" data-field="voice" data-idx="${idx}" placeholder="Lời đọc cảnh này" value="${escapeAttr(sc.voice)}" />
        <input type="text" data-field="stamp" data-idx="${idx}" maxlength="16" placeholder="Dấu đỏ đóng lên cảnh (vd: BỊ NỊNH) — để trống nếu không dùng" value="${escapeAttr(sc.stamp || '')}" style="margin-top:6px;" />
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
      if (f === 'items') state.scenes[i].items = target.value.split(/[;|]/).map(s => s.trim()).filter(Boolean).slice(0, 4);
      else if (f === 'chartData') state.scenes[i].chartData = parseChartData(target.value);
      else if (f === 'branches') state.scenes[i].branches = parseBranches(target.value);
      else if (f === 'tableHeaders') state.scenes[i].tableHeaders = target.value.split('|').map(s => s.trim()).filter(Boolean).slice(0, 4);
      else if (f === 'tableRows') state.scenes[i].tableRows = target.value.split('\n').map(l => l.trim()).filter(Boolean).slice(0, 6).map(l => l.split('|').map(c => c.trim()));
      else if (f === 'panels') state.scenes[i].panels = target.value.split('\n').map(l => l.trim()).filter(Boolean).slice(0, 3).map(l => { const p = l.split('::'); return { title: (p[0] || '').trim(), items: (p[1] || '').split(/[;|]/).map(x => x.trim()).filter(Boolean) }; });
      else if (f === 'timelineSteps') state.scenes[i].timelineSteps = target.value.split('\n').map(l => l.trim()).filter(Boolean).slice(0, 5).map((l, k) => { const p = l.split('|'); return { tag: (p[0] || `B${k+1}`).trim(), title: (p[1] || '').trim(), desc: (p[2] || '').trim() }; });
      else if (f === 'duel') state.scenes[i].duel = normalizeDuel(target.value.split('\n').map(l => l.trim()).filter(Boolean).slice(0, 2).map(l => { const q = l.split('|').map(x => x.trim()); return { label: q[0], ask: q[1], reply: q[2], good: /^(tốt|good|true|đúng)$/i.test(q[3] || '') }; }));
      else if (f === 'duration') { state.scenes[i].duration = Math.max(1.2, Math.min(45, parseFloat(target.value) || 4.5)); recalcTimeline(); }
      else state.scenes[i][f] = target.value;
      state.activeSceneIdx = i; state.sceneProgress = 0.65;
      state.currentTime = state.scenes[i].startTime + state.scenes[i].duration * 0.65;
      if (f === 'layout' || f === 'duration') renderSceneEditorList();
    });
  });

  host.querySelectorAll('input[data-media-idx]').forEach(inp => {
    inp.addEventListener('change', e => {
      const i = Number(e.currentTarget.dataset.mediaIdx);
      const file = e.currentTarget.files && e.currentTarget.files[0];
      if (!file || !state.scenes[i]) return;
      if (file.type.startsWith('video/')) {
        const vid = document.createElement('video');
        vid.src = URL.createObjectURL(file); vid.muted = true; vid.loop = true; vid.playsInline = true; vid.setAttribute('playsinline', '');
        vid.onloadeddata = () => {
          state.scenes[i].mediaType = 'video'; state.scenes[i].videoEl = vid; state.scenes[i].imageObj = null;
          state.activeSceneIdx = i; state.sceneProgress = 0.5; renderSceneEditorList();
          showToast(`Đã gắn clip quay màn hình thật vào Cảnh #${i + 1}!`);
        };
        vid.load();
      } else {
        const reader = new FileReader();
        reader.onload = ev => {
          const img = new Image();
          img.onload = () => {
            state.scenes[i].mediaType = 'image'; state.scenes[i].imageObj = img; state.scenes[i].videoEl = null;
            state.activeSceneIdx = i; state.sceneProgress = 0.5; renderSceneEditorList();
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
      const sc = state.scenes[i]; if (!sc) return;
      if (sc.videoEl) { try { sc.videoEl.pause(); URL.revokeObjectURL(sc.videoEl.src); } catch (err) {} }
      sc.mediaType = null; sc.videoEl = null; sc.imageObj = null;
      renderSceneEditorList();
    });
  });

  host.querySelectorAll('button[data-del-idx]').forEach(btn => {
    btn.addEventListener('click', e => {
      const i = Number(e.currentTarget.dataset.delIdx);
      if (state.scenes.length <= 2) return;
      state.scenes.splice(i, 1);
      state.activeSceneIdx = Math.min(state.activeSceneIdx, state.scenes.length - 1);
      recalcTimeline(); renderSceneEditorList();
    });
  });

  host.querySelectorAll('button[data-preview-idx]').forEach(btn => {
    btn.addEventListener('click', e => {
      const i = Number(e.currentTarget.dataset.previewIdx);
      stopPlayback();
      state.activeSceneIdx = i; state.sceneProgress = 0.68;
      state.currentTime = state.scenes[i].startTime + state.scenes[i].duration * 0.68;
      triggerSceneCameraCut(i); playSfx('pop');
    });
  });
}

let rotateOffset = 0;
function rotateAllLayoutsWithoutRepeat() {
  rotateOffset++;
  const visualPool = ['bar_chart', 'tree_branch', 'growth_line', 'before_after', 'chat_prompt', 'chat_duel', 'checklist', 'comparison_table', 'multi_panel', 'timeline'];
  let prev = '';
  state.scenes.forEach((sc, idx) => {
    if (idx === state.scenes.length - 1) sc.layout = 'closing_quote';
    else if (idx === 0) sc.layout = 'big_stat';
    else {
      let cand = visualPool[(idx + rotateOffset) % visualPool.length];
      if (cand === prev) cand = visualPool[(idx + rotateOffset + 1) % visualPool.length];
      sc.layout = cand;
    }
    prev = sc.layout;
  });
  renderSceneEditorList();
  showToast('Đã xoay vòng 8 kiểu đồ họa (không lặp cảnh liền kề)!');
}

function loadPreset(presetKey) {
  const p = PRESETS[presetKey] || PRESETS.ai_growth_demo;
  state.seriesTag = p.series; state.nextTopic = p.nextTopic;
  if (p.ctaLabel !== undefined) {
    state.ctaLabel = p.ctaLabel;
    const cInp = document.getElementById('ctaLabelInput');
    if (cInp) cInp.value = p.ctaLabel;
  }
  state.hookVariants = p.hookVariants.map(v => Object.assign({}, v));
  state.activeHookIdx = 0;

  const sInp = document.getElementById('seriesTagInput');
  const nInp = document.getElementById('nextTopicInput');
  if (sInp) sInp.value = p.series;
  if (nInp) nInp.value = p.nextTopic;

  if (p.theme && THEMES[p.theme]) {
    state.theme = p.theme;
    document.querySelectorAll('.theme-btn').forEach(b => b.classList.toggle('active', b.dataset.theme === p.theme));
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
  state.activeSceneIdx = 0; state.sceneProgress = 0.55; state.currentTime = 0;

  if (state.audioBuffer) {
    if (!autoSyncScenesBySilence(state.audioBuffer, getSelectedSpeed())) {
      syncScenesToAudioDuration(state.audioBuffer.duration, getSelectedSpeed());
    }
  } else recalcTimeline();

  renderHookVariants(); renderSceneEditorList();
  showToast(`Đã nạp ${p.series} (${state.scenes.length} cảnh • ${state.totalDuration.toFixed(0)}s)!`);
}

function applyScriptFromBox() {
  const inputEl = document.getElementById('scriptInput');
  const parsed = parseScriptText(inputEl ? inputEl.value : '');
  if (!parsed.length) return showToast('Chưa có nội dung kịch bản để nạp!');
  state.scenes = parsed;
  state.activeSceneIdx = 0; state.sceneProgress = 0.55; state.currentTime = 0;
  if (state.audioBuffer) {
    if (!autoSyncScenesBySilence(state.audioBuffer, getSelectedSpeed())) {
      syncScenesToAudioDuration(state.audioBuffer.duration, getSelectedSpeed());
    }
  } else recalcTimeline();
  generateHookVariantsFromCurrentScript();
  renderSceneEditorList();
  showToast(`Đã nạp ${parsed.length} cảnh (${state.totalDuration.toFixed(0)}s)!`);
}

function copyTextWithFallback(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.left = '-9999px';
        document.body.appendChild(ta); ta.focus(); ta.select();
        const ok = document.execCommand('copy'); ta.remove(); return ok;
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

  const ctaLblInp = document.getElementById('ctaLabelInput');
  if (ctaLblInp) ctaLblInp.addEventListener('input', e => { state.ctaLabel = e.target.value; });

  const nInp = document.getElementById('nextTopicInput');
  if (nInp) nInp.addEventListener('input', e => { state.nextTopic = e.target.value; });

  document.querySelectorAll('.cta-preset-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const b = e.currentTarget;
      state.ctaLabel = b.dataset.ctaLabel || '';
      state.nextTopic = b.dataset.ctaBody || '';
      if (ctaLblInp) ctaLblInp.value = state.ctaLabel;
      if (nInp) nInp.value = state.nextTopic;
      saveDraftSafe();
      showToast(`Đã đổi CTA: ${state.ctaLabel}`);
    });
  });

  const chkClean = document.getElementById('chkCleanNoWatermark');
  const wmRow = document.getElementById('optionalWatermarkRow');
  if (chkClean && wmRow) chkClean.addEventListener('change', () => wmRow.classList.toggle('hidden', chkClean.checked));

  const chkCap = document.getElementById('chkCaptions');
  if (chkCap) {
    state.captionsOn = chkCap.checked;
    chkCap.addEventListener('change', () => { state.captionsOn = chkCap.checked; });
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

  const btnAutoSpeech = document.getElementById('btnAutoSpeechTime');
  if (btnAutoSpeech) btnAutoSpeech.addEventListener('click', () => {
    state.scenes.forEach(s => { s.duration = estimateSpeechDuration(s.voice || s.title); });
    recalcTimeline(); renderSceneEditorList();
    showToast(`Đã tự tính thời lượng theo số từ thoại (${state.totalDuration.toFixed(1)}s)!`);
  });

  const btnAdd = document.getElementById('btnAddScene');
  if (btnAdd) btnAdd.addEventListener('click', () => {
    const insertAt = Math.max(1, state.scenes.length - 1);
    const prev = state.scenes[insertAt - 1]?.layout || '';
    const sc = normalizeScene({
      title: 'Cảnh đồ họa mới',
      note: 'Giải thích ngắn gọn dễ hiểu',
      duration: 5.0
    }, insertAt, state.scenes.length + 1, prev);
    state.scenes.splice(insertAt, 0, sc);
    state.activeSceneIdx = insertAt;
    recalcTimeline(); renderSceneEditorList();
    showToast(`Đã thêm Cảnh #${insertAt + 1} (tổng ${state.scenes.length} cảnh)!`);
  });

  const speedSel = document.getElementById('voiceSpeed');
  if (speedSel) speedSel.addEventListener('change', () => {
    state.playbackRate = getSelectedSpeed();
    if (state.audioBuffer) {
      if (!autoSyncScenesBySilence(state.audioBuffer, state.playbackRate)) {
        syncScenesToAudioDuration(state.audioBuffer.duration, state.playbackRate);
      }
      renderSceneEditorList();
      setAudioStatus(`✅ Đã nạp "${state.audioFileName}" (${(state.audioBuffer.duration / state.playbackRate).toFixed(1)}s @ ${state.playbackRate}x).`, true);
    }
  });

  const btnResync = document.getElementById('btnResyncSilence');
  if (btnResync) btnResync.addEventListener('click', () => {
    if (!state.audioBuffer) return showToast('Hãy nạp file âm thanh trước!');
    const ok = autoSyncScenesBySilence(state.audioBuffer, getSelectedSpeed());
    renderSceneEditorList();
    showToast(ok ? 'Đã khớp lại mốc cảnh theo khoảng lặng sóng âm!' : 'Không thấy khoảng lặng rõ, đã chia tỷ lệ theo độ dài câu.');
  });

  const scrub = document.getElementById('timelineScrub');
  if (scrub) {
    scrub.addEventListener('pointerdown', () => { state.isScrubbing = true; });
    scrub.addEventListener('pointerup', () => { state.isScrubbing = false; });
    scrub.addEventListener('input', e => {
      if (state.isPlaying) stopPlayback();
      seekToTime((Number(e.target.value) / 1000) * state.totalDuration);
      const bp = document.getElementById('btnPlayPause');
      if (bp) bp.textContent = state.currentTime > 0.1 ? '▶ Tiếp tục' : '▶ Phát thử';
    });
  }

  const btnCopyPrompt = document.getElementById('btnCopyPrompt');
  if (btnCopyPrompt) btnCopyPrompt.addEventListener('click', async () => {
    const promptText = `Hãy viết kịch bản video ngắn hoặc dài (tùy ý 5–20 cảnh cho video 25s đến 2 phút) theo đúng mảng JSON sau. QUY TẮC CHỮ TINH GỌN: Chữ hiện trên hình CHỈ ghi ý chính 3–6 từ (tiêu đề ≤ 32 ký tự, mỗi mục checklist/nhánh ≤ 36 ký tự), tuyệt đối không chép lại cả câu thoại dài lên màn hình; câu thoại đầy đủ để trong trường voice. NHỊP GIỮ CHÂN: hook ≤ 4 giây (câu mở ≤ 12 từ, nêu thẳng nỗi đau hoặc kết quả gây sốc, có thể thêm trường \"stamp\": \"BỊ NỊNH\" để đóng dấu đỏ), mỗi cảnh sau dài 3–5 giây (voice ≤ 12 từ/cảnh), nên có 1 cảnh chat_duel làm bằng chứng trực quan, cuối video có CTA kèm từ khóa để bình luận. Xoay vòng đa dạng kiểu đồ họa và KHÔNG lặp 2 cảnh liền kề: big_stat, bar_chart, growth_line, tree_branch, before_after, chat_prompt, chat_duel, checklist, comparison_table, multi_panel, timeline, closing_quote.
Ví dụ từng kiểu:
- big_stat: { "layout": "big_stat", "stat": "3X", "title": "Tiêu đề ngắn", "accent": "từ nhấn", "note": "1 dòng giải thích", "voice": "Lời đọc" }
- bar_chart: { "layout": "bar_chart", "title": "Tiêu đề", "chartData": [{"label":"Cũ","value":120,"unit":"p"},{"label":"Mới","value":20,"unit":"p"}], "voice": "Lời đọc" }
- growth_line: { "layout": "growth_line", "title": "Tiêu đề", "trendBadge": "+115%", "chartData": [{"label":"B1","value":40,"unit":"%"},{"label":"B2","value":95,"unit":"%"}], "voice": "Lời đọc" }
- tree_branch: { "layout": "tree_branch", "title": "Tiêu đề", "rootLabel": "GỐC", "branches": [{"title":"Nhánh 1","sub":"Ý ngắn"},{"title":"Nhánh 2","sub":"Ý ngắn"},{"title":"Nhánh 3","sub":"Ý ngắn"}], "voice": "Lời đọc" }
- comparison_table: { "layout": "comparison_table", "title": "Tiêu đề", "tableHeaders": ["Tiêu chí","Cũ","Mới"], "tableRows": [["Tốc độ","Chậm","Nhanh"]], "voice": "Lời đọc" }
- multi_panel: { "layout": "multi_panel", "title": "Tiêu đề", "panels": [{"title":"Bảng 1","items":["Ý 1","Ý 2"]},{"title":"Bảng 2","items":["Ý 3","Ý 4"]}], "voice": "Lời đọc" }
- timeline: { "layout": "timeline", "title": "Tiêu đề", "timelineSteps": [{"tag":"B1","title":"Bước 1","desc":"Ý ngắn"},{"tag":"B2","title":"Bước 2","desc":"Ý ngắn"}], "voice": "Lời đọc" }
- chat_duel: { \"layout\": \"chat_duel\", \"title\": \"Cùng ý tưởng, hai cách hỏi\", \"duel\": [{\"label\":\"HỎI THƯỜNG\",\"ask\":\"Câu hỏi ngắn\",\"reply\":\"AI khen chung chung\",\"good\":false},{\"label\":\"HỎI PHẢN BIỆN\",\"ask\":\"Câu hỏi ép nói thật\",\"reply\":\"3 điểm yếu cụ thể\",\"good\":true}], \"voice\": \"Lời đọc\" }\n- before_after / chat_prompt / checklist / closing_quote như chuẩn cũ.
Chủ đề & độ dài mong muốn: [ĐIỀN CHỦ ĐỀ VÀ ĐỘ DÀI (VD: 30 GIÂY HOẶC 2 PHÚT)]`;
    const ok = await copyTextWithFallback(promptText);
    showToast(ok ? 'Đã copy Prompt chuẩn v9 (hỗ trợ biểu đồ, nhánh cây & video dài)!' : 'Không tự copy được.');
  });

  const btnCopyVoice = document.getElementById('btnCopyVoiceover');
  if (btnCopyVoice) btnCopyVoice.addEventListener('click', async () => {
    if (!state.scenes.length) return showToast('Chưa có kịch bản!');
    const voiceText = state.scenes.map(s => (s.voice || s.title || '').trim()).filter(Boolean).join('\n\n');
    const ok = await copyTextWithFallback(voiceText);
    showToast(ok ? 'Đã copy toàn bộ lời thoại (dán thẳng vào ElevenLabs)!' : 'Không tự copy được.');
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

  // Auto-save draft (including custom Tap-to-Sync durations & cues!)
  function saveDraftSafe() {
    try {
      localStorage.setItem('rs3d_v9_draft', JSON.stringify({
        theme: state.theme,
        seriesTag: state.seriesTag,
        ctaLabel: state.ctaLabel,
        nextTopic: state.nextTopic,
        scriptRaw: document.getElementById('scriptInput')?.value || '',
        timings: state.scenes.map(s => ({ d: s.duration, c: s.cues || null }))
      }));
    } catch (e) {}
  }
  window.__rsSaveDraft = saveDraftSafe;

  ['seriesTagInput', 'ctaLabelInput', 'nextTopicInput', 'scriptInput'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', saveDraftSafe);
  });
  document.querySelectorAll('.theme-btn').forEach(b => b.addEventListener('click', saveDraftSafe));

  if (!isLight2dMode()) initThreeStage();
  else { state.webglReady = false; updateLibStatusBadge(); }
  const engSel = document.getElementById('renderEngineMode');
  if (engSel) engSel.addEventListener('change', () => {
    if (!isLight2dMode() && !state.webglReady) initThreeStage();
    updateLibStatusBadge();
    showToast(isLight2dMode() ? 'Đã chuyển: 3D Phối cảnh nhẹ (Chống đen khung)' : 'Đã bật: WebGL 3D (Three.js)');
  });
  let restored = false;
  try {
    const rawDraft = localStorage.getItem('rs3d_v9_draft');
    if (rawDraft) {
      const d = JSON.parse(rawDraft);
      if (d && d.scriptRaw && d.scriptRaw.trim().length > 10) {
        if (d.theme && THEMES[d.theme]) {
          state.theme = d.theme;
          document.querySelectorAll('.theme-btn').forEach(b => b.classList.toggle('active', b.dataset.theme === d.theme));
          updateThreeTheme(d.theme);
        }
        if (d.seriesTag !== undefined) { state.seriesTag = d.seriesTag; if (sInp) sInp.value = d.seriesTag; }
        if (d.ctaLabel !== undefined) { state.ctaLabel = d.ctaLabel; if (ctaLblInp) ctaLblInp.value = d.ctaLabel; }
        if (d.nextTopic !== undefined) { state.nextTopic = d.nextTopic; if (nInp) nInp.value = d.nextTopic; }
        const scInp = document.getElementById('scriptInput');
        if (scInp) scInp.value = d.scriptRaw;
        applyScriptFromBox();
        if (Array.isArray(d.timings) && d.timings.length === state.scenes.length) {
          d.timings.forEach((tm, i) => {
            if (tm && Number(tm.d) > 0) state.scenes[i].duration = Number(tm.d);
            if (tm && Array.isArray(tm.c)) state.scenes[i].cues = tm.c;
          });
          recalcTimeline();
          renderSceneEditorList();
         
        }
        restored = true;
      }
    }
  } catch (e) {}
  if (!restored) {
    try { loadPreset('ai_khen_ao_v2'); } catch (e) { setExportStatus(`⚠️ Lỗi nạp mẫu: ${e.message || e}`); }
  }

  window.addEventListener('error', e => setExportStatus(`⚠️ Lỗi JS: ${e.message || 'Không rõ'}`));
  window.addEventListener('unhandledrejection', e => setExportStatus(`⚠️ Lỗi tác vụ: ${e.reason?.message || e.reason || 'Không rõ'}`));

  state.rafId = requestAnimationFrame(animationLoop);
}

if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', bootApp);
else bootApp();
