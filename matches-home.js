document.addEventListener("DOMContentLoaded", () => {
  const matchRoutes = {
    "srh-rcb": "match-details-home.html?match=srh-rcb",
    "mi-csk": "match-details-home.html?match=mi-csk",
    "srh-kkr": "match-details-home.html?match=srh-kkr",
    "pbks-rr": "match-details-home.html?match=pbks-rr"
  };

  const playerRoutes = {
    "vaibhai suryavamsi": "vaibhai.html",
    "abhishek sharma": "abhi.html",
    "virat kohli": "virat.html",
    "heinrich klassen": "kalseen.html",
    "david miller": "miller.html",
    "shreyas iyer": "iyer.html"
  };

  window.viewDetails = function (matchId) {
    const page = matchRoutes[matchId];
    if (page) {
      window.location.href = page;
    } else {
      showToast("Match details not found.");
    }
  };

  function showToast(message) {
    let toast = document.querySelector(".custom-toast");

    if (!toast) {
      toast = document.createElement("div");
      toast.className = "custom-toast";
      document.body.appendChild(toast);

      Object.assign(toast.style, {
        position: "fixed",
        right: "20px",
        bottom: "20px",
        background: "#111827",
        color: "#ffffff",
        padding: "12px 18px",
        borderRadius: "10px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        zIndex: "9999",
        fontSize: "14px",
        opacity: "0",
        transform: "translateY(20px)",
        transition: "all 0.3s ease"
      });
    }

    toast.textContent = message;
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";

    clearTimeout(toast.hideTimer);
    toast.hideTimer = setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(20px)";
    }, 2500);
  }

  function parseMatchDate(text) {
    const currentYear = new Date().getFullYear();
    return new Date(`${text} ${currentYear}`);
  }

  function addCountdowns() {
    const cards = document.querySelectorAll(".match-1");

    cards.forEach((card) => {
      const info = card.querySelector(".match-info");
      if (!info) return;

      const dateEl = info.querySelector("p");
      if (!dateEl) return;

      const matchDate = parseMatchDate(dateEl.textContent.trim());

      const timer = document.createElement("p");
      timer.className = "match-timer";
      timer.style.marginTop = "8px";
      timer.style.fontWeight = "600";
      timer.style.color = "#b45309";
      info.appendChild(timer);

      function updateTimer() {
        const now = new Date();
        const diff = matchDate - now;

        if (isNaN(matchDate.getTime())) {
          timer.textContent = "Date format invalid";
          return;
        }

        if (diff <= 0) {
          timer.textContent = "Match started / completed";
          timer.style.color = "#dc2626";
          return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);

        timer.textContent = `Starts in ${days}d ${hours}h ${minutes}m`;
      }

      updateTimer();
      setInterval(updateTimer, 60000);
    });
  }

  function highlightNextMatch() {
    const cards = [...document.querySelectorAll(".match-1")];
    let nextCard = null;
    let smallest = Infinity;

    cards.forEach((card) => {
      const dateEl = card.querySelector(".match-info p");
      if (!dateEl) return;

      const matchDate = parseMatchDate(dateEl.textContent.trim());
      const diff = matchDate - new Date();

      if (diff > 0 && diff < smallest) {
        smallest = diff;
        nextCard = card;
      }
    });

    if (nextCard) {
      nextCard.style.border = "2px solid #f59e0b";
      nextCard.style.boxShadow = "0 10px 20px rgba(245,158,11,0.2)";

      const badge = document.createElement("div");
      badge.textContent = "Next Match";
      badge.style.display = "inline-block";
      badge.style.background = "#f59e0b";
      badge.style.color = "#fff";
      badge.style.padding = "5px 10px";
      badge.style.borderRadius = "8px";
      badge.style.fontSize = "12px";
      badge.style.fontWeight = "700";
      badge.style.marginBottom = "10px";

      const vs = nextCard.querySelector(".vs");
      if (vs && !nextCard.querySelector(".next-badge")) {
        badge.className = "next-badge";
        vs.parentNode.insertBefore(badge, vs);
      }
    }
  }

  function setupPlayerCards() {
    const cards = document.querySelectorAll(".info");

    cards.forEach((card) => {
      const nameEl = card.querySelector(".name");
      if (!nameEl) return;

      const playerName = nameEl.textContent.trim().toLowerCase();

      card.style.cursor = "pointer";
      card.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";

      card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-6px)";
        card.style.boxShadow = "0 10px 20px rgba(0,0,0,0.15)";
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0)";
        card.style.boxShadow = "none";
      });

      card.addEventListener("click", () => {
        if (playerRoutes[playerName]) {
          window.location.href = playerRoutes[playerName];
        } else {
          showToast("Player page not linked.");
        }
      });
    });
  }

  function setupRegisterButton() {
    const registerBtn = document.querySelector(".twelve");
    if (!registerBtn) return;

    registerBtn.addEventListener("click", () => {
      showToast("Opening registration page...");
    });
  }

  function revealSections() {
    const elements = document.querySelectorAll(".match-body, .info, .prize, .about");

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    elements.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(25px)";
      el.style.transition = "all 0.6s ease";
      observer.observe(el);
    });
  }

  function addBackToTop() {
    const btn = document.createElement("button");
    btn.innerHTML = "↑";
    btn.setAttribute("aria-label", "Back to top");

    Object.assign(btn.style, {
      position: "fixed",
      bottom: "85px",
      right: "20px",
      width: "45px",
      height: "45px",
      border: "none",
      borderRadius: "50%",
      background: "#2563eb",
      color: "#fff",
      fontSize: "22px",
      cursor: "pointer",
      display: "none",
      zIndex: "9999",
      boxShadow: "0 10px 20px rgba(0,0,0,0.2)"
    });

    document.body.appendChild(btn);

    window.addEventListener("scroll", () => {
      btn.style.display = window.scrollY > 300 ? "block" : "none";
    });

    btn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  addCountdowns();
  highlightNextMatch();
  setupPlayerCards();
  setupRegisterButton();
  revealSections();
  addBackToTop();
});