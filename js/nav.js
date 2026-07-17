/* ==========================================================================
   NAVIGATION BEHAVIOR
   Header scroll state, profile dropdown, mobile drawer menu.
   ========================================================================== */

(function () {
	'use strict';

	document.addEventListener('DOMContentLoaded', () => {
		initHeaderScroll();
		initProfileDropdown();
		initMobileMenu();
	});

	function initHeaderScroll() {
		const header = document.querySelector('[data-nav]');
		if (!header) return;
		const setState = () => {
			header.classList.toggle('is-scrolled', window.scrollY > 12);
		};
		setState();
		window.addEventListener('scroll', setState, { passive: true });
	}

	function initProfileDropdown() {
		const trigger = document.querySelector('[data-profile-trigger]');
		const dropdown = document.querySelector('[data-profile-dropdown]');
		if (!trigger || !dropdown) return;

		const items = Array.from(dropdown.querySelectorAll('.dropdown-item'));
		let open = false;

		function setOpen(next) {
			open = next;
			trigger.setAttribute('aria-expanded', String(open));
			dropdown.setAttribute('data-open', String(open));
			if (open) {
				dropdown.removeAttribute('hidden');
				items[0] && items[0].focus();
			} else {
				trigger.focus();
				window.setTimeout(() => {
					if (!open) dropdown.setAttribute('hidden', '');
				}, 200);
			}
		}

		trigger.addEventListener('click', () => setOpen(!open));

		document.addEventListener('click', (e) => {
			if (open && !dropdown.contains(e.target) && !trigger.contains(e.target)) {
				setOpen(false);
			}
		});

		document.addEventListener('keydown', (e) => {
			if (!open) return;
			if (e.key === 'Escape') {
				setOpen(false);
			}
			if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
				e.preventDefault();
				const currentIndex = items.indexOf(document.activeElement);
				const dir = e.key === 'ArrowDown' ? 1 : -1;
				const next = items[(currentIndex + dir + items.length) % items.length];
				next && next.focus();
			}
		});

		items.forEach((item) => {
			item.addEventListener('click', (e) => {
				if (item.getAttribute('href') === '#') {
					e.preventDefault();
					setOpen(false);
					if (window.MA && window.MA.toast) {
						window.MA.toast(item.classList.contains('is-danger') ? "You're not signed in — this is a demo." : 'Demo only — no backend is connected.');
					}
				}
			});
		});
	}

	function initMobileMenu() {
		const trigger = document.querySelector('[data-menu-trigger]');
		const menu = document.querySelector('[data-mobile-menu]');
		const scrim = document.querySelector('[data-scrim]');
		if (!trigger || !menu) return;

		function setOpen(next) {
			trigger.setAttribute('aria-expanded', String(next));
			menu.setAttribute('data-open', String(next));
			if (scrim) scrim.setAttribute('data-open', String(next));
			document.body.style.overflow = next ? 'hidden' : '';
			if (next) {
				menu.removeAttribute('hidden');
			} else {
				window.setTimeout(() => menu.setAttribute('hidden', ''), 320);
			}
		}

		trigger.addEventListener('click', () => {
			const isOpen = trigger.getAttribute('aria-expanded') === 'true';
			setOpen(!isOpen);
		});
		scrim && scrim.addEventListener('click', () => setOpen(false));
		menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
		document.addEventListener('keydown', (e) => {
			if (e.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') setOpen(false);
		});
	}

	/* ---- lightweight toast helper, reused by shop.js / news.js / nav.js ---- */
	window.MA = window.MA || {};
	window.MA.toast = function toast(message) {
		let stack = document.querySelector('.toast-stack');
		if (!stack) {
			stack = document.createElement('div');
			stack.className = 'toast-stack';
			stack.setAttribute('aria-live', 'polite');
			document.body.appendChild(stack);
		}
		const el = document.createElement('div');
		el.className = 'toast';
		el.textContent = message;
		stack.appendChild(el);
		requestAnimationFrame(() => el.classList.add('is-visible'));
		window.setTimeout(() => {
			el.classList.remove('is-visible');
			window.setTimeout(() => el.remove(), 300);
		}, 2800);
	};
})();
