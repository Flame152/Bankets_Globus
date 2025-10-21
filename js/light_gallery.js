// галерея общаяя
lightGallery(document.getElementById('gellery'), {
	plugins: [lgVideo, lgThumbnail],
	licenseKey: '7EC452A9-0CFD441C-BD984C7C-17C8456E',
	counter: false,
	download: false,
	thumbHeight: "clamp(2.75rem, -955.75rem + 2400vw, 4.25rem)",
	thumbWidth: 68,
	getCaptionFromTitleOrAlt: false,
	autoplayFirstVideo: false,
});

// галерея отзывы
lightGallery(document.getElementById('reviews-gellery'), {
	plugins: [lgVideo, lgThumbnail],
	licenseKey: '7EC452A9-0CFD441C-BD984C7C-17C8456E',
	counter: false,
	download: false,
	autoplayFirstVideo: false,
	// max размер видео
	videoMaxSize: "375-667",
	thumbHeight: "68px",
	thumbWidth: 68,
	addClass: "reviews-gellery",
	backdropDuration: 0,
	slideEndAnimatoin: false,
	// куда добавить блок подпись
	appendSubHtmlTo: ".lg-item",
	mobileSettings: {
		thumbWidth: 44,
		thumbHeight: "44px",
	}
});