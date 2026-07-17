/* ==========================================================================
   SITE SEARCH
   In-memory recent searches only (no localStorage — resets per session,
   which is intentional for this demo build).
   ========================================================================== */

(function () {
	'use strict';

	let recentSearches = [];

	document.addEventListener('DOMContentLoaded', () => {
		const trigger = document.querySelector('[data-search-trigger]');
		const overlay = document.querySelector('[data-search-overlay]');
		if (!trigger || !overlay) return;

		const input = overlay.querySelector('[data-search-input]');
		const resultsEl = overlay.querySelector('[data-search-results]');
		const closeBtn = overlay.querySelector('[data-search-close]');
		const index = window.MA && window.MA.searchIndex ? window.MA.searchIndex : [];

		let activeIndex = -1;
		let currentResults = [];

		function open() {
			overlay.removeAttribute('hidden');
			requestAnimationFrame(() => overlay.setAttribute('data-open', 'true'));
			trigger.setAttribute('aria-expanded', 'true');
			document.body.style.overflow = 'hidden';
			renderIdle();
			window.setTimeout(() => input.focus(), 50);
		}

		function close() {
			overlay.setAttribute('data-open', 'false');
			trigger.setAttribute('aria-expanded', 'false');
			document.body.style.overflow = '';
			window.setTimeout(() => overlay.setAttribute('hidden', ''), 250);
			input.value = '';
			activeIndex = -1;
		}

		trigger.addEventListener('click', () => {
			overlay.getAttribute('data-open') === 'true' ? close() : open();
		});
		closeBtn && closeBtn.addEventListener('click', close);
		overlay.addEventListener('click', (e) => {
			if (e.target === overlay) close();
		});

		document.addEventListener('keydown', (e) => {
			const isTypingField = ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName);
			if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !isTypingField)) {
				e.preventDefault();
				open();
			}
			if (e.key === 'Escape' && overlay.getAttribute('data-open') === 'true') {
				close();
			}
			if (overlay.getAttribute('data-open') === 'true' && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
				e.preventDefault();
				moveActive(e.key === 'ArrowDown' ? 1 : -1);
			}
			if (overlay.getAttribute('data-open') === 'true' && e.key === 'Enter' && activeIndex >= 0) {
				const target = currentResults[activeIndex];
				if (target) commitSearch(target);
			}
		});

		input.addEventListener('input', () => render(input.value));

		function moveActive(dir) {
			const els = Array.from(resultsEl.querySelectorAll('.search-result'));
			if (!els.length) return;
			activeIndex = (activeIndex + dir + els.length) % els.length;
			els.forEach((el, i) => el.classList.toggle('is-active', i === activeIndex));
			els[activeIndex].scrollIntoView({ block: 'nearest' });
		}

		function commitSearch(item) {
			recentSearches = [item, ...recentSearches.filter((r) => r.href !== item.href)].slice(0, 5);
			window.location.href = item.href;
		}

		function iconFor(type) {
			const icons = {
				Page: '<path d="M4 3h9l4 4v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M13 3v4h4"/>',
				Discipline: '<circle cx="10" cy="10" r="7"/><path d="M10 6v4l3 2"/>',
				Product: '<path d="M4 8h12l-1 10H5L4 8Z"/><path d="M7 8V6a3 3 0 0 1 6 0v2"/>',
				Article: '<path d="M4 4h12v14l-4-2-4 2V4Z"/>',
				Link: '<path d="M8 12a4 4 0 0 1 0-5.6l2-2a4 4 0 1 1 5.6 5.6l-1 1"/><path d="M12 8a4 4 0 0 1 0 5.6l-2 2a4 4 0 1 1-5.6-5.6l1-1"/>'
			};
			return icons[type] || icons.Page;
		}

		function resultRow(item) {
			return `<a class="search-result" href="${item.href}" data-href="${item.href}">
				<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${iconFor(item.type)}</svg>
				<span>${item.title}</span>
				<span class="meta">${item.meta || item.type}</span>
			</a>`;
		}

		function renderIdle() {
			currentResults = [];
			activeIndex = -1;
			if (recentSearches.length) {
				resultsEl.innerHTML = `<div class="search-group-label">Recent</div>` + recentSearches.map(resultRow).join('');
			} else {
				resultsEl.innerHTML = `<div class="search-empty">Try “boxing”, “kendo gear”, or “membership”…</div>`;
			}
			bindRowClicks();
		}

		function render(query) {
			const q = query.trim().toLowerCase();
			if (!q) { renderIdle(); return; }

			const matches = index.filter((item) =>
				item.title.toLowerCase().includes(q) ||
				(item.meta && item.meta.toLowerCase().includes(q)) ||
				item.type.toLowerCase().includes(q)
			).slice(0, 20);

			currentResults = matches;
			activeIndex = -1;

			if (!matches.length) {
				resultsEl.innerHTML = `<div class="search-empty">No results for “${escapeHtml(query)}”.</div>`;
				return;
			}

			const groups = {};
			matches.forEach((item) => {
				groups[item.type] = groups[item.type] || [];
				groups[item.type].push(item);
			});

			resultsEl.innerHTML = Object.keys(groups).map((type) =>
				`<div class="search-group-label">${type}${groups[type].length > 1 ? 's' : ''}</div>` +
				groups[type].map(resultRow).join('')
			).join('');

			bindRowClicks();
		}

		function bindRowClicks() {
			resultsEl.querySelectorAll('.search-result').forEach((el) => {
				el.addEventListener('click', (e) => {
					const href = el.getAttribute('data-href');
					const item = index.find((i) => i.href === href) || { title: el.textContent.trim(), href };
					recentSearches = [item, ...recentSearches.filter((r) => r.href !== item.href)].slice(0, 5);
				});
			});
		}

		function escapeHtml(str) {
			const div = document.createElement('div');
			div.textContent = str;
			return div.innerHTML;
		}
	});
})();
