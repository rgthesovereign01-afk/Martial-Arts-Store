/* ==========================================================================
   NEWS PAGE INTERACTIONS
   ========================================================================== */

(function () {
	'use strict';

	document.addEventListener('DOMContentLoaded', () => {
		const pills = Array.from(document.querySelectorAll('[data-news-category]'));
		const articles = Array.from(document.querySelectorAll('.news-article'));

		pills.forEach((pill) => {
			pill.addEventListener('click', () => {
				pills.forEach((p) => p.setAttribute('aria-pressed', 'false'));
				pill.setAttribute('aria-pressed', 'true');
				const cat = pill.getAttribute('data-news-category');
				articles.forEach((a) => {
					const show = cat === 'all' || a.getAttribute('data-category') === cat;
					a.classList.toggle('hidden-by-filter', !show);
				});
			});
		});

		const form = document.querySelector('[data-newsletter-form]');
		if (form) {
			form.addEventListener('submit', (e) => {
				e.preventDefault();
				const input = form.querySelector('input[type="email"]');
				const success = document.querySelector('[data-newsletter-success]');
				if (input && input.checkValidity()) {
					form.hidden = true;
					if (success) success.classList.add('is-visible');
					window.MA && window.MA.toast('Subscribed — check your inbox to confirm.');
				}
			});
		}
	});
})();
