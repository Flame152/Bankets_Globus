(() => {
	"use strict";
	function isWebp() {
		function testWebP(callback) {
			let webP = new Image;
			webP.onload = webP.onerror = function () {
				callback(webP.height == 2);
			};
			webP.src = "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA";
		}
		testWebP((function (support) {
			let className = support === true ? "webp" : "no-webp";
			document.documentElement.classList.add(className);
		}));
	}
	let addWindowScrollEvent = false;
	setTimeout((() => {
		if (addWindowScrollEvent) {
			let windowScroll = new Event("windowScroll");
			window.addEventListener("scroll", (function (e) {
				document.dispatchEvent(windowScroll);
			}));
		}
	}), 0);
	const headerBody = document.querySelector("body");
	let prevScrollpos = window.pageYOffset;
	window.onscroll = function () {
		let currentScrollPos = window.pageYOffset;
		if (prevScrollpos > currentScrollPos) document.querySelector(".header-scroll").classList.remove("remove-header"); else document.querySelector(".header-scroll").classList.add("remove-header");
		prevScrollpos = currentScrollPos;
		headerBody.classList.toggle("header-scroll-active", headerBody.scrollTop > 0 || document.documentElement.scrollTop > 0);
	};
	const menuBurger = document.querySelector(".icon-menu");
	const menuNav = document.querySelector(".menu__body");
	const menuBody = document.querySelector("body");
	document.addEventListener('DOMContentLoaded', function () {
		if (menuBurger) menuBurger.addEventListener("click", (function (e) {
			menuBurger.classList.toggle("menu-open");
			menuNav.classList.toggle("body-active");
			menuBody.classList.toggle("lock");
			if (menuNav) menuNav.addEventListener("click", (function (e) {
				menuBurger.classList.remove("menu-open");
				menuNav.classList.remove("body-active");
				menuBody.classList.remove("lock");
			}));
		}));
	});
	document.querySelectorAll("a[href^='#scroll']").forEach((link => {
		link.addEventListener("click", (function (e) {
			e.preventDefault();
			let href = this.getAttribute("href").substring(1);
			const scrollTarget = document.getElementById(href);
			const topOffset = 20;
			const elementPosition = scrollTarget.getBoundingClientRect().top;
			const offsetPosition = elementPosition - topOffset;
			window.scrollBy({
				top: offsetPosition,
				behavior: "smooth"
			});
		}));
	}));
	document.addEventListener('DOMContentLoaded', function () {
		document.querySelectorAll(".all-btn").forEach((item => {
			item.addEventListener("click", (() => {
				const parent = item.parentNode;
				const initialText = "свернуть";
				parent.classList.toggle("more-active");
				item.classList.toggle("active");
				if (item.textContent.toLowerCase().includes(initialText.toLowerCase())) item.textContent = "ещё"; else item.textContent = initialText;
			}));
		}));
		document.querySelectorAll(".all-btn").forEach((el => el.addEventListener("click", (() => {
			let list = el.previousElementSibling;
			if (list.style.maxHeight === list.scrollHeight + "px") list.style.maxHeight = null; else list.style.maxHeight = list.scrollHeight + "px";
		}))));
	});
	function initSliders() {
		if (document.querySelector(".events__slider")) new Swiper(".events__slider", {
			slidesPerView: 1.3,
			spaceBetween: 24,
			speed: 1100,
			grabCursor: true,
			scrollbar: {
				el: ".events-scrollbar",
				draggable: true,
				dragSize: 240
			},
			navigation: {
				prevEl: ".events-button-prev",
				nextEl: ".events-button-next"
			},
			breakpoints: {
				0: {
					slidesPerView: 1
				},
				375: {
					slidesPerView: 1.21
				},
				540: {
					slidesPerView: 1.6
				},
				641: {
					slidesPerView: 2
				},
				768: {
					slidesPerView: 2
				},
				850: {
					slidesPerView: 2.5
				},
				992: {
					slidesPerView: 3
				}
			}
		});
		if (document.querySelector(".portfolio__slider")) new Swiper(".portfolio__slider", {
			slidesPerView: 1.3,
			spaceBetween: 24,
			speed: 1100,
			scrollbar: {
				el: ".portfolio-scrollbar",
				draggable: true,
				dragSize: 240
			},
			navigation: {
				prevEl: ".portfolio-button-prev",
				nextEl: ".portfolio-button-next"
			},
			breakpoints: {
				0: {
					slidesPerView: 1
				},
				375: {
					slidesPerView: 1.21
				},
				540: {
					slidesPerView: 1.6
				},
				721: {
					slidesPerView: 1.6
				},
				768: {
					slidesPerView: 2
				},
				850: {
					slidesPerView: 2.5
				},
				992: {
					slidesPerView: 3
				}
			}
		});
		if (document.querySelector(".menu-options__slider")) new Swiper(".menu-options__slider", {
			slidesPerView: 1.3,
			spaceBetween: 24,
			speed: 1100,
			scrollbar: {
				el: ".menu-options-scrollbar",
				draggable: true,
				dragSize: 240
			},
			navigation: {
				prevEl: ".menu-options-button-prev",
				nextEl: ".menu-options-button-next"
			},
			breakpoints: {
				0: {
					slidesPerView: 1
				},
				375: {
					slidesPerView: 1.21
				},
				540: {
					slidesPerView: 1.6
				},
				721: {
					slidesPerView: 1.6
				},
				768: {
					slidesPerView: 2
				},
				850: {
					slidesPerView: 2.5
				},
				992: {
					slidesPerView: 3
				}
			}
		});
		if (document.querySelector(".placement__slider")) new Swiper(".placement__slider", {
			slidesPerView: 1.3,
			spaceBetween: 24,
			speed: 1100,
			scrollbar: {
				el: ".placement-scrollbar",
				draggable: true,
				dragSize: 240
			},
			navigation: {
				prevEl: ".placement-button-prev",
				nextEl: ".placement-button-next"
			},
			breakpoints: {
				0: {
					slidesPerView: 1
				},
				375: {
					slidesPerView: 1.21
				},
				540: {
					slidesPerView: 1.6
				},
				721: {
					slidesPerView: 1.6
				},
				768: {
					slidesPerView: 2
				},
				850: {
					slidesPerView: 2.5
				},
				992: {
					slidesPerView: 4
				}
			}
		});
		if (document.querySelector(".services-slider__slider")) new Swiper(".services-slider__slider", {
			slidesPerView: 1.3,
			spaceBetween: 24,
			speed: 1100,
			scrollbar: {
				el: ".services-slider-scrollbar",
				draggable: true,
				dragSize: 240
			},
			navigation: {
				prevEl: ".services-slider-button-prev",
				nextEl: ".services-slider-button-next"
			},
			breakpoints: {
				0: {
					slidesPerView: 1
				},
				375: {
					slidesPerView: 1.21
				},
				540: {
					slidesPerView: 1.6
				},
				721: {
					slidesPerView: 1.6
				},
				768: {
					slidesPerView: 2
				},
				850: {
					slidesPerView: 2.5
				},
				992: {
					slidesPerView: 3
				}
			}
		});
		if (document.querySelector(".team__slider")) new Swiper(".team__slider", {
			slidesPerView: 1.3,
			spaceBetween: 24,
			speed: 1100,
			scrollbar: {
				el: ".team-scrollbar",
				draggable: true,
				dragSize: 240
			},
			navigation: {
				prevEl: ".team-button-prev",
				nextEl: ".team-button-next"
			},
			breakpoints: {
				0: {
					slidesPerView: 1
				},
				375: {
					slidesPerView: 1.21
				},
				540: {
					slidesPerView: 1.6
				},
				721: {
					slidesPerView: 1.6
				},
				768: {
					slidesPerView: 2
				},
				850: {
					slidesPerView: 2.5
				},
				992: {
					slidesPerView: 3.5
				},
				1200: {
					slidesPerView: 4
				}
			}
		});
		if (document.querySelector(".diploma__slider")) new Swiper(".diploma__slider", {
			slidesPerView: 1.3,
			spaceBetween: 24,
			speed: 1100,
			scrollbar: {
				el: ".diploma-scrollbar",
				draggable: true,
				dragSize: 240
			},
			navigation: {
				prevEl: ".diploma-button-prev",
				nextEl: ".diploma-button-next"
			},
			breakpoints: {
				0: {
					slidesPerView: 1
				},
				375: {
					slidesPerView: 1.21
				},
				540: {
					slidesPerView: 1.6
				},
				721: {
					slidesPerView: 1.6
				},
				768: {
					slidesPerView: 2
				},
				850: {
					slidesPerView: 2.5
				},
				992: {
					slidesPerView: 3.5
				},
				1200: {
					slidesPerView: 4
				}
			}
		});
		if (document.querySelector(".standard__slider")) new Swiper(".standard__slider", {
			slidesPerView: 1,
			spaceBetween: 1,
			speed: 1100,
			navigation: {
				prevEl: ".main-slider-button-prev",
				nextEl: ".main-slider-button-next"
			},
			breakpoints: {
				639: {
					slidesPerView: 1.3
				},
				721: {
					slidesPerView: 1.7
				},
				850: {
					slidesPerView: 1.9
				},
				992: {
					slidesPerView: 2.5
				},
				1200: {
					slidesPerView: 2.67
				}
			}
		});
		if (document.querySelector(".odd-even__slider")) new Swiper(".odd-even__slider", {
			slidesPerView: "auto",
			spaceBetween: 1,
			speed: 1100,
			navigation: {
				prevEl: ".main-slider-button-prev",
				nextEl: ".main-slider-button-next"
			}
		});
		if (document.querySelector(".even-odd__slider")) new Swiper(".even-odd__slider", {
			slidesPerView: "auto",
			spaceBetween: 1,
			speed: 1100,
			navigation: {
				prevEl: ".main-slider-button-prev",
				nextEl: ".main-slider-button-next"
			}
		});
		if (document.querySelector(".two-slides__slider")) new Swiper(".two-slides__slider", {
			slidesPerView: "auto",
			spaceBetween: 1,
			speed: 1100,
			navigation: {
				prevEl: ".main-slider-button-prev",
				nextEl: ".main-slider-button-next"
			}
		});
		if (document.querySelector(".mini-slides__slider")) new Swiper(".mini-slides__slider", {
			slidesPerView: 1,
			spaceBetween: 1,
			speed: 1100,
			navigation: {
				prevEl: ".main-slider-button-prev",
				nextEl: ".main-slider-button-next"
			},
			breakpoints: {
				639: {
					slidesPerView: 2.1
				},
				721: {
					slidesPerView: 2.8
				},
				850: {
					slidesPerView: 3.5
				},
				992: {
					slidesPerView: 4.1
				},
				1200: {
					slidesPerView: 4.74
				}
			}
		});
		if (document.querySelector(".first-big__slider")) new Swiper(".first-big__slider", {
			slidesPerView: "auto",
			spaceBetween: 1,
			speed: 1100,
			navigation: {
				prevEl: ".main-slider-button-prev",
				nextEl: ".main-slider-button-next"
			}
		});
		if (document.querySelector(".reviews__slider")) new Swiper(".reviews__slider", {
			slidesPerView: 1.3,
			spaceBetween: 24,
			speed: 1100,
			scrollbar: {
				el: ".reviews-scrollbar",
				draggable: true,
				dragSize: 240
			},
			navigation: {
				prevEl: ".reviews-button-prev",
				nextEl: ".reviews-button-next"
			},
			breakpoints: {
				0: {
					slidesPerView: 1
				},
				375: {
					slidesPerView: 1.21
				},
				480: {
					slidesPerView: 1.5
				},
				610: {
					slidesPerView: 2.1
				},
				768: {
					slidesPerView: 2.5
				},
				992: {
					slidesPerView: 3.5
				},
				1200: {
					slidesPerView: 4
				}
			}
		});
		if (document.querySelector(".tabs-left__slider")) new Swiper(".tabs-left__slider", {
			slidesPerView: "auto",
			spaceBetween: 64,
			speed: 1100,
			navigation: {
				prevEl: ".calendar-button-prev",
				nextEl: ".calendar-button-next"
			},
			breakpoints: {
				0: {
					slidesPerView: 1
				},
				480: {
					slidesPerView: "auto"
				}
			}
		});
		var swiper = new Swiper(".popup-gallery-thumbs__slider", {
			spaceBetween: 4,
			slidesPerView: "auto",
			freeMode: true,
			watchSlidesProgress: true
		});
		new Swiper(".popup-gallery__slider", {
			slidesPerView: 1,
			spaceBetween: 20,
			centeredSlides: true,
			speed: 1100,
			navigation: {
				nextEl: ".popup-gallery-next",
				prevEl: ".popup-gallery-prev"
			},
			thumbs: {
				swiper
			}
		});
		swiper = new Swiper(".popup-gallery-thumbs__slider-video", {
			spaceBetween: 4,
			slidesPerView: "auto",
			freeMode: true,
			watchSlidesProgress: true
		});
		new Swiper(".popup-gallery__slider-video", {
			slidesPerView: 1,
			spaceBetween: 20,
			centeredSlides: true,
			speed: 1100,
			navigation: {
				nextEl: ".popup-gallery-video-next",
				prevEl: ".popup-gallery-video-prev"
			},
			thumbs: {
				swiper
			}
		});
	}
	window.addEventListener("load", (function (e) {
		initSliders();
	}));
	document.addEventListener('DOMContentLoaded', function() {
	document.querySelectorAll(".services-formats__tab, .about-info__tab").forEach((item => {
		item.addEventListener("click", (function (e) {
			e.preventDefault();
			const id = e.target.getAttribute("href").replace("/", "");
			document.querySelectorAll(".services-formats__tab, .about-info__tab").forEach((child => child.classList.remove("active")));
			document.querySelectorAll(".services-formats__card, .about-info__card").forEach((child => child.classList.remove("active")));
			item.classList.add("active");
			document.getElementById(id).classList.add("active");
		}));
	}));
	document.querySelectorAll(".faq-tabs__tab").forEach((item => {
		item.addEventListener("click", (function (e) {
			e.preventDefault();
			const id = e.target.getAttribute("href").replace("/", "");
			document.querySelectorAll(".faq-tabs__tab").forEach((child => child.classList.remove("active-faq")));
			document.querySelectorAll(".faq-tabs__card").forEach((child => child.classList.remove("active-faq")));
			item.classList.add("active-faq");
			document.getElementById(id).classList.add("active-faq");
		}));
	}));
	document.querySelectorAll(".rules-tabs__tab").forEach((item => {
		item.addEventListener("click", (function (e) {
			e.preventDefault();
			const id = e.target.getAttribute("href").replace("/", "");
			document.querySelectorAll(".rules-tabs__tab").forEach((child => child.classList.remove("active-rules")));
			document.querySelectorAll(".rules-tabs__card").forEach((child => child.classList.remove("active-rules")));
			item.classList.add("active-rules");
			document.getElementById(id).classList.add("active-rules");
		}));
	}));
	document.querySelectorAll(".equipment-tabs__tab").forEach((item => {
		item.addEventListener("click", (function (e) {
			e.preventDefault();
			const id = e.target.getAttribute("href").replace("/", "");
			document.querySelectorAll(".equipment-tabs__tab").forEach((child => child.classList.remove("active-equipment")));
			document.querySelectorAll(".equipment-tabs__card").forEach((child => child.classList.remove("active-equipment")));
			item.classList.add("active-equipment");
			document.getElementById(id).classList.add("active-equipment");
		}));
	}));
	document.querySelectorAll(".tabs-left__tab").forEach((item => {
		item.addEventListener("click", (function (e) {
			e.preventDefault();
			const id = e.target.getAttribute("href").replace("/", "");
			document.querySelectorAll(".tabs-left__tab").forEach((child => child.classList.remove("active-tabs-left")));
			document.querySelectorAll(".tabs-left__card").forEach((child => child.classList.remove("active-tabs-left")));
			item.classList.add("active-tabs-left");
			document.getElementById(id).classList.add("active-tabs-left");
		}));
	}));
});
	document.addEventListener("DOMContentLoaded", (function () {
		const cardFaq = document.querySelector(".accordion__card");
		const cardFaqActive = document.querySelector(".accordion__card-active");
		const answetFaq = document.querySelector(".accordion__answet");
		if (cardFaq) {
			answetFaq.style.maxHeight = null;
			if (cardFaqActive) answetFaq.style.maxHeight = answetFaq.scrollHeight + "px";
		}
	}), false);
	document.addEventListener('DOMContentLoaded', function() {
	document.querySelectorAll(".accordion__question").forEach((el => el.addEventListener("click", (() => {
		let questions__answer = el.nextElementSibling;
		if (questions__answer.style.maxHeight) document.querySelectorAll(".accordion__answet").forEach((el => el.style.maxHeight = null)); else {
			document.querySelectorAll(".accordion__answet").forEach((el => el.style.maxHeight = null));
			questions__answer.style.maxHeight = questions__answer.scrollHeight + "px";
		}
	}))));
	document.querySelectorAll(".accordion__answet").forEach((el => el.addEventListener("click", (() => {
		let questions__answe = el.previousElementSibling;
		if (questions__answe.style.maxHeight) document.querySelectorAll(".accordion__answet").forEach((el => el.style.maxHeight = null)); else {
			document.querySelectorAll(".accordion__answet").forEach((el => el.style.maxHeight = null));
			questions__answe.style.maxHeight = questions__answe.scrollHeight + "px";
		}
	}))));
	document.querySelectorAll(".accordion__question, .accordion__answet").forEach((item => item.addEventListener("click", (() => {
		const parent = item.parentNode;
		if (parent.classList.contains("accordion__card-active")) parent.classList.remove("accordion__card-active"); else {
			document.querySelectorAll(".accordion__card").forEach((child => child.classList.remove("accordion__card-active")));
			parent.classList.add("accordion__card-active");
		}
	}))));
});
document.addEventListener('DOMContentLoaded', function() {
	document.querySelectorAll(".video-wrapper").forEach((el => el.addEventListener("click", (() => {
		let wrapperVideo = el.firstElementChild;
		let btnStop = el.lastElementChild;
		if (btnStop) btnStop.classList.add("btn-play_active");
		if (wrapperVideo) {
			wrapperVideo.controls = "controls";
			el.classList.add("video-active");
		}
		if (/Firefox|Mac68K|MacPPC|MacIntel|Macintosh|macOS|iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) wrapperVideo.play();
	}))));
});
document.addEventListener('DOMContentLoaded', function() {
	const buttonVideoClose = document.getElementById("video-close");
	var videoPlaying = null;
	const onPlay = function () {
		if (videoPlaying && videoPlaying != this) {
			videoPlaying.pause();
			buttonVideoClose.addEventListener("click", (function (e) {
				videoPlaying.pause();
			}));
		}
		videoPlaying = this;
	};
	const videos = document.getElementsByClassName("video-content");
	for (let i = 0; i < videos.length; i++) videos[i].addEventListener("play", onPlay);
});
document.addEventListener('DOMContentLoaded', function() {
	document.querySelectorAll(".tabs-left__navigation").forEach((function (dropDownWrapper) {
		const doropDownBtn = dropDownWrapper.querySelector(".tabs-left__dropdown-button");
		const doropDownList = dropDownWrapper.querySelector(".tabs-left__dropdown-list");
		const doropDownListItem = doropDownList.querySelectorAll(".tabs-left__dropdown-list-item");
		doropDownBtn.addEventListener("click", (function () {
			doropDownList.classList.toggle("tabs-left__dropdown-list-active");
			this.classList.toggle("tabs-left__dropdown-button-active");
		}));
		doropDownListItem.forEach((function (listItem) {
			listItem.addEventListener("click", (function (e) {
				e.stopPropagation();
				doropDownBtn.innerText = this.innerText;
				doropDownBtn.focus();
				doropDownList.classList.remove("tabs-left__dropdown-list-active");
				doropDownBtn.classList.remove("tabs-left__dropdown-button-active");
			}));
		}));
		document.addEventListener("click", (function (e) {
			if (e.target !== doropDownBtn) {
				doropDownBtn.classList.remove("tabs-left__dropdown-button-active");
				doropDownList.classList.remove("tabs-left__dropdown-list-active");
			}
		}));
		document.addEventListener("keydown", (function (e) {
			if (e.key === "Tab" || e.key === "Escape") {
				doropDownBtn.classList.remove("tabs-left__dropdown-button-active");
				doropDownList.classList.remove("tabs-left__dropdown-list-active");
			}
		}));
	}));
});
document.addEventListener('DOMContentLoaded', function() {
	const popups = document.querySelectorAll(".popup");
	const popupButton = document.querySelectorAll(".button, .buttons-photo-video__photo, .buttons-photo-video__video");
	const body = document.body;
	const popupWrapper = document.querySelectorAll(".popup__wrapper");
	const fixBlock = document.querySelectorAll(".fix-block");
	let paddingOffset = window.innerWidth - document.body.offsetWidth + "px";
	let marginOffset = document.body.offsetWidth - window.innerWidth + "px";
	function openPopup(elem) {
		elem.classList.add("popup-open");
		body.classList.add("lock");
		document.body.style.paddingRight = paddingOffset;
		fixBlock.forEach((el => {
			el.style.paddingRight = paddingOffset;
		}));
		popupWrapper.forEach((el => {
			el.style.marginLeft = marginOffset;
		}));
	}
	function closePopup(e) {
		if (e.target.classList.contains("btn-close") || e.target.closest(".btn-close") || e.target.classList.contains("popup__wrapper")) {
			e.target.closest(".popup").classList.remove("popup-open");
			body.classList.remove("lock");
			document.body.style.paddingRight = "0px";
			fixBlock.forEach((el => {
				el.style.paddingRight = "0px";
			}));
			popupWrapper.forEach((el => {
				el.style.marginLeft = "auto";
			}));
		}
	}
	popupButton.forEach((btn => {
		btn.addEventListener("click", (e => {
			let data = e.target.dataset.popupOpen;
			popups.forEach((popup => {
				if (popup.dataset.popup == data || popup.dataset.popup == e.target.closest(".button, .buttons-photo-video__photo, .buttons-photo-video__video").dataset.popupOpen) openPopup(popup);
			}));
		}));
	}));
	popups.forEach((popup => {
		popup.addEventListener("click", (e => closePopup(e)));
	}));
});
document.addEventListener('DOMContentLoaded', function() {
	const btnFilter = document.querySelector(".portfolio__btn-filter");
	const btnFilterClose = document.querySelector(".filter-mobile__reset");
	const filterMobile = document.querySelector(".filter-mobile");
	const menuBodyFiler = document.querySelector("body");
	if (btnFilter) btnFilter.addEventListener("click", (function (e) {
		filterMobile.classList.add("filter-mobile-active");
		menuBodyFiler.classList.add("lock-filter");
		btnFilterClose.classList.add("active");
	}));
	if (btnFilterClose) btnFilterClose.addEventListener("click", (function (e) {
		filterMobile.classList.remove("filter-mobile-active");
		menuBodyFiler.classList.remove("lock-filter");
		btnFilterClose.classList.remove("active");
	}));
	const tabDate = document.querySelector("a[href^='/equipment-1']");
	const tabDateId = document.getElementById("equipment-1");
	const tabContacts = document.querySelector("a[href^='/equipment-2']");
	const tabContactsId = document.getElementById("equipment-2");
	const tabDetails = document.querySelector("a[href^='/equipment-3']");
	const tabDetailsId = document.getElementById("equipment-3");
	document.querySelectorAll(".btn-date-next").forEach((el => {
		el.addEventListener("click", (() => {
			tabContacts.classList.add("active-equipment");
			tabDate.classList.remove("active-equipment");
			tabDateId.classList.remove("active-equipment");
			tabContactsId.classList.add("active-equipment");
			tabDate.classList.add("completion-decor");
		}));
	}));
	document.querySelectorAll(".button-contacts-prev").forEach((contactPrev => {
		contactPrev.addEventListener("click", (() => {
			tabDate.classList.add("active-equipment");
			tabContactsId.classList.remove("active-equipment");
			tabContacts.classList.remove("active-equipment");
			tabDateId.classList.add("active-equipment");
		}));
	}));
	document.querySelectorAll(".button-contacts-next").forEach((contactNext => {
		contactNext.addEventListener("click", (() => {
			tabDetails.classList.add("active-equipment");
			tabContactsId.classList.remove("active-equipment");
			tabContacts.classList.remove("active-equipment");
			tabDetailsId.classList.add("active-equipment");
			tabContacts.classList.add("completion-decor");
		}));
	}));
	document.querySelectorAll(".button-details-prev").forEach((detailsPrev => {
		detailsPrev.addEventListener("click", (() => {
			tabContactsId.classList.add("active-equipment");
			tabContacts.classList.add("active-equipment");
			tabDetails.classList.remove("active-equipment");
			tabDetailsId.classList.remove("active-equipment");
		}));
	}));
});
	window["FLS"] = true;
	isWebp();
})();