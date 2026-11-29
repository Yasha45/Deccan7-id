(function () {
	var b = document.querySelector('.d7-burger'), n = document.getElementById('d7-nav');
	if (!b || !n) return;
	function set(open) { b.setAttribute('aria-expanded', open); n.classList.toggle('is-open', open); }
	b.addEventListener('click', function () { set(b.getAttribute('aria-expanded') !== 'true'); });
	n.addEventListener('click', function (e) { if (e.target.tagName === 'A') set(false); });
	document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
	window.addEventListener('resize', function () { if (window.innerWidth > 921) set(false); });
})();

/* Contact form result notice: the contact service redirects back with ?sent=ok|error. */
(function () {
	var m = /[?&]sent=(ok|error)\b/.exec(window.location.search);
	if (!m) return;
	var n = document.querySelector('[data-d7-notice="' + m[1] + '"]');
	if (!n) return;
	n.hidden = false;
	n.setAttribute('role', m[1] === 'ok' ? 'status' : 'alert');
	n.scrollIntoView({ block: 'center' });
	if (window.history.replaceState) window.history.replaceState(null, '', window.location.pathname + '#form');
})();
