(function () {
  const phone = "917792988877";
  const navToggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  const navItems = document.querySelectorAll("[data-nav-item]");

  if (window.lucide) {
    window.lucide.createIcons();
  }

  document.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => {
      image.classList.add("image-fallback");
      image.removeAttribute("src");
    });
  });

  navToggle?.addEventListener("click", () => {
    nav?.classList.toggle("open");
  });

  navItems.forEach((item) => {
    const toggle = item.querySelector(".dropdown-toggle");
    toggle?.addEventListener("click", () => {
      navItems.forEach((other) => {
        if (other !== item) other.classList.remove("open");
      });
      item.classList.toggle("open");
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-nav]")) {
      navItems.forEach((item) => item.classList.remove("open"));
    }
  });

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
      link.closest("[data-nav-item]")?.classList.add("has-active");
    }
  });

  const calculator = document.querySelector("[data-calculator]");
  if (calculator) {
    const totalNode = document.querySelector("[data-total]");
    const breakdownNode = document.querySelector("[data-breakdown]");
    const whatsappEstimate = document.querySelector("[data-whatsapp-estimate]");
    const formatter = new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    });

    const calculate = () => {
      const data = new FormData(calculator);
      const metal = data.get("metal");
      const purity = Number(data.get("purity")) || 1;
      const rate = Number(data.get("rate")) || 0;
      const weight = Number(data.get("weight")) || 0;
      const makingPercent = Number(data.get("making")) || 0;
      const stone = Number(data.get("stone")) || 0;
      const gstPercent = Number(data.get("gst")) || 0;
      const metalValue = rate * purity * weight;
      const making = metalValue * (makingPercent / 100);
      const subtotal = metalValue + making + stone;
      const gst = subtotal * (gstPercent / 100);
      const total = subtotal + gst;

      totalNode.textContent = formatter.format(total);
      breakdownNode.innerHTML = [
        ["Metal value", metalValue],
        ["Making charge", making],
        ["Stone or extras", stone],
        ["GST", gst]
      ].map(([label, value]) => `<div><span>${label}</span><strong>${formatter.format(value)}</strong></div>`).join("");

      const message = [
        "Namaste Shri Darshan Jewellers, I made a jewellery estimate.",
        `Metal: ${metal}`,
        `Purity factor: ${purity}`,
        `Rate: Rs. ${rate}/gram`,
        `Weight: ${weight} grams`,
        `Estimated total: ${formatter.format(total)}`
      ].join("%0A");
      whatsappEstimate.href = `https://wa.me/${phone}?text=${message}`;
    };

    calculator.addEventListener("input", calculate);
    calculator.addEventListener("change", calculate);
    calculate();
  }

  const contactForm = document.querySelector("[data-contact-form]");
  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const lines = [
      "Namaste Shri Darshan Jewellers, I want to enquire.",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Interest: ${data.get("interest")}`,
      `Message: ${data.get("message")}`
    ];
    window.location.href = `https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`;
  });

  const customForm = document.querySelector("[data-custom-form]");
  customForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(customForm);
    const lines = [
      "Namaste Shri Darshan Jewellers, I want to place a custom jewellery enquiry.",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Metal: ${data.get("metal")}`,
      `Item: ${data.get("item")}`,
      `Budget: ${data.get("budget")}`,
      `Needed by: ${data.get("date")}`,
      `Design details: ${data.get("message")}`
    ];
    window.location.href = `https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`;
  });
})();
