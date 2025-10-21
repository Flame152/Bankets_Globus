document.addEventListener('DOMContentLoaded', function() {
//название площадки в заголовок детали
const nameEvent = document.getElementById('name-ivent');
document.querySelectorAll(".tabs-left__tab").forEach(tabIvent => {
	tabIvent.addEventListener("click", (e => {
		nameEvent.textContent = tabIvent.textContent;
	}));
});

//checkbox Нажимая на кнопку «Отправить бриф»
const btnSubBrief = document.querySelector('#brief-submit')
const inputBrief = document.querySelector('#brief-policy')
inputBrief.addEventListener('click', () => inputBrief.checked ? btnSubBrief.disabled = false : btnSubBrief.disabled = true);

});