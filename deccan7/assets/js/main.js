(function () {
	var b = document.querySelector('.d7-burger'), n = document.getElementById('d7-nav');
	if (!b || !n) return;
	function set(open) { b.setAttribute('aria-expanded', open); n.classList.toggle('is-open', open); document.body.classList.toggle('nav-open', open); }
	b.addEventListener('click', function () { set(b.getAttribute('aria-expanded') !== 'true'); });
	n.addEventListener('click', function (e) { if (e.target.tagName === 'A') set(false); });
	document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
	window.addEventListener('resize', function () { if (window.innerWidth > 900) set(false); });
})();
