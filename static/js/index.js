/*!
 * Astrorix Academic Project Page Template
 * https://github.com/astrorix
 * 
 * Free to use and modify. Credit appreciated.
 */

window.HELP_IMPROVE_VIDEOJS = false;


$(document).ready(function () {


	var options = {
		slidesToScroll: 1,
		slidesToShow: 1,
		loop: true,
		infinite: true,
		autoplay: true,
		autoplaySpeed: 5000,
	}


	var carousels = bulmaCarousel.attach('.carousel', options);

	bulmaSlider.attach();


	// Play experiment videos only while they are on screen, so the page does not
	// download every clip at once.
	var videos = document.querySelectorAll('.video-container video');
	if ('IntersectionObserver' in window) {
		var observer = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				var video = entry.target;
				if (entry.isIntersecting) {
					var promise = video.play();
					if (promise !== undefined) {
						promise.catch(function () { });
					}
				} else if (!video.paused) {
					video.pause();
				}
			});
		}, { threshold: 0.25 });
		videos.forEach(function (video) { observer.observe(video); });
	} else {
		videos.forEach(function (video) {
			video.setAttribute('autoplay', '');
			video.play();
		});
	}

})
