(function () {
  const C = window.ORBIT;
  const $ = (id) => document.getElementById(id);

  document.querySelectorAll("[data-name]").forEach((el) => (el.textContent = C.channelName));
  $("year").textContent = new Date().getFullYear();

  // Bank
  const b = C.bank;
  $("bankName").textContent = b.bankName;
  $("accName").textContent = b.accountName;
  $("accNo").textContent = b.accountNo;
  $("qr").src =
    b.qrImage ||
    `https://img.vietqr.io/image/${b.bankId}-${b.accountNo}-qr_only.png?accountName=${encodeURIComponent(b.accountName)}&addInfo=${encodeURIComponent(C.channelName + " co len")}`;

  // Suggested notes
  $("notes").innerHTML = C.suggestedNotes
    .map((n) => `<li><button data-copy="${n.replace(/"/g, "&quot;")}">${n}</button></li>`)
    .join("");

  // MoMo
  const m = C.momo;
  $("momoName").textContent = m.name;
  $("momoPhone").textContent = m.phone;
  $("momoQr").src =
    m.qrImage || `https://api.qrserver.com/v1/create-qr-code/?size=400x400&margin=0&data=${encodeURIComponent(m.link)}`;

  // Tabs
  document.querySelectorAll(".tab").forEach((t) =>
    t.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("active", x === t));
      document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("hidden", p.id !== "panel-" + t.dataset.tab));
    })
  );

  // Collab
  $("collabTypes").innerHTML = C.collabTypes.map(([t, d]) => `<div><b>${t}</b><p>${d}</p></div>`).join("");
  $("mailText").textContent = C.email;
  $("mailBtn").href = `mailto:${C.email}?subject=${encodeURIComponent("[Hợp tác] " + C.channelName)}`;

  // Socials
  const icons = {
    youtube: '<path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1z"/>',
    tiktok: '<path d="M16.6 2h-3.4v13.6a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.3a6.4 6.4 0 1 0 5.4 6.3V8.8a8 8 0 0 0 4.6 1.5V6.9a4.6 4.6 0 0 1-4.6-4.9z"/>',
    facebook: '<path d="M14 8V6c0-.9.6-1.1 1-1.1h2.6V1h-3.6C10.1 1 9.3 3.9 9.3 5.7V8H7v4h2.3v11H14V12h3.2l.4-4z"/>'
  };
  const labels = { youtube: "YouTube", tiktok: "TikTok", facebook: "Facebook" };
  $("socials").innerHTML = Object.entries(C.socials)
    .filter(([, url]) => url)
    .map(([k, url]) => `<a href="${url}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24">${icons[k] || ""}</svg>${labels[k] || k}</a>`)
    .join("");

  // Copy
  const toast = $("toast");
  let timer;
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy],[data-copy-from]");
    if (!btn) return;
    const text = btn.dataset.copy ?? $(btn.dataset.copyFrom).textContent;
    try { await navigator.clipboard.writeText(text); } catch { return; }
    toast.textContent = "Đã sao chép: " + text;
    toast.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("show"), 1600);
  });
})();
