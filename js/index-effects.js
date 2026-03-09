/**
 * 风行在线官方网站 - 增强动画效果
 */

(function() {
    'use strict';

    // 平滑淡入动画
    const initSmoothFadeIn = () => {
        const elements = document.querySelectorAll('.product-card, .technology-item, .news-card, .solution-panel');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });
    };

    // 数字递增动画 - 增强版
    const initEnhancedCounters = () => {
        const counters = document.querySelectorAll('.stat-number');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.dataset.target) || 0;
                    animateCounter(entry.target, target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => observer.observe(counter));
    };

    function animateCounter(element, target) {
        const duration = 2500;
        const start = 0;
        const startTime = performance.now();
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = easeOutQuart;
            const current = Math.floor(start + (target - start) * eased);

            element.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                // 完成后添加脉冲效果
                element.style.animation = 'pulse 0.5s ease';
            }
        }

        requestAnimationFrame(update);
    }

    // 3D卡片倾斜效果
    const init3DCardEffect = () => {
        const cards = document.querySelectorAll('.product-card');

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    };

    // 视差滚动效果
    const initParallax = () => {
        const parallaxElements = document.querySelectorAll('.hero-float-element');

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;

            parallaxElements.forEach((element, index) => {
                const speed = 0.1 + (index * 0.05);
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    };

    // 鼠标跟随光效
    const initMouseGlow = () => {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        hero.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth) * 100;
            const y = (e.clientY / window.innerHeight) * 100;

            hero.style.setProperty('--mouse-x', `${x}%`);
            hero.style.setProperty('--mouse-y', `${y}%`);
        });
    };

    // 打字机效果
    const initTypewriter = () => {
        const element = document.querySelector('.hero-description');
        if (!element) return;

        const text = element.textContent;
        element.textContent = '';
        let index = 0;

        function type() {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
                setTimeout(type, 50);
            }
        }

        setTimeout(type, 500);
    };

    // 磁性按钮效果
    const initMagneticButtons = () => {
        const buttons = document.querySelectorAll('.btn');

        buttons.forEach(button => {
            button.addEventListener('mousemove', (e) => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
            });

            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translate(0, 0)';
            });
        });
    };

    // 滚动进度指示器
    const initScrollProgress = () => {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #FF6B00, #FF8C00);
            z-index: 9999;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrollTop / docHeight) * 100;
            progressBar.style.width = `${progress}%`;
        });
    };

    // 解决方案标签切换增强
    const initSolutionTabs = () => {
        const tabs = document.querySelectorAll('.solution-tab');
        const panels = document.querySelectorAll('.solution-panel');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetTab = tab.dataset.tab;

                tabs.forEach(t => t.classList.remove('active'));
                panels.forEach(p => {
                    p.classList.remove('active');
                    p.style.opacity = '0';
                    p.style.transform = 'scale(0.95)';
                });

                tab.classList.add('active');

                const targetPanel = document.querySelector(`[data-panel="${targetTab}"]`);
                if (targetPanel) {
                    targetPanel.classList.add('active');
                    setTimeout(() => {
                        targetPanel.style.opacity = '1';
                        targetPanel.style.transform = 'scale(1)';
                    }, 50);
                }
            });
        });
    };

    // 初始化所有效果
    const initAllEffects = () => {
        initSmoothFadeIn();
        initEnhancedCounters();
        init3DCardEffect();
        initParallax();
        initMouseGlow();
        // initTypewriter(); // 可选，如果需要打字机效果
        initMagneticButtons();
        initScrollProgress();
        initSolutionTabs();
    };

    // DOM加载完成后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAllEffects);
    } else {
        initAllEffects();
    }
})();
