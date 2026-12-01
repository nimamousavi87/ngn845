
(() => {
    "use strict";

    const BUCKET_NAME = "ngn845-media";

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    }

    function safeURL(value) {
        if (!value) return "";

        try {
            const url = new URL(value, window.location.href);

            if (url.protocol === "https:" || url.protocol === "http:") {
                return url.href;
            }
        } catch (error) {
            return "";
        }

        return "";
    }

    function renderContentCard(item, media) {
        const title = escapeHTML(item.title);
        const description = escapeHTML(item.description || "");
        const category = escapeHTML(item.category || "");
        const content = escapeHTML(item.content || "");

        const image = media.find(file =>
            file.media_type === "image" || file.media_type === "logo"
        );

        const imageURL = image ? safeURL(image.media_url) : "";

        return `
            <div class="big-card">
                ${imageURL ? `
                    <div class="card-icon">
                        <img
                            src="${escapeHTML(imageURL)}"
                            alt="${title}"
                            class="projects-card-image"
                            loading="lazy"
                        >
                    </div>
                ` : ""}

                ${category ? `<span class="app-status">${category}</span>` : ""}

                <h3>${title}</h3>

                ${description ? `<p>${description}</p>` : ""}

                ${content ? `<p>${content}</p>` : ""}
            </div>
        `;
    }

    async function loadContent(section, containerId, category = null) {
        const container = document.getElementById(containerId);

        if (!container) return;

        let query = window.ngn845Supabase
            .from("content_items")
            .select("*")
            .eq("section", section)
            .eq("status", "published")
            .order("sort_order", { ascending: true });

        if (category) {
            query = query.ilike("category", category);
        }

        const { data: items, error } = await query;

        if (error) {
            console.error(
                `NGN845: خطا در دریافت ${section} - ${category || ""}:`,
                error
            );
            return;
        }

        if (!items || items.length === 0) {
            container.innerHTML = "";
            return;
        }

        const itemIds = items.map(item => item.id);

        const { data: mediaItems, error: mediaError } =
            await window.ngn845Supabase
                .from("content_media")
                .select("*")
                .in("content_id", itemIds)
                .order("sort_order", { ascending: true });

        if (mediaError) {
            console.error(
                "NGN845: خطا در دریافت فایل‌های محتوا:",
                mediaError
            );
        }

        const media = mediaItems || [];

        container.innerHTML = items.map(item => {
            const itemMedia = media.filter(file =>
                file.content_id === item.id
            );

            return renderContentCard(item, itemMedia);
        }).join("");
    }

    async function loadHomeBanners() {
        const container = document.getElementById("homeBanners");

        if (!container) return;

        const { data: banners, error } = await window.ngn845Supabase
            .from("home_banners")
            .select("*")
            .eq("is_active", true)
            .order("sort_order", { ascending: true });

        if (error) {
            console.error("NGN845: خطا در دریافت بنرها:", error);
            return;
        }

        if (!banners || banners.length === 0) {
            container.innerHTML = "";
            return;
        }

        container.innerHTML = banners.map(banner => {
            const title = escapeHTML(banner.title || "");

            const imageURL =
                safeURL(banner.image_url) ||
                getStorageURL(banner.image_path);

            if (!imageURL) return "";

            const targetURL = safeURL(banner.target_url);

            const bannerHTML = `
                <div style="
                    width:100%;
                    margin:0 0 24px;
                    overflow:hidden;
                    border-radius:18px;
                    border:1px solid rgba(255,255,255,0.12);
                    background:#111;
                ">
                    <img
                        src="${escapeHTML(imageURL)}"
                        alt="${title || "NGN845 Banner"}"
                        loading="lazy"
                        style="
                            display:block;
                            width:100%;
                            height:auto;
                            object-fit:cover;
                        "
                    >
                    ${title ? `
                        <div style="
                            padding:12px 16px;
                            color:#fff;
                            font-weight:600;
                        ">${title}</div>
                    ` : ""}
                </div>
            `;

            if (targetURL) {
                return `
                    <a
                        href="${escapeHTML(targetURL)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        style="display:block;text-decoration:none;"
                    >
                        ${bannerHTML}
                    </a>
                `;
            }

            return bannerHTML;
        }).join("");
    }

    function getStorageURL(path) {
        if (!path || !window.ngn845Supabase) return "";

        const result = window.ngn845Supabase
            .storage
            .from(BUCKET_NAME)
            .getPublicUrl(path);

        return safeURL(result.data?.publicUrl);
    }

    // =========================
    // SITE STATUS
    // =========================

    function showMaintenance(settings) {
        const screen = document.getElementById("maintenanceScreen");

        if (!screen) {
            console.error(
                "NGN845: عنصر maintenanceScreen در HTML پیدا نشد."
            );
            return false;
        }

        const title = document.getElementById("maintenanceTitle");
        const message = document.getElementById("maintenanceMessage");

        if (title) {
            title.textContent =
                settings.status_title || "NGN845";
        }

        if (message) {
            message.textContent =
                settings.status_message ||
                "سایت در حال بروزرسانی است. به‌زودی برمی‌گردیم.";
        }

        // مخفی کردن تمام بخش‌های سایت به جز صفحه تعمیرات
        Array.from(document.body.children).forEach(element => {
            if (element !== screen) {
                element.style.display = "none";
            }
        });

        screen.style.display = "flex";
        document.body.style.overflow = "hidden";

        console.log("NGN845: حالت تعمیرات فعال شد.");

        return true;
    }

    async function loadSiteStatus() {
        const { data, error } = await window.ngn845Supabase
            .from("site_settings")
            .select("site_status, status_title, status_message, status_image")
            .eq("id", 1)
            .maybeSingle();

        if (error) {
            console.error(
                "NGN845: خطا در دریافت وضعیت سایت:",
                error
            );

            // در صورت خطای ارتباط، سایت عادی نمایش داده می‌شود.
            return false;
        }

        if (!data) {
            console.log(
                "NGN845: تنظیمات وضعیت سایت ثبت نشده است."
            );
            return false;
        }

        const status = data.site_status || "normal";

        if (status === "maintenance" || status === "disabled") {
            return showMaintenance(data);
        }

        console.log("NGN845: وضعیت سایت عادی است.");

        return false;
    }

    // =========================
    // INITIALIZATION
    // =========================

    async function initializeNGN845() {
        if (
            !window.supabase ||
            typeof window.supabase.createClient !== "function"
        ) {
            console.error("NGN845: کتابخانه Supabase بارگذاری نشده است.");
            return;
        }

        if (
            !window.SUPABASE_URL ||
            !window.SUPABASE_PUBLISHABLE_KEY
        ) {
            console.error("NGN845: تنظیمات Supabase پیدا نشد.");
            return;
        }

        window.ngn845Supabase = window.supabase.createClient(
            window.SUPABASE_URL,
            window.SUPABASE_PUBLISHABLE_KEY
        );

        // ابتدا وضعیت سایت بررسی می‌شود.
        const maintenanceActive = await loadSiteStatus();

        // اگر سایت در حالت تعمیرات باشد،
        // محتوای عادی و بنرها بارگذاری نمی‌شوند.
        if (maintenanceActive) {
            return;
        }

        await Promise.all([

            // SOFTWARE SECTION
            loadContent(
                "software",
                "dynamicSoftware"
            ),

            // ANDROID LAB
            loadContent(
                "laboratory",
                "dynamicAndroid",
                "Android"
            ),

            // WINDOWS LAB
            loadContent(
                "laboratory",
                "dynamicWindows",
                "Windows"
            ),

            // LINUX LAB
            loadContent(
                "laboratory",
                "dynamicLinux",
                "Linux"
            ),

            // HOME BANNERS
            loadHomeBanners()

        ]);

        console.log(
            "NGN845: اتصال محتوا، بنرها و وضعیت سایت موفق بود."
        );
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeNGN845
        );
    } else {
        initializeNGN845();
    }

})();
