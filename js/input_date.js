//класс на input type="date"
document.addEventListener('DOMContentLoaded', function() {
const dateBlock = document.getElementById("date-form");
const dateInputM = document.getElementById("date-mobile");
const dateInput = document.getElementById("date");
// const html = document.querySelector("html");
dateInput.addEventListener("click", function (e) {
	dateInput.classList.add("date-active");
	dateBlock.classList.add("date-active");
	dateInput.classList.add("active");
});
dateInputM.addEventListener("click", function (e) {
	dateInputM.classList.add("active");
});
});



