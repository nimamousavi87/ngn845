
document.addEventListener("DOMContentLoaded", function () {

    const slider = document.querySelector("#heroSlider");

    if (slider) {

        const slides = [...slider.querySelectorAll(".slide")];
        const dots = [...slider.querySelectorAll(".slider-dot")];

        const prev = slider.querySelector(".slider-prev");
        const next = slider.querySelector(".slider-next");

        let current = 0;
        let timer = null;

        function showSlide(index) {

            current = (index + slides.length) % slides.length;

            slides.forEach((slide, i) => {
                slide.classList.toggle("active", i === current);
            });

            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === current);
            });

        }

        function startAutoPlay() {

            clearInterval(timer);

            timer = setInterval(function () {
                showSlide(current + 1);
            }, 5000);

        }

        next.addEventListener("click", function () {
            showSlide(current + 1);
            startAutoPlay();
        });

        prev.addEventListener("click", function () {
            showSlide(current - 1);
            startAutoPlay();
        });

        dots.forEach((dot, index) => {

            dot.addEventListener("click", function () {
                showSlide(index);
                startAutoPlay();
            });

        });

        slider.addEventListener("mouseenter", function () {
            clearInterval(timer);
        });

        slider.addEventListener("mouseleave", startAutoPlay);

        // تعویض اسلاید با لمس گوشی
        let touchStartX = 0;

        slider.addEventListener("touchstart", function (event) {
            touchStartX = event.changedTouches[0].screenX;
        }, { passive: true });

        slider.addEventListener("touchend", function (event) {

            const touchEndX = event.changedTouches[0].screenX;
            const distance = touchEndX - touchStartX;

            if (Math.abs(distance) > 50) {

                if (distance < 0) {
                    showSlide(current + 1);
                } else {
                    showSlide(current - 1);
                }

                startAutoPlay();
            }

        }, { passive: true });

        showSlide(0);
        startAutoPlay();

    }


    // سفارش اختصاصی هر محصول در تلگرام
    document.querySelectorAll(".product-card").forEach(card => {

        const title = card.querySelector("h3")?.textContent.trim();
        const button = card.querySelector(".product-bottom a");

        if (!title || !button) return;

        const message =
            `سلام، برای خرید ${title} از فروشگاه NGN845 استعلام قیمت می‌خواستم.`;

        button.href =
            "https://t.me/nima_001?text=" + encodeURIComponent(message);

        button.target = "_blank";
        button.rel = "noopener noreferrer";

    });

});
