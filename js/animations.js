/**
 * 风行在线官方网站 - 动画效果
 */

(function() {
    'use strict';

    /**
     * 淡入动画
     */
    const initFadeIn = () => {
        const elements = document.querySelectorAll('.fade-in');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach(element => observer.observe(element));
    };

    /**
     * 滚动动画
     */
    const initScrollAnimations = () => {
        const animatedElements = document.querySelectorAll('[data-animate]');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const animationType = entry.target.dataset.animate;
                    entry.target.classList.add(`animate-${animationType}`);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        animatedElements.forEach(element => observer.observe(element));
    };

    /**
     * Hero动画
     */
    const initHeroAnimation = () => {
        const heroElements = document.querySelectorAll('.hero-title, .hero-description, .hero-actions');

        heroElements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add('visible');
            }, 200 * index);
        });
    };

    /**
     * 视差效果
     */
    const initParallax = () => {
        const parallaxElements = document.querySelectorAll('[data-parallax]');

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;

            parallaxElements.forEach(element => {
                const speed = parseFloat(element.dataset.parallax) || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    };

    /**
     * 数字递增动画
     */
    const animateCounter = (element, target, duration = 2000) => {
        const start = 0;
        const startTime = performance.now();

        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // 缓动函数
            const easeOutQuad = 1 - (1 - progress) * (1 - progress);
            const current = Math.floor(start + (target - start) * easeOutQuad);

            element.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target.toLocaleString();
            }
        };

        requestAnimationFrame(updateCounter);
    };

    /**
     * 初始化所有动画
     */
    const initAnimations = () => {
        initFadeIn();
        initScrollAnimations();
        initHeroAnimation();
        initParallax();
    };

    // DOM加载完成后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAnimations);
    } else {
        initAnimations();
    }

    // 导出函数供外部使用
    window.animateCounter = animateCounter;
})();
