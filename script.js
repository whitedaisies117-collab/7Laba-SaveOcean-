const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const helpNavLink = document.getElementById('helpNavLink');
const helpSectionBtn = document.getElementById('helpSectionBtn');
const toggleProblemsBtn = document.getElementById('toggleProblemsBtn');
const moreProblemsText = document.getElementById('moreProblemsText');

let currentIndex = 0;

function showSlide(index) {
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
    }
    slides[index].classList.add('active');
}

nextBtn.addEventListener('click', function () {
    currentIndex++;
    if (currentIndex >= slides.length) {
        currentIndex = 0;
    }
    showSlide(currentIndex);
});

prevBtn.addEventListener('click', function () {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = slides.length - 1;
    }
    showSlide(currentIndex);
});

helpNavLink.addEventListener('click', function () {
    currentIndex = 0;
    showSlide(currentIndex);
});

helpSectionBtn.addEventListener('click', function () {
    currentIndex = 0;
    showSlide(currentIndex);
});

toggleProblemsBtn.addEventListener('click', function () {
    moreProblemsText.classList.toggle('open');
    
    if (moreProblemsText.classList.contains('open')) {
        toggleProblemsBtn.innerHTML = 'Скрыть текст <i class="fas fa-chevron-up"></i>';
    } else {
        toggleProblemsBtn.innerHTML = 'Узнать о проблемах <i class="fas fa-chevron-down"></i>';
    }
});
