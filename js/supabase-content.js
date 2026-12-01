
(() => {
    "use strict";

    const BUCKET_NAME = "ngn845-media";

    // =========================
    // HTML SECURITY
    // =========================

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

            if (
                url.protocol === "https:" ||
                url.protocol === "http:"
            ) {
                return url.href;
            }
        } catch (error) {
            return "";
        }

        return "";
    }

    // =========================
    // MAINTENANCE MODE
    // =========================

    function showMaintenance(settings) {
        const screen = document.getElementById("maintenanceScreen");

        if (!screen) {
            console.error(
                "NGN845: maintenanceScreen در HTML پیدا نشد."
            );
            return;
        }

        const title = document.getElementById("maintenanceTitle");
        const message = document.getElementById("maintenanceMessage");

        if (title) {
            title.textContent =
                settings.status_title || "NGN845";
        }

        if (message) {
            const messageText =
                settings.status_message ||
                "سایت در حال بروزرسانی است.";

            // Escape text before adding safe Telegram links
            const escapedMessage = escapeHTML(messageText);

            const linkedMessage = escapedMessage.replace(
                /@([A-Za-z0-9_]{5,32})\b/g,
                (match, username) => {
                    return `
                        <a
                            href="https://t.me/${username}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="maintenance-telegram-button"
                        >@${username}</a>
                    `;
                }
            );

            message.innerHTML = linkedMessage;
        }

        // Hide all other direct children of body
        Array.from(document.body.children).forEach(element => {
            if (element !== screen) {
                element.style.display = "none";
            }
        });

        screen.style.display = "flex";

        document.body.style.overflow = "hidden";

        console.log("NGN845: حالت تعمیرات فعال شد.");
    }

    async function loadSiteStatus() {
        try {
            const { data, error } = await window.ngn845Supabase
                .from("site_settings")
                .select(`
                    site_status,
                    status_title,
                    status_message,
                    status_image
                `)
                .eq("id", 1)
                .maybeSingle();

            if (error) {
                console.error(
                    "NGN845: خطا در دریافت وضعیت سایت:",
                    error
                );

                return false;
            }

            if (!data) {
                console.warn(
                    "NGN845: تنظیمات وضعیت سایت پیدا نشد."
                );

                return false;
            }

            console.log(
                "NGN845: وضعیت سایت:",
                data.site_status
            );

            if (
                data.site_status === "maintenance" ||
                data.site_status === "disabled"
            ) {
                showMaintenance(data);
                return true;
            }

            return false;

        } catch (error) {
            console.error(
                "NGN845: خطای غیرمنتظره در بررسی وضعیت سایت:",
                error
            );

            return false;
        }
    }

    // =========================
    // CONTENT CARDS
    // =========================

    function renderContentCard(item, media) {
        const title = escapeHTML(item.title);
        const description = escapeHTML(item.description || "");
        const category = escapeHTML(item.category || "");
        const content = escapeHTML(item.content || "");

        const image = media.find(file =>
            file.media_type === "image" ||
            file.media_type === "logo"
        );

        const imageURL = image
            ? safeURL(image.media_url)
            : "";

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

                ${category
                    ? `<span class="app-status">${category}</span>`
                    : ""
                }

                <h3>${title}</h3>

                ${description
                    ? `<p>${description}</p>`
                    : ""
                }

                ${content
                    ? `<p>${content}</p>`
                    : ""
                }

            </div>
        `;
    }

    // =========================
    // LOAD CONTENT
    // =========================

    async function loadContent(
        section,
        containerId,
        category = null
    ) {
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

        const {
            data: mediaItems,
            error: mediaError
        } = await window.ngn845Supabase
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

    // =========================
    // HOME BANNERS
    // =========================

    async function loadHomeBanners() {
        const container = document.getElementById("homeBanners");

        if (!container) return;

        const {
            data: banners,
            error
        } = await window.ngn845Supabase
            .from("home_banners")
            .select("*")
            .eq("is_active", true)
            .order("sort_order", { ascending: true });

        if (error) {
            console.error(
                "NGN845: خطا در دریافت بنرها:",
                error
            );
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
                        ">
                            ${title}
                        </div>
                    ` : ""}

                </div>
            `;

            if (targetURL) {
                return `
                    <a
                        href="${escapeHTML(targetURL)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        style="
                            display:block;
                            text-decoration:none;
                        "
                    >
                        ${bannerHTML}
                    </a>
                `;
            }

            return bannerHTML;
        }).join("");
    }

    // =========================
    // SUPABASE STORAGE
    // =========================

    function getStorageURL(path) {
        if (!path || !window.ngn845Supabase) {
            return "";
        }

        const result = window.ngn845Supabase
            .storage
            .from(BUCKET_NAME)
            .getPublicUrl(path);

        return safeURL(result.data?.publicUrl);
    }

    // =========================
    // INITIALIZE WEBSITE
    // =========================

    async function initializeNGN845() {

        if (
            !window.supabase ||
            typeof window.supabase.createClient !== "function"
        ) {
            console.error(
                "NGN845: کتابخانه Supabase بارگذاری نشده است."
            );
            return;
        }

        if (
            !window.SUPABASE_URL ||
            !window.SUPABASE_PUBLISHABLE_KEY
        ) {
            console.error(
                "NGN845: تنظیمات Supabase پیدا نشد."
            );
            return;
        }

        window.ngn845Supabase = window.supabase.createClient(
            window.SUPABASE_URL,
            window.SUPABASE_PUBLISHABLE_KEY
        );

        // Check website status before loading content
        const maintenanceActive = await loadSiteStatus();

        if (maintenanceActive) {
            return;
        }

        // Load website content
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
            "NGN845: اتصال نرم‌افزارها، آزمایشگاه و بنرها موفق بود."
        );
    }

    // =========================
    // START
    // =========================

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeNGN845
        );
    } else {
        initializeNGN845();
    }

})();
