/* ========================================
   云商汇 - 高级交互功能
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    initSpotlightEffect();
    initProgressRings();
    initLazyLoading();
    initKeyboardShortcuts();
    initContextMenu();
    initDragAndDrop();
});

/* ========================================
   光标跟随光效
   ======================================== */
function initSpotlightEffect() {
    const cards = document.querySelectorAll('.glass-card, .product-card, .dashboard-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--spotlight-x', `${x}px`);
            card.style.setProperty('--spotlight-y', `${y}px`);
        });
    });
}

/* ========================================
   进度环动画
   ======================================== */
function initProgressRings() {
    const rings = document.querySelectorAll('.progress-ring');
    
    rings.forEach(ring => {
        const progress = ring.dataset.progress || 0;
        const circle = ring.querySelector('.progress');
        if (circle) {
            const circumference = 339.292;
            const offset = circumference - (progress / 100) * circumference;
            circle.style.strokeDashoffset = offset;
        }
    });
}

/* ========================================
   懒加载
   ======================================== */
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px 0px'
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

/* ========================================
   键盘快捷键
   ======================================== */
function initKeyboardShortcuts() {
    const shortcuts = {
        'ctrl+k': () => document.querySelector('.search-box input')?.focus(),
        'ctrl+d': () => scrollToSection('#dashboard'),
        'ctrl+s': () => scrollToSection('#sharing'),
        'ctrl+a': () => scrollToSection('#analytics'),
        'escape': () => closeAllModals(),
        '?': () => showShortcutsHelp()
    };
    
    document.addEventListener('keydown', (e) => {
        const key = [];
        if (e.ctrlKey || e.metaKey) key.push('ctrl');
        if (e.shiftKey) key.push('shift');
        if (e.altKey) key.push('alt');
        key.push(e.key.toLowerCase());
        
        const combo = key.join('+');
        
        if (shortcuts[combo]) {
            e.preventDefault();
            shortcuts[combo]();
        }
    });
}

function scrollToSection(selector) {
    const section = document.querySelector(selector);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.classList.remove('active');
    });
    document.querySelectorAll('.notification-panel, .user-menu').forEach(el => {
        el.remove();
    });
}

function showShortcutsHelp() {
    const helpContent = `
        <div class="shortcuts-list">
            <div class="shortcut-item">
                <kbd>Ctrl</kbd> + <kbd>K</kbd>
                <span>打开搜索</span>
            </div>
            <div class="shortcut-item">
                <kbd>Ctrl</kbd> + <kbd>D</kbd>
                <span>跳转到数据中心</span>
            </div>
            <div class="shortcut-item">
                <kbd>Ctrl</kbd> + <kbd>S</kbd>
                <span>跳转到信息共享</span>
            </div>
            <div class="shortcut-item">
                <kbd>Ctrl</kbd> + <kbd>A</kbd>
                <span>跳转到智能分析</span>
            </div>
            <div class="shortcut-item">
                <kbd>Esc</kbd>
                <span>关闭弹窗</span>
            </div>
            <div class="shortcut-item">
                <kbd>?</kbd>
                <span>显示快捷键帮助</span>
            </div>
        </div>
    `;
    
    showModal('键盘快捷键', helpContent);
}

/* ========================================
   右键菜单
   ======================================== */
function initContextMenu() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            showContextMenu(e, [
                { icon: 'fa-eye', label: '查看详情', action: () => console.log('查看详情') },
                { icon: 'fa-balance-scale', label: '对比分析', action: () => console.log('对比分析') },
                { icon: 'fa-bell', label: '添加监控', action: () => console.log('添加监控') },
                { divider: true },
                { icon: 'fa-share', label: '分享', action: () => console.log('分享') },
                { icon: 'fa-copy', label: '复制链接', action: () => console.log('复制链接') }
            ]);
        });
    });
}

function showContextMenu(e, items) {
    // 移除已存在的菜单
    document.querySelector('.context-menu')?.remove();
    
    const menu = document.createElement('div');
    menu.className = 'context-menu';
    menu.style.cssText = `
        position: fixed;
        top: ${e.clientY}px;
        left: ${e.clientX}px;
        background: var(--bg-secondary);
        border: 1px solid var(--border-color);
        border-radius: var(--radius-lg);
        padding: 0.5rem 0;
        min-width: 180px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: fadeIn 0.15s ease;
    `;
    
    items.forEach(item => {
        if (item.divider) {
            const divider = document.createElement('div');
            divider.style.cssText = 'height: 1px; background: var(--border-color); margin: 0.5rem 0;';
            menu.appendChild(divider);
        } else {
            const menuItem = document.createElement('div');
            menuItem.className = 'context-menu-item';
            menuItem.innerHTML = `<i class="fas ${item.icon}"></i> ${item.label}`;
            menuItem.style.cssText = `
                display: flex;
                align-items: center;
                gap: 0.75rem;
                padding: 0.75rem 1rem;
                color: var(--text-secondary);
                cursor: pointer;
                transition: all 0.2s;
            `;
            menuItem.addEventListener('mouseenter', () => {
                menuItem.style.background = 'rgba(102, 126, 234, 0.1)';
                menuItem.style.color = 'var(--text-primary)';
            });
            menuItem.addEventListener('mouseleave', () => {
                menuItem.style.background = 'transparent';
                menuItem.style.color = 'var(--text-secondary)';
            });
            menuItem.addEventListener('click', () => {
                item.action();
                menu.remove();
            });
            menu.appendChild(menuItem);
        }
    });
    
    document.body.appendChild(menu);
    
    // 点击其他地方关闭
    setTimeout(() => {
        document.addEventListener('click', function closeMenu() {
            menu.remove();
            document.removeEventListener('click', closeMenu);
        });
    }, 10);
}

/* ========================================
   拖拽排序
   ======================================== */
function initDragAndDrop() {
    const draggables = document.querySelectorAll('[data-draggable]');
    const containers = document.querySelectorAll('[data-drop-zone]');
    
    draggables.forEach(draggable => {
        draggable.setAttribute('draggable', 'true');
        
        draggable.addEventListener('dragstart', (e) => {
            draggable.classList.add('dragging');
            e.dataTransfer.setData('text/plain', draggable.dataset.id);
        });
        
        draggable.addEventListener('dragend', () => {
            draggable.classList.remove('dragging');
        });
    });
    
    containers.forEach(container => {
        container.addEventListener('dragover', (e) => {
            e.preventDefault();
            container.classList.add('drag-over');
        });
        
        container.addEventListener('dragleave', () => {
            container.classList.remove('drag-over');
        });
        
        container.addEventListener('drop', (e) => {
            e.preventDefault();
            container.classList.remove('drag-over');
            const id = e.dataTransfer.getData('text/plain');
            console.log('Dropped item:', id);
        });
    });
}

/* ========================================
   模态框系统
   ======================================== */
function showModal(title, content, options = {}) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close"><i class="fas fa-times"></i></button>
            </div>
            <div class="modal-body">${content}</div>
            ${options.footer ? `<div class="modal-footer">${options.footer}</div>` : ''}
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    // 触发动画
    requestAnimationFrame(() => {
        overlay.classList.add('active');
    });
    
    // 关闭事件
    overlay.querySelector('.modal-close').addEventListener('click', () => {
        closeModal(overlay);
    });
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeModal(overlay);
        }
    });
    
    return overlay;
}

function closeModal(overlay) {
    overlay.classList.remove('active');
    setTimeout(() => overlay.remove(), 300);
}

/* ========================================
   通知系统
   ======================================== */
function showNotification(message, type = 'info', duration = 3000) {
    const banner = document.createElement('div');
    banner.className = `notification-banner ${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-times-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    banner.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    document.body.appendChild(banner);
    
    requestAnimationFrame(() => {
        banner.classList.add('show');
    });
    
    banner.querySelector('.notification-close').addEventListener('click', () => {
        closeBanner(banner);
    });
    
    if (duration > 0) {
        setTimeout(() => closeBanner(banner), duration);
    }
    
    return banner;
}

function closeBanner(banner) {
    banner.classList.remove('show');
    setTimeout(() => banner.remove(), 300);
}

/* ========================================
   数据导出功能
   ======================================== */
function exportToCSV(data, filename) {
    const csv = convertToCSV(data);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename + '.csv';
    link.click();
}

function convertToCSV(data) {
    if (!data.length) return '';
    
    const headers = Object.keys(data[0]);
    const rows = data.map(row => 
        headers.map(header => JSON.stringify(row[header] || '')).join(',')
    );
    
    return [headers.join(','), ...rows].join('\n');
}

function exportToJSON(data, filename) {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename + '.json';
    link.click();
}

/* ========================================
   实时数据WebSocket模拟
   ======================================== */
class RealtimeDataSimulator {
    constructor() {
        this.listeners = new Map();
        this.interval = null;
    }
    
    subscribe(channel, callback) {
        if (!this.listeners.has(channel)) {
            this.listeners.set(channel, []);
        }
        this.listeners.get(channel).push(callback);
    }
    
    unsubscribe(channel, callback) {
        if (this.listeners.has(channel)) {
            const callbacks = this.listeners.get(channel);
            const index = callbacks.indexOf(callback);
            if (index > -1) {
                callbacks.splice(index, 1);
            }
        }
    }
    
    start() {
        this.interval = setInterval(() => {
            this.emit('traffic', {
                qps: Math.floor(Math.random() * 500000) + 1000000,
                timestamp: Date.now()
            });
            
            this.emit('inventory', {
                alerts: Math.floor(Math.random() * 10),
                timestamp: Date.now()
            });
            
            this.emit('price', {
                changes: Math.floor(Math.random() * 100),
                timestamp: Date.now()
            });
        }, 2000);
    }
    
    stop() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }
    
    emit(channel, data) {
        if (this.listeners.has(channel)) {
            this.listeners.get(channel).forEach(callback => callback(data));
        }
    }
}

// 创建全局实例
window.realtimeData = new RealtimeDataSimulator();
window.realtimeData.start();

// 导出函数到全局
window.showModal = showModal;
window.closeModal = closeModal;
window.showNotification = showNotification;
window.exportToCSV = exportToCSV;
window.exportToJSON = exportToJSON;

console.log('交互模块已加载 🎮');
