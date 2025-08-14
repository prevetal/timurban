WW = window.innerWidth || document.clientWidth || document.getElementsByTagName('body')[0].clientWidth
WH = window.innerHeight || document.clientHeight || document.getElementsByTagName('body')[0].clientHeight
BODY = document.getElementsByTagName('body')[0]


document.addEventListener('DOMContentLoaded', function () {
	document.addEventListener( 'wpcf7mailsent', function( event ) {
	    ym(98536960,'reachGoal','ORDER')

	    Fancybox.close()

		Fancybox.show([{
			src: '#thanks',
			type: 'inline'
		}])
	}, false )


	$(".pagination button").click(function(e) {
        e.preventDefault();
        //$(".object_items .object_item").removeClass("hide");

        $(this).parent().parent().find(".item.hide").each(function(i,elem) {
            if(i==10)
            {
                return false;
            }
            $(elem).removeClass("hide");
        });

        if($(this).parent().parent().find(".item.hide").length==0)
        {
            $(this).parent().hide();
        }
    });


	// My projects slider
	const myProjectsSliders = [],
		myProjects = document.querySelectorAll('.my_projects .swiper')

	myProjects.forEach((el, i) => {
		el.classList.add('my_projects_s' + i)

		let options = {
			loop: true,
			speed: 500,
			watchSlidesProgress: true,
			slideActiveClass: 'active',
			slideVisibleClass: 'visible',
			lazy: true,
			navigation: {
				nextEl: '.swiper-button-next',
				prevEl: '.swiper-button-prev'
			},
			breakpoints: {
				0: {
					slidesPerView: 'auto',
					spaceBetween: 20
				},
				768: {
					slidesPerView: 'auto',
					spaceBetween: 24
				},
				1024: {
					slidesPerView: 1,
					spaceBetween: 100
				}
			}
		}

		myProjectsSliders.push(new Swiper('.my_projects_s' + i, options))
	})


	// Projects slider
	const projectsSliders = [],
		projects = document.querySelectorAll('.projects .swiper')

	projects.forEach((el, i) => {
		el.classList.add('projects_s' + i)

		let options = {
			loop: false,
			speed: 500,
			watchSlidesProgress: true,
			slideActiveClass: 'active',
			slideVisibleClass: 'visible',
			slidesPerView: 'auto',
			lazy: true,
			navigation: {
				nextEl: '.swiper-button-next',
				prevEl: '.swiper-button-prev'
			},
			breakpoints: {
				0: {
					spaceBetween: 20
				},
				480: {
					spaceBetween: 20
				},
				768: {
					spaceBetween: 30
				},
				1280: {
					spaceBetween: 40
				}
			}
		}

		projectsSliders.push(new Swiper('.projects_s' + i, options))
	})


	// Reviews slider
	const reviewsSliders = [],
		reviews = document.querySelectorAll('.reviews .swiper')

	reviews.forEach((el, i) => {
		el.classList.add('reviews_s' + i)

		let options = {
			loop: false,
			speed: 500,
			watchSlidesProgress: true,
			slideActiveClass: 'active',
			slideVisibleClass: 'visible',
			slidesPerView: 'auto',
			lazy: true,
			navigation: {
				nextEl: '.swiper-button-next',
				prevEl: '.swiper-button-prev'
			},
			pagination: {
				el: '.swiper-pagination',
				type: 'bullets',
				clickable: true,
				bulletActiveClass: 'active'
			},
			breakpoints: {
				0: {
					spaceBetween: 20
				},
				480: {
					spaceBetween: 20
				},
				768: {
					spaceBetween: 30
				},
				1280: {
					spaceBetween: 40
				}
			}
		}

		reviewsSliders.push(new Swiper('.reviews_s' + i, options))
	})


	// Tabs
	var locationHash = window.location.hash

	$('body').on('click', '.tabs .btn', function(e) {
		e.preventDefault()

		if (!$(this).hasClass('active')) {
			let parent = $(this).closest('.tabs_container'),
				activeTab = $(this).data('content'),
				activeTabContent = $(activeTab),
				level = $(this).data('level')

			parent.find('.tabs:first .btn').removeClass('active')
			parent.find('.tab_content.' + level).removeClass('active')

			$(this).addClass('active')
			activeTabContent.addClass('active')

			// Project plan
			if ($(this).closest('.rooms').length) {
				//let roomId = activeTab.replace('_gallery', '')

				$('.project_plan .image svg > *').removeClass('active')
				let roomId = $(this).data("number");
				if(roomId !== undefined)
				{
					$(this).closest(".tab_content").find("svg *:nth-child("+ roomId +")").addClass("active");
				}

			}
		}
	})

	if (locationHash && $('.tabs_container').length) {
		let activeTab = $(`.tabs button[data-content="${locationHash}"]`),
			activeTabContent = $(locationHash),
			parent = activeTab.closest('.tabs_container'),
			level = activeTab.data('level')

		parent.find('.tabs:first .btn').removeClass('active')
		parent.find('.tab_content.' + level).removeClass('active')

		activeTab.addClass('active')
		activeTabContent.addClass('active')

		// Project plan
		if (activeTab.closest('.rooms').length) {
			/*let roomId = activeTab.replace('_gallery', '')

			$('.project_plan .image svg > *').removeClass('active')
			$(roomId).addClass('active')*/
			$('.project_plan .image svg > *').removeClass('active')
			let roomId = $(this).data("number");
			if(roomId !== undefined)
			{
				$(this).closest(".tab_content").find("svg *:nth-child("+ roomId +")").addClass("active");
			}

		}

		$('html, body').stop().animate({ scrollTop: $activeTabContent.offset().top }, 1000)
	}


	// Fancybox
	Fancybox.defaults.autoFocus = false
	Fancybox.defaults.trapFocus = false
	Fancybox.defaults.dragToClose = false
	Fancybox.defaults.placeFocusBack = false
	Fancybox.defaults.l10n = {
		CLOSE: 'Закрыть',
		NEXT: 'Следующий',
		PREV: 'Предыдущий',
		MODAL: 'Вы можете закрыть это модальное окно нажав клавишу ESC'
	}

	Fancybox.defaults.tpl = {
		closeButton: '<button data-fancybox-close class="f-button is-close-btn" title="{{CLOSE}}"><svg><use xlink:href="https://timurban.ru/wp-content/themes/raten/images/sprite.svg#ic_close"></use></svg></button>',

		main: `<div class="fancybox__container" role="dialog" aria-modal="true" aria-label="{{MODAL}}" tabindex="-1">
			<div class="fancybox__backdrop"></div>
			<div class="fancybox__carousel"></div>
			<div class="fancybox__footer"></div>
		</div>`,
	}


	// Modals
	$('.modal_btn').click(function(e) {
		e.preventDefault()

		Fancybox.close()

		Fancybox.show([{
			src: document.getElementById(e.target.getAttribute('data-modal')),
			type: 'inline'
		}])
	})


	// Zoom images
	Fancybox.bind('.fancy_img', {
		Image: {
			zoom: false
		},
		Thumbs: {
			autoStart: false
		}
	})


	// Mob. menu
	$('.mob_header .mob_menu_btn').click((e) => {
		e.preventDefault()

		$('.mob_header .mob_menu_btn').addClass('active')
		$('body').addClass('menu_open')
		$('.mob_menu').addClass('show')
		$('.overlay').fadeIn(300)
	})

	$('.mob_menu .close_btn, .overlay').click((e) => {
		e.preventDefault()

		$('.mob_header .mob_menu_btn').removeClass('active')
		$('body').removeClass('menu_open')
		$('.mob_menu').removeClass('show')
		$('.overlay').fadeOut(300)
	})


	// 'Up' button
	$('.buttonUp .btn').click((e) => {
		e.preventDefault()

		$('body, html').stop(false, false).animate({ scrollTop: 0 }, 1000)
	})


	// Phone input mask
	const phoneInputs = document.querySelectorAll('input[type=tel]')

	if (phoneInputs) {
		phoneInputs.forEach(el => {
			IMask(el, {
				mask: '+{7} (000) 000-00-00',
				lazy: true
			})
		})
	}


	// Focus when clicking on the field name
	const formLabels = document.querySelectorAll('form .label')

	if (formLabels) {
		formLabels.forEach(el => {
			el.addEventListener('click', e => {
				e.preventDefault()

				el.closest('.line').querySelector('.input, textarea').focus()
			})
		})
	}


	// Select file
	const fileInputs = document.querySelectorAll('form input[type=file]')

	if (fileInputs) {
		fileInputs.forEach(el => {
			el.addEventListener('change', () => el.closest('.file').querySelector('label .path').innerText = el.value)
		})
	}


	if (is_touch_device()) {
		const subMenus = document.querySelectorAll('header .menu .sub_menu')

		// Submenu on the touch screen
		$('header .menu_item > a.sub_link').addClass('touch_link')

		$('header .menu_item > a.sub_link').click(function (e) {
			const dropdown = $(this).next()

			if (dropdown.css('visibility') === 'hidden') {
				e.preventDefault()

				subMenus.forEach(el => el.classList.remove('show'))
				dropdown.addClass('show')

				BODY.style = 'cursor: pointer;'
			}
		})

		// Close the submenu when clicking outside it
		document.addEventListener('click', e => {
			if ($(e.target).closest('.menu').length === 0) {
				subMenus.forEach(el => el.classList.remove('show'))

				BODY.style = 'cursor: default;'
			}
		})
	}


	// Project plan
	const projectPlanRoomsSliders = [],
		projectPlanRooms = document.querySelectorAll('.project_plan .swiper')

	projectPlanRooms.forEach((el, i) => {
		el.classList.add('project_plan_s' + i)

		let options = {
			loop: false,
			speed: 500,
			watchSlidesProgress: true,
			slideActiveClass: 'active',
			slideVisibleClass: 'visible',
			slidesPerView: 'auto',
			spaceBetween: -1,
			navigation: {
				nextEl: '.swiper-button-next',
				prevEl: '.swiper-button-prev'
			},
		}

		projectPlanRoomsSliders.push(new Swiper('.project_plan_s' + i, options))
	})


	$('.project_plan .image svg *').click(function(e) {
		e.preventDefault()

		let index = Array.from(e.target.parentNode.children).indexOf(e.target) + 1;
		console.log(index);

		let parent = $(this).closest('.tab_content'),
			floor = $(this).closest('svg').parent().data('slider-index') + 1,
			galleryId = '#floor' + floor + '_room' + index + '_gallery'

		parent.find('.image svg *').removeClass('active')
		$(this).addClass('active')

		if(parent.find(`.rooms .tabs .btn[data-content="${galleryId}"]`).length)
		{
			parent.find('.rooms .tabs .btn').removeClass('active')
			parent.find(`.rooms .tabs .btn[data-content="${galleryId}"]`).addClass('active')

			parent.find('.rooms .tab_content').removeClass('active')
			parent.find(galleryId).addClass('active')

			//scroll to block
			$('html, body').stop().animate({ scrollTop: $(".rooms").offset().top - 15 }, 1000)

			// Move slider
			let slideIndex = parent.find(`.rooms .tabs .btn[data-content="${galleryId}"]`).closest('.swiper-slide').index()

			projectPlanRoomsSliders[$(this).closest('svg').parent().data('slider-index')].slideTo(slideIndex, 500)
		}

	})

	/*$('.js-show').click(function(e) {
		$(this).find('.image svg *').removeClass('active');
		$(this).closest(".tab_content").find("svg *:nth-child(1)").addClass("active");
	});*/


	// Изменение количества в полях
	$('body').on('click', '.amount .minus', function (e) {
		e.preventDefault()

		const $parent = $(this).closest('.amount'),
			$input = $parent.find('.input'),
			inputVal = parseFloat($input.val()),
			minimum = parseFloat($input.data('minimum')),
			step = parseFloat($input.data('step')),
			unit = $input.data('unit')

		inputVal > minimum
			? $input.val(inputVal - step + unit)
			: $input.val(minimum)
	})

	$('body').on('click', '.amount .plus', function (e) {
		e.preventDefault()

		const $parent = $(this).closest('.amount'),
			$input = $parent.find('.input'),
			inputVal = parseFloat($input.val()),
			maximum = parseFloat($input.data('maximum')),
			minimum = parseFloat($input.data('minimum')),
			step = parseFloat($input.data('step')),
			unit = $input.data('unit')

		if (inputVal < maximum) $input.val(inputVal + step + unit)

		if (!$input.val().length) $input.val(minimum)
	})

	$('.amount .input').keydown(function () {
		const _self = $(this),
			maximum = parseInt(_self.data('maximum'))

		setTimeout(() => {
			if (_self.val() == '' || _self.val() == 0) _self.val(parseInt(_self.data('minimum')))
			if (_self.val() > maximum) _self.val(maximum)
		})
	})


	// Custom submit
	$('.new_modal form').submit(function(e) {
		e.preventDefault()

		Fancybox.close()

		Fancybox.show([{
			src: '#success_modal',
			type: 'inline'
		}])
	})
})



window.addEventListener('scroll', function () {
	// 'Up' button
	$(window).scrollTop() > $(window).innerHeight()
		? $('.buttonUp').fadeIn(300)
		: $('.buttonUp').fadeOut(200)
})



window.addEventListener('resize', function () {
	WH = window.innerHeight || document.clientHeight || BODY.clientHeight

	let windowW = window.outerWidth

	if (typeof WW !== 'undefined' && WW != windowW) {
		// Overwrite window width
		WW = window.innerWidth || document.clientWidth || BODY.clientWidth


		// Mob. version
		if (!fakeResize) {
			fakeResize = true
			fakeResize2 = false

			document.getElementsByTagName('meta')['viewport'].content = 'width=device-width, initial-scale=1, maximum-scale=1'
		}

		if (!fakeResize2) {
			fakeResize2 = true

			if (windowW < 360) document.getElementsByTagName('meta')['viewport'].content = 'width=360, user-scalable=no'
		} else {
			fakeResize = false
			fakeResize2 = true
		}
	}
})


$(window).on('scroll', function(){
	if ($(window).scrollTop() > 500) {
		if (!$('.to-top').hasClass('to-show')) {
			$('.to-top').addClass('to-show');
		}
	} else {
		if ($('.to-top').hasClass('to-show')) {
			$('.to-top').removeClass('to-show');
		}
	}

})


$(document).on('click', '.to-top', function(e){
	$("html, body").animate({ scrollTop: 0 }, 600, 'swing');
})