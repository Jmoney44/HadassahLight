"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  primaryNav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  primaryNav.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

const webSampleNumbers = [
  102, 103, 104, 121, 122, 124, 125, 126, 127, 128, 129, 130,
  131, 132, 133, 134, 135, 136, 137, 139, 145, 147, 148, 149,
];
const socialSampleNumbers = [
  105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117,
  118, 119, 120, 123, 138, 140, 141, 142, 143, 144, 146, 150, "154-o",
];
const skincareSampleNumbers = [
  "skincare-01", "skincare-02", "skincare-03",
  "skincare-04", "skincare-05", "skincare-06",
];
const videos = [
  ["Animated product edit", "creator-animation", "11h0CriSz7MRQWeW_xvAFY13CnPzuCwFm"],
  ["Splashfreeze video", "splashfreeze-01", "1zzbOgUu_lOvykGiSW42CNmW5BQtawR28"],
  ["Splashfreeze video · alternate", "splashfreeze-02", "1Nkx3ZedhMN0JPnvGhjIkqBqgA1V6GHAV"],
  ["UGC product ad", "ugc-product-ad-01", "1Z_OZR5ehw8UP8Hm63PUOjok-ocpdxO1b"],
  ["UGC product ad · alternate", "ugc-product-ad-02", "1It5B3Hohm0M84a31ww4zk8k8azeLUNoL"],
  ["Hadassah Light · creator reel 01", "hadassah-reel-01", "1HCuHpehcTLlZXqlmwGM2T1gxtilkLkyG"],
  ["Hadassah Light · creator reel 02", "hadassah-reel-02", "125igqHqwkbdVi_GFEer7XGWC4HPzxSh2"],
  ["Hadassah Light · creator reel 03", "hadassah-reel-03", "1Omiw8B4bMUnP6N6a3YCzQ3BFWH_ETC8c"],
  ["Hadassah Light · creator reel 04", "hadassah-reel-04", "1PG3SIToQpbjPba5jo14OpZD9OcQGSJn6"],
  ["Nouvelle · 30-second video 01", "nouvelle-30s-01", "1KWrkmgSVFjcBv_zl1w_igE7R3Kz69HWq"],
  ["Nouvelle · 30-second video 02", "nouvelle-30s-02", "1a5Viw7ZnkKoiHNPho11FOfLOGaJdblG-"],
  ["Nouvelle · 30-second video 03", "nouvelle-30s-03", "1uHdyvhDerHmbbALfEC-difKsIy2lD5PJ"],
  ["Nouvelle · skincare advertisement 01", "nouvelle-ad-01", "1JPizpTR_qxBEPdis-_lD3y88K2M39qTd"],
  ["Nouvelle · skincare advertisement 02", "nouvelle-ad-02", "1mCnUjog4Z5-t3p_1nyY_5YPpn8NqB8MH"],
  ["Nouvelle · product video 01", "nouvelle-product-01", "12hcsX2PWtLrU0LF4ZmW_UQ6_o9rhhuuI"],
  ["Nouvelle · product video 02", "nouvelle-product-02", "1VOcecHm_s-5QEVuZUzz2VAWMDT0e9Lof"],
  ["Nouvelle · product video 03", "nouvelle-product-03", "1Nz7Cvv3WrmATKHrK1aCcGsm0ekheHQDm"],
  ["Nouvelle · product video 04", "nouvelle-product-04", "1lNej4hvuO9sGLrlAQre8c13jU7CbU9FD"],
  ["Nouvelle · product video 05", "nouvelle-product-05", "13Y31qqPCHCFYDDYGssq1N7esNBTnY9KU"],
  ["Nouvelle · content video 01", "nouvelle-content-01", "1BncUESEJS8yjs9-wlJvgpwsYZIAgRE-e"],
  ["Nouvelle · content video 02", "nouvelle-content-02", "1FYXmt7Xmg4I1hQgOKFfDSMQCxINhS0Le"],
  ["Nouvelle · content video 03", "nouvelle-content-03", "1FIoONqeZYHMg5dpG81OEqlNt0-bDp4WW"],
  ["Nouvelle · content video 04", "nouvelle-content-04", "1QnTxf3MdEaurpstWbGmeljrQgILRrymw"],
  ["Nouvelle · campaign video 01", "nouvelle-campaign-01", "1G-RaCOsZ3rL9NSakco33qP4LrXXVsjeg"],
  ["Nouvelle · campaign video 02", "nouvelle-campaign-02", "1sdbY-YV5C-WUHQAGvIJzALpAlQkQAPqU"],
  ["Nouvelle · product commercial", "nouvelle-commercial-01", "13oBnVd8ZJOtGFTvSaPIaC8-7uqWFtKXt"],
];

const imageItems = (numbers, folder) => numbers.map((number) => {
  const filename = String(number);
  const extension = filename === "154-o" ? "avif" : "jpg";
  return {
    type: "image",
    src: `assets/portfolio/${folder}/${filename}.${extension}`,
    caption: `Portfolio design · ${filename}`,
  };
});

const portfolioCollections = {
  web: {
    title: "Websites & digital experiences",
    description: "24 website, storefront, landing-page, and digital layout samples from the shared design collection.",
    items: imageItems(webSampleNumbers, "social-media"),
  },
  social: {
    title: "Social & campaign graphics",
    description: "26 promotional, seasonal, and educational visual designs from the shared social-media folder.",
    items: imageItems(socialSampleNumbers, "social-media"),
  },
  skincare: {
    title: "Skincare & product content",
    description: "Six product-focused and skincare visual samples from the shared campaign folder.",
    items: imageItems(skincareSampleNumbers, "skincare"),
  },
  video: {
    title: "Video & product campaigns",
    description: "All 26 video samples from the shared Drive folder. Choose a preview to watch the original video in Drive.",
    items: videos.map(([caption, poster, driveId]) => ({
      type: "video",
      caption,
      src: `assets/portfolio/video-posters/${poster}.jpg`,
      href: `https://drive.google.com/file/d/${driveId}/view?usp=sharing`,
    })),
  },
};

const portfolioDialog = document.querySelector("#portfolio-dialog");
const portfolioGallery = document.querySelector("#portfolio-gallery");
const dialogTitle = document.querySelector("#portfolio-dialog-title");
const dialogDescription = document.querySelector("#portfolio-dialog-description");
let lastCollectionTrigger = null;

function openPortfolioCollection(key, trigger) {
  const collection = portfolioCollections[key];
  if (!collection) return;

  lastCollectionTrigger = trigger;
  dialogTitle.textContent = collection.title;
  dialogDescription.textContent = collection.description;
  portfolioGallery.replaceChildren();

  collection.items.forEach((item, index) => {
    const figure = document.createElement("figure");
    const link = document.createElement("a");
    const image = document.createElement("img");
    const caption = document.createElement("figcaption");
    const label = document.createElement("span");
    const count = document.createElement("span");

    figure.className = "portfolio-gallery-item";
    link.href = item.href || item.src;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    image.src = item.src;
    image.alt = item.caption;
    image.loading = "lazy";
    image.decoding = "async";
    label.textContent = item.caption;
    count.textContent = item.type === "video" ? "WATCH VIDEO ↗" : `${index + 1} / ${collection.items.length}`;

    if (item.type === "video") link.classList.add("portfolio-video-link");

    link.append(image);
    caption.append(label, count);
    if (item.type === "video") {
      const driveLabel = document.createElement("span");
      driveLabel.className = "drive-label";
      driveLabel.textContent = "Opens in Google Drive";
      caption.append(driveLabel);
    }
    figure.append(link, caption);
    portfolioGallery.append(figure);
  });

  portfolioDialog.showModal();
}

document.querySelectorAll("[data-collection]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    openPortfolioCollection(trigger.dataset.collection, trigger);
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => portfolioDialog.close());
portfolioDialog.addEventListener("click", (event) => {
  if (event.target === portfolioDialog) portfolioDialog.close();
});
portfolioDialog.addEventListener("close", () => {
  if (lastCollectionTrigger) lastCollectionTrigger.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    projectCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});

document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    const serviceSelect = document.querySelector("#service");
    const option = Array.from(serviceSelect.options).find(
      (item) => item.textContent.trim() === link.dataset.service,
    );
    if (option) serviceSelect.value = option.value;
  });
});

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const fields = new FormData(contactForm);
  const subject = `Project enquiry from ${fields.get("name")}`;
  const message = [
    `Name: ${fields.get("name")}`,
    `Email: ${fields.get("email")}`,
    `Business: ${fields.get("company") || "Not provided"}`,
    `Service: ${fields.get("service")}`,
    `Budget: ${fields.get("budget") || "Not provided"}`,
    "",
    "Project details:",
    fields.get("details"),
  ].join("\n");
  const emailUrl = `mailto:Hadassahlight3@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  formStatus.classList.remove("is-error");
  formStatus.classList.add("is-success");
  formStatus.textContent = "Your email app should open with your enquiry ready. Review it and press Send to contact Hadassah.";
  window.location.href = emailUrl;
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
