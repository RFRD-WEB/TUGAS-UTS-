AOS.init();
window.onload = () => (loader.style.display = "none");
const loader = document.getElementById("loader");
const topBtn = document.getElementById("topBtn");
const themeBtn = document.getElementById("themeBtn");

// Dark Mode Toggle dengan localStorage
function toggleDarkMode() {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("darkMode", isDark);
}

// Load saved theme preference
function loadThemePreference() {
  const savedDarkMode = localStorage.getItem("darkMode") === "true";
  if (savedDarkMode) {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";
  } else {
    themeBtn.textContent = "🌙";
  }
}

// Initialize theme on page load
loadThemePreference();
themeBtn.onclick = toggleDarkMode;
let t = "MAHASISWA | PENDIDIKAN INFORMATIKA | UNIVERSITAS HAMZANWADI";
let i = 0;
setInterval(() => {
  document.getElementById("typing").innerText = t.slice(0, i++);
  if (i > t.length) i = 0;
}, 120);
document.querySelectorAll(".counter").forEach((c) => {
  let n = +c.innerText,
    x = 0;
  c.innerText = 0;
  let s = setInterval(() => {
    x += Math.ceil(n / 40);
    if (x >= n) {
      x = n;
      clearInterval(s);
    }
    c.innerText = x;
  }, 40);
});

// Gallery Lightbox with Bubble Animation
const galleryImages = Array.from(document.querySelectorAll(".gal")).map(
  (img) => img.src,
);
const lightboxModal = document.getElementById("lightboxModal");
const imageDisplay = document.getElementById("imageDisplay");
const bubbleWrapper = document.getElementById("bubbleWrapper");
const closeBtn = document.querySelector(".lightbox-close");
const prevBtn = document.querySelector(".lightbox-prev");
const nextBtn = document.querySelector(".lightbox-next");
let currentImageIndex = 0;

function createBubbles() {
  bubbleWrapper.innerHTML = "";
  galleryImages.forEach((img, idx) => {
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    if (idx === currentImageIndex) bubble.classList.add("active");
    bubble.style.backgroundImage = `url('${img}')`;
    bubble.onclick = () => showImage(idx);
    bubbleWrapper.appendChild(bubble);
  });
  showImage(0);
}

function showImage(idx) {
  currentImageIndex = idx;
  imageDisplay.innerHTML = "";
  const img = document.createElement("img");
  img.src = galleryImages[idx];
  imageDisplay.appendChild(img);
  document.querySelectorAll(".bubble").forEach((b, i) => {
    i === idx ? b.classList.add("active") : b.classList.remove("active");
  });
}

document.querySelectorAll(".gal").forEach((img) => {
  img.onclick = () => {
    lightboxModal.classList.add("active");
    createBubbles();
  };
});

closeBtn.onclick = () => lightboxModal.classList.remove("active");
prevBtn.onclick = () =>
  showImage(
    (currentImageIndex - 1 + galleryImages.length) % galleryImages.length,
  );
nextBtn.onclick = () =>
  showImage((currentImageIndex + 1) % galleryImages.length);
lightboxModal.onclick = (e) => {
  if (e.target === lightboxModal) lightboxModal.classList.remove("active");
};

// Services Showcase
const servicesData = [
  {
    icon: "🎨",
    title: "Desain Grafis",
    desc: "Logo, poster, banner, packaging & lebih",
    price: "50rb-500rb",
  },
  {
    icon: "💍",
    title: "Undangan Online",
    desc: "Undangan digital interaktif & animated",
    price: "100rb-300rb",
  },
  {
    icon: "�",
    title: "Photo Editing",
    desc: "Retouching, background removal & composite",
    price: "30rb-100rb",
  },
];

const servicesModal = document.getElementById("servicesModal");
const servicesGrid = document.getElementById("servicesGrid");
const servicesBtn = document.getElementById("servicesBtn");
const servicesClose = document.querySelector(".services-close");

servicesBtn.onclick = () => {
  servicesModal.classList.add("active");
  if (servicesGrid.innerHTML === "") {
    servicesData.forEach((service, index) => {
      const card = document.createElement("div");
      card.className = "service-card";

      // Add badge for popular services
      let badge = "";
      if (index === 0) {
        badge = '<div class="service-badge">⭐ FAVORIT</div>';
      } else if (index === 1) {
        badge = '<div class="service-badge">🔥 TRENDING</div>';
      }

      card.innerHTML = `
        ${badge}
        <div class="service-icon">${service.icon}</div>
        <h4>${service.title}</h4>
        <p>${service.desc}</p>
        <div class="service-price">Mulai ${service.price}</div>
        <button class="service-btn">📦 Pesan Sekarang</button>
      `;

      // Add click animation to button
      card
        .querySelector(".service-btn")
        .addEventListener("click", function (e) {
          e.preventDefault();
          const whatsappNumber = "6259175393457";
          const message = `Halo! Saya tertarik dengan layanan ${service.title}. Berapa harganya? ${service.price}`;
          const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
          window.open(whatsappUrl, "_blank");
        });

      servicesGrid.appendChild(card);
    });
  }
};

servicesClose.onclick = () => servicesModal.classList.remove("active");
servicesModal.onclick = (e) => {
  if (e.target === servicesModal) servicesModal.classList.remove("active");
};
