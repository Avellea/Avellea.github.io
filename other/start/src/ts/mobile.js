// Tap a chip to add a search prefix, so there's no need to type "g/" on a phone
(() => {
	const input = document.getElementById('search-input');
	const row = document.createElement('div');
	row.className = 'prefix-chips';
	const chips = { 's/': 'Web', 'r/': 'Reddit', 'g/': 'GitHub', 'y/': 'YouTube', 'i/': 'Images', 'a/': 'Arch', 't/': 'Twitch' };
	for (const [prefix, label] of Object.entries(chips)) {
		const button = document.createElement('button');
		button.type = 'button';
		button.textContent = label;
		button.addEventListener('click', () => {
			input.value = prefix + input.value.replace(/^[srgyiat]\//i, '');
			input.focus();
			input.dispatchEvent(new Event('input'));
		});
		row.appendChild(button);
	}
	document.querySelector('.search-wrapper').prepend(row);
})();
