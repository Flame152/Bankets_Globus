jQuery(($) => {
	$('.dropdown').on('click', '.dropdown__button', function () {
		if ($(this).hasClass('dropdown__button-active')) {
			$(this).removeClass('dropdown__button-active');
			$(this).next().fadeOut();
		} else {
			$('.dropdown__button').removeClass('dropdown__button-active');
			$('.dropdown__list').fadeOut();
			$(this).addClass('dropdown__button-active');
			$(this).next().fadeIn();
		}
	});

	$('.dropdown').on('click', '.dropdown__list-item', function () {
		$('.dropdown__button').removeClass('dropdown__button-active');
		$(this).parent().fadeOut();
		$(this).parent().prev().text($(this).text());
		$(this).parent().prev().prev().val($(this).data('value'));
	});

	$(document).click(function (e) {
		if (!$(e.target).closest('.dropdown').length) {
			$('.dropdown__button').removeClass('dropdown__button-active');
			$('.dropdown__list').fadeOut();
		}
	});
});
