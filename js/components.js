/**
 * 风行在线官方网站 - 组件逻辑
 */

(function() {
    'use strict';

    /**
     * 数字动画组件
     */
    class CounterAnimation {
        constructor(element, options = {}) {
            this.element = element;
            this.target = parseInt(element.dataset.target) || 0;
            this.duration = options.duration || 2000;
            this.easing = options.easing || this.easeOutQuad;
            this.startTime = null;
            this.isAnimating = false;
        }

        easeOutQuad(t) {
            return t * (2 - t);
        }

        start() {
            if (this.isAnimating) return;
            this.isAnimating = true;
            this.startTime = null;
            requestAnimationFrame(this.animate.bind(this));
        }

        animate(currentTime) {
            if (!this.startTime) this.startTime = currentTime;

            const elapsed = currentTime - this.startTime;
            const progress = Math.min(elapsed / this.duration, 1);
            const easedProgress = this.easing(progress);
            const current = Math.floor(this.target * easedProgress);

            this.element.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(this.animate.bind(this));
            } else {
                this.element.textContent = this.target.toLocaleString();
                this.isAnimating = false;
            }
        }
    }

    /**
     * 初始化数字计数器
     */
    const initCounters = () => {
        const counters = document.querySelectorAll('.stat-number');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = new CounterAnimation(entry.target);
                    counter.start();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => observer.observe(counter));
    };

    /**
     * 卡片悬停效果
     */
    const initCardHover = () => {
        const cards = document.querySelectorAll('.product-card, .news-card');

        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-8px)';
            });

            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    };

    /**
     * 标签页组件
     */
    class Tabs {
        constructor(container) {
            this.container = container;
            this.tabs = container.querySelectorAll('.tab-button');
            this.panels = container.querySelectorAll('.tab-panel');
            this.init();
        }

        init() {
            this.tabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    const targetTab = tab.dataset.tab;
                    this.switchTab(targetTab);
                });
            });
        }

        switchTab(targetTab) {
            this.tabs.forEach(tab => {
                tab.classList.toggle('active', tab.dataset.tab === targetTab);
            });

            this.panels.forEach(panel => {
                panel.classList.toggle('active', panel.dataset.panel === targetTab);
            });
        }
    }

    /**
     * 初始化所有组件
     */
    const initComponents = () => {
        initCounters();
        initCardHover();
    };

    // DOM加载完成后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initComponents);
    } else {
        initComponents();
    }

    // 导出Tabs类供外部使用
    window.Tabs = Tabs;
})();
