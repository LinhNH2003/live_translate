/**
 * Nhúng Lingua Live vào trang web bất kỳ:
 *   <script src="https://<domain-cua-app>/embed.js" async></script>
 * Tùy chọn: data-position="left|right", data-open="true"
 */
(() => {
  const script = document.currentScript;
  if (!script || document.getElementById('lingua-live-embed')) return;

  // Chuỗi hiển thị dùng \u escape để không vỡ dấu trên trang không khai báo UTF-8
  const TEXT = {
    open: 'D\u1ecbch tr\u1ef1c ti\u1ebfp', // Dịch trực tiếp
    collapse: 'Thu g\u1ecdn ph\u1ee5 \u0111\u1ec1', // Thu gọn phụ đề
    title: 'Lingua Live - ph\u1ee5 \u0111\u1ec1 d\u1ecbch tr\u1ef1c ti\u1ebfp',
  };

  const appUrl = new URL('./?embed=1', script.src).href;
  const side = script.dataset.position === 'left' ? 'left' : 'right';

  const host = document.createElement('div');
  host.id = 'lingua-live-embed';
  // Shadow DOM: CSS của trang chủ và của widget không ảnh hưởng lẫn nhau
  const root = host.attachShadow({ mode: 'closed' });

  const sheet = new CSSStyleSheet();
  sheet.replaceSync(`
    :host { all: initial; }
    button {
      position: fixed; bottom: 20px; ${side}: 20px; z-index: 2147483647;
      height: 44px; padding: 0 18px; border: 0; border-radius: 22px;
      background: #4f46e5; color: #fff; font: 600 14px system-ui, sans-serif;
      cursor: pointer; box-shadow: 0 6px 20px rgba(0, 0, 0, .35);
    }
    button:hover { background: #6366f1; }
    button:focus-visible { outline: 3px solid #a5b4fc; outline-offset: 2px; }
    iframe {
      position: fixed; bottom: 76px; ${side}: 20px; z-index: 2147483647;
      width: min(440px, calc(100vw - 40px)); height: min(620px, calc(100vh - 96px));
      border: 1px solid #334155; border-radius: 16px; background: #0b0f19;
      box-shadow: 0 16px 48px rgba(0, 0, 0, .45);
    }
    iframe[hidden] { display: none; }
  `);
  root.adoptedStyleSheets = [sheet];

  const button = document.createElement('button');
  button.type = 'button';
  root.append(button);

  let frame = null;
  const setOpen = (open) => {
    // Chỉ tải app khi mở lần đầu; thu gọn không ngắt phiên dịch đang chạy
    if (open && !frame) {
      frame = document.createElement('iframe');
      frame.title = TEXT.title;
      frame.allow = 'microphone; display-capture; clipboard-write; fullscreen';
      frame.src = appUrl;
      root.append(frame);
    }
    if (frame) frame.hidden = !open;
    button.textContent = open ? TEXT.collapse : TEXT.open;
    button.setAttribute('aria-expanded', String(open));
  };

  button.addEventListener('click', () => setOpen(!frame || frame.hidden));
  setOpen(script.dataset.open === 'true');

  const mount = () => document.body.append(host);
  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount, { once: true });
})();
