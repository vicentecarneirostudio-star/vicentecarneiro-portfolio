/* Google Analytics 4 + aviso de cookies.
   GA solo se carga si el visitante pulsa "Accept". La elección se guarda en localStorage. */
(function () {
	var GA_ID = 'G-H0MWJGWNPB';
	var KEY = 'vc_cookie_consent';

	function loadGA() {
		if (window.__gaLoaded) return;
		window.__gaLoaded = true;
		window.dataLayer = window.dataLayer || [];
		window.gtag = function () { window.dataLayer.push(arguments); };
		gtag('js', new Date());
		gtag('config', GA_ID);
		var s = document.createElement('script');
		s.async = true;
		s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
		document.head.appendChild(s);
	}

	function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
	function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

	function showBanner() {
		var css = document.createElement('style');
		css.textContent =
			'#vc-cookies{position:fixed;left:24px;bottom:24px;z-index:100000;max-width:calc(100vw - 48px);padding:12px 12px 12px 22px;' +
			'display:flex;align-items:center;gap:16px;' +
			'background:rgba(255,255,255,.45);-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);' +
			'border:1px solid rgba(255,255,255,.6);color:#111;border-radius:999px;box-shadow:0 12px 40px rgba(60,30,120,.18);' +
			"font-family:'basis_grotesque_proregular',Arial,sans-serif;font-size:14px;line-height:1.35}" +
			'#vc-cookies p{margin:0;flex:1;white-space:nowrap}' +
			'#vc-cookies .vc-btns{display:flex;gap:8px;flex-shrink:0}' +
			'#vc-cookies button{width:40px;height:40px;padding:0;display:flex;align-items:center;justify-content:center;' +
			'border-radius:50%;border:1px solid #111;cursor:pointer;background:transparent;color:#111;' +
			'transition:background .25s,color .25s,border-color .25s}' +
			'#vc-cookies button svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
			'#vc-cookies button.vc-yes{width:auto;padding:0 22px;border-radius:999px;background:#c9b0f8;border-color:#c9b0f8;color:#111;' +
			"font-family:'basis_grotesque_promedium',Arial,sans-serif;font-size:14px}" +
			'#vc-cookies button:hover{background:#a67ff2;border-color:#a67ff2;color:#fff}' +
			'@media (max-width:700px){#vc-cookies{left:12px;right:12px;bottom:12px;max-width:none;flex-direction:column;align-items:stretch;gap:12px;padding:18px 18px 14px;border-radius:24px}#vc-cookies p{white-space:normal;text-align:left}#vc-cookies .vc-btns{justify-content:flex-start}}';
		document.head.appendChild(css);

		var box = document.createElement('div');
		box.id = 'vc-cookies';
		box.setAttribute('role', 'dialog');
		box.setAttribute('aria-label', 'Cookies');
		box.innerHTML =
			'<p>This site uses analytics cookies. Nothing is shared or used for ads. Do you accept?</p>' +
			'<div class="vc-btns">' +
			'<button type="button" class="vc-no" aria-label="Reject cookies"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
			'<button type="button" class="vc-yes" aria-label="Accept cookies">Accept</button>' +
			'</div>';
		box.querySelector('.vc-yes').onclick = function () { set('granted'); box.remove(); loadGA(); };
		box.querySelector('.vc-no').onclick = function () { set('denied'); box.remove(); };
		document.body.appendChild(box);
	}

	var c = get();
	if (c === 'granted') {
		loadGA();
	} else if (c !== 'denied') {
		if (document.body) showBanner();
		else document.addEventListener('DOMContentLoaded', showBanner);
	}
})();
