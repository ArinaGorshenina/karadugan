document.addEventListener('DOMContentLoaded', function () {
    const burger = document.getElementById('burger');
    const body = document.body;
    const overlay = document.getElementById('menuOverlay');
    const catalog = document.querySelector('.h-nav-cat');

    if (burger) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            if (body) body.classList.toggle('menu-open');
        });
    }

    if (overlay) {
        overlay.addEventListener('click', () => {
            if (burger) burger.classList.remove('active');
            if (body) body.classList.remove('menu-open');
        });
    }

    if (catalog) {
        catalog.addEventListener('click', (e) => {
            if (window.innerWidth <= 1600) {
                e.preventDefault();

                // чтобы клик по ссылкам внутри не закрывал
                if (e.target.closest('.catalog-dropdown a')) return;

                catalog.classList.toggle('active');
            }
        });
    }
});

// Инициализация Swiper слайдера для популярных товаров
document.addEventListener('DOMContentLoaded', function () {
    const swiper = new Swiper('.popul-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: false, // Отключаем loop, чтобы стрелки могли стать неактивными
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
            disabledClass: 'swiper-button-disabled', // Класс для неактивной стрелки
        },
        breakpoints: {
            // когда ширина экрана >= 640px
            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            // когда ширина экрана >= 1024px
            1024: {
                slidesPerView: 3,
                spaceBetween: 25,
            },
            // когда ширина экрана >= 1280px
            1280: {
                slidesPerView: 4,
                spaceBetween: 20,
            },
        },
        // Анимация при переключении
        speed: 800,
        // Эффекты при наведении
        grabCursor: true,
        // Пагинация (опционально)
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },
        // Обновляем состояние навигации при каждом изменении
        on: {
            init: function () {
                updateNavigationState(this);
            },
            slideChange: function () {
                updateNavigationState(this);
            },
            resize: function () {
                updateNavigationState(this);
            },
            breakpoint: function () {
                updateNavigationState(this);
            }
        }
    });

    // Функция для обновления состояния стрелок
    function updateNavigationState(swiperInstance) {
        const prevButton = document.querySelector('.swiper-button-prev-custom');
        const nextButton = document.querySelector('.swiper-button-next-custom');

        if (prevButton && nextButton) {
            // Проверяем, находится ли слайдер в начале
            if (swiperInstance.isBeginning) {
                prevButton.classList.add('swiper-button-disabled');
                prevButton.style.opacity = '0.5';
                prevButton.style.cursor = 'not-allowed';
                prevButton.style.pointerEvents = 'none';
            } else {
                prevButton.classList.remove('swiper-button-disabled');
                prevButton.style.opacity = '1';
                prevButton.style.cursor = 'pointer';
                prevButton.style.pointerEvents = 'auto';
            }

            // Проверяем, находится ли слайдер в конце
            if (swiperInstance.isEnd) {
                nextButton.classList.add('swiper-button-disabled');
                nextButton.style.opacity = '0.5';
                nextButton.style.cursor = 'not-allowed';
                nextButton.style.pointerEvents = 'none';
            } else {
                nextButton.classList.remove('swiper-button-disabled');
                nextButton.style.opacity = '1';
                nextButton.style.cursor = 'pointer';
                nextButton.style.pointerEvents = 'auto';
            }
        }
    }

    // Остановка автопрокрутки при наведении на слайдер
    const swiperContainer = document.querySelector('.popul-swiper');
    if (swiperContainer) {
        swiperContainer.addEventListener('mouseenter', () => {
            swiper.autoplay.stop();
        });

        swiperContainer.addEventListener('mouseleave', () => {
            swiper.autoplay.start();
        });
    }

    // Обновляем состояние при загрузке
    updateNavigationState(swiper);
});