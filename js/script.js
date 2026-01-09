// Fungsi untuk berpindah halaman
function goToPage(pageId) {
  // Hilangkan kelas active dari semua halaman
  const allPages = document.querySelectorAll(".page");
  allPages.forEach((page) => {
    page.classList.remove("active");
  });

  // Tambahkan kelas active ke halaman yang dituju
  setTimeout(() => {
    const targetPage = document.getElementById(pageId);
    targetPage.classList.add("active");

    // Scroll ke atas dengan smooth
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, 500);
}

// Smooth scroll untuk browser yang tidak support
if (!("scrollBehavior" in document.documentElement.style)) {
  window.scrollTo(0, 0);
}

// Optional: Keyboard navigation
document.addEventListener("keydown", (e) => {
  const currentPage = document.querySelector(".page.active");
  const pageIds = [
    "landing",
    "opening",
    "tanpa-status",
    "rasa-kesal",
    "bukan-balikan",
    "penutup",
  ];
  const currentIndex = pageIds.indexOf(currentPage.id);

  // Arrow Right atau Enter untuk lanjut
  if (
    (e.key === "ArrowRight" || e.key === "Enter") &&
    currentIndex < pageIds.length - 1
  ) {
    const nextPage = pageIds[currentIndex + 1];
    goToPage(nextPage);
  }

  // Arrow Left untuk kembali
  if (e.key === "ArrowLeft" && currentIndex > 0) {
    const prevPage = pageIds[currentIndex - 1];
    goToPage(prevPage);
  }
});
