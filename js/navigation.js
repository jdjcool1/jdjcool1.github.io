async function loadPage(url, push = true) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to load page");
    }

    const html = await response.text();
    const doc = new DOMParser().parseFromString(html, "text/html");

    const sections = [
        "site",
        "leftColumn",
        "middleColumn",
        "rightColumn"
    ];

    sections.forEach(id => {
        const current = document.getElementById(id);
        const next = doc.getElementById(id);

        if (current && next) {
            current.innerHTML = next.innerHTML;
        }
    });

    document.title = doc.title;

    if (push) {
        history.pushState({}, "", url);
    }

    window.scrollTo(0, 0);
}

document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");

    if (!link || link.target || link.hasAttribute("download") ||
        event.ctrlKey || event.shiftKey ||
        event.altKey || event.metaKey) return;

    const url = new URL(link.href);

    if (
        url.origin === location.origin &&
        url.pathname.endsWith(".html") &&
        !url.pathname.endsWith("/index.html") &&
        !url.pathname.endsWith("/loop.html") &&
        !url.hash
    ) {
        event.preventDefault();

        loadPage(url.href).catch(() => {
            location.href = url.href;
        });
    }
});

window.addEventListener("popstate", () => {
    loadPage(location.href, false).catch(() => {
        location.reload();
    });
});