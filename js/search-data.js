/* ==========================================================================
   SEARCH INDEX
   Static demo dataset. In production this would be generated from the CMS /
   product catalog — kept as one flat array so search.js stays dumb.
   ========================================================================== */

window.MA = window.MA || {};
window.MA.searchIndex = [
	/* ---- pages ---- */
	{ type: 'Page', title: 'Home', href: 'index.html', meta: 'Overview' },
	{ type: 'Page', title: 'Martial', href: 'martial.html', meta: 'Disciplines & training' },
	{ type: 'Page', title: 'Store', href: 'shop.html', meta: 'Shop gear' },
	{ type: 'Page', title: 'News', href: 'news.html', meta: 'Dojo journal' },

	/* ---- disciplines ---- */
	{ type: 'Discipline', title: 'Kendo', href: 'martial.html#kendo', meta: 'Sword discipline' },
	{ type: 'Discipline', title: 'Boxing', href: 'martial.html#boxing', meta: 'Combat sport' },
	{ type: 'Discipline', title: 'Taekwondo', href: 'martial.html#taekwondo', meta: 'Kicking discipline' },
	{ type: 'Discipline', title: 'Muay Thai', href: 'martial.html#muay-thai', meta: 'Striking discipline' },
	{ type: 'Discipline', title: 'Brazilian Jiu-Jitsu', href: 'martial.html#bjj', meta: 'Grappling discipline' },
	{ type: 'Discipline', title: 'Karate', href: 'martial.html#karate', meta: 'Striking discipline' },

	/* ---- products ---- */
	{ type: 'Product', title: 'Shinai Bamboo Practice Sword', href: 'shop.html#product-shinai', meta: '$64.00' },
	{ type: 'Product', title: 'Men Bogu Head Guard', href: 'shop.html#product-men-bogu', meta: '$189.00' },
	{ type: 'Product', title: 'Pro Leather Boxing Gloves 14oz', href: 'shop.html#product-boxing-gloves', meta: '$98.00' },
	{ type: 'Product', title: 'Taekwondo Dobok Uniform', href: 'shop.html#product-dobok', meta: '$54.00' },
	{ type: 'Product', title: 'Muay Thai Shin Guards', href: 'shop.html#product-shin-guards', meta: '$72.00' },
	{ type: 'Product', title: 'BJJ Gi — Pearl Weave', href: 'shop.html#product-bjj-gi', meta: '$139.00' },
	{ type: 'Product', title: 'Karate Sparring Headgear', href: 'shop.html#product-karate-headgear', meta: '$59.00' },
	{ type: 'Product', title: 'Hand Wraps — 4.5m Pair', href: 'shop.html#product-hand-wraps', meta: '$14.00' },

	/* ---- news ---- */
	{ type: 'Article', title: 'Choosing Your First Kendo Shinai', href: 'news.html#article-shinai-guide', meta: 'Gear Guides' },
	{ type: 'Article', title: 'Inside the Regional Boxing Trials', href: 'news.html#article-boxing-trials', meta: 'Events' },
	{ type: 'Article', title: '5 Drills to Sharpen Your Roundhouse', href: 'news.html#article-roundhouse-drills', meta: 'Technique' },
	{ type: 'Article', title: 'Fuel Right: Eating for Fight Camp', href: 'news.html#article-fight-camp-nutrition', meta: 'Nutrition' },

	/* ---- nav shortcuts ---- */
	{ type: 'Link', title: 'Training Programs', href: 'martial.html#programs', meta: 'Martial' },
	{ type: 'Link', title: 'Upcoming Events', href: 'martial.html#events', meta: 'Martial' },
	{ type: 'Link', title: 'Instructors', href: 'martial.html#coaches', meta: 'Martial' },
	{ type: 'Link', title: 'Membership', href: 'martial.html#membership', meta: 'Martial' },
	{ type: 'Link', title: 'Newsletter', href: 'news.html#newsletter', meta: 'News' }
];
