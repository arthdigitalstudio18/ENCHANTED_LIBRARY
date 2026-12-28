// Registers offline support and offers installation.
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
(() => {
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  let dismissed = false; try { dismissed = !!localStorage.getItem("install-hint"); } catch {}
  if (standalone || dismissed) return;
  const chip = (text, action) => {
    if (document.getElementById("install-chip")) return;
    const d = document.createElement("div");
    d.id = "install-chip";
    d.style.cssText = "position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:90;display:flex;align-items:center;gap:4px;max-width:calc(100% - 24px);padding:4px;border-radius:99px;background:#3a2b3a;color:#fbeee6;box-shadow:0 10px 26px rgba(40,20,40,.35);font:700 13px Nunito,system-ui";
    const b = (label, fn) => { const x = document.createElement("button"); x.textContent = label; x.style.cssText = "padding:10px 14px;border-radius:99px;font:inherit;color:inherit"; x.onclick = fn; d.appendChild(x); };
    const close = () => { d.remove(); try { localStorage.setItem("install-hint", "1"); } catch {} };
    b(text, action || close); b("✕", close);
    document.body.appendChild(d);
  };
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); chip("✦ Install app", () => { e.prompt(); document.getElementById("install-chip")?.remove(); }); });
  addEventListener("appinstalled", () => document.getElementById("install-chip")?.remove());
  if (/iphone|ipad|ipod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1))
    chip("Install: tap Share, then Add to Home Screen");
})();
