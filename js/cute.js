/*!
 * DI Lab - cute layer
 *
 * 1) 커서를 따라다니는 반짝이 효과
 * 2) 화면 아래를 걸어다니는 고양이 (클릭하면 폴짝 뛰고 인사한다)
 * 3) 오른쪽 아래 버튼으로 켜고 끄기 (선택은 브라우저에 기억된다)
 *
 * 외부 라이브러리를 쓰지 않는 순수 자바스크립트다. jQuery도 필요 없다.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'dilab-cute-effects';

  var prefersReduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 저장된 설정 읽기. 시크릿 모드 등에서 localStorage 접근이 막힐 수 있어 감싼다. */
  function readPref() {
    try {
      var v = window.localStorage.getItem(STORAGE_KEY);
      if (v === 'on') return true;
      if (v === 'off') return false;
    } catch (e) { /* 무시하고 기본값을 쓴다 */ }
    return !prefersReduced;   // 모션 최소화 설정이면 기본으로 꺼둔다
  }

  function writePref(on) {
    try {
      window.localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off');
    } catch (e) { /* 저장 못 해도 이번 세션에서는 동작한다 */ }
  }

  /* ======================================================================
     반짝이
     ====================================================================== */
  var Sparkle = (function () {
    var COLORS = ['#FFB7D5', '#C9B6FF', '#A8E6D3', '#FFE08A', '#86C1E9', '#FFFFFF'];
    var MAX_ALIVE = 70;
    var MIN_INTERVAL = 45;   // ms
    var MIN_DISTANCE = 12;   // px

    var alive = 0;
    var lastTime = 0;
    var lastX = null;
    var lastY = null;
    var enabled = false;

    function spawn(x, y) {
      if (alive >= MAX_ALIVE) return;

      var el = document.createElement('div');
      var size = 6 + Math.random() * 9;

      el.className = 'sparkle';
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      el.style.width = size + 'px';
      el.style.height = size + 'px';
      el.style.background = COLORS[(Math.random() * COLORS.length) | 0];
      el.style.setProperty('--dx', (Math.random() * 26 - 13).toFixed(1) + 'px');
      el.style.setProperty('--dy', (10 + Math.random() * 22).toFixed(1) + 'px');
      el.style.setProperty('--life', (560 + Math.random() * 340).toFixed(0) + 'ms');

      alive++;
      el.addEventListener('animationend', function () {
        alive--;
        if (el.parentNode) el.parentNode.removeChild(el);
      });

      document.body.appendChild(el);
    }

    function onMove(e) {
      if (!enabled) return;
      // 터치로 스크롤할 때는 반짝이를 만들지 않는다
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      var now = e.timeStamp || Date.now();
      if (now - lastTime < MIN_INTERVAL) return;

      var x = e.clientX;
      var y = e.clientY;
      if (lastX !== null) {
        var dx = x - lastX;
        var dy = y - lastY;
        if (dx * dx + dy * dy < MIN_DISTANCE * MIN_DISTANCE) return;
      }

      lastTime = now;
      lastX = x;
      lastY = y;
      spawn(x + (Math.random() * 14 - 7), y + (Math.random() * 14 - 7));
    }

    return {
      start: function () {
        if (enabled) return;
        enabled = true;
        document.addEventListener('pointermove', onMove, { passive: true });
      },
      stop: function () {
        enabled = false;
        document.removeEventListener('pointermove', onMove);
        var nodes = document.querySelectorAll('.sparkle');
        for (var i = 0; i < nodes.length; i++) {
          if (nodes[i].parentNode) nodes[i].parentNode.removeChild(nodes[i]);
        }
        alive = 0;
        lastX = lastY = null;
      }
    };
  })();

  /* ======================================================================
     고양이
     ====================================================================== */
  var Cat = (function () {
    var SVG =
      '<svg viewBox="0 0 140 104" role="img" aria-label="연구실 고양이">' +
        '<g class="cat-flip">' +
          '<g class="cat-bob">' +

            /* 꼬리 */
            '<path class="cat-tail" d="M34 62 C16 62 6 48 11 32 C14 22 24 20 26 28"' +
              ' fill="none" stroke="#E8D2B6" stroke-width="8" stroke-linecap="round"/>' +

            /* 뒷다리 */
            '<rect class="cat-leg cat-leg--bl" x="43" y="68" width="9" height="27" rx="4.5" fill="#E8D2B6"/>' +
            '<rect class="cat-leg cat-leg--br" x="55" y="68" width="9" height="27" rx="4.5" fill="#F7E7D3"/>' +

            /* 몸통 */
            '<ellipse cx="64" cy="58" rx="33" ry="19" fill="#F7E7D3"/>' +
            '<path d="M50 42 q5 8 2 16" stroke="#D9BC98" stroke-width="4" fill="none" stroke-linecap="round"/>' +
            '<path d="M62 40 q5 9 2 18" stroke="#D9BC98" stroke-width="4" fill="none" stroke-linecap="round"/>' +
            '<path d="M74 41 q5 8 2 16" stroke="#D9BC98" stroke-width="4" fill="none" stroke-linecap="round"/>' +

            /* 앞다리 */
            '<rect class="cat-leg cat-leg--fl" x="78" y="68" width="9" height="27" rx="4.5" fill="#E8D2B6"/>' +
            '<rect class="cat-leg cat-leg--fr" x="90" y="68" width="9" height="27" rx="4.5" fill="#F7E7D3"/>' +

            /* 목걸이 */
            '<rect x="84" y="50" width="21" height="7" rx="3.5" fill="#00629B" transform="rotate(-16 94 53)"/>' +
            '<circle cx="92" cy="60" r="4" fill="#FFE08A" stroke="#E0B94F" stroke-width="1"/>' +

            /* 머리 */
            '<path d="M89 32 L92 12 L106 24 Z" fill="#F7E7D3"/>' +
            '<path d="M93 28 L94.5 18 L102 24 Z" fill="#F2A6B8"/>' +
            '<path d="M112 22 L122 10 L124 28 Z" fill="#E8D2B6"/>' +
            '<path d="M114 23 L120 15 L121 26 Z" fill="#F2A6B8"/>' +
            '<circle cx="104" cy="42" r="19" fill="#F7E7D3"/>' +

            /* 눈 / 코 / 입 */
            '<ellipse class="cat-eye" cx="98" cy="40" rx="2.4" ry="3.4" fill="#4A3B32"/>' +
            '<ellipse class="cat-eye" cx="112" cy="40" rx="2.4" ry="3.4" fill="#4A3B32"/>' +
            '<path d="M103 48 L108 48 L105.5 51 Z" fill="#F2A6B8"/>' +
            '<path d="M105.5 51 q-3 3 -5 0 M105.5 51 q3 3 5 0"' +
              ' stroke="#4A3B32" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +

            /* 수염 */
            '<path d="M96 47 L86 45 M96 50 L86 51 M115 47 L125 45 M115 50 L125 51"' +
              ' stroke="#D9BC98" stroke-width="1.3" stroke-linecap="round"/>' +

            /* 볼 */
            '<circle cx="95" cy="47" r="3.4" fill="#F2A6B8" opacity=".42"/>' +
            '<circle cx="115" cy="47" r="3.4" fill="#F2A6B8" opacity=".42"/>' +

          '</g>' +
        '</g>' +
      '</svg>';

    var GREETINGS = [
      '야옹!', '안녕하세요~', '데이터 마이닝 중 🐾', '논문 읽는 중...',
      '오늘도 화이팅!', '간식 주세요', '졸려...', 'DI Lab 마스코트입니다'
    ];

    var SPEED = 46;          // px/s
    var el = null;
    var bubble = null;
    var raf = null;
    var lastFrame = 0;
    var x = 0;
    var dir = 1;             // 1 = 오른쪽, -1 = 왼쪽
    var state = 'walk';
    var stateUntil = 0;
    var bubbleTimer = null;

    function width() {
      return el ? el.offsetWidth : 116;
    }

    function maxX() {
      return Math.max(0, window.innerWidth - width());
    }

    function setState(next, seconds) {
      state = next;
      stateUntil = performance.now() + seconds * 1000;
      el.classList.toggle('is-walking', next === 'walk');
      el.classList.toggle('is-sitting', next === 'sit');
    }

    function pickNextState() {
      if (state === 'walk') {
        setState('sit', 2.5 + Math.random() * 3.5);
      } else {
        // 앉았다 일어날 때 가끔 방향을 바꾼다
        if (Math.random() < 0.35) dir *= -1;
        setState('walk', 6 + Math.random() * 8);
      }
    }

    function frame(now) {
      if (!lastFrame) lastFrame = now;
      var dt = Math.min((now - lastFrame) / 1000, 0.05);   // 탭 전환 후 점프 방지
      lastFrame = now;

      if (state === 'walk') {
        x += dir * SPEED * dt;
        var limit = maxX();
        if (x <= 0) { x = 0; dir = 1; }
        else if (x >= limit) { x = limit; dir = -1; }
        el.style.transform = 'translateX(' + x.toFixed(1) + 'px)';
      }

      el.classList.toggle('is-facing-left', dir === -1);

      if (now >= stateUntil) pickNextState();

      raf = window.requestAnimationFrame(frame);
    }

    function say(text) {
      if (!bubble) return;
      bubble.textContent = text;
      bubble.classList.add('is-shown');
      window.clearTimeout(bubbleTimer);
      bubbleTimer = window.setTimeout(function () {
        bubble.classList.remove('is-shown');
      }, 2200);
    }

    function onClick() {
      // 가끔은 짧은 인사 대신 오늘의 한마디를 들려준다
      var line = (Math.random() < 0.35)
        ? Fortune.pick()
        : GREETINGS[(Math.random() * GREETINGS.length) | 0];
      say(line);
      el.classList.remove('is-hopping');
      void el.offsetWidth;              // 애니메이션 재시작을 위한 리플로우
      el.classList.add('is-hopping');
      window.setTimeout(function () {
        el.classList.remove('is-hopping');
      }, 600);
    }

    function onResize() {
      if (!el) return;
      var limit = maxX();
      if (x > limit) {
        x = limit;
        el.style.transform = 'translateX(' + x.toFixed(1) + 'px)';
      }
    }

    return {
      start: function () {
        if (el) return;

        el = document.createElement('div');
        el.className = 'dilab-cat';
        el.innerHTML = SVG;

        bubble = document.createElement('div');
        bubble.className = 'cat-bubble';
        el.appendChild(bubble);

        document.body.appendChild(el);

        x = Math.random() * maxX();
        dir = Math.random() < 0.5 ? 1 : -1;
        el.style.transform = 'translateX(' + x.toFixed(1) + 'px)';

        el.querySelector('svg').addEventListener('click', onClick);
        window.addEventListener('resize', onResize);

        setState('walk', 6 + Math.random() * 8);
        lastFrame = 0;
        raf = window.requestAnimationFrame(frame);
      },

      stop: function () {
        if (!el) return;
        window.cancelAnimationFrame(raf);
        window.removeEventListener('resize', onResize);
        window.clearTimeout(bubbleTimer);
        if (el.parentNode) el.parentNode.removeChild(el);
        el = null;
        bubble = null;
      }
    };
  })();

  /* ======================================================================
     오늘의 한마디

     연구실 연구 분야(데이터 마이닝, AI+DB, DB 시스템, 빅데이터, 데이터 스트림)에서
     따온 문구들이다. 날짜를 씨앗으로 골라서 같은 날에는 누가 봐도 같은 문구가
     나오고, 버튼을 누르면 무작위로 다시 뽑는다.
     ====================================================================== */
  var Fortune = (function () {
    var MESSAGES = [
      '그거, 캐시 때문입니다',
      '일단 껐다 켜보세요',
      '돌려놓고 밥 먹으러 가면 꼭 터지더라고요',
      '베이스라인이 너무 잘 나오면 한 번 의심해보세요',
      '결과가 좋을수록 label leakage부터 확인합시다',
      '데이터가 이상한 게 아니라 전처리가 이상한 겁니다',
      '어제 안 보이던 버그가 오늘은 보입니다',
      '코드 지우기 전에 브랜치 하나만 파둡시다',
      '오늘은 커밋 메시지를 성의 있게 써보는 날',
      'SELECT * 는 오늘까지만',
      '인덱스 안 타는 쿼리가 어딘가에서 기다리고 있습니다',
      '정규화 미뤄둔 테이블은 반드시 돌아옵니다',
      '그 논문 읽었습니다. 기억이 안 날 뿐이죠',
      '리뷰어 2도 오늘은 너그럽습니다',
      'introduction은 맨 마지막에 쓰는 겁니다',
      '실험 하나만 더 돌려보고 퇴근합시다',
      '안 되면 내일 다시 봅시다. 진짜로 보입니다',
      'GPU 지금 비어 있습니다',
      '시드 바꿔서 한 번만 더요',
      '로그를 안 남기면 아무 일도 없었던 게 됩니다',
      '하이퍼파라미터보다 데이터를 먼저 보세요',
      '그래프는 그려봐야 압니다',
      '커피 한 잔 하고 오실 시간입니다',
      '오늘 회의는 30분이면 충분합니다',
      '새힘관 406호는 오늘도 열려 있습니다',
      '질문은 많이 할수록 이득입니다',
      '백업 하셨나요',
      '잘 되던 게 갑자기 안 되면, 어제 뭘 바꿨는지 떠올려봅시다'
    ];

    var textEl = null;
    var current = -1;

    /* 날짜를 정수로 만든 뒤 섞어서 쓴다.
       그냥 나머지만 쓰면 하루 지날 때마다 바로 옆 문구가 나온다. */
    function todayIndex() {
      var d = new Date();
      var key = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
      var h = (key * 2654435761) % 4294967296;
      return h % MESSAGES.length;
    }

    function show(i, animate) {
      current = i;
      textEl.textContent = MESSAGES[i];
      if (!animate) return;
      textEl.classList.remove('is-rolling');
      void textEl.offsetWidth;          // 애니메이션 재시작
      textEl.classList.add('is-rolling');
    }

    function roll() {
      var i = current;
      // 방금 본 문구가 또 나오지 않게 한다
      while (i === current && MESSAGES.length > 1) {
        i = (Math.random() * MESSAGES.length) | 0;
      }
      show(i, true);
    }

    return {
      /* 고양이 말풍선도 같은 문구를 쓴다 */
      pick: function () {
        return MESSAGES[(Math.random() * MESSAGES.length) | 0];
      },
      start: function () {
        textEl = document.getElementById('todayText');
        var btn = document.getElementById('todayRoll');
        if (!textEl) return;           // 이 카드가 없는 페이지에서는 아무것도 안 한다
        show(todayIndex(), false);
        if (btn) btn.addEventListener('click', roll);
      }
    };
  })();

  /* ======================================================================
     켜기 / 끄기 버튼
     ====================================================================== */
  function init() {
    Fortune.start();

    var on = readPref();

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cute-toggle';
    btn.textContent = '✨';

    function apply(next, persist) {
      on = next;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', on ? '고양이와 반짝이 효과 끄기' : '고양이와 반짝이 효과 켜기');
      btn.title = btn.getAttribute('aria-label');

      if (on) {
        Cat.start();
        Sparkle.start();
      } else {
        Cat.stop();
        Sparkle.stop();
      }
      if (persist) writePref(on);
    }

    btn.addEventListener('click', function () { apply(!on, true); });
    document.body.appendChild(btn);

    apply(on, false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
