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
			'#vc-cookies{position:fixed;left:24px;bottom:24px;z-index:100000;max-width:360px;padding:20px 22px;' +
			'background:#fff;color:#111;border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.18);' +
			"font-family:'basis_grotesque_proregular',Arial,sans-serif;font-size:14px;line-height:1.45}" +
			'#vc-cookies p{margin:0 0 14px}' +
			'#vc-cookies .vc-btns{display:flex;gap:8px}' +
			'#vc-cookies button{flex:1;padding:10px 14px;border-radius:999px;border:1px solid #111;cursor:pointer;' +
			"font:inherit;font-family:'basis_grotesque_promedium',Arial,sans-serif;font-size:14px;transition:opacity .2s}" +
			'#vc-cookies button:hover{opacity:.75}' +
			'#vc-cookies .vc-yes{background:#111;color:#fff}' +
			'#vc-cookies .vc-no{background:#fff;color:#111}' +
			'@media (max-width:600px){#vc-cookies{left:12px;right:12px;bottom:12px;max-width:none}}';
		document.head.appendChild(css);

		var box = document.createElement('div');
		box.id = 'vc-cookies';
		box.setAttribute('role', 'dialog');
		box.setAttribute('aria-label', 'Cookies');
		box.innerHTML =
			'<p>I use cookies to understand how many people visit this site. Nothing is shared or used for ads.</p>' +
			'<div class="vc-btns"><button type="button" class="vc-no">Reject</button>' +
			'<button type="button" class="vc-yes">Accept</button></div>';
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
