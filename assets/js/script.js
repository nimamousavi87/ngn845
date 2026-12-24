
/* =========================
   NGN845 - MAIN JAVASCRIPT
========================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       HERO SLIDER
    ========================= */

    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".slider-dot");

    const nextButton = document.querySelector(".slider-next");
    const prevButton = document.querySelector(".slider-prev");

    let currentSlide = 0;
    let sliderTimer;

    function showSlide(index) {
        if (!slides.length) return;

        currentSlide = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentSlide);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentSlide);
        });
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function previousSlide() {
        showSlide(currentSlide - 1);
    }

    function startSlider() {
        stopSlider();

        if (slides.length > 1) {
            sliderTimer = setInterval(nextSlide, 5000);
        }
    }

    function stopSlider() {
        if (sliderTimer) {
            clearInterval(sliderTimer);
        }
    }

    if (slides.length > 0) {

        showSlide(0);
        startSlider();

        if (nextButton) {
            nextButton.addEventListener("click", function () {
                nextSlide();
                startSlider();
            });
        }

        if (prevButton) {
            prevButton.addEventListener("click", function () {
                previousSlide();
                startSlider();
            });
        }

        dots.forEach((dot, index) => {
            dot.addEventListener("click", function () {
                showSlide(index);
                startSlider();
            });
        });

        const slider = document.querySelector(".hero.slider");

        if (slider) {
            slider.addEventListener("mouseenter", stopSlider);
            slider.addEventListener("mouseleave", startSlider);
        }
    }


    /* =========================
       TELEGRAM READY MESSAGES
    ========================= */

    const TELEGRAM_USERNAME = "nima_001";

    function sendTelegramMessage(message) {

        if (!message || !message.trim()) {
            return;
        }

        const telegramURL =
            "https://t.me/" +
            TELEGRAM_USERNAME +
            "?text=" +
            encodeURIComponent(message);

        window.open(telegramURL, "_blank", "noopener");
    }

    // این تابع برای استفاده در صفحه‌های مختلف سایت آماده است.
    window.NGN845 = {

        sendMessage: sendTelegramMessage,

        messages: {

            artificialIntelligence:
                "سلام، برای خرید اکانت هوش مصنوعی راهنمایی و استعلام قیمت می‌خواستم.",

            telegram:
                "سلام، برای خرید خدمات تلگرام مثل Premium، Stars یا Gifts راهنمایی می‌خواستم.",

            vpn:
                "سلام، برای خرید VPN و اطلاع از لوکیشن‌ها و قیمت‌ها راهنمایی می‌خواستم.",

            music:
                "سلام، برای خرید Spotify Premium یا YouTube Premium استعلام قیمت می‌خواستم."

        }

    };


    /* =========================
       PRODUCT CONTACT BUTTONS
    ========================= */

    document.addEventListener("click", function (event) {

        const button = event.target.closest("[data-telegram-message]");

        if (!button) return;

        event.preventDefault();

        const message = button.getAttribute("data-telegram-message");

        sendTelegramMessage(message);

    });


    /* =========================
       SMOOTH SCROLL
    ========================= */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (event) {

            const targetID = this.getAttribute("href");

            if (!targetID || targetID === "#") return;

            const target = document.querySelector(targetID);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });

});
