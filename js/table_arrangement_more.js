	//Схемы расстановки столов слайд показать еще
	document.addEventListener('DOMContentLoaded', function() {
	const removeBtn = document.getElementById('more-slide-placement');
	removeBtn.addEventListener('click', () => {
		const elements = document.querySelectorAll('.slide-placement-hidden');
		elements.forEach((element) => {
			element.classList.remove('slide-placement-hidden');
		});
	});
});