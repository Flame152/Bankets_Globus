	//подсчет попап покупка билетов
	document.addEventListener('DOMContentLoaded', function() {
	const formatNumber = (x) => x.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ' ');//пробелл перед 3-мя последними числами
	const getItemSubTotalPrice = (input) => Number(input.value) * Number(input.dataset.price);
	const totalPraceWrapper = document.getElementById('total-price');

	const init = () => {
		let totalCost = 0;
		[...document.querySelectorAll('.quantity-form__item')].forEach((basketItem) => {
			totalCost += getItemSubTotalPrice(basketItem.querySelector('.quantity-number'));
		});
		totalPraceWrapper.textContent = `${formatNumber(totalCost)} ₽`;
	};

	init();
	//подсчет попап покупка билетов - end
	// менять количество товаров
	document.querySelectorAll('.quantity-form__right').forEach(qua => {
		qua.addEventListener("click", function (ev) {
			const tgt = ev.target;
			if (tgt.matches('input[type="button"]')) {
				const input = document.getElementById(tgt.dataset.for);
				const currentValue = +input.value;
				const minValue = +input.min;

				if (tgt.value === '+') {
					input.value = currentValue + 1;
					init();
				}
				else if (currentValue > minValue) {
					input.value = currentValue - 1;
					init();
				}
			}
		});
	})
});
	// менять количество товаров - end