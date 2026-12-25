
document.addEventListener("DOMContentLoaded", function () {

    // جستجوی محصولات
    const searchForm = document.querySelector(".search-box");

    if (searchForm) {
        searchForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const input = searchForm.querySelector("input");
            const searchText = input.value.trim();

            if (searchText !== "") {
                window.location.href =
                    "/search/?q=" + encodeURIComponent(searchText);
            }
        });
    }

    // افکت اسکرول منو
    const navigationLinks = document.querySelectorAll(".navigation a");

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navigationLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            this.classList.add("active");
        });
    });

    // نمایش پیام خوش‌آمدگویی
    const welcomeMessage = document.querySelector(".top-message");

    if (welcomeMessage) {
        welcomeMessage.addEventListener("click", function () {
            this.classList.toggle("message-active");
        });
    }

});
