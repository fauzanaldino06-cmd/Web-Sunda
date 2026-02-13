// Hero Slider - Auto rotate background images
(function initHeroSlider() {
    const heroSlides = document.querySelectorAll('.hero-slide');
    if (!heroSlides || heroSlides.length === 0) return;

    let currentSlide = 0;
    const slideInterval = 5000; // Ganti foto setiap 5 detik

    function nextSlide() {
        // Hapus class active dari slide sekarang
        heroSlides[currentSlide].classList.remove('active');
        heroSlides[currentSlide].classList.add('exit');
        
        // Pindah ke slide berikutnya
        currentSlide = (currentSlide + 1) % heroSlides.length;
        
        // Hapus class exit
        setTimeout(() => {
            document.querySelectorAll('.hero-slide.exit').forEach(el => {
                el.classList.remove('exit');
            });
        }, 1000);
        
        // Tambah class active ke slide baru
        heroSlides[currentSlide].classList.add('active');
    }

    // Auto rotate
    setInterval(nextSlide, slideInterval);
    
    // Set slide pertama sebagai active
    heroSlides[0].classList.add('active');
})();

function toggleAngklung() {
    const suara = document.getElementById("suaraAngklung");
    const tombol = document.getElementById("btnAngklung");

    if (suara.paused) {
        suara.play();
        tombol.innerHTML = "⏹ Stop Angklung";
    } else {
        suara.pause();
        suara.currentTime = 0;
        tombol.innerHTML = "▶ Mainkan Angklung";
    }
}
(function initSlider() {
    const slidesContainer = document.querySelector('.slides');
    if (!slidesContainer) return;

    const slides = Array.from(slidesContainer.children);
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let index = 0;
    const intervalTime = 5000; // 5 seconds
    let timer = null;

    function goToSlide(i) {
        index = (i + slides.length) % slides.length;
        slidesContainer.style.transform = `translateX(-${index * 100}%)`;
    }

    function next() { goToSlide(index + 1); }
    function prev() { goToSlide(index - 1); }

    function startTimer() {
        stopTimer();
        timer = setInterval(next, intervalTime);
    }

    function stopTimer() {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    }


    if (nextBtn) nextBtn.addEventListener('click', () => { next(); startTimer(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prev(); startTimer(); });


    const slider = document.querySelector('.slider');
    if (slider) {
        slider.addEventListener('mouseenter', stopTimer);
        slider.addEventListener('mouseleave', startTimer);
    }


    goToSlide(0);
    startTimer();
})();
