

document.addEventListener("DOMContentLoaded", function () {

    const productCards = document.querySelectorAll(".product-card");

    productCards.forEach(function (card) {

        const productName = card.querySelector("h3")?.textContent.trim();
        const orderButton = card.querySelector(".product-bottom a");

        if (!productName || !orderButton) return;

        const message =
            `سلام، برای خرید محصول ${productName} از فروشگاه NGN845 راهنمایی و استعلام قیمت می‌خواستم.`;

        orderButton.href =
            "https://t.me/nima_001?text=" + encodeURIComponent(message);

        orderButton.target = "_blank";
        orderButton.rel = "noopener noreferrer";

    });

});
