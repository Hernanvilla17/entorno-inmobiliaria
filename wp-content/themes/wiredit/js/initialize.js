jQuery(document).ready(function($){

	/* Format Input */
	if($.fn.inputmask != undefined){
		$('input[type="tel"]').inputmask("mask", {"mask": "(999) 999-9999"});
		if ($('input[type="tel"]').length > 0) {
			$('input[type="tel"]').on('keyup', function(){
				var val = $(this).val().slice(0,3);
				if(val == "(81" || val == "(33" || val == "(55") { //MTY, GDL, CDMX
					$(this).inputmask("mask", {"mask": "(99) 9999-9999"});
				} else {
					$(this).inputmask("mask", {"mask": "(999) 999-9999"});
				}
			});

			$('input[type="tel"]').trigger('keyup');
		}

		$('input.bank_card_number').inputmask("mask", {"mask": "9999-9999-9999-9999"});
		if ($('input.bank_card_number').length > 0) {
			$('input.bank_card_number').on('focusout', function(){
				var val = $(this).val().slice(0,2);
				if(val == "34" || val == "37") { //American Express
					$('input.bank_card_number').inputmask("mask", {"mask": "9999-999999-99999"});
				} else { //Visa and MasterCard
					$('input.bank_card_number').inputmask("mask", {"mask": "9999-9999-9999-9999"});
				}
			});

			$('input.bank_card_number').trigger('focusout');
		}

		$('input.bank_card_last_digits').inputmask("mask", {"mask": "9999"});
		$('input.bank_card_cvc').inputmask("mask", {"mask": "999"});
		$('input.routing_number').inputmask("mask", {"mask": "9999 9999 9999 999999"});
		$('input.clabe').inputmask("mask", {"mask": "999 999 99999999999 9"});
		$("input.mask-currency").inputmask('$ 999,999,999.99', { numericInput: true });
		$("input.mask-cp").inputmask('999999', { numericInput: true, placeholder: '' });
		$("input.mask-numExt").inputmask('99999', { numericInput: true, placeholder: '' });
		$("input.mask-nss").inputmask('99999999999', { numericInput: true, placeholder: '' });

		if ($('input[name="personTypeId"]').length > 0) {
			$('input[name="personTypeId"]').on('focusout', function(){
				var val = $('input[name="personTypeId"]').val();

				if(val === "1"){
					$("input.mask-rfc").inputmask({
						mask : 'A{1,4}9{5,10}*{11,13}',
						definitions: { 
							'*': {
								casing: "upper"
							} 
						} 
					});
				} else if(val === "2"){
					$("input.mask-rfc").inputmask({
						mask : 'A{1,3}9{4,9}*{10,12}',
						definitions: { 
							'*': {
								casing: "upper"
							} 
						} 
					});
				}
			});

			$('input[name="personTypeId"]').trigger('focusout');
		}
	}else{
		window.console&&console.log("Library inputmask not load.");
	}
	
	/* Slider o Banner Principal */
	/* Config: https://github.com/ganlanyuan/tiny-slider/blob/master/README.md#options */
	if($(".my-slider").length > 0){
		tns({
			container: '.my-slider',
			// edgePadding: 20,
			// axis : "vertical",
			// swipeAngle: false,
			loop: true,
			prevButton: '#prev',
			nextButton: '#next',
			autoplay : true,
			autoplayButtonOutput : false,
			autoplayTimeout: 2000,
			autoplayHoverPause : false,
			mouseDrag: true,
			nav: false,
			responsive: {
				767: {
					// gutter: 20,
					items: 1
				},
				991: {
					// gutter: 20,
					items: 1
				}
			}
		});
	}
	
	if($(".carousel-infinity").length > 0){
		tns({
			container: '.carousel-infinity',
			loop: true,
			controls: false,
			autoplay : true,
			autoplayButtonOutput : false,
			autoplayHoverPause : false,
			preventActionWhenRunning: true,
			speed: 2200,
			autoplayTimeout: 0,
			mouseDrag: false,
			nav: false,
			responsive: {
				300: {
					// gutter: 10,
					items: 2
				},
				768: {
					// gutter: 10,
					items: 3
				},
				992: {
					// gutter: 10,
					items: 6
				},
				1200: {
					// gutter: 10,
					items: 9
				}
			}
		});
	}
	
	/* Formulario de Contacto */
	/*
	$(".sendmail_form").submit(function(e){
		var send_thanks = false;
		var valid_recaptcha = false;
		var sendmail_form = $(this);
		var sendmail_ajax_loader = sendmail_form.find('.sendmail_ajax_loader');
		var sendmail_result = sendmail_form.find(".sendmail_result");

		if(sendmail_form[0].checkValidity() == false){
			sendmail_form.addClass("was-validated");
			setTimeout( function(){ sendmail_form.find('.invalid-feedback').hide(); }, 10000 );
		}
		else if(valid_recaptcha && grecaptcha.getResponse().length == 0){
			sendmail_result_class = "alert-warning";
			sendmail_result.html("El recaptcha no fue capturado.");
			sendmail_result.addClass(sendmail_result_class);
			sendmail_result.show();
			setTimeout( function(){ sendmail_result.hide(); sendmail_result.removeClass(sendmail_result_class); sendmail_result.html(""); }, 10000 );
			sendmail_ajax_loader.hide();
		}
		else{
			//Configuration
			var error_generic_front = "Ocurrio un error. Favor de contactar al administrador.";
			var error_generic_log = "Error en Formulario: \n";
			var sendmail_result_class = "";

			$.ajax({
				url: sendmail_form.attr('action'),
				type: sendmail_form.attr('method'),
				data: sendmail_form.serialize(),
				dataType: 'json',
				cache: false,
				beforeSend: function(){
					sendmail_ajax_loader.show();
				},
				success: function(data){
					if(data.success){
						sendmail_result_class = "alert-success";
						sendmail_form[0].reset();
						if(send_thanks){
							setTimeout( function(){ location.href = window.location.origin + "/gracias.php?Id="+data.id; }, 2500);
						}
					}
					else{
						sendmail_result_class = "alert-warning";
					}
					sendmail_result.html(data.message);
				},
				error: function(jqXhr, textStatus, errorThrown){
					sendmail_result_class = "alert-danger";
					sendmail_result.html(error_generic_front);
					window.console&&console.log(error_generic_log + jqXhr.responseText);
					window.console&&console.log(error_generic_log + errorThrown.message);
				},
				complete: function(){
					sendmail_result.addClass(sendmail_result_class);
					sendmail_result.show();
					setTimeout( function(){ sendmail_result.hide(); sendmail_result.removeClass(sendmail_result_class); sendmail_result.html(""); }, 10000 );
					sendmail_ajax_loader.hide();
				}
			});

		}
		e.preventDefault();
		e.stopPropagation();
    });
	*/
	
	// CountTo
	if($.fn.countTo != undefined){
		if($('.timer').length > 0){
			$(document).scroll(function() {
				var x = $(this).scrollTop();
				var y = 2142;
				if (x < y) {
					$('.timer').countTo({
						from: $(this).attr("data-from"),
						to: $(this).attr("data-to"),
						speed: $(this).attr("data-speed"),
						refreshInterval: $(this).attr("data-interval"),
						formatter: function (value, options) {
							return value.toFixed(options.decimals);
						}
					});
				}
			});
		}
	}else{
		window.console&&console.log("Libreraía Count no cargada.");
	}
	
	// Isotope
	if($.fn.isotope != undefined){
		$('.filter-section .gallery-container').isotope({
			animationEngine: 'best-available',
			itemSelector: '.gallery-selector'
		});

		$('.filter-section .gallery-filter li button').on('click', function() {
			$(this).closest(".gallery-filter").find('button').removeClass("active");
			$(this).addClass("active");

			var selector = $(this).data('filter');
			$(this).closest(".filter-section").find(".gallery-container").isotope({
				filter: selector
			});
		});
	}else{
		window.console&&console.log("Libreraía Isotope no cargada.");
	}
	
	/* ScrollTop */
	/*
	$(".nav-link, .scrollTop").click(function() {
		var href = $(this).attr('href');
		$('html,body').animate({scrollTop: $(href).offset().top},'slow');
	});
	*/
	
	// NAVBAR
	// hide menu on click in responsive
	$(document).on("click","#main_nav ul li a, main",function() {
		let expanded = $('.navbar-toggler').attr("aria-expanded");
		if(expanded == "true"){
			$('.navbar-toggler').trigger('click');
		}
	});
		
	// Show menu is hover
	$("#main_nav .dropdown").hover(function(){
		$(this).find(".dropdown-menu:first").addClass("show");
	}, function(){
		$(this).find(".dropdown-menu:first").removeClass("show");
	});
    
	// Address
	$(".main-search-inner #select-address").on("change",function(){
		let val = $(this).val();

		if(val == "Ubicación"){
			$(".main-search-inner").attr("action", "/inmuebles/");
		}else{
			$(".main-search-inner").attr("action", val);
		}
	});
});

function getUserIP(){
	var ret_ip;
	
	$.ajaxSetup({async: false});
	$.get('https://jsonip.com/', function(r){ 
	  ret_ip = r.ip; 
	});
	
	return ret_ip;
}

function webpIsSupported() {
	// https://developpaper.com/determine-whether-the-browser-supports-webp-images/
	try{
        return ( !![].map && document.createElement('canvas').toDataURL('image/webp').indexOf('data:image/webp') == 0 );
    }catch( err ) {
        return  false;
    }
}

function isMobile() {
	let status = false;
	
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
		status = true;
	}
	
	return status;
}