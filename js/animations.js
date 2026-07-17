/* ==========================================================================
   ANIMATION ENGINE
   Scroll reveals + counters. Respects prefers-reduced-motion globally.
   ========================================================================== */

(function () {
	'use strict';

	const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	window.MA = window.MA || {};
	window.MA.reducedMotion = prefersReducedMotion;

	function initReveal() {
		const items = document.querySelectorAll('.reveal, .reveal-scale, .reveal-left, .reveal-right');
		if (!items.length) return;

		if (prefersReducedMotion || !('IntersectionObserver' in window)) {
			items.forEach((el) => el.classList.add('is-visible'));
			return;
		}

		// stagger: items sharing a [data-reveal-group] get an incremental delay
		const groups = {};
		items.forEach((el) => {
			const group = el.getAttribute('data-reveal-group');
			if (group) {
				groups[group] = groups[group] || 0;
				el.style.setProperty('--reveal-delay', `${Math.min(groups[group] * 90, 540)}ms`);
				groups[group] += 1;
			}
		});

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add('is-visible');
						observer.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
		);

		items.forEach((el) => observer.observe(el));
	}

	function animateCount(el) {
		const target = parseFloat(el.getAttribute('data-count-to'));
		const suffix = el.getAttribute('data-count-suffix') || '';
		const decimals = parseInt(el.getAttribute('data-count-decimals') || '0', 10);
		if (Number.isNaN(target)) return;

		if (prefersReducedMotion) {
			el.textContent = target.toFixed(decimals) + suffix;
			return;
		}

		const duration = 1400;
		const start = performance.now();

		function tick(now) {
			const progress = Math.min((now - start) / duration, 1);
			const eased = 1 - Math.pow(1 - progress, 3);
			const value = target * eased;
			el.textContent = value.toFixed(decimals) + suffix;
			if (progress < 1) requestAnimationFrame(tick);
		}
		requestAnimationFrame(tick);
	}

	function initCounters() {
		const counters = document.querySelectorAll('[data-count-to]');
		if (!counters.length) return;

		if (!('IntersectionObserver' in window)) {
			counters.forEach(animateCount);
			return;
		}
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						animateCount(entry.target);
						observer.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.6 }
		);
		counters.forEach((el) => observer.observe(el));
	}

	document.addEventListener('DOMContentLoaded', () => {
		initReveal();
		initCounters();
	});
})();
