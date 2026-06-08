// Функция для получения текущей даты по московскому времени
function getMoscowDate() {
    const now = new Date();
    const moscowTime = new Date(now.toLocaleString("en-US", { timeZone: "Europe/Moscow" }));
    const day = moscowTime.getDate();
    const months = [
        "января", "февраля", "марта", "апреля", "мая", "июня",
        "июля", "августа", "сентября", "октября", "ноября", "декабря"
    ];
    const month = months[moscowTime.getMonth()];
    const year = moscowTime.getFullYear();
    return `${day} ${month} ${year}`;
}

// Вставляем дату
const headerElement = document.getElementById('price-header');
if (headerElement) {
    headerElement.textContent = 'Прайс-Лист на ' + getMoscowDate();
}

// Карусель
document.addEventListener('DOMContentLoaded', function() {
    const wrapper = document.getElementById('carouselWrapper');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicatorsContainer = document.getElementById('indicators');
    
    if (!wrapper || !prevBtn || !nextBtn) {
        console.error('Элементы не найдены');
        return;
    }
    
    let currentIndex = 0;
    
    // Создаем индикаторы
    indicatorsContainer.innerHTML = '';
    slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('indicator');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
            goToSlide(i);
        });
        indicatorsContainer.appendChild(dot);
    });
    
    const indicators = document.querySelectorAll('.indicator');
    
    function updateIndicators() {
        indicators.forEach((dot, i) => {
            if (i === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    function goToSlide(index) {
        if (index < 0) index = 0;
        if (index >= slides.length) index = slides.length - 1;
        currentIndex = index;
        
        const slide = slides[currentIndex];
        slide.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'start'
        });
        
        updateIndicators();
    }
    
    function nextSlide() {
        if (currentIndex < slides.length - 1) {
            goToSlide(currentIndex + 1);
        }
    }
    
    function prevSlide() {
        if (currentIndex > 0) {
            goToSlide(currentIndex - 1);
        }
    }
    
    // Назначаем обработчики кнопок
    prevBtn.onclick = prevSlide;
    nextBtn.onclick = nextSlide;
    
    // Отслеживаем скролл
    wrapper.addEventListener('scroll', function() {
        const slideWidth = slides[0].offsetWidth;
        const scrollPos = wrapper.scrollLeft;
        const newIndex = Math.round(scrollPos / (slideWidth + 20));
        
        if (newIndex !== currentIndex && newIndex >= 0 && newIndex < slides.length) {
            currentIndex = newIndex;
            updateIndicators();
        }
    });
});