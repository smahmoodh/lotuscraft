document.addEventListener("DOMContentLoaded", () => {
  // منوی موبایل
  const btn = document.querySelector(".menu-btn"), nav = document.getElementById("nav");
  btn?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  nav?.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); btn.setAttribute("aria-expanded", false); } });

  // ظاهر شدن گالری هنگام اسکرول
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  // اسلایدر اینستاگرام (اسکرول افقی بومی، سازگار با RTL)
  const track = document.getElementById("igTrack");
  window.moveSlide = dir => {
    const step = (track.querySelector(".ig-slide")?.offsetWidth || 320) + 20;
    const rtl = getComputedStyle(track).direction === "rtl";
    track.scrollBy({ left: dir * step * (rtl ? -1 : 1), behavior: "smooth" });
  };
  document.querySelector(".ig-prev")?.addEventListener("click", () => moveSlide(-1));
  document.querySelector(".ig-next")?.addEventListener("click", () => moveSlide(1));

  // تشخیص در دسترس بودن اینستاگرام (به‌جای تشخیص کشور؛ با فیلترشکن هم درست کار می‌کند)
  // const feed = document.getElementById("instagram-feed");
  // const showFallback = () => { feed.classList.add("ig-off"); document.getElementById("igNote").hidden = false; };
  // const probe = () => {
  //   const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 4000);
  //   return fetch("https://www.instagram.com/favicon.ico", { mode: "no-cors", cache: "no-store", signal: ctl.signal })
  //     .then(() => true, () => false).finally(() => clearTimeout(t));
  // };
  // let started = false;
  // const loadIG = async () => {
  //   if (started) return; started = true;
  //   if (!(await probe())) return showFallback();
  //   const s = document.createElement("script");
  //   s.async = true; s.src = "https://www.instagram.com/embed.js";
  //   s.onload = () => window.instgrm?.Embeds.process();
  //   s.onerror = showFallback;
  //   document.body.appendChild(s);
  //   setTimeout(() => { if (!document.querySelector("#igTrack iframe")) showFallback(); }, 10000);
  // };
  // new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { loadIG(); o.disconnect(); } }, { rootMargin: "400px" }).observe(feed);

  // بارگذاری تدریجی پست‌های واقعی اینستاگرام هنگام نزدیک‌شدن بخش به viewport
  // const feed = document.getElementById("instagram-feed");
  // if (feed) {
  //   let embedsLoaded = false;
  //   const loadInstagramEmbeds = () => {
  //     if (embedsLoaded) return;
  //     embedsLoaded = true;

  //     if (window.instgrm?.Embeds?.process) {
  //       window.instgrm.Embeds.process();
  //       return;
  //     }

  //     const embedScript = document.createElement("script");
  //     embedScript.async = true;
  //     embedScript.src = "https://www.instagram.com/embed.js";
  //     embedScript.onload = () => window.instgrm?.Embeds?.process();
  //     embedScript.onerror = () => feed.classList.add("ig-off");
  //     document.body.appendChild(embedScript);
  //   };

  //   if ("IntersectionObserver" in window) {
  //     const feedObserver = new IntersectionObserver((entries, observer) => {
  //       if (entries.some(entry => entry.isIntersecting)) {
  //         loadInstagramEmbeds();
  //         observer.disconnect();
  //       }
  //     }, { rootMargin: "500px 0px" });
  //     feedObserver.observe(feed);
  //   } else {
  //     loadInstagramEmbeds();
  //   }
  // }

});