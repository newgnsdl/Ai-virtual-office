/* =========================================================
   명훈 × 만두 스튜디오 — 1인 AI 가상오피스
   ========================================================= */
(function () {
  'use strict';

  const KEYS = {
    memos: 'mandu-office:memos:v1',
    checks: 'mandu-office:checks:v1'
  };

  /* ---------------- 구성원 ---------------- */
  const MEMBERS = {
    myeonghun: { name: '명훈', role: '대표', initial: '명', color: '#7c8be6' },
    mandu:     { name: '만두', role: '비서', initial: '만', color: '#49b4ec' },
    jipsuni:   { name: '집순이', role: '급매 탐정', initial: '집', color: '#ef7fb1' },
    cheongyaki:{ name: '청약이', role: '공고 요정', initial: '청', color: '#b07fe8' },
    jjan:      { name: '짠순이', role: '포인트 요정', initial: '짠', color: '#f0b24a' },
    seri:      { name: '세리', role: '정산 담당', initial: '세', color: '#e8855a' },
    yogeumi:   { name: '요금이', role: '통신·구독 담당', initial: '요', color: '#7fb7c9' },
    giljabi:   { name: '길잡이', role: '여행 플래너', initial: '길', color: '#45b98a' },
    teunteuni: { name: '튼튼이', role: '건강 코치', initial: '튼', color: '#ff9a76' }
  };

  /* ---------------- 부서 데이터 ---------------- */
  const TEAMS = {
    ceo: {
      name: '대표실',
      emoji: '🏢',
      accent: '#3aa1dc',
      soft: '#eaf6ff',
      desc: '명훈 대표와 비서 만두가 오늘의 흐름을 총괄하는 곳',
      state: '업무 중',
      members: ['mandu', 'myeonghun'],
      cards: [
        {
          icon: '📋',
          title: '오늘의 총괄 브리핑',
          badge: '정리 완료',
          text: '아침 브리핑과 오늘의 일정·할 일을 비서 만두가 한눈에 정리했어요.',
          points: ['오늘 일정·할 일 요약', '팀별 진행 상황 모아보기', '대표님 확인 대기 항목 정리']
        },
        {
          icon: '🗓️',
          title: '오늘의 일정',
          badge: '진행 중',
          text: '아침 루틴 점검 → 급매 정기 점검 → 청약 공고 점검 순서로 하루가 흘러가요.',
          points: ['오전: 포인트 적립 루틴 · 급매 모니터링', '오전: 청약 공고 정기 점검', '저녁: 오늘의 루틴·일정 마무리']
        },
        {
          icon: '💬',
          title: '대표님 확인 대기',
          badge: '확인 대기',
          text: '팀에서 올라온 안건 중 대표님 결정이 필요한 항목을 모아 뒀어요.',
          points: ['확인이 필요한 항목은 각 부서 체크리스트의 「대표 확인 대기」 배지로 표시돼요']
        }
      ],
      checklist: [
        { id: 'ceo-1', text: '아침 브리핑 확인하기', done: true },
        { id: 'ceo-2', text: '오늘 일정·할 일 확인하기' },
        { id: 'ceo-3', text: '팀별 대표 확인 대기 항목 검토하기', wait: true }
      ]
    },
    estate: {
      name: '부동산·청약팀',
      emoji: '🏠',
      accent: '#e46aa0',
      soft: '#fff0f7',
      desc: '관심 단지 급매 모니터링과 청약 공고 정기 점검을 맡아요',
      state: '모니터링 중',
      members: ['jipsuni', 'cheongyaki'],
      cards: [
        {
          icon: '🏡',
          title: '관심 단지 급매 모니터링',
          badge: '매일 10:00',
          text: '관심 단지의 급매·저가 매물을 정해진 기준으로 매일 점검해요.',
          points: ['예산 범위·입주 가능 시기 기준으로 확인', '1층 제외 · 세안고 포함', '직전 기준선보다 낮은 매물만 알림']
        },
        {
          icon: '📑',
          title: '청약 공고 정기 점검',
          badge: '매일 10:30',
          text: '예비신혼·무주택 조건에 맞는 청약 공고를 매일 점검해요.',
          points: ['신혼희망타운·공공분양·임의공급 공고 확인', '마감 임박 공고 자격 점검', '접수 일정과 준비물 정리']
        }
      ],
      checklist: [
        { id: 'est-1', text: '오늘의 급매 정기 점검 돌리기', done: true },
        { id: 'est-2', text: '신규 매물·호가 변동 정리하기' },
        { id: 'est-3', text: '청약 공고 정기 점검 돌리기' },
        { id: 'est-4', text: '마감 임박 공고 자격 확인하기', wait: true }
      ]
    },
    life: {
      name: '생활·재무팀',
      emoji: '🪙',
      accent: '#e0a033',
      soft: '#fff8e8',
      desc: '포인트 적립 루틴, 연말정산·환급, 구독·통신 점검을 챙겨요',
      state: '점검 중',
      members: ['jjan', 'seri', 'yogeumi'],
      cards: [
        {
          icon: '🪙',
          title: '매일 포인트 적립 루틴',
          badge: '매일',
          text: '매일 아침 출석 체크와 포인트 적립 루틴을 빠짐없이 챙겨요.',
          points: ['출석 체크·퀴즈·적립 루틴 확인', '적립 내역을 한 줄로 정리해 보고']
        },
        {
          icon: '🧾',
          title: '연말정산·환급 정리',
          badge: '진행 중',
          text: '연말정산 서류와 환급 신청 진행 상황을 한곳에서 정리해요.',
          points: ['필요 서류 목록 정리', '신청 진행 단계 확인']
        },
        {
          icon: '📱',
          title: '구독·통신 점검',
          badge: '점검 중',
          text: '구독 서비스와 통신 요금제·할인 조건을 주기적으로 점검해요.',
          points: ['구독 서비스 이용 현황 점검', '통신 요금제·결합할인 조건 확인']
        }
      ],
      checklist: [
        { id: 'life-1', text: '오늘의 포인트 적립 루틴 수행하기', done: true },
        { id: 'life-2', text: '이번 주 구독·통신 요금 점검하기' },
        { id: 'life-3', text: '연말정산·환급 서류 정리 확인하기', wait: true }
      ]
    },
    travel: {
      name: '여행·건강팀',
      emoji: '✈️',
      accent: '#2fa377',
      soft: '#ecfaf3',
      desc: '하노이 겨울 여행 준비, 크리스마스 디너, 약·영양제 루틴을 맡아요',
      state: '준비 중',
      members: ['giljabi', 'teunteuni'],
      cards: [
        {
          icon: '✈️',
          title: '하노이 겨울 여행 준비',
          badge: '준비 중',
          text: '겨울 하노이 여행의 숙소와 하롱베이 당일 크루즈 예약을 마쳤고, 항공권 가격을 추적 중이에요.',
          points: ['숙소 예약 완료 (객실 요청 확인 중)', '하롱베이 당일 크루즈 예약 완료', '항공권 가격 추적 중']
        },
        {
          icon: '🎄',
          title: '크리스마스 디너 준비',
          badge: '예약 완료',
          text: '크리스마스 저녁 식사 예약을 확인하고 일정에 맞춰 준비하고 있어요.',
          points: ['예약 시간·인원 확인', '일정표에 함께 정리']
        },
        {
          icon: '💊',
          title: '약·영양제 루틴',
          badge: '매일 체크',
          text: '운동일·휴식일·주말 루틴에 맞춰 약과 영양제 복용을 체크해요.',
          points: ['운동일: 아침 유산균 · 식전·식후 영양제 · 운동 전후 보충', '휴식일: 기본 영양제만 가볍게', '주말: 필요 시 추가 복용']
        }
      ],
      checklist: [
        { id: 'trv-1', text: '하노이 숙소·크루즈 예약 확인하기', done: true },
        { id: 'trv-2', text: '항공권 가격 추적 확인하기' },
        { id: 'trv-3', text: '크리스마스 디너 준비 확인하기' },
        { id: 'trv-4', text: '오늘의 약·영양제 루틴 체크하기' }
      ]
    }
  };

  const TEAM_ORDER = ['ceo', 'estate', 'life', 'travel'];
  const TAB_KEYS = ['floor', 'chat', 'ceo', 'estate', 'life', 'travel'];

  /* ---------------- 사내 채팅방 시드 메시지 ---------------- */
  const SEED_MESSAGES = [
    { sender: 'mandu', time: '오전 7:40', text: '좋은 아침이에요, 대표님! 오늘의 총괄 브리핑 정리해 뒀어요. 오전에는 급매 정기 점검과 청약 공고 점검, 포인트 적립 루틴 순서로 차근차근 챙길게요.' },
    { sender: 'jipsuni', time: '오전 8:10', text: '관심 단지 급매 목록 점검 시작했어요. 기준에 맞는 매물만 추려서 대표실에 보고할게요.' },
    { sender: 'jjan', time: '오전 8:25', text: '오늘의 포인트 적립 루틴 돌리는 중이에요! 출석 체크도 잊지 않았어요.' },
    { sender: 'giljabi', time: '오전 8:40', text: '하노이 겨울 여행 체크리스트 업데이트했어요. 숙소와 하롱베이 당일 크루즈는 예약 완료, 항공권 가격은 계속 지켜보는 중이에요.' },
    { sender: 'teunteuni', time: '오전 8:50', text: '오늘은 운동하는 날! 약·영양제 루틴을 체크표에서 하나씩 확인해 주세요.' },
    { sender: 'cheongyaki', time: '오전 9:05', text: '청약 공고 정기 점검 준비 중이에요. 마감 임박 공고는 자격부터 꼼꼼히 볼게요.' },
    { sender: 'seri', time: '오전 9:12', text: '연말정산·환급 서류 정리 목록 갱신해 뒀어요. 확인이 필요한 항목은 대표실에 올려 둘게요.' },
    { sender: 'mandu', time: '오전 9:15', text: '팀별 보고 모아서 대표실에 정리 중이에요. 대표님 확인 대기 항목은 3건이에요!' }
  ];

  const QUICK_PHRASES = ['오늘 할 일 완료!', '인수인계 확인했어요', '수고했어요 💙', '내일 일정 알려줘'];

  const SENDER_ORDER = ['myeonghun', 'mandu', 'jipsuni', 'cheongyaki', 'jjan', 'seri', 'yogeumi', 'giljabi', 'teunteuni'];

  const STRIP = [
    { id: 'mandu', status: '일하는 중' },
    { id: 'jipsuni', status: '급매 모니터링 중' },
    { id: 'jjan', status: '적립 루틴 진행 중' },
    { id: 'giljabi', status: '여행 준비 중' }
  ];

  /* ---------------- 저장소 ---------------- */
  let memos = [];
  let checks = {};
  let selectedSender = 'myeonghun';
  let currentTab = null;

  function safeParse(raw, fallback) {
    try {
      const v = JSON.parse(raw);
      return v && typeof v === 'object' ? v : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function loadStore() {
    try { memos = safeParse(localStorage.getItem(KEYS.memos), []); } catch (e) { memos = []; }
    if (!Array.isArray(memos)) memos = [];
    memos = memos.filter(function (m) { return m && typeof m.text === 'string' && MEMBERS[m.sender]; });
    try { checks = safeParse(localStorage.getItem(KEYS.checks), {}); } catch (e) { checks = {}; }
  }

  function saveMemos() {
    try { localStorage.setItem(KEYS.memos, JSON.stringify(memos)); } catch (e) { /* 저장소를 못 쓰는 환경이면 이번 세션에만 유지 */ }
  }

  function saveChecks() {
    try { localStorage.setItem(KEYS.checks, JSON.stringify(checks)); } catch (e) { /* 무시 */ }
  }

  /* ---------------- 공통 헬퍼 ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function todayLabel() {
    try {
      return new Date().toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'short' });
    } catch (e) {
      return '';
    }
  }

  function formatTime(ts) {
    try {
      return new Date(ts).toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' });
    } catch (e) {
      return '';
    }
  }

  function senderLabel(key) {
    return key === 'myeonghun' ? '대표(나)' : MEMBERS[key].name;
  }

  /* ---------------- 요약 / 멤버 스트립 ---------------- */
  function renderMemberStrip() {
    const strip = $('#member-strip');
    strip.innerHTML = STRIP.map(function (s) {
      const m = MEMBERS[s.id];
      return '<span class="m-pill"><i style="background:' + m.color + '"></i>' +
        escapeHTML(m.name) + ' <small>' + escapeHTML(m.role) + ' · ' + escapeHTML(s.status) + '</small></span>';
    }).join('');
  }

  function isDone(item) {
    return Object.prototype.hasOwnProperty.call(checks, item.id) ? !!checks[item.id] : !!item.done;
  }

  function updateStats() {
    let remaining = 0;
    let wait = 0;
    TEAM_ORDER.forEach(function (key) {
      TEAMS[key].checklist.forEach(function (item) {
        if (!isDone(item)) {
          remaining += 1;
          if (item.wait) wait += 1;
        }
      });
    });
    const todoEl = $('#stat-todo');
    const turnEl = $('#stat-turn');
    const memoEl = $('#stat-memo');
    if (todoEl) todoEl.textContent = String(remaining);
    if (turnEl) turnEl.textContent = String(wait);
    if (memoEl) memoEl.textContent = String(memos.length);
  }

  function updateProgress(key) {
    const team = TEAMS[key];
    const total = team.checklist.length;
    const done = team.checklist.filter(isDone).length;
    const countEl = document.getElementById('prog-count-' + key);
    const barEl = document.getElementById('prog-bar-' + key);
    if (countEl) countEl.textContent = done + '/' + total;
    if (barEl) barEl.style.width = (total ? Math.round((done / total) * 100) : 0) + '%';
  }

  /* ---------------- 부서 탭 렌더 ---------------- */
  function renderDepts() {
    const root = $('#dept-root');
    root.innerHTML = TEAM_ORDER.map(function (key) {
      const team = TEAMS[key];
      const membersHTML = team.members.map(function (mid) {
        const m = MEMBERS[mid];
        return '<span class="m-chip"><span class="avatar" style="--c:' + m.color + '" aria-hidden="true">' +
          escapeHTML(m.initial) + '</span>' + escapeHTML(m.name) + ' <small>' + escapeHTML(m.role) + '</small></span>';
      }).join('');

      const cardsHTML = team.cards.map(function (card) {
        const points = card.points && card.points.length
          ? '<ul class="task-points">' + card.points.map(function (p) { return '<li>' + escapeHTML(p) + '</li>'; }).join('') + '</ul>'
          : '';
        return '<article class="task-card">' +
          '<div class="task-top"><div class="task-head">' +
          '<div class="task-icon" aria-hidden="true">' + card.icon + '</div>' +
          '<h3>' + escapeHTML(card.title) + '</h3></div>' +
          '<span class="badge">' + escapeHTML(card.badge) + '</span></div>' +
          '<p>' + escapeHTML(card.text) + '</p>' + points +
          '</article>';
      }).join('');

      const checklistHTML = team.checklist.map(function (item) {
        const done = isDone(item);
        return '<label class="check-item' + (done ? ' done' : '') + '">' +
          '<input type="checkbox" data-check-id="' + escapeHTML(item.id) + '"' + (done ? ' checked' : '') + '>' +
          '<span class="txt">' + escapeHTML(item.text) + '</span>' +
          (item.wait ? '<span class="wait-badge">대표 확인 대기</span>' : '') +
          '</label>';
      }).join('');

      const style = '--accent:' + team.accent + ';--soft:' + team.soft + ';';
      return '<section class="tab-panel dept-tab" id="tab-' + key + '" role="tabpanel" aria-labelledby="tabbtn-' + key + '" data-dept="' + key + '" style="' + style + '">' +
        '<div class="card dept-head" style="' + style + '">' +
          '<div class="dept-title"><div class="dept-emoji" aria-hidden="true">' + team.emoji + '</div>' +
            '<div><h2>' + escapeHTML(team.name) + '</h2><p>' + escapeHTML(team.desc) + '</p></div></div>' +
          '<div class="dept-side"><div class="dept-members">' + membersHTML + '</div>' +
            '<span class="state-badge"><i></i>' + escapeHTML(team.state) + '</span></div>' +
        '</div>' +
        '<div class="dept-layout">' +
          '<div class="cards">' + cardsHTML + '</div>' +
          '<div class="card checklist-card">' +
            '<div class="check-head"><h3>오늘의 체크리스트</h3>' +
              '<div class="progress"><span class="progress-bar"><i id="prog-bar-' + key + '"></i></span>' +
              '<span id="prog-count-' + key + '"></span></div></div>' +
            '<ul class="checklist">' + checklistHTML + '</ul>' +
          '</div>' +
        '</div>' +
      '</section>';
    }).join('');
  }

  function bindDeptEvents() {
    const root = $('#dept-root');
    root.addEventListener('change', function (e) {
      const cb = e.target.closest('input[type="checkbox"][data-check-id]');
      if (!cb) return;
      const id = cb.getAttribute('data-check-id');
      checks[id] = cb.checked;
      saveChecks();
      const label = cb.closest('.check-item');
      if (label) label.classList.toggle('done', cb.checked);
      TEAM_ORDER.forEach(function (key) {
        if (TEAMS[key].checklist.some(function (item) { return item.id === id; })) updateProgress(key);
      });
      updateStats();
    });
  }

  /* ---------------- 사내 채팅방 ---------------- */
  function buildMessageEl(msg, opts) {
    const sender = MEMBERS[msg.sender] ? msg.sender : 'mandu';
    const m = MEMBERS[sender];

    const wrap = document.createElement('div');
    wrap.className = 'msg' + (sender === 'myeonghun' ? ' mine' : '') + (opts && opts.memo ? ' memo' : '');
    if (opts && opts.memo) wrap.dataset.memoId = msg.id;

    const avatar = document.createElement('div');
    avatar.className = 'avatar' + (sender === 'mandu' ? ' mandu-avatar' : '');
    avatar.style.setProperty('--c', m.color);
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = m.initial;

    const body = document.createElement('div');
    body.className = 'msg-body';

    const meta = document.createElement('div');
    meta.className = 'msg-meta';
    const nameEl = document.createElement('span');
    nameEl.className = 'msg-name';
    nameEl.textContent = sender === 'myeonghun' ? '명훈 (대표)' : m.name;
    const roleEl = document.createElement('span');
    roleEl.className = 'msg-role';
    roleEl.textContent = m.role;
    meta.appendChild(nameEl);
    meta.appendChild(roleEl);

    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.textContent = msg.text;

    const foot = document.createElement('div');
    foot.className = 'msg-foot';
    const timeEl = document.createElement('span');
    timeEl.className = 'msg-time';
    timeEl.textContent = (opts && opts.memo) ? formatTime(msg.at) : msg.time;
    foot.appendChild(timeEl);

    if (opts && opts.memo) {
      const tag = document.createElement('span');
      tag.className = 'memo-tag';
      tag.textContent = '협업 메모';
      foot.appendChild(tag);

      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'memo-del';
      del.dataset.memoId = msg.id;
      del.setAttribute('aria-label', '협업 메모 삭제');
      del.textContent = '삭제';
      foot.appendChild(del);
    }

    body.appendChild(meta);
    body.appendChild(bubble);
    body.appendChild(foot);
    wrap.appendChild(avatar);
    wrap.appendChild(body);
    return wrap;
  }

  function renderChat(scrollToBottom) {
    const log = $('#chat-log');
    log.innerHTML = '';

    SEED_MESSAGES.forEach(function (msg) {
      log.appendChild(buildMessageEl(msg, null));
    });

    memos.forEach(function (memo) {
      log.appendChild(buildMessageEl(memo, { memo: true }));
    });

    if (scrollToBottom) {
      log.scrollTop = log.scrollHeight;
    }
  }

  function renderSenderChips() {
    const box = $('#chat-senders');
    box.innerHTML = '';
    SENDER_ORDER.forEach(function (key) {
      const m = MEMBERS[key];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'schip';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', key === selectedSender ? 'true' : 'false');
      btn.dataset.sender = key;
      btn.innerHTML = '<span class="sdot" style="background:' + m.color + '" aria-hidden="true"></span>' + escapeHTML(senderLabel(key));
      box.appendChild(btn);
    });
  }

  function renderQuickPhrases() {
    const box = $('#chat-quick');
    box.innerHTML = '';
    QUICK_PHRASES.forEach(function (phrase) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'qchip';
      btn.textContent = phrase;
      btn.addEventListener('click', function () {
        const input = $('#chat-input');
        input.value = phrase;
        autoResize(input);
        input.focus();
      });
      box.appendChild(btn);
    });
  }

  function autoResize(el) {
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 140) + 'px';
  }

  function addMemo(text) {
    const memo = {
      id: 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      sender: selectedSender,
      text: text,
      at: Date.now()
    };
    memos.push(memo);
    saveMemos();
    renderChat(true);
    updateStats();
  }

  function bindChatEvents() {
    const log = $('#chat-log');
    log.addEventListener('click', function (e) {
      const del = e.target.closest('.memo-del');
      if (!del) return;
      const id = del.dataset.memoId;
      memos = memos.filter(function (m) { return m.id !== id; });
      saveMemos();
      renderChat(false);
      updateStats();
    });

    const senders = $('#chat-senders');
    senders.addEventListener('click', function (e) {
      const chip = e.target.closest('.schip');
      if (!chip) return;
      selectedSender = chip.dataset.sender;
      $all('.schip', senders).forEach(function (c) {
        c.setAttribute('aria-checked', c === chip ? 'true' : 'false');
      });
    });

    const form = $('#chat-form');
    const input = $('#chat-input');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) { input.focus(); return; }
      addMemo(text.slice(0, 300));
      input.value = '';
      autoResize(input);
      input.focus();
    });

    input.addEventListener('input', function () { autoResize(input); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        if (typeof form.requestSubmit === 'function') form.requestSubmit();
        else form.dispatchEvent(new Event('submit', { cancelable: true }));
      }
    });
  }

  /* ---------------- 탭 전환 ---------------- */
  function getTabFromHash() {
    const h = (location.hash || '').replace('#', '');
    return TAB_KEYS.indexOf(h) >= 0 ? h : 'floor';
  }

  function activateTab(key) {
    if (TAB_KEYS.indexOf(key) < 0) key = 'floor';
    currentTab = key;
    $all('.tab').forEach(function (btn) {
      const sel = btn.dataset.tab === key;
      btn.setAttribute('aria-selected', sel ? 'true' : 'false');
      btn.tabIndex = sel ? 0 : -1;
    });
    $all('.tab-panel').forEach(function (panel) {
      panel.classList.toggle('active', panel.id === 'tab-' + key);
    });
  }

  function goTab(key, opts) {
    if (TAB_KEYS.indexOf(key) < 0) key = 'floor';
    if (currentTab === key) {
      activateTab(key);
    } else if (location.hash === '#' + key) {
      activateTab(key);
    } else {
      location.hash = key;
    }
    if (opts && opts.scroll) {
      const anchor = $('.tabs');
      if (anchor && anchor.scrollIntoView) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function bindTabs() {
    const tabs = $('.tabs');
    tabs.addEventListener('click', function (e) {
      const btn = e.target.closest('.tab');
      if (!btn) return;
      goTab(btn.dataset.tab);
    });

    tabs.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const list = $all('.tab', tabs);
      const idx = list.indexOf(document.activeElement);
      if (idx < 0) return;
      e.preventDefault();
      const next = list[(idx + (e.key === 'ArrowRight' ? 1 : -1) + list.length) % list.length];
      next.focus();
      goTab(next.dataset.tab);
    });

    window.addEventListener('hashchange', function () {
      activateTab(getTabFromHash());
    });
  }

  function bindZones() {
    $all('.zone').forEach(function (zone) {
      const target = zone.getAttribute('data-tab');
      zone.addEventListener('click', function () {
        goTab(target, { scroll: true });
      });
      zone.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          goTab(target, { scroll: true });
        }
      });
    });
  }

  function bindHeaderActions() {
    const btn = $('#go-chat-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      goTab('chat', { scroll: true });
      const input = $('#chat-input');
      if (input) setTimeout(function () { input.focus(); }, 260);
    });
  }

  /* ---------------- 시작 ---------------- */
  function init() {
    loadStore();

    const today = todayLabel();
    const todayEl = $('#today-label');
    if (todayEl) todayEl.textContent = today;
    const chatDateEl = $('#chat-date-label');
    if (chatDateEl) chatDateEl.textContent = '오늘 · ' + today;

    renderMemberStrip();
    renderDepts();
    renderSenderChips();
    renderQuickPhrases();
    renderChat(false);

    TEAM_ORDER.forEach(updateProgress);
    updateStats();

    bindTabs();
    bindZones();
    bindDeptEvents();
    bindChatEvents();
    bindHeaderActions();

    activateTab(getTabFromHash());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
