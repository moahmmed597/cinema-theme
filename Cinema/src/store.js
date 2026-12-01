// Cinema — the same bottom dock on Store and Community pages, so the whole client feels like one app.
(function () {
    if (window.__cinemaDock) return;
    window.__cinemaDock = true;
    const P = {
        home: "M12 3 2 11h3v9h6v-6h2v6h6v-9h3z",
        library: "M4 4h4v16H4zm6 0h4v16h-4zm6.5 1.2 3.9-1 3.6 15.5-3.9 1z",
        store: "M7 4V3a5 5 0 0 1 10 0v1h3l-1 17H5L4 4h3zm2 0h6V3a3 3 0 0 0-6 0v1z",
        community: "M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 2c-2.7 0-8 1.3-8 4v3h16v-3c0-2.7-5.3-4-8-4zm8 0h-1c1.2.9 2 2.1 2 4v3h7v-3c0-2.7-5.3-4-8-4z",
        downloads: "M11 3h2v9.2l3.3-3.3 1.4 1.4L12 16l-5.7-5.7 1.4-1.4 3.3 3.3V3zM5 18h14v2H5z",
        wishlist: "M12 21 10.6 19.7C5.4 15 2 12 2 8.5 2 5.4 4.4 3 7.5 3c1.7 0 3.4.8 4.5 2.1C13.1 3.8 14.8 3 16.5 3 19.6 3 22 5.4 22 8.5c0 3.5-3.4 6.5-8.6 11.2z",
        friends: "M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z",
        settings: "M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.4 7.4 0 0 0-1.7-1L15 3h-4l-.4 2.9a7.4 7.4 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.5 7.5 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1c.5.4 1.1.7 1.7 1L11 21h4l.4-2.9c.6-.3 1.2-.6 1.7-1l2.5 1 2-3.5-2.2-1.6zM13 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6z",
    };
    const items = [
        ["home", "Home", "steam://open/games"], ["library", "Library", "steam://open/games"],
        ["store", "Store", "https://store.steampowered.com/"], ["community", "Community", "https://steamcommunity.com/"],
        ["downloads", "Downloads", "steam://open/downloads"], ["sep"],
        ["wishlist", "Wishlist", "https://store.steampowered.com/wishlist/"], ["friends", "Friends", "steam://open/friends"],
        ["settings", "Settings", "steam://open/settings"],
    ];
    const css = `.cn-dock{position:fixed;left:50%;bottom:14px;transform:translate(-50%,8px);z-index:99999;display:flex;align-items:center;gap:4px;padding:7px 10px;border-radius:22px;
  background:rgba(14,15,19,.62);backdrop-filter:blur(18px) saturate(1.4);border:1px solid rgba(255,255,255,.07);box-shadow:0 18px 50px rgba(0,0,0,.55);opacity:.32;
  transition:opacity .45s cubic-bezier(.2,.8,.2,1),transform .45s cubic-bezier(.2,.8,.2,1),background .45s;font-family:"Motiva Sans",Arial,sans-serif}
.cn-dock:hover{opacity:1;transform:translate(-50%,0);background:rgba(18,19,24,.86)}
.cn-dock a{position:relative;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:14px;color:#d1d5db!important;text-decoration:none!important;
  transition:transform .35s cubic-bezier(.2,.8,.2,1),background .25s,color .25s}
.cn-dock a svg{width:21px;height:21px}
.cn-dock a span{position:absolute;bottom:56px;left:50%;transform:translate(-50%,6px);padding:4px 10px;border-radius:8px;background:rgba(0,0,0,.85);color:#fff;font-size:12px;
  font-weight:700;white-space:nowrap;opacity:0;pointer-events:none;transition:all .25s cubic-bezier(.2,.8,.2,1)}
.cn-dock a:hover{transform:translateY(-6px) scale(1.22);background:rgba(255,255,255,.1);color:#fff!important}
.cn-dock a:hover span{opacity:1;transform:translate(-50%,0)}
.cn-dock a:has(+ a:hover),.cn-dock a:hover + a{transform:translateY(-2px) scale(1.08)}
.cn-dock a.on{color:#fff!important}
.cn-dock a.on::after{content:"";position:absolute;bottom:2px;left:50%;width:5px;height:5px;border-radius:50%;transform:translateX(-50%);background:#666cff}
.cn-sep{width:1px;height:26px;margin:0 6px;background:rgba(255,255,255,.12)}
body{padding-bottom:80px}`;
    function mount() {
        if (!document.body || document.querySelector(".cn-dock")) return;
        const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
        const nav = document.createElement("nav"); nav.className = "cn-dock";
        const host = location.hostname;
        nav.innerHTML = items.map(([k, label, url]) => k === "sep" ? '<i class="cn-sep"></i>'
            : `<a href="${url}" data-k="${k}" class="${(k === "store" && /store\./.test(host) && !/wishlist/.test(location.pathname)) || (k === "community" && /community/.test(host)) || (k === "wishlist" && /wishlist/.test(location.pathname)) ? "on" : ""}">
               <svg viewBox="0 0 24 24" fill="currentColor"><path d="${P[k]}"/></svg><span>${label}</span></a>`).join("");
        document.body.appendChild(nav);
    }
    // Steam's navy panels -> Cinema greys (works whatever Steam names its classes)
    const navy = (str) => { const m = String(str).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/); if (!m) return false;
        const [r, g, b, a] = [+m[1], +m[2], +m[3], m[4] == null ? 1 : +m[4]]; return a > 0.05 && b > r + 10 && b >= 30 && r < 80 && g < 110; };
    function deNavy() {
        for (const e of document.querySelectorAll("body *")) {
            if (e.closest(".cn-dock") || e.dataset.cnFixed) continue;
            const r = e.getBoundingClientRect();
            if (r.width < 160 || r.height < 24) continue;
            const cs = getComputedStyle(e);
            let fixed = false;
            if (navy(cs.backgroundColor)) { e.style.setProperty("background-color", "#14151a", "important"); fixed = true; }
            if (cs.backgroundImage !== "none" && /gradient/.test(cs.backgroundImage) && (cs.backgroundImage.match(/rgba?\([^)]*\)/g) || []).some(navy)) {
                e.style.setProperty("background-image", "none", "important"); if (!fixed && !navy(cs.backgroundColor)) e.style.setProperty("background-color", "transparent", "important"); fixed = true; }
            // big decorative background pictures / svg patterns behind sections
            if (r.width > 900 && /url\(/.test(cs.backgroundImage) && !/store_item_assets|steam\/apps\//.test(cs.backgroundImage)) { e.style.setProperty("background-image", "none", "important"); fixed = true; }
            for (const ps of ["::before", "::after"]) { const pcs = getComputedStyle(e, ps); if (r.width > 600 && /data:image\/svg|url\(/.test(pcs.backgroundImage)) { e.classList.add("cn-nobg"); fixed = true; } }
            if (fixed) e.dataset.cnFixed = "1";
        }
    }
    let t = null;
    const later = () => { clearTimeout(t); t = setTimeout(deNavy, 300); };
    function start() { mount(); deNavy(); new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true }); }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true }); else start();
})();
