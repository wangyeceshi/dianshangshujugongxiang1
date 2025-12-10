/* ========================================
   云商汇 - 主JavaScript文件
   ======================================== */

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initLoader();
    initNavbar();
    initParticles();
    initScrollAnimations();
    initTabs();
    initCountUp();
    initBackToTop();
    initThemeToggle();
    initMobileMenu();
});

/* ========================================
   加载动画
   ======================================== */
function initLoader() {
    const loader = document.getElementById('loader');
    
    window.addEventListener('load', function() {
        setTimeout(function() {
            loader.classList.add('hidden');
        }, 1500);
    });
}

/* ========================================
   导航栏滚动效果
   ======================================== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // 滚动时添加背景
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // 平滑滚动到锚点
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
            
            // 更新活动状态
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // 关闭移动端菜单
            document.querySelector('.nav-menu').classList.remove('active');
        });
    });
    
    // 滚动时更新活动导航项
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

/* ========================================
   粒子背景
   ======================================== */
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#667eea'
                },
                shape: {
                    type: 'circle'
                },
                opacity: {
                    value: 0.3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#667eea',
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 0.5
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
    }
}

/* ========================================
   滚动动画
   ======================================== */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // 如果是进度条，触发动画
                if (entry.target.classList.contains('progress-bar')) {
                    const progress = entry.target.querySelector('.progress');
                    if (progress) {
                        const width = progress.style.width;
                        progress.style.width = '0';
                        setTimeout(() => {
                            progress.style.width = width;
                        }, 100);
                    }
                }
            }
        });
    }, observerOptions);
    
    // 观察所有需要动画的元素
    const animatedElements = document.querySelectorAll(
        '.glass-card, .product-card, .partner-logo, .section-header, ' +
        '.hero-content, .hero-visual, .ranking-item, .suggestion-item'
    );
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

/* ========================================
   标签页切换
   ======================================== */
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // 更新按钮状态
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 更新内容显示
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === tabId) {
                    content.classList.add('active');
                }
            });
        });
    });
}

/* ========================================
   数字滚动动画
   ======================================== */
function initCountUp() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseFloat(counter.getAttribute('data-count'));
                const duration = 2000;
                const startTime = performance.now();
                
                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    
                    // 使用缓动函数
                    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                    const current = target * easeOutQuart;
                    
                    if (target % 1 !== 0) {
                        counter.textContent = current.toFixed(2);
                    } else {
                        counter.textContent = Math.floor(current).toLocaleString();
                    }
                    
                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    }
                }
                
                requestAnimationFrame(updateCounter);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

/* ========================================
   返回顶部
   ======================================== */
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ========================================
   主题切换
   ======================================== */
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('light-theme');
        
        if (document.body.classList.contains('light-theme')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });
}

/* ========================================
   移动端菜单
   ======================================== */
function initMobileMenu() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.classList.toggle('active');
    });
    
    // 点击外部关闭菜单
    document.addEventListener('click', function(e) {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
}

/* ========================================
   实时数据模拟
   ======================================== */
function simulateRealTimeData() {
    // 模拟QPS数据更新
    setInterval(() => {
        const qpsElement = document.querySelector('.traffic-stat .value.pulse');
        if (qpsElement) {
            const baseValue = 1234567;
            const variation = Math.floor(Math.random() * 100000) - 50000;
            qpsElement.textContent = (baseValue + variation).toLocaleString();
        }
    }, 2000);
    
    // 模拟延迟数据更新
    setInterval(() => {
        const latencyElements = document.querySelectorAll('.metric .value.good, .metric .value.warning');
        latencyElements.forEach(el => {
            const baseValue = parseInt(el.textContent);
            const variation = Math.floor(Math.random() * 10) - 5;
            const newValue = Math.max(5, baseValue + variation);
            el.textContent = newValue + 'ms';
            
            // 更新状态颜色
            if (newValue < 20) {
                el.className = 'value good';
            } else if (newValue < 50) {
                el.className = 'value warning';
            } else {
                el.className = 'value danger';
            }
        });
    }, 3000);
}

// 启动实时数据模拟
setTimeout(simulateRealTimeData, 2000);

/* ========================================
   工具函数
   ======================================== */

// 防抖函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 节流函数
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// 格式化数字
function formatNumber(num) {
    if (num >= 100000000) {
        return (num / 100000000).toFixed(1) + '亿';
    } else if (num >= 10000) {
        return (num / 10000).toFixed(1) + '万';
    }
    return num.toLocaleString();
}

// 复制到剪贴板
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('复制成功！');
    }).catch(err => {
        console.error('复制失败:', err);
    });
}

// 显示提示消息
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 2rem;
        background: ${type === 'success' ? 'var(--success)' : 'var(--danger)'};
        color: white;
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);


/* ========================================
   倒计时功能
   ======================================== */
function initCountdown() {
    // 设置双11目标时间
    const targetDate = new Date('2024-11-11T00:00:00').getTime();
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        if (distance > 0) {
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            const daysEl = document.getElementById('days');
            const hoursEl = document.getElementById('hours');
            const minutesEl = document.getElementById('minutes');
            const secondsEl = document.getElementById('seconds');
            
            if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
            if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
            if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
            if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
        }
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// 初始化倒计时
initCountdown();

/* ========================================
   滑块交互
   ======================================== */
function initSliders() {
    const sliders = document.querySelectorAll('.distribution-slider .slider');
    
    sliders.forEach(slider => {
        const valueDisplay = slider.nextElementSibling;
        
        slider.addEventListener('input', function() {
            valueDisplay.textContent = this.value + '%';
            
            // 更新滑块背景
            const percent = this.value;
            this.style.background = `linear-gradient(to right, var(--primary) ${percent}%, rgba(255,255,255,0.1) ${percent}%)`;
        });
        
        // 初始化背景
        const percent = slider.value;
        slider.style.background = `linear-gradient(to right, var(--primary) ${percent}%, rgba(255,255,255,0.1) ${percent}%)`;
    });
}

// 初始化滑块
setTimeout(initSliders, 100);

/* ========================================
   实时流量数字动画
   ======================================== */
function animateLiveTraffic() {
    const liveTrafficEl = document.getElementById('liveTraffic');
    if (!liveTrafficEl) return;
    
    let currentValue = 2456789;
    
    setInterval(() => {
        // 随机波动
        const change = Math.floor(Math.random() * 50000) - 25000;
        currentValue = Math.max(2000000, currentValue + change);
        
        // 动画更新数字
        animateNumber(liveTrafficEl, currentValue);
    }, 2000);
}

function animateNumber(element, targetValue) {
    const currentValue = parseInt(element.textContent.replace(/,/g, ''));
    const diff = targetValue - currentValue;
    const steps = 20;
    const stepValue = diff / steps;
    let step = 0;
    
    const interval = setInterval(() => {
        step++;
        const newValue = Math.round(currentValue + stepValue * step);
        element.textContent = newValue.toLocaleString();
        
        if (step >= steps) {
            clearInterval(interval);
            element.textContent = targetValue.toLocaleString();
        }
    }, 50);
}

// 初始化实时流量动画
setTimeout(animateLiveTraffic, 2000);

/* ========================================
   搜索功能
   ======================================== */
function initSearch() {
    const searchBox = document.querySelector('.search-box input');
    if (!searchBox) return;
    
    let searchTimeout;
    
    searchBox.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        const query = this.value.trim();
        
        if (query.length > 2) {
            searchTimeout = setTimeout(() => {
                performSearch(query);
            }, 300);
        }
    });
    
    searchBox.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = this.value.trim();
            if (query) {
                performSearch(query);
            }
        }
    });
}

function performSearch(query) {
    console.log('搜索:', query);
    // 这里可以添加实际的搜索逻辑
    showToast(`正在搜索: ${query}`, 'info');
}

initSearch();

/* ========================================
   通知系统
   ======================================== */
function initNotifications() {
    const notificationBell = document.querySelector('.notification-bell');
    if (!notificationBell) return;
    
    notificationBell.addEventListener('click', function() {
        showNotificationPanel();
    });
}

function showNotificationPanel() {
    // 创建通知面板
    const existingPanel = document.querySelector('.notification-panel');
    if (existingPanel) {
        existingPanel.remove();
        return;
    }
    
    const panel = document.createElement('div');
    panel.className = 'notification-panel';
    panel.innerHTML = `
        <div class="notification-header">
            <h4>通知中心</h4>
            <button class="mark-all-read">全部已读</button>
        </div>
        <div class="notification-list">
            <div class="notification-item unread">
                <div class="notification-icon"><i class="fas fa-chart-line"></i></div>
                <div class="notification-content">
                    <p>京东流量突增 <strong>+35%</strong></p>
                    <span class="notification-time">2分钟前</span>
                </div>
            </div>
            <div class="notification-item unread">
                <div class="notification-icon warning"><i class="fas fa-exclamation-triangle"></i></div>
                <div class="notification-content">
                    <p>iPhone 15 Pro 库存预警</p>
                    <span class="notification-time">5分钟前</span>
                </div>
            </div>
            <div class="notification-item">
                <div class="notification-icon success"><i class="fas fa-check-circle"></i></div>
                <div class="notification-content">
                    <p>数据同步完成</p>
                    <span class="notification-time">10分钟前</span>
                </div>
            </div>
            <div class="notification-item">
                <div class="notification-icon"><i class="fas fa-robot"></i></div>
                <div class="notification-content">
                    <p>AI生成了3条新的定价建议</p>
                    <span class="notification-time">15分钟前</span>
                </div>
            </div>
        </div>
        <div class="notification-footer">
            <a href="#">查看全部通知</a>
        </div>
    `;
    
    // 添加样式
    panel.style.cssText = `
        position: absolute;
        top: 100%;
        right: 0;
        width: 360px;
        background: var(--bg-secondary);
        border: 1px solid var(--border-color);
        border-radius: var(--radius-xl);
        box-shadow: var(--shadow-lg);
        z-index: 1000;
        animation: slideDown 0.3s ease;
    `;
    
    document.querySelector('.notification-bell').appendChild(panel);
    
    // 点击外部关闭
    setTimeout(() => {
        document.addEventListener('click', function closePanel(e) {
            if (!panel.contains(e.target) && !document.querySelector('.notification-bell').contains(e.target)) {
                panel.remove();
                document.removeEventListener('click', closePanel);
            }
        });
    }, 100);
}

initNotifications();

/* ========================================
   用户菜单
   ======================================== */
function initUserMenu() {
    const userProfile = document.querySelector('.user-profile');
    if (!userProfile) return;
    
    userProfile.addEventListener('click', function() {
        showUserMenu();
    });
}

function showUserMenu() {
    const existingMenu = document.querySelector('.user-menu');
    if (existingMenu) {
        existingMenu.remove();
        return;
    }
    
    const menu = document.createElement('div');
    menu.className = 'user-menu';
    menu.innerHTML = `
        <div class="user-menu-header">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin" alt="头像">
            <div class="user-info">
                <span class="user-name">管理员</span>
                <span class="user-role">超级管理员</span>
            </div>
        </div>
        <div class="user-menu-items">
            <a href="#" class="menu-item"><i class="fas fa-user"></i> 个人中心</a>
            <a href="#" class="menu-item"><i class="fas fa-cog"></i> 系统设置</a>
            <a href="#" class="menu-item"><i class="fas fa-key"></i> 安全设置</a>
            <a href="#" class="menu-item"><i class="fas fa-bell"></i> 通知设置</a>
            <div class="menu-divider"></div>
            <a href="#" class="menu-item logout"><i class="fas fa-sign-out-alt"></i> 退出登录</a>
        </div>
    `;
    
    menu.style.cssText = `
        position: absolute;
        top: 100%;
        right: 0;
        width: 240px;
        background: var(--bg-secondary);
        border: 1px solid var(--border-color);
        border-radius: var(--radius-xl);
        box-shadow: var(--shadow-lg);
        z-index: 1000;
        animation: slideDown 0.3s ease;
        overflow: hidden;
    `;
    
    document.querySelector('.user-profile').style.position = 'relative';
    document.querySelector('.user-profile').appendChild(menu);
    
    // 点击外部关闭
    setTimeout(() => {
        document.addEventListener('click', function closeMenu(e) {
            if (!menu.contains(e.target) && !document.querySelector('.user-profile').contains(e.target)) {
                menu.remove();
                document.removeEventListener('click', closeMenu);
            }
        });
    }, 100);
}

initUserMenu();

// 添加下拉动画样式
const dropdownStyle = document.createElement('style');
dropdownStyle.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .notification-panel .notification-header,
    .user-menu .user-menu-header {
        padding: 1rem;
        border-bottom: 1px solid var(--border-color);
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .notification-panel .notification-header h4,
    .user-menu .user-menu-header .user-name {
        font-weight: 600;
        color: var(--text-primary);
    }
    
    .mark-all-read {
        background: none;
        border: none;
        color: var(--primary);
        cursor: pointer;
        font-size: 0.85rem;
    }
    
    .notification-list {
        max-height: 300px;
        overflow-y: auto;
    }
    
    .notification-item {
        display: flex;
        gap: 0.75rem;
        padding: 1rem;
        border-bottom: 1px solid var(--border-color);
        transition: background 0.2s;
    }
    
    .notification-item:hover {
        background: rgba(255, 255, 255, 0.05);
    }
    
    .notification-item.unread {
        background: rgba(102, 126, 234, 0.05);
    }
    
    .notification-icon {
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(102, 126, 234, 0.1);
        border-radius: 50%;
        color: var(--primary);
    }
    
    .notification-icon.warning {
        background: rgba(236, 201, 75, 0.1);
        color: var(--warning);
    }
    
    .notification-icon.success {
        background: rgba(72, 187, 120, 0.1);
        color: var(--success);
    }
    
    .notification-content p {
        font-size: 0.9rem;
        color: var(--text-primary);
        margin-bottom: 0.25rem;
    }
    
    .notification-time {
        font-size: 0.75rem;
        color: var(--text-muted);
    }
    
    .notification-footer {
        padding: 1rem;
        text-align: center;
    }
    
    .notification-footer a {
        color: var(--primary);
        text-decoration: none;
        font-size: 0.9rem;
    }
    
    .user-menu-header {
        display: flex;
        gap: 1rem;
        align-items: center;
    }
    
    .user-menu-header img {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        border: 2px solid var(--primary);
    }
    
    .user-info {
        display: flex;
        flex-direction: column;
    }
    
    .user-role {
        font-size: 0.8rem;
        color: var(--text-muted);
    }
    
    .user-menu-items {
        padding: 0.5rem 0;
    }
    
    .menu-item {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.75rem 1rem;
        color: var(--text-secondary);
        text-decoration: none;
        transition: all 0.2s;
    }
    
    .menu-item:hover {
        background: rgba(255, 255, 255, 0.05);
        color: var(--text-primary);
    }
    
    .menu-item.logout {
        color: var(--danger);
    }
    
    .menu-divider {
        height: 1px;
        background: var(--border-color);
        margin: 0.5rem 0;
    }
`;
document.head.appendChild(dropdownStyle);

/* ========================================
   键盘快捷键
   ======================================== */
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K 打开搜索
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('.search-box input')?.focus();
    }
    
    // Escape 关闭弹窗
    if (e.key === 'Escape') {
        document.querySelector('.notification-panel')?.remove();
        document.querySelector('.user-menu')?.remove();
    }
});

console.log('云商汇平台已加载完成 ✨');
