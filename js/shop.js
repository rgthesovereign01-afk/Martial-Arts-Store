/* ==========================================================================
   SHOP INTERACTIONS
   Cart / wishlist state is in-memory only (resets on reload) — this is a
   front-end demo with no backend, intentionally not using localStorage.
   ========================================================================== */

(function () {
	'use strict';

	const PAGE_SIZE = 8;
	let cart = [];
	let activeCategory = 'all';
	let searchTerm = '';
	let sortKey = 'featured';
	let page = 1;

	document.addEventListener('DOMContentLoaded', () => {
		const grid = document.querySelector('[data-product-grid]');
		if (!grid) return;

		const cards = Array.from(grid.querySelectorAll('.product-card'));
		const pills = Array.from(document.querySelectorAll('[data-category-pill]'));
		const searchInput = document.querySelector('[data-shop-search]');
		const sortSelect = document.querySelector('[data-shop-sort]');
		const pagination = document.querySelector('[data-pagination]');
		const resultCount = document.querySelector('[data-result-count]');

		pills.forEach((pill) => {
			pill.addEventListener('click', () => {
				pills.forEach((p) => p.setAttribute('aria-pressed', 'false'));
				pill.setAttribute('aria-pressed', 'true');
				activeCategory = pill.getAttribute('data-category-pill');
				page = 1;
				apply();
			});
		});

		searchInput && searchInput.addEventListener('input', () => {
			searchTerm = searchInput.value.trim().toLowerCase();
			page = 1;
			apply();
		});

		sortSelect && sortSelect.addEventListener('change', () => {
			sortKey = sortSelect.value;
			apply();
		});

		function apply() {
			let visible = cards.filter((card) => {
				const cat = card.getAttribute('data-category');
				const name = (card.getAttribute('data-name') || '').toLowerCase();
				const matchesCat = activeCategory === 'all' || cat === activeCategory;
				const matchesSearch = !searchTerm || name.includes(searchTerm);
				return matchesCat && matchesSearch;
			});

			if (sortKey === 'price-asc') visible.sort((a, b) => parseFloat(a.dataset.price) - parseFloat(b.dataset.price));
			if (sortKey === 'price-desc') visible.sort((a, b) => parseFloat(b.dataset.price) - parseFloat(a.dataset.price));
			if (sortKey === 'name') visible.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));

			cards.forEach((c) => c.classList.add('hidden-by-filter'));

			const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
			page = Math.min(page, totalPages);
			const start = (page - 1) * PAGE_SIZE;
			const pageItems = visible.slice(start, start + PAGE_SIZE);

			pageItems.forEach((c) => {
				c.classList.remove('hidden-by-filter');
				grid.appendChild(c); // reorder to match sort
			});

			if (resultCount) {
				resultCount.textContent = `${visible.length} item${visible.length === 1 ? '' : 's'}`;
			}

			renderPagination(totalPages);
		}

		function renderPagination(totalPages) {
			if (!pagination) return;
			if (totalPages <= 1) { pagination.innerHTML = ''; return; }
			let html = `<button class="page-btn" data-page="prev" ${page === 1 ? 'disabled' : ''} aria-label="Previous page">‹</button>`;
			for (let i = 1; i <= totalPages; i++) {
				html += `<button class="page-btn" data-page="${i}" ${i === page ? 'aria-current="page"' : ''}>${i}</button>`;
			}
			html += `<button class="page-btn" data-page="next" ${page === totalPages ? 'disabled' : ''} aria-label="Next page">›</button>`;
			pagination.innerHTML = html;

			pagination.querySelectorAll('.page-btn').forEach((btn) => {
				btn.addEventListener('click', () => {
					const val = btn.getAttribute('data-page');
					if (val === 'prev') page = Math.max(1, page - 1);
					else if (val === 'next') page = Math.min(totalPages, page + 1);
					else page = parseInt(val, 10);
					apply();
					grid.scrollIntoView({ behavior: window.MA.reducedMotion ? 'auto' : 'smooth', block: 'start' });
				});
			});
		}

		/* ---- wishlist ---- */
		grid.addEventListener('click', (e) => {
			const btn = e.target.closest('.wishlist-btn');
			if (!btn) return;
			const pressed = btn.getAttribute('aria-pressed') === 'true';
			btn.setAttribute('aria-pressed', String(!pressed));
			window.MA.toast(pressed ? 'Removed from wishlist.' : 'Added to wishlist.');
		});

		/* ---- add to cart ---- */
		grid.addEventListener('click', (e) => {
			const btn = e.target.closest('.add-cart-btn');
			if (!btn) return;
			const card = btn.closest('.product-card');
			addToCart({
				id: card.dataset.name,
				name: card.dataset.name,
				price: parseFloat(card.dataset.price),
				img: card.querySelector('img').getAttribute('src')
			});
		});

		apply();
	});

	/* ---- cart drawer (module scope so it can also be triggered from static markup) ---- */
	function addToCart(product) {
		const existing = cart.find((i) => i.id === product.id);
		if (existing) existing.qty += 1;
		else cart.push({ ...product, qty: 1 });
		renderCart();
		window.MA.toast(`Added “${product.name}” to cart.`);
		if (window.MA && window.MA._setCartOpen) window.MA._setCartOpen(true);
		else {
			const drawer = document.querySelector('[data-cart-drawer]');
			if (drawer) drawer.setAttribute('data-open', 'true');
		}
	}

	function removeFromCart(id) {
		cart = cart.filter((i) => i.id !== id);
		renderCart();
	}

	function renderCart() {
		const itemsEl = document.querySelector('[data-cart-items]');
		const badge = document.querySelector('[data-cart-count]');
		const totalEl = document.querySelector('[data-cart-total]');
		const count = cart.reduce((n, i) => n + i.qty, 0);

		if (badge) {
			badge.textContent = String(count);
			badge.style.display = count ? 'grid' : 'none';
		}
		if (totalEl) {
			const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
			totalEl.textContent = `$${total.toFixed(2)}`;
		}
		if (!itemsEl) return;

		if (!cart.length) {
			itemsEl.innerHTML = `<div class="cart-drawer-empty">Your cart is empty. Browse the store to add gear.</div>`;
			return;
		}
		itemsEl.innerHTML = cart.map((i) => `
			<div class="cart-line">
				<img src="${i.img}" alt="" />
				<div class="info">
					<div class="name">${i.name}</div>
					<div class="meta">Qty ${i.qty} · $${i.price.toFixed(2)}</div>
				</div>
				<button class="remove" data-remove="${i.id}" aria-label="Remove ${i.name}">
					<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>
				</button>
			</div>
		`).join('');

		itemsEl.querySelectorAll('[data-remove]').forEach((btn) => {
			btn.addEventListener('click', () => removeFromCart(btn.getAttribute('data-remove')));
		});
	}

	document.addEventListener('DOMContentLoaded', () => {
		const trigger = document.querySelector('[data-cart-trigger]');
		const drawer = document.querySelector('[data-cart-drawer]');
		const closeBtn = document.querySelector('[data-cart-close]');
		const scrim = document.querySelector('[data-cart-scrim]');
		if (!trigger || !drawer) return;

		function setCartOpen(next) {
			drawer.setAttribute('data-open', String(next));
			if (scrim) scrim.setAttribute('data-open', String(next));
			document.body.style.overflow = next ? 'hidden' : '';
		}

		trigger.addEventListener('click', () => setCartOpen(true));
		closeBtn && closeBtn.addEventListener('click', () => setCartOpen(false));
		scrim && scrim.addEventListener('click', () => setCartOpen(false));
		document.addEventListener('keydown', (e) => {
			if (e.key === 'Escape' && drawer.getAttribute('data-open') === 'true') setCartOpen(false);
		});

		window.MA = window.MA || {};
		window.MA._setCartOpen = setCartOpen;

		renderCart();
	});
})();
