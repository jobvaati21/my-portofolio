<script>
document.addEventListener("DOMContentLoaded", () => {

  /* ===============================
     DARK MODE TOGGLE
  =============================== */
  const darkToggle = document.getElementById("darkToggle");
  darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
    darkToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
  });
  document.body.classList.add("light");
  darkToggle.textContent = "🌙";

  /* ===============================
     CONTACT FORM HANDLING
  =============================== */
  const form = document.getElementById("contactForm");
  const successMsg = document.getElementById("successMessage");

  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = form.querySelector('input[name="name"]').value.trim();
      const email = form.querySelector('input[name="email"]').value.trim();
      const message = form.querySelector('textarea[name="message"]').value.trim();

      if (!name || !email || !message) {
        alert("Please fill in all fields before submitting.");
        return;
      }

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { "Accept": "application/json" }
      })
      .then(response => {
        if (response.ok) {
          form.reset();
          if (successMsg) successMsg.style.display = "block";
        } else {
          alert("Oops! Something went wrong. Please try again.");
        }
      })
      .catch(() => {
        alert("Network error. Please try again later.");
      });
    });
  }

  /* ===============================
     CV UPLOAD (CLIENT SIDE)
  =============================== */
  const cvForm = document.getElementById("cvUploadForm");
  const fileInput = document.getElementById("cvFile");
  const message = document.getElementById("cvMessage");
  const cvDownload = document.getElementById("cvDownload");

  if (cvForm) {
    cvForm.addEventListener("submit", e => {
      e.preventDefault();
      if (!fileInput || fileInput.files.length === 0) {
        message.style.color = "red";
        message.textContent = "Please select a CV file first.";
        return;
      }

      const formData = new FormData();
      formData.append("cvFile", fileInput.files[0]);

      fetch("upload_cv.php", { method: "POST", body: formData })
        .then(res => res.json())
        .then(data => {
          message.textContent = data.message;
          message.style.color = data.status === "success" ? "green" : "red";
          if (data.status === "success" && cvDownload) cvDownload.href = data.cvPath;
          fileInput.value = "";
        })
        .catch(() => {
          message.style.color = "red";
          message.textContent = "Network error. Try again later.";
        });
    });
  }

  /* ===============================
     TESTIMONIAL SLIDER
  =============================== */
  const cards = document.querySelectorAll(".testimonial-card");
  const nextBtn = document.getElementById("next");
  const prevBtn = document.getElementById("prev");
  let currentCard = 0;

  function showCard(index) {
    cards.forEach(card => card.classList.remove("active"));
    if (cards[index]) cards[index].classList.add("active");
  }

  if (cards.length > 0) {
    showCard(currentCard);
    if (nextBtn) nextBtn.addEventListener("click", () => { currentCard = (currentCard + 1) % cards.length; showCard(currentCard); });
    if (prevBtn) prevBtn.addEventListener("click", () => { currentCard = (currentCard - 1 + cards.length) % cards.length; showCard(currentCard); });
    setInterval(() => { currentCard = (currentCard + 1) % cards.length; showCard(currentCard); }, 5000);
  }

  /* ===============================
     CERTIFICATIONS CAROUSEL
  =============================== */
  const certifications = [
    { title: "KNEC Result Slip", file: "certificates/knec_resultslip.pdf" },
    { title: "KNEC Certificate", file: "certificates/knec_certificate.pdf" },
    { title: "High School Result Slip", file: "certificates/knec_result_slip_highschool.pdf" },
    { title: "Makueni County Computer Packages", file: "certificates/makueni_county_packages.pdf" },
    { title: "Recommendation Letter – Diploma", file: "certificates/recommendation_letter_diploma.pdf" },
    { title: "Recommendation Letter – Infotronics", file: "certificates/recommendation_letter_infotronics.pdf" },
    { title: "Recommendation Letter – MIT", file: "certificates/recommendation_letter_mit.pdf" }
  ];

  const carousel = document.getElementById("cert-carousel");
  const nav = document.getElementById("cert-nav");
  let currentIndex = 0;

  // Create slides and nav dots
  certifications.forEach((cert, index) => {
    const slide = document.createElement("div");
    slide.className = "min-w-full flex flex-col items-center justify-center bg-white dark:bg-gray-700 rounded-xl shadow-lg p-6 mx-2";
    slide.innerHTML = `
      <i class="fa-solid fa-certificate text-4xl text-blue-600 mb-4"></i>
      <h3 class="text-xl font-semibold mb-3">${cert.title}</h3>
      <a href="${cert.file}" target="_blank" download class="bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700 transition">Download</a>
    `;
    carousel.appendChild(slide);

    const dot = document.createElement("button");
    dot.className = "w-3 h-3 rounded-full bg-gray-400";
    dot.onclick = () => goToCert(index);
    nav.appendChild(dot);
  });

  function updateCarousel() {
    carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
    [...nav.children].forEach((dot, i) => dot.classList.toggle("bg-blue-600", i === currentIndex));
  }

  function nextCert() { currentIndex = (currentIndex + 1) % certifications.length; updateCarousel(); }
  function prevCert() { currentIndex = (currentIndex - 1 + certifications.length) % certifications.length; updateCarousel(); }
  function goToCert(index) { currentIndex = index; updateCarousel(); }

  // Auto-slide every 5 seconds
  setInterval(nextCert, 5000);

  // Swipe support for mobile
  let startX = 0;
  carousel.addEventListener("touchstart", e => startX = e.touches[0].clientX);
  carousel.addEventListener("touchend", e => {
    const endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) nextCert();
    if (endX - startX > 50) prevCert();
  });

  updateCarousel();

});
</script>
if (data.status === "success") {
    fileInput.value = "";
    if (cvDownload) cvDownload.href = data.cvPath;

    const iframe = document.querySelector(".cv-preview iframe");
    if (iframe) iframe.src = data.cvPath;

    const cvView = document.getElementById("cvView");
    if (cvView) cvView.href = data.cvPath;
}
