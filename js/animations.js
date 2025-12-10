/* ========================================
   云商汇 - 高级动画效果
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    initMouseFollower();
    initTiltEffect();
    initMagneticButtons();
    initTextReveal();
    initParallaxScroll();
    initCursorEffects();
});

/* ========================================
   鼠标跟随效果
   ======================================== */
function initMouseFollower() {
    const follower = document.createElement('div');
    follower.className = 'mouse-follower';
    follower.innerHTML = '<div class="follower-inner"></div>';
    document.body.appendChild(follower);
    
    // 添加样式
    const style = document.createElement('style');
    style.textContent = `
        .mouse-follower {
            position: fixed;
            width: 40px;
            height: 40px;
            pointer-events: none;
            z-index: 9999;
            mix-blend-mode: difference;
            transition: transform 0.1s ease;
        }
        .follower-inner {
            width: 100%;
            height: 100%;
            border: 2px solid rgba(102, 126, 234, 0.5);
            border-radius: 50%;
            transition: all 0.3s ease;
        }
        .mouse-follower.hover .follower-inner {
            transform: scale(1.5);
            background: rgba(102, 126, 234, 0.1);
        }
        .mouse-follower.click .follower-inner {
            transform: scale(0.8);
        }
        @media (max-width: 768px) {
            .mouse-follower { display: none; }
        }
    `;
    document.head.appendChild(style);
    
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animate() {
        followerX += (mouseX - followerX - 20) * 0.15;
        followerY += (mouseY - followerY - 20) * 0.15;
        
        follower.style.transform = `translate(${followerX}px, ${followerY}px)`;
        requestAnimationFrame(animate);
    }
    animate();
    
    // 悬停效果
    const hoverElements = document.querySelectorAll('a, button, .btn, .product-card, .glass-card');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => follower.classList.add('hover'));
        el.addEventListener('mouseleave', () => follower.classList.remove('hover'));
    });
    
    // 点击效果
    document.addEventListener('mousedown', () => follower.classList.add('click'));
    document.addEventListener('mouseup', () => follower.classList.remove('click'));
}

/* ========================================
   3D倾斜效果
   ======================================== */
function initTiltEffect() {
    const tiltElements = document.querySelectorAll('.glass-card, .product-card, .platform-card');
    
    tiltElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}

/* ========================================
   磁性按钮效果
   ======================================== */
function initMagneticButtons() {
    const magneticElements = document.querySelectorAll('.btn, .btn-icon, .toolbar-btn');
    
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translate(0, 0)';
        });
    });
}

/* ========================================
   文字揭示动画
   ======================================== */
function initTextReveal() {
    const revealTexts = document.querySelectorAll('.hero-title, .section-title');
    
    revealTexts.forEach(text => {
        const words = text.textContent.split(' ');
        text.innerHTML = words.map((word, i) => 
            `<span class="word" style="animation-delay: ${i * 0.1}s">${word}</span>`
        ).join(' ');
    });
    
    // 添加样式
    const style = document.createElement('style');
    style.textContent = `
        .word {
            display: inline-block;
            opacity: 0;
            transform: translateY(20px);
            animation: wordReveal 0.6s ease forwards;
        }
        @keyframes wordReveal {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

/* ========================================
   视差滚动效果
   ======================================== */
function initParallaxScroll() {
    const parallaxElements = document.querySelectorAll('.hero-visual, .floating-cards');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        parallaxElements.forEach(el => {
            const speed = el.dataset.speed || 0.5;
            el.style.transform = `translateY(${scrollY * speed}px)`;
        });
    });
}

/* ========================================
   光标效果
   ======================================== */
function initCursorEffects() {
    // 创建光晕效果
    const glowElements = document.querySelectorAll('.glass-card');
    
    glowElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            el.style.setProperty('--mouse-x', `${x}px`);
            el.style.setProperty('--mouse-y', `${y}px`);
        });
    });
    
    // 添加光晕样式
    const style = document.createElement('style');
    style.textContent = `
        .glass-card {
            position: relative;
            overflow: hidden;
        }
        .glass-card::before {
            content: '';
            position: absolute;
            top: var(--mouse-y, 50%);
            left: var(--mouse-x, 50%);
            width: 300px;
            height: 300px;
            background: radial-gradient(circle, rgba(102, 126, 234, 0.15) 0%, transparent 70%);
            transform: translate(-50%, -50%);
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        .glass-card:hover::before {
            opacity: 1;
        }
    `;
    document.head.appendChild(style);
}

/* ========================================
   数据流动画
   ======================================== */
function createDataFlowAnimation() {
    const container = document.querySelector('.hero-visual');
    if (!container) return;
    
    // 创建数据粒子
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'data-particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: var(--primary);
            border-radius: 50%;
            opacity: 0;
            animation: dataFlow ${3 + Math.random() * 2}s linear infinite;
            animation-delay: ${Math.random() * 3}s;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
        `;
        container.appendChild(particle);
    }
    
    // 添加动画样式
    const style = document.createElement('style');
    style.textContent = `
        @keyframes dataFlow {
            0% {
                opacity: 0;
                transform: translate(0, 0) scale(0);
            }
            20% {
                opacity: 1;
                transform: translate(20px, -20px) scale(1);
            }
            80% {
                opacity: 1;
                transform: translate(80px, -80px) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(100px, -100px) scale(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// 初始化数据流动画
setTimeout(createDataFlowAnimation, 2000);

/* ========================================
   打字机效果
   ======================================== */
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

/* ========================================
   数字滚动效果（增强版）
   ======================================== */
function animateValue(element, start, end, duration, suffix = '') {
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // 缓动函数
        const easeOutExpo = 1 - Math.pow(2, -10 * progress);
        const current = start + (end - start) * easeOutExpo;
        
        element.textContent = Math.floor(current).toLocaleString() + suffix;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

/* ========================================
   波纹点击效果
   ======================================== */
function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    `;
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// 为所有按钮添加波纹效果
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', createRipple);
});

// 添加波纹动画样式
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

/* ========================================
   滚动进度指示器
   ======================================== */
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.innerHTML = '<div class="scroll-progress-bar"></div>';
    document.body.appendChild(progressBar);
    
    const style = document.createElement('style');
    style.textContent = `
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 3px;
            background: rgba(255, 255, 255, 0.1);
            z-index: 10001;
        }
        .scroll-progress-bar {
            height: 100%;
            background: var(--gradient-primary);
            width: 0%;
            transition: width 0.1s ease;
        }
    `;
    document.head.appendChild(style);
    
    const bar = progressBar.querySelector('.scroll-progress-bar');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        bar.style.width = progress + '%';
    });
}

initScrollProgress();

/* ========================================
   平滑滚动增强
   ======================================== */
function smoothScrollTo(target, duration = 1000) {
    const targetPosition = target.getBoundingClientRect().top + window.scrollY;
    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    let startTime = null;
    
    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        
        // 缓动函数
        const ease = progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        
        window.scrollTo(0, startPosition + distance * ease);
        
        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        }
    }
    
    requestAnimationFrame(animation);
}
