//При скролле вверх появляет основная шапка Класс на меню при скролле
document.addEventListener('DOMContentLoaded', function() {
const mainNav = document.querySelector('.header-scroll');
const headerBody = document.querySelector('body');
let prevScrollpos = window.pageYOffset;
window.onscroll = function () {
	let currentScrollPos = window.pageYOffset;
	if (prevScrollpos > currentScrollPos) {
		document.querySelector(".header-scroll").style.top = "0";
	} else {
		document.querySelector(".header-scroll").style.top = "-67px";
	}
	prevScrollpos = currentScrollPos;

	mainNav.classList.toggle("fix-block", mainNav.scrollTop > 0 || document.documentElement.scrollTop > 0);
	headerBody.classList.toggle("header-scroll-active", headerBody.scrollTop > 0 || document.documentElement.scrollTop > 0);
}
});