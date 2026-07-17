/* ==========================================================================
   HERO CAROUSEL
   ========================================================================== */

(function () {
	'use strict';

	document.addEventListener('DOMContentLoaded', () => {
		document.querySelectorAll('[data-carousel]').forEach(initCarousel);
	});

	function initCarousel(root) {
		const track = root.querySelector('[data-carousel-track]');
		const slides = Array.from(root.querySelectorAll('.hero-slide'));
		const dots = Array.from(root.querySelectorAll('[data-carousel-dot]'));
		const prevBtn = root.querySelector('[data-carousel-prev]');
		const nextBtn = root.querySelector('[data-carousel-next]');
		if (!track || slides.length < 2) return;

		const reducedMotion = window.MA && window.MA.reducedMotion;
		const autoplayMs = parseInt(root.getAttribute('data-autoplay-ms') || '6500', 10);
		let index = 0;
		let timer = null;
		let isPaused = false;

		function goTo(next, opts) {
			opts = opts || {};
			const prevIndex = index;
			index = (next + slides.length) % slides.length;

			track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;

			slides.forEach((slide, i) => {
				const active = i === index;
				slide.classList.toggle('is-active', active);
				slide.setAttribute('aria-hidden', String(!active));
				slide.querySelectorAll('a, button').forEach((el) => {
					if (active) el.removeAttribute('tabindex');
					else el.setAttribute('tabindex', '-1');
				});
			});

			dots.forEach((dot, i) => {
				dot.classList.toggle('is-active', i === index);
				dot.setAttribute('aria-current', String(i === index));
				const fill = dot.querySelector('.hero-dot-fill');
				if (fill) {
					fill.style.animation = 'none';
					// force reflow so the restart actually happens
					void fill.offsetWidth;
					if (i === index && !reducedMotion && !opts.skipProgress) {
						fill.style.animation = `heroProgress ${autoplayMs}ms linear forwards`;
					} else {
						fill.style.width = i < index || (i === index && opts.skipProgress) ? '100%' : (i === index ? '0%' : '0%');
					}
				}
			});

			root.setAttribute('data-current-theme', slides[index].getAttribute('data-theme') || '');
		}

		function next() { goTo(index + 1); }
		function prev() { goTo(index - 1); }

		function startAutoplay() {
			stopAutoplay();
			if (reducedMotion) return;
			timer = window.setInterval(() => {
				if (!isPaused) next();
			}, autoplayMs);
		}
		function stopAutoplay() {
			if (timer) window.clearInterval(timer);
			timer = null;
		}

		nextBtn && nextBtn.addEventListener('click', () => { next(); startAutoplay(); });
		prevBtn && prevBtn.addEventListener('click', () => { prev(); startAutoplay(); });
		dots.forEach((dot, i) => dot.addEventListener('click', () => { goTo(i); startAutoplay(); }));

		root.addEventListener('mouseenter', () => { isPaused = true; });
		root.addEventListener('mouseleave', () => { isPaused = false; });
		root.addEventListener('focusin', () => { isPaused = true; });
		root.addEventListener('focusout', () => { isPaused = false; });

		root.tabIndex = root.tabIndex || -1;
		root.addEventListener('keydown', (e) => {
			if (e.key === 'ArrowRight') { next(); startAutoplay(); }
			if (e.key === 'ArrowLeft') { prev(); startAutoplay(); }
		});

		/* ---- swipe ---- */
		let touchStartX = null;
		track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; isPaused = true; }, { passive: true });
		track.addEventListener('touchmove', (e) => {
			if (touchStartX === null) return;
		}, { passive: true });
		track.addEventListener('touchend', (e) => {
			if (touchStartX === null) return;
			const delta = e.changedTouches[0].clientX - touchStartX;
			if (Math.abs(delta) > 40) {
				delta < 0 ? next() : prev();
			}
			touchStartX = null;
			isPaused = false;
			startAutoplay();
		});

		/* ---- subtle parallax on pointer move (desktop only, motion allowed) ---- */
		if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
			root.addEventListener('mousemove', (e) => {
				const rect = root.getBoundingClientRect();
				const px = (e.clientX - rect.left) / rect.width - 0.5;
				const py = (e.clientY - rect.top) / rect.height - 0.5;
				const activeSlide = slides[index];
				const layers = activeSlide.querySelectorAll('[data-parallax]');
				layers.forEach((layer) => {
					const depth = parseFloat(layer.getAttribute('data-parallax')) || 10;
					layer.style.transform = `translate3d(${px * depth}px, ${py * depth}px, 0)`;
				});
			});
			root.addEventListener('mouseleave', () => {
				slides[index].querySelectorAll('[data-parallax]').forEach((layer) => {
					layer.style.transform = '';
				});
			});
		}

		goTo(0, { skipProgress: false });
		startAutoplay();
	}
})();
