/* ==========================================================================
   C++ 互動教學庫共用導覽、離線搜尋、雙主題同步與考場防複製引擎
   100% 離線可用（file:// 與 GitHub Pages 皆適用）
   ========================================================================== */
(function () {
  'use strict';

  const THEME_KEY = 'cpp_theme';
  const PROGRESS_KEY = 'cpp_review_progress';

  // 全 C++ 教學庫單一課程資料源（供入口頁、上下頁導覽、離線速查搜尋共用）
  const CPP_CURRICULUM = [
    // ── 第一階段：基礎語法與運算 ──
    {
      id: '1_BasicIO',
      num: '01',
      group: '基礎語法與運算',
      groupId: 'basics',
      icon: '🖥️',
      title: '基礎輸入輸出',
      path: '1_BasicIO/index.html',
      tag: 'Basic I/O',
      desc: '探索資料型別記憶體配置、cout/cin 運作機制，以及 setprecision 與 fixed 的格式化魔法。',
      keywords: 'cout cin iostream iomanip fixed setprecision int double long long overflow 溢位 記憶體 型別 格式化 輸出 輸入'
    },
    {
      id: '2_OperatorOperand',
      num: '02',
      group: '基礎語法與運算',
      groupId: 'basics',
      icon: '➕',
      title: '運算元與運算子',
      path: '2_OperatorOperand/index.html',
      tag: 'Operators',
      desc: '整數除法陷阱、取餘數 %、前置/後置遞增 ++i / i++ 與運算子優先順序視覺化拆解。',
      keywords: 'operator 運算子 除法 取餘數 mod % ++ -- 前置 後置 優先順序 複合指定 += -='
    },
    {
      id: '14_bitwise',
      num: '03',
      group: '基礎語法與運算',
      groupId: 'basics',
      icon: '🧮',
      title: '位元運算',
      path: '14_bitwise/index.html',
      tag: 'Bitwise',
      desc: '深入二進位世界，探索 AND (&)、OR (|)、XOR (^)、NOT (~) 以及左移 << 右移 >> 的底層操作。',
      keywords: 'bitwise 位元 二進位 AND OR XOR NOT & | ^ ~ << >> 左移 右移 奇偶 2的次方 mask 遮罩'
    },
    {
      id: '3_ScienceExpress',
      num: '04',
      group: '基礎語法與運算',
      groupId: 'basics',
      icon: '🔬',
      title: '科學記號與運算式',
      path: '3_ScienceExpress/index.html',
      tag: 'Expressions',
      desc: '數值型別隱含轉換、浮點數精度誤差，以及科學記號 (1e9 / 1e-6) 的呈現與計算。',
      keywords: 'scientific notation 科學記號 1e9 double float 浮點數 誤差 型別轉換 cast static_cast'
    },

    // ── 第二階段：邏輯與流程控制 ──
    {
      id: '4_boolean_truthtable',
      num: '05',
      group: '邏輯與流程控制',
      groupId: 'flow',
      icon: '📊',
      title: '布林與真值表',
      path: '4_boolean_truthtable/index.html',
      tag: 'Boolean Logic',
      desc: 'true/false 的底層數值、動態真值表連動、笛摩根定律，以及短路求值 (Short-Circuit) 動畫。',
      keywords: 'bool boolean true false && || ! 真值表 邏輯運算 短路求值 short-circuit 笛摩根'
    },
    {
      id: '5_judgement',
      num: '06',
      group: '邏輯與流程控制',
      groupId: 'flow',
      icon: '🔀',
      title: '判斷結構',
      path: '5_judgement/index.html',
      tag: 'Control Flow',
      desc: 'if-else 分岔路、else-if 提前跳出機制，以及 switch-case 忘記寫 break 的瀑布效應。',
      keywords: 'if else elseif switch case break default 判斷 分支 三元運算子 ?:'
    },
    {
      id: '6_loop_for',
      num: '07',
      group: '邏輯與流程控制',
      groupId: 'flow',
      icon: '🔄',
      title: 'for 迴圈',
      path: '6_loop/forloop.html',
      tag: 'for Loop',
      desc: 'for 迴圈初始化、條件判斷與遞增執行順序，以及 break / continue 的控制差異。',
      keywords: 'for loop 迴圈 break continue 計數器 初始化 遞增'
    },
    {
      id: '6_loop_while',
      num: '08',
      group: '邏輯與流程控制',
      groupId: 'flow',
      icon: '🔁',
      title: 'while 迴圈',
      path: '6_loop/whileloop.html',
      tag: 'while Loop',
      desc: 'while 條件判斷時機、不確定次數輸入 (while(cin >> x))，以及避免無窮迴圈。',
      keywords: 'while do-while 迴圈 EOF 無窮迴圈 條件判斷'
    },
    {
      id: '6_loop_nested',
      num: '09',
      group: '邏輯與流程控制',
      groupId: 'flow',
      icon: '🔂',
      title: '巢狀迴圈',
      path: '6_loop/nestedloop.html',
      tag: 'Nested Loops',
      desc: '深入理解內外層迴圈的連動運作機制、九九乘法表與星號圖形座標規律。',
      keywords: 'nested loop 巢狀迴圈 雙層迴圈 圖形 印星星 i j'
    },

    // ── 第三階段：陣列與經典演算法 ──
    {
      id: '7_1Darray',
      num: '10',
      group: '陣列與經典演算法',
      groupId: 'algo',
      icon: '📦',
      title: '一維陣列',
      path: '7_1Darray/index.html',
      tag: '1D Arrays',
      desc: '連續記憶體透視、範圍 for 迴圈走訪，以及陣列越界 (Out of Bounds) 的危險。',
      keywords: 'array 陣列 index 索引 記憶體 越界 out of bounds range-based for'
    },
    {
      id: '8_presum',
      num: '11',
      group: '陣列與經典演算法',
      groupId: 'algo',
      icon: '📈',
      title: '前綴和 (Prefix Sum)',
      path: '8_Palindrome/presum.html',
      tag: 'Prefix Sum',
      desc: '前綴和陣列建表教學，與 O(1) 區間和相減公式 presum[R] - presum[L-1] 視覺化。',
      keywords: 'prefix sum 前綴和 區間和 presum 查詢 優化 O(1)'
    },
    {
      id: '8_palindrome',
      num: '12',
      group: '陣列與經典演算法',
      groupId: 'algo',
      icon: '🪞',
      title: '迴文與雙指標',
      path: '8_Palindrome/palindrome.html',
      tag: 'Two Pointers',
      desc: '雙指標 (left / right) 對撞檢查迴文的字串處理與對稱索引邏輯分析。',
      keywords: 'palindrome 迴文 雙指標 two pointers 對稱 left right'
    },
    {
      id: '9_Sorting',
      num: '13',
      group: '陣列與經典演算法',
      groupId: 'algo',
      icon: '📶',
      title: '排序演算法',
      path: '9_Sorting/index.html',
      tag: 'Sorting',
      desc: '六大排序法 (Bubble, Selection, Insertion, Quick, Merge 等) 動畫解析與 Big O 競速賽。',
      keywords: 'sort 排序 bubble selection insertion quick merge Big O 時間複雜度 std::sort'
    },

    // ── 第四階段：字元、字串與資料流 ──
    {
      id: '10_char',
      num: '14',
      group: '字元、字串與資料流',
      groupId: 'string',
      icon: '🔤',
      title: '字元型態與 ASCII',
      path: '10_char/index.html',
      tag: 'char & ASCII',
      desc: 'ASCII 碼透視、大小寫轉換運算、字元數字轉整數 (c - \'0\')，與單雙引號記憶體對比。',
      keywords: 'char ASCII 大小寫 轉換 \'0\' \'A\' \'a\' isalpha isdigit toupper tolower 單引號 雙引號'
    },
    {
      id: '11_String',
      num: '15',
      group: '字元、字串與資料流',
      groupId: 'string',
      icon: '🧵',
      title: '字串處理 (std::string)',
      path: '11_String/index.html',
      tag: 'std::string',
      desc: 'cin vs getline 緩衝區換行陷阱、substr 切割、find 搜尋、動態擴容與字元過濾。',
      keywords: 'string getline cin.ignore substr find length size push_back 字串 切割 空白 換行陷阱'
    },
    {
      id: '15_DataStream',
      num: '16',
      group: '字元、字串與資料流',
      groupId: 'string',
      icon: '🌊',
      title: '資料流觀念：cin vs string vs stringstream',
      path: '15_DataStream/index.html',
      tag: 'Data Streams',
      desc: '徹底搞懂標準輸入流 cin、記憶體字串 string 與字串流 stringstream 的分工與轉換。',
      keywords: 'cin string stringstream sstream 資料流 緩衝區 buffer getline 混用陷阱'
    },
    {
      id: '16_StringStream',
      num: '17',
      group: '字元、字串與資料流',
      groupId: 'string',
      icon: '🛠️',
      title: 'stringstream 瑞士刀實驗室',
      path: '16_StringStream/index.html',
      tag: 'stringstream',
      desc: '除了切空白，還能依逗號分割 CSV、型別互轉、格式化組裝，以及 ss.clear() 重複使用陷阱。',
      keywords: 'stringstream sstream split 切割 CSV delimiter getline ss.clear ss.str 型別轉換 格式化'
    },

    // ── 第五階段：綜合實戰與情境題 ──
    {
      id: '12_CaesarCipher',
      num: 'P1',
      group: '綜合實戰與情境題',
      groupId: 'practice',
      icon: '🔐',
      title: '綜合實戰：凱撒密碼',
      path: '12_CaesarCipher/index.html',
      tag: 'Caesar Cipher',
      desc: 'ASCII 位移溢位陷阱、字元分類過濾、取餘數循環公式推導與加解密完整實戰。',
      keywords: 'caesar cipher 凱撒密碼 加密 解密 ASCII 位移 取餘數 % 26'
    },
    {
      id: 'extra3_6',
      num: 'P2',
      group: '綜合實戰與情境題',
      groupId: 'practice',
      icon: '🚨',
      title: '情境題：全球應急協議的啟動',
      path: 'Questions/extra3-6 全球應急協議的啟動.html',
      tag: 'Logic Gate',
      desc: '結合多條件布林邏輯與權限判斷的實體控制面板互動模擬。',
      keywords: 'extra3-6 全球應急協議 布林 邏輯判斷 條件 控制面板 情境題'
    },
    {
      id: 'zj_a355',
      num: 'P3',
      group: '綜合實戰與情境題',
      groupId: 'practice',
      icon: '🕵️',
      title: 'ZeroJudge a355：秘密結社的藏頭情報',
      path: 'Questions/zerojudge_a355.html',
      tag: 'ZeroJudge a355',
      desc: '單步執行實驗室！練習整行讀取、字串切詞與擷取關鍵字元的實戰演練。',
      keywords: 'zerojudge a355 秘密結社 藏頭情報 字串 stringstream getline 解題'
    },
    {
      id: 'zj_a356',
      num: 'P4',
      group: '綜合實戰與情境題',
      groupId: 'practice',
      icon: '🪄',
      title: 'ZeroJudge a356：魔法學院的古代咒語解析',
      path: 'Questions/a356.html',
      tag: 'ZeroJudge a356',
      desc: '互動式演算法除錯器！解析咒語字元統計、頻率比較與狀態追蹤。',
      keywords: 'zerojudge a356 魔法學院 古代咒語 字元統計 頻率 陣列 解題'
    },
    {
      id: 'zj_a357',
      num: 'P5',
      group: '綜合實戰與情境題',
      groupId: 'practice',
      icon: '🌊',
      title: 'ZeroJudge a357：深海探測器的資料解壓縮',
      path: 'Questions/a357.html',
      tag: 'ZeroJudge a357',
      desc: '遊程解壓縮 (RLE) 單步除錯教學！練習字元與多位數字解析及重複輸出控制。',
      keywords: 'zerojudge a357 深海探測器 解壓縮 RLE 字串 數字解析 isdigit 解題'
    }
  ];

  // 曝露給入口頁使用
  window.CPP_CURRICULUM = CPP_CURRICULUM;

  // --------------------------------------------------------------------------
  // 1. 路徑解析（相容 file:// 與 GitHub Pages）
  // --------------------------------------------------------------------------
  function getCppRootPrefix() {
    const scripts = document.getElementsByTagName('script');
    for (let i = 0; i < scripts.length; i++) {
      const src = scripts[i].getAttribute('src') || '';
      if (src.includes('shared/cpp-nav.js')) {
        return src.replace(/shared\/cpp-nav\.js.*$/, '');
      }
    }
    return './';
  }

  const ROOT_PREFIX = getCppRootPrefix();

  function detectCurrentUnit() {
    const href = decodeURIComponent(window.location.pathname).replace(/\\/g, '/');
    for (let i = 0; i < CPP_CURRICULUM.length; i++) {
      if (href.endsWith('/' + CPP_CURRICULUM[i].path) || href.endsWith(CPP_CURRICULUM[i].path)) {
        return { unit: CPP_CURRICULUM[i], index: i };
      }
    }
    return { unit: null, index: -1 };
  }

  const IS_INDEX_PAGE = document.documentElement.hasAttribute('data-cpp-index') ||
    (ROOT_PREFIX === './' || ROOT_PREFIX === '') && /\/index\.html?$/i.test(window.location.pathname);

  // --------------------------------------------------------------------------
  // 2. 雙主題管理（預設淺色模式，localStorage 跨頁同步）
  // --------------------------------------------------------------------------
  function getSavedTheme() {
    try {
      const t = localStorage.getItem(THEME_KEY);
      if (t === 'dark' || t === 'light') return t;
    } catch (_) {}
    return 'light'; // 預設淺色模式
  }

  function applyTheme(theme) {
    const valid = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', valid);
    try {
      localStorage.setItem(THEME_KEY, valid);
    } catch (_) {}

    const btn = document.getElementById('cppThemeToggleBtn');
    if (btn) {
      btn.textContent = valid === 'dark' ? '☀️ 淺色模式' : '🌙 深色模式';
      btn.setAttribute('aria-label', valid === 'dark' ? '切換為淺色模式' : '切換為深色模式');
    }

    // 同步部分新頁內建的主題按鈕文字（若有）
    const legacyToggle = document.getElementById('themeToggle') || document.getElementById('themeBtn');
    if (legacyToggle && legacyToggle !== btn) {
      legacyToggle.textContent = valid === 'dark' ? '☀️ 亮色模式' : '🌙 深色模式';
    }

    window.dispatchEvent(new CustomEvent('cpp-theme-change', { detail: { theme: valid } }));
  }

  // 立即套用主題避免閃爍
  applyTheme(getSavedTheme());

  window.CPP_THEME = {
    get: getSavedTheme,
    set: applyTheme,
    toggle: function () {
      applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    }
  };

  // --------------------------------------------------------------------------
  // 3. 自學複習進度管理 (localStorage)
  // --------------------------------------------------------------------------
  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveProgress(map) {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  window.CPP_PROGRESS = {
    load: loadProgress,
    isDone: function (id) { return !!loadProgress()[id]; },
    toggle: function (id) {
      const p = loadProgress();
      if (p[id]) delete p[id];
      else p[id] = Date.now();
      saveProgress(p);
      return !!p[id];
    },
    reset: function () {
      saveProgress({});
    }
  };

  // --------------------------------------------------------------------------
  // 4. 注入共用頂部導覽列、本頁目錄、離線搜尋彈窗、底部上下頁
  // --------------------------------------------------------------------------
  function buildTopbar(current) {
    const indexUrl = ROOT_PREFIX + 'index.html';
    const rootPortalUrl = ROOT_PREFIX + '../index.html';
    const theme = getSavedTheme();

    const breadcrumbHTML = current.unit
      ? `<span class="cpp-breadcrumb">
           <span>/</span>
           <a href="${indexUrl}">${current.unit.group}</a>
           <span>/</span>
           <span class="cpp-breadcrumb-current">${current.unit.num}. ${current.unit.title}</span>
         </span>`
      : `<span class="cpp-breadcrumb">
           <span>/</span>
           <a href="${rootPortalUrl}">回全科總入口</a>
         </span>`;

    const tocBtnHTML = IS_INDEX_PAGE
      ? ''
      : `<div class="cpp-toc-wrap">
           <button type="button" class="cpp-nav-btn" id="cppTocBtn" aria-expanded="false" aria-haspopup="true">📑 本頁章節</button>
           <div class="cpp-toc-menu" id="cppTocMenu" role="menu"></div>
         </div>`;

    const header = document.createElement('nav');
    header.className = 'cpp-topbar';
    header.setAttribute('aria-label', 'C++ 教學庫主導覽');
    header.innerHTML = `
      <div class="cpp-topbar-inner">
        <div class="cpp-topbar-left">
          <a href="${indexUrl}" class="cpp-brand">
            <span class="cpp-brand-badge">C++</span>
            <span>互動教學與考場參考庫</span>
          </a>
          ${breadcrumbHTML}
        </div>
        <div class="cpp-topbar-actions">
          <button type="button" class="cpp-nav-btn" id="cppSearchOpenBtn">
            🔍 速查 <span class="cpp-kbd">Ctrl+K</span>
          </button>
          ${tocBtnHTML}
          <button type="button" class="cpp-nav-btn" id="cppThemeToggleBtn">
            ${theme === 'dark' ? '☀️ 淺色模式' : '🌙 深色模式'}
          </button>
        </div>
      </div>
    `;

    document.body.insertAdjacentElement('afterbegin', header);

    // 綁定主題切換
    document.getElementById('cppThemeToggleBtn').addEventListener('click', function () {
      window.CPP_THEME.toggle();
    });

    // 綁定本頁章節 TOC
    if (!IS_INDEX_PAGE) {
      setupPageToc();
    }
  }

  function setupPageToc() {
    const btn = document.getElementById('cppTocBtn');
    const menu = document.getElementById('cppTocMenu');
    if (!btn || !menu) return;

    const candidates = document.querySelectorAll(
      'main section[id] h2, .container .card h2, .container .section-title, section.section h2'
    );
    const items = [];
    const seen = new Set();

    candidates.forEach(function (el, idx) {
      const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (!text || text.length > 60 || seen.has(text)) return;
      seen.add(text);

      const target = el.closest('section[id]') || el;
      if (!target.id) {
        target.id = 'cpp-sec-' + (idx + 1);
      }
      items.push({ id: target.id, text: text });
    });

    if (items.length === 0) {
      btn.style.display = 'none';
      return;
    }

    menu.innerHTML = `<div class="cpp-toc-title">本頁快速跳轉 (${items.length})</div>` +
      items.map(function (it) {
        return `<a class="cpp-toc-item" href="#${it.id}">${escapeHtml(it.text)}</a>`;
      }).join('');

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    menu.addEventListener('click', function () {
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });

    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target) && e.target !== btn) {
        menu.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function buildSearchDialog() {
    const dialog = document.createElement('dialog');
    dialog.className = 'cpp-search-dialog';
    dialog.id = 'cppSearchDialog';
    dialog.setAttribute('aria-label', 'C++ 離線語法與單元速查');
    dialog.innerHTML = `
      <div class="cpp-search-header">
        <span>🔍</span>
        <input type="search" id="cppSearchInput" class="cpp-search-input"
               placeholder="輸入單元或語法關鍵字（如 getline、stringstream、sort、ASCII、<<）..." autocomplete="off" />
        <button type="button" class="cpp-search-close" id="cppSearchCloseBtn">ESC</button>
      </div>
      <div class="cpp-search-results" id="cppSearchResults"></div>
    `;
    document.body.appendChild(dialog);

    const openBtn = document.getElementById('cppSearchOpenBtn');
    const closeBtn = document.getElementById('cppSearchCloseBtn');
    const input = document.getElementById('cppSearchInput');
    const results = document.getElementById('cppSearchResults');

    function renderResults(query) {
      const q = (query || '').trim().toLowerCase();
      const terms = q ? q.split(/\s+/) : [];
      const matches = CPP_CURRICULUM.filter(function (u) {
        if (terms.length === 0) return true;
        const hay = (u.num + ' ' + u.title + ' ' + u.group + ' ' + u.tag + ' ' + u.desc + ' ' + u.keywords).toLowerCase();
        return terms.every(function (t) { return hay.includes(t); });
      });

      if (matches.length === 0) {
        results.innerHTML = `<div class="cpp-search-empty">找不到符合「${escapeHtml(query)}」的單元，試試看搜尋 <strong>cin</strong>、<strong>for</strong>、<strong>string</strong> 或 <strong>sort</strong>。</div>`;
        return;
      }

      results.innerHTML = matches.map(function (u, i) {
        const url = ROOT_PREFIX + u.path;
        return `
          <a class="cpp-search-item${i === 0 ? ' active' : ''}" href="${url}">
            <div class="cpp-search-item-top">
              <span class="cpp-search-item-title">${u.icon} ${u.num}. ${escapeHtml(u.title)}</span>
              <span class="cpp-search-item-group">${escapeHtml(u.group)}</span>
            </div>
            <div class="cpp-search-item-desc">${escapeHtml(u.desc)}</div>
          </a>
        `;
      }).join('');
    }

    function openSearch() {
      renderResults(input.value);
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      setTimeout(function () { input.focus(); input.select(); }, 20);
    }

    function closeSearch() {
      if (typeof dialog.close === 'function' && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }

    if (openBtn) openBtn.addEventListener('click', openSearch);
    closeBtn.addEventListener('click', closeSearch);

    // 點擊背景遮罩關閉
    dialog.addEventListener('click', function (e) {
      const rect = dialog.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) {
        closeSearch();
      }
    });

    input.addEventListener('input', function () {
      renderResults(input.value);
    });

    input.addEventListener('keydown', function (e) {
      const items = Array.from(results.querySelectorAll('.cpp-search-item'));
      if (items.length === 0) return;
      let idx = items.findIndex(function (el) { return el.classList.contains('active'); });
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (idx >= 0) items[idx].classList.remove('active');
        idx = (idx + 1) % items.length;
        items[idx].classList.add('active');
        items[idx].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (idx >= 0) items[idx].classList.remove('active');
        idx = (idx - 1 + items.length) % items.length;
        items[idx].classList.add('active');
        items[idx].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const target = items[idx >= 0 ? idx : 0];
        if (target) window.location.href = target.getAttribute('href');
      }
    });

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (dialog.open) closeSearch();
        else openSearch();
      }
    });
  }

  function buildUnitFooter(current) {
    if (current.unit) {
      const prev = current.index > 0 ? CPP_CURRICULUM[current.index - 1] : null;
      const next = current.index < CPP_CURRICULUM.length - 1 ? CPP_CURRICULUM[current.index + 1] : null;
      const done = window.CPP_PROGRESS.isDone(current.unit.id);

      const wrap = document.createElement('div');
      wrap.className = 'cpp-unit-footer';
      wrap.innerHTML = `
        <div class="cpp-pager">
          <div>
            ${prev ? `<a class="cpp-pager-link prev" href="${ROOT_PREFIX + prev.path}">
              <span class="cpp-pager-dir">← 上一單元</span>
              <span class="cpp-pager-name">${prev.num}. ${escapeHtml(prev.title)}</span>
            </a>` : ''}
          </div>
          <button type="button" class="cpp-done-btn${done ? ' is-done' : ''}" id="cppDoneToggleBtn">
            ${done ? '✅ 已完成複習' : '⬜ 標記為已複習'}
          </button>
          <div>
            ${next ? `<a class="cpp-pager-link next" href="${ROOT_PREFIX + next.path}">
              <span class="cpp-pager-dir">下一單元 →</span>
              <span class="cpp-pager-name">${next.num}. ${escapeHtml(next.title)}</span>
            </a>` : ''}
          </div>
        </div>
      `;
      document.body.appendChild(wrap);

      const doneBtn = document.getElementById('cppDoneToggleBtn');
      doneBtn.addEventListener('click', function () {
        const nowDone = window.CPP_PROGRESS.toggle(current.unit.id);
        doneBtn.classList.toggle('is-done', nowDone);
        doneBtn.textContent = nowDone ? '✅ 已完成複習' : '⬜ 標記為已複習';
      });
    }

    // 避免與已有自訂 footer 的新頁重複，若頁尾尚無 footer 則加上統一頁尾
    if (!document.querySelector('footer')) {
      const footer = document.createElement('footer');
      footer.className = 'cpp-site-footer';
      footer.innerHTML = '&copy; 2026 建中資訊科潘威歷師 C++ 互動教學庫 ｜ 離線自學與上機測驗參考版';
      document.body.appendChild(footer);
    }
  }

  // --------------------------------------------------------------------------
  // 5. 考場防複製保護（事件委派，涵蓋靜態與動態產生的程式碼區塊；不影響輸入框）
  // --------------------------------------------------------------------------
  function initAntiCopy() {
    let toast = document.getElementById('copyToast') || document.getElementById('cppCopyToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'cppCopyToast';
      toast.className = 'cpp-copy-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.textContent = '🔒 上機考／自學保護：程式碼區塊不支援複製，請動手理解並自行撰寫喔！';
      document.body.appendChild(toast);
    }

    let timer = null;
    function showToast() {
      toast.classList.add('show');
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        toast.classList.remove('show');
      }, 2400);
    }

    function isEditable(el) {
      if (!el || el.nodeType !== 1) return false;
      const tag = el.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
    }

    const PROTECTED_SELECTOR = [
      '.cpp-no-copy', '.no-copy', 'pre', 'code',
      '.code-block', '.code-block-protected', '.code-box', '.code-panel',
      '.code-line', '.code-sm', '.inline-code', '.cheat-code', '.bool-cpp',
      '.mono', '.cpanel', '.mini-code',
      '.dbg-code-body', '.dbg-code-list', '.dbg-code-pane', '.debug-code-body',
      '.ac-code-pre', '.sample-pre', '.solution-pre',
      '.console', '.console-box', '.console-out', '.console-output',
      '.expr', '.pg-expr', '.prec-expr', '.sc-expr'
    ].join(', ');

    function isInsideProtected(node) {
      let el = node && node.nodeType === 3 ? node.parentElement : node;
      if (!el || typeof el.closest !== 'function') return false;
      return !!el.closest(PROTECTED_SELECTOR);
    }

    function selectionTouchesProtected() {
      const sel = window.getSelection ? window.getSelection() : null;
      if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return false;
      if (isInsideProtected(sel.anchorNode) || isInsideProtected(sel.focusNode)) return true;
      const range = sel.getRangeAt(0);
      const ancestor = range.commonAncestorContainer;
      if (isInsideProtected(ancestor)) return true;
      if (ancestor && ancestor.nodeType === 1 && ancestor.querySelector) {
        const nodes = ancestor.querySelectorAll(PROTECTED_SELECTOR);
        for (let i = 0; i < nodes.length; i++) {
          if (sel.containsNode(nodes[i], true)) return true;
        }
      }
      return false;
    }

    // 使用捕獲階段事件委派：動態生成的程式碼行也會 100% 受到保護
    ['selectstart', 'contextmenu', 'dragstart'].forEach(function (evt) {
      document.addEventListener(evt, function (e) {
        if (isEditable(e.target)) return;
        if (isInsideProtected(e.target)) {
          e.preventDefault();
          showToast();
        }
      }, true);
    });

    ['copy', 'cut'].forEach(function (evt) {
      document.addEventListener(evt, function (e) {
        if (isEditable(e.target) || isEditable(document.activeElement)) return;
        if (!IS_INDEX_PAGE || isInsideProtected(e.target) || selectionTouchesProtected()) {
          e.preventDefault();
          if (e.clipboardData) {
            e.clipboardData.setData('text/plain', '');
          }
          showToast();
        }
      }, true);
    });

    // 攔截複製 / 檢視原始碼 / 另存新檔快捷鍵（放行 Ctrl+K 速查與輸入框編輯）
    document.addEventListener('keydown', function (e) {
      if (isEditable(document.activeElement)) return;
      const key = (e.key || '').toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      if (mod && key === 'k') return;
      if (
        (mod && ['c', 'x', 'u', 's'].includes(key)) ||
        (!IS_INDEX_PAGE && mod && key === 'a') ||
        e.key === 'F12' ||
        (mod && e.shiftKey && ['i', 'j', 'c'].includes(key))
      ) {
        e.preventDefault();
        showToast();
      }
    }, true);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --------------------------------------------------------------------------
  // 6. 同步新頁內建的主題切換按鈕（例如 15_DataStream / 16_StringStream / ZeroJudge）
  // --------------------------------------------------------------------------
  function bridgeLegacyThemeButtons() {
    const legacyBtn = document.getElementById('themeToggle') || document.getElementById('themeBtn');
    if (legacyBtn) {
      // 延後一點讓原頁監聽器掛載完，再監聽點擊以同步至 cpp_theme
      legacyBtn.addEventListener('click', function () {
        setTimeout(function () {
          const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
          try { localStorage.setItem(THEME_KEY, cur); } catch (_) {}
          const topBtn = document.getElementById('cppThemeToggleBtn');
          if (topBtn) {
            topBtn.textContent = cur === 'dark' ? '☀️ 淺色模式' : '🌙 深色模式';
          }
        }, 10);
      });
    }
  }

  // --------------------------------------------------------------------------
  // 7. 啟動初始化
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', function () {
    const current = detectCurrentUnit();
    buildTopbar(current);
    buildSearchDialog();
    buildUnitFooter(current);
    initAntiCopy();
    bridgeLegacyThemeButtons();
    // 再次確保主題按鈕文字與狀態一致（覆蓋新頁 DOMContentLoaded 時可能寫入的預設值）
    setTimeout(function () {
      applyTheme(getSavedTheme());
    }, 0);
  });
})();
