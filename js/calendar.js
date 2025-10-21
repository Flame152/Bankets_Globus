let nowDate = new Date(),
	nowDateNumber = nowDate.getDate(),
	nowMonth = nowDate.getMonth(),
	nowYear = nowDate.getFullYear(),
	monthName = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];

function swipercalendar(monthid, dayid){
	let datacal = '<div class="calendar" id="month-calendar-'+monthid+dayid+'">'+
		 `<div class="calendar__header">
			  <ul class="month calendar__month">
					<li class="month-name"></li>
					<li class="year-name"></li>
			  </ul>
		 </div>
		 <div class="calendar__body">
			  <ul class="weekdays calendar-day-names">
					<li>Пн</li>
					<li>Вт</li>
					<li>Ср</li>
					<li>Чт</li>
					<li>Пт</li>
					<li>Сб</li>
					<li>Вс</li>
			  </ul><ul class="calendar__days days"></ul>
		 </div>
	</div>`;
	return datacal;
}
function calenarWidget(id){
	for (let day = nowMonth; day <= 11; day++) {
		 var swiperCalendar = document.createElement('div');
		 swiperCalendar.className = "tabs-left__slide swiper-slide";
		 swiperCalendar.innerHTML = swipercalendar(day, id);
		 document.getElementById('slidercalendar-'+id).appendChild(swiperCalendar);

		 container = document.getElementById('month-calendar-'+day+id),
		 monthContainer = container.getElementsByClassName('month-name')[0],
		 yearContainer = container.getElementsByClassName('year-name')[0],
		 daysContainer = container.getElementsByClassName('days')[0];
		 setMonthCalendar(nowYear,day, id);
	}
}

function setMonthCalendar(year,month, id) {
	let monthDays = new Date(year + 1, month + 1, 0).getDate(),
		 monthPrefix = new Date(year, month, 0).getDay(),
		 monthDaysText = '';

	monthContainer.textContent = monthName[month];
	yearContainer.textContent = year;
	daysContainer.innerHTML = '';

	if (monthPrefix > 0){
		 for (let i = 1  ; i <= monthPrefix; i++){
			  monthDaysText += '<li></li>';
		 }
	}

	for (let i = 1; i <= monthDays; i++){
		 monthDaysText += '<li><input type="radio" id="id-' + id + '-' + month + '-' + i + '" name="scales" /><label for="id-' + id + '-' + month + '-' + i + '">' + i + '</label></li>';
	}

	daysContainer.innerHTML = monthDaysText;

	if (month == nowMonth && year == nowYear){
		 days = daysContainer.getElementsByTagName('li');
		 days[monthPrefix + nowDateNumber - 1].classList.add('date-now');
	}
}

calenarWidget(1);
calenarWidget(2);
calenarWidget(3);
calenarWidget(4);
calenarWidget(5);
calenarWidget(6);
calenarWidget(7);



