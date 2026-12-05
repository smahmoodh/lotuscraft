document.addEventListener("DOMContentLoaded", () => {
  // منوی موبایل
  const btn = document.querySelector(".menu-btn");
  const nav = document.getElementById("nav");

  if (btn && nav) {
    btn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });

    nav.addEventListener("click", event => {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // نمایش تدریجی گالری؛ در مرورگرهای بدون IntersectionObserver محتوا مخفی نمی‌ماند.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("in"));
  }

  // اسلایدر استاتیک نمونه‌کارهای اینستاگرام
  const track = document.getElementById("igTrack");
  if (track) {
    window.moveSlide = direction => {
      const slide = track.querySelector(".ig-slide");
      const styles = window.getComputedStyle(track);
      const gap = parseFloat(styles.columnGap || styles.gap) || 20;
      const step = (slide?.getBoundingClientRect().width || 320) + gap;
      const directionFactor = styles.direction === "rtl" ? -1 : 1;

      track.scrollBy({
        left: Number(direction) * step * directionFactor,
        behavior: "smooth"
      });
    };

    document.querySelector(".ig-prev")?.addEventListener("click", () => window.moveSlide(-1));
    document.querySelector(".ig-next")?.addEventListener("click", () => window.moveSlide(1));
  }
});