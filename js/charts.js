/* ========================================
   云商汇 - 图表配置
   ======================================== */

// 等待DOM和Chart.js加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 延迟初始化图表，确保元素已渲染
    setTimeout(() => {
        initTrafficChart();
        initPriceChart();
    }, 2000);
});

/* ========================================
   Chart.js 全局配置
   ======================================== */
if (typeof Chart !== 'undefined') {
    Chart.defaults.color = '#a0aec0';
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';
    Chart.defaults.font.family = "'Inter', sans-serif";
}

/* ========================================
   流量监控图表
   ======================================== */
function initTrafficChart() {
    const ctx = document.getElementById('trafficChart');
    if (!ctx) return;
    
    // 生成模拟数据
    const labels = [];
    const jdData = [];
    const taobaoData = [];
    const pddData = [];
    
    const now = new Date();
    for (let i = 23; i >= 0; i--) {
        const time = new Date(now - i * 3600000);
        labels.push(time.getHours() + ':00');
        jdData.push(Math.floor(Math.random() * 500000) + 800000);
        taobaoData.push(Math.floor(Math.random() * 600000) + 1000000);
        pddData.push(Math.floor(Math.random() * 400000) + 600000);
    }
    
    const trafficChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: '京东',
                    data: jdData,
                    borderColor: '#e53935',
                    backgroundColor: 'rgba(229, 57, 53, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 6,
                    pointHoverBackgroundColor: '#e53935'
                },
                {
                    label: '淘宝',
                    data: taobaoData,
                    borderColor: '#ff6f00',
                    backgroundColor: 'rgba(255, 111, 0, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 6,
                    pointHoverBackgroundColor: '#ff6f00'
                },
                {
                    label: '拼多多',
                    data: pddData,
                    borderColor: '#e91e63',
                    backgroundColor: 'rgba(233, 30, 99, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 6,
                    pointHoverBackgroundColor: '#e91e63'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(26, 26, 46, 0.95)',
                    titleColor: '#fff',
                    bodyColor: '#a0aec0',
                    borderColor: 'rgba(102, 126, 234, 0.3)',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.raw.toLocaleString() + ' QPS';
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        maxTicksLimit: 12
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        callback: function(value) {
                            return (value / 1000000).toFixed(1) + 'M';
                        }
                    }
                }
            }
        }
    });
    
    // 实时更新数据
    setInterval(() => {
        trafficChart.data.labels.shift();
        trafficChart.data.labels.push(new Date().getHours() + ':' + String(new Date().getMinutes()).padStart(2, '0'));
        
        trafficChart.data.datasets.forEach(dataset => {
            dataset.data.shift();
            dataset.data.push(Math.floor(Math.random() * 500000) + 800000);
        });
        
        trafficChart.update('none');
    }, 5000);
}

/* ========================================
   价格趋势图表
   ======================================== */
function initPriceChart() {
    const ctx = document.getElementById('priceChart');
    if (!ctx) return;
    
    // 生成30天的模拟数据
    const labels = [];
    const jdPrices = [];
    const taobaoPrices = [];
    const pddPrices = [];
    
    const basePrice = 9999;
    for (let i = 29; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        labels.push((date.getMonth() + 1) + '/' + date.getDate());
        
        // 模拟价格波动
        const dayVariation = Math.sin(i / 5) * 200;
        jdPrices.push(basePrice + dayVariation + Math.random() * 100);
        taobaoPrices.push(basePrice - 100 + dayVariation + Math.random() * 100);
        pddPrices.push(basePrice - 300 + dayVariation + Math.random() * 150);
    }
    
    const priceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: '京东',
                    data: jdPrices,
                    borderColor: '#e53935',
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    tension: 0.3,
                    pointRadius: 0,
                    pointHoverRadius: 6
                },
                {
                    label: '淘宝',
                    data: taobaoPrices,
                    borderColor: '#ff6f00',
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    tension: 0.3,
                    pointRadius: 0,
                    pointHoverRadius: 6
                },
                {
                    label: '拼多多',
                    data: pddPrices,
                    borderColor: '#e91e63',
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    tension: 0.3,
                    pointRadius: 0,
                    pointHoverRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(26, 26, 46, 0.95)',
                    titleColor: '#fff',
                    bodyColor: '#a0aec0',
                    borderColor: 'rgba(102, 126, 234, 0.3)',
                    borderWidth: 1,
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ¥' + context.raw.toFixed(0);
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        maxTicksLimit: 10
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        callback: function(value) {
                            return '¥' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
}

/* ========================================
   数据交换饼图
   ======================================== */
function initExchangePieChart() {
    const ctx = document.getElementById('exchangePieChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['商品数据', '用户画像', '价格信息', '库存数据', '促销活动'],
            datasets: [{
                data: [35, 25, 20, 12, 8],
                backgroundColor: [
                    'rgba(102, 126, 234, 0.8)',
                    'rgba(118, 75, 162, 0.8)',
                    'rgba(240, 147, 251, 0.8)',
                    'rgba(72, 187, 120, 0.8)',
                    'rgba(236, 201, 75, 0.8)'
                ],
                borderColor: 'transparent',
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        usePointStyle: true,
                        padding: 15
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(26, 26, 46, 0.95)',
                    titleColor: '#fff',
                    bodyColor: '#a0aec0',
                    borderColor: 'rgba(102, 126, 234, 0.3)',
                    borderWidth: 1,
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.raw + '%';
                        }
                    }
                }
            }
        }
    });
}

/* ========================================
   平台对比雷达图
   ======================================== */
function initComparisonRadarChart() {
    const ctx = document.getElementById('comparisonRadarChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['价格竞争力', '商品丰富度', '物流速度', '用户体验', '促销力度', '售后服务'],
            datasets: [
                {
                    label: '京东',
                    data: [75, 85, 95, 90, 70, 92],
                    borderColor: '#e53935',
                    backgroundColor: 'rgba(229, 57, 53, 0.1)',
                    borderWidth: 2,
                    pointBackgroundColor: '#e53935'
                },
                {
                    label: '淘宝',
                    data: [80, 98, 75, 85, 85, 80],
                    borderColor: '#ff6f00',
                    backgroundColor: 'rgba(255, 111, 0, 0.1)',
                    borderWidth: 2,
                    pointBackgroundColor: '#ff6f00'
                },
                {
                    label: '拼多多',
                    data: [95, 70, 70, 75, 98, 72],
                    borderColor: '#e91e63',
                    backgroundColor: 'rgba(233, 30, 99, 0.1)',
                    borderWidth: 2,
                    pointBackgroundColor: '#e91e63'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                }
            },
            scales: {
                r: {
                    angleLines: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    pointLabels: {
                        color: '#a0aec0',
                        font: {
                            size: 11
                        }
                    },
                    ticks: {
                        display: false
                    },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            }
        }
    });
}

/* ========================================
   热力图数据
   ======================================== */
function generateHeatmapData() {
    const data = [];
    const hours = 24;
    const days = 7;
    
    for (let day = 0; day < days; day++) {
        for (let hour = 0; hour < hours; hour++) {
            // 模拟流量热力数据
            let value = Math.random() * 50;
            
            // 高峰时段增加流量
            if (hour >= 10 && hour <= 12) value += 30;
            if (hour >= 20 && hour <= 23) value += 50;
            
            // 周末增加流量
            if (day === 5 || day === 6) value += 20;
            
            data.push({
                day: day,
                hour: hour,
                value: Math.min(100, value)
            });
        }
    }
    
    return data;
}

/* ========================================
   导出图表为图片
   ======================================== */
function exportChart(chartId, filename) {
    const canvas = document.getElementById(chartId);
    if (!canvas) return;
    
    const link = document.createElement('a');
    link.download = filename + '.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}

/* ========================================
   图表数据刷新
   ======================================== */
function refreshChartData(chart, newData) {
    chart.data.datasets.forEach((dataset, index) => {
        dataset.data = newData[index];
    });
    chart.update();
}


/* ========================================
   库存分布图表
   ======================================== */
function initInventoryChart() {
    const ctx = document.getElementById('inventoryChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['数码电子', '服装鞋帽', '家居生活', '美妆个护', '食品饮料', '母婴用品'],
            datasets: [
                {
                    label: '京东',
                    data: [450000, 320000, 280000, 190000, 150000, 120000],
                    backgroundColor: 'rgba(229, 57, 53, 0.8)',
                    borderRadius: 4
                },
                {
                    label: '淘宝',
                    data: [520000, 480000, 350000, 290000, 220000, 180000],
                    backgroundColor: 'rgba(255, 111, 0, 0.8)',
                    borderRadius: 4
                },
                {
                    label: '拼多多',
                    data: [280000, 250000, 200000, 150000, 180000, 90000],
                    backgroundColor: 'rgba(233, 30, 99, 0.8)',
                    borderRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(26, 26, 46, 0.95)',
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + (context.raw / 10000).toFixed(1) + '万 SKU';
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false }
                },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: {
                        callback: function(value) {
                            return (value / 10000) + '万';
                        }
                    }
                }
            }
        }
    });
}

/* ========================================
   价格趋势详细图表
   ======================================== */
function initPriceTrendChart() {
    const ctx = document.getElementById('priceTrendChart');
    if (!ctx) return;
    
    const labels = [];
    const jdPrices = [];
    const taobaoPrices = [];
    const pddPrices = [];
    
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        labels.push((date.getMonth() + 1) + '/' + date.getDate());
        
        const basePrice = 9999;
        const variation = Math.sin(i) * 150;
        jdPrices.push(basePrice + variation + Math.random() * 50);
        taobaoPrices.push(basePrice - 100 + variation + Math.random() * 50);
        pddPrices.push(basePrice - 200 + variation + Math.random() * 80);
    }
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: '京东',
                    data: jdPrices,
                    borderColor: '#e53935',
                    backgroundColor: 'rgba(229, 57, 53, 0.1)',
                    fill: true,
                    tension: 0.4
                },
                {
                    label: '淘宝',
                    data: taobaoPrices,
                    borderColor: '#ff6f00',
                    backgroundColor: 'rgba(255, 111, 0, 0.1)',
                    fill: true,
                    tension: 0.4
                },
                {
                    label: '拼多多',
                    data: pddPrices,
                    borderColor: '#e91e63',
                    backgroundColor: 'rgba(233, 30, 99, 0.1)',
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: { usePointStyle: true }
                },
                tooltip: {
                    backgroundColor: 'rgba(26, 26, 46, 0.95)',
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ¥' + context.raw.toFixed(0);
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: {
                        callback: function(value) {
                            return '¥' + value;
                        }
                    }
                }
            }
        }
    });
}

/* ========================================
   促销效果图表
   ======================================== */
function initPromoEffectChart() {
    const ctx = document.getElementById('promoEffectChart');
    if (!ctx) return;
    
    const labels = [];
    const gmvData = [];
    const ordersData = [];
    
    for (let i = 9; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        labels.push((date.getMonth() + 1) + '/' + date.getDate());
        
        // 模拟促销期间GMV增长
        const baseGMV = 2000;
        const promoBoost = i < 3 ? 1500 : (i < 5 ? 800 : 0);
        gmvData.push(baseGMV + promoBoost + Math.random() * 500);
        
        const baseOrders = 50000;
        const orderBoost = i < 3 ? 40000 : (i < 5 ? 20000 : 0);
        ordersData.push(baseOrders + orderBoost + Math.random() * 10000);
    }
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'GMV (万元)',
                    data: gmvData,
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    fill: true,
                    tension: 0.4,
                    yAxisID: 'y'
                },
                {
                    label: '订单数',
                    data: ordersData,
                    borderColor: '#48bb78',
                    backgroundColor: 'rgba(72, 187, 120, 0.1)',
                    fill: true,
                    tension: 0.4,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: { usePointStyle: true }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: {
                        callback: function(value) {
                            return '¥' + value + '万';
                        }
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    grid: { drawOnChartArea: false },
                    ticks: {
                        callback: function(value) {
                            return (value / 10000).toFixed(1) + '万';
                        }
                    }
                }
            }
        }
    });
}

/* ========================================
   流量来源饼图
   ======================================== */
function initSourceChart() {
    const ctx = document.getElementById('sourceChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['搜索引擎', '社交媒体', '直接访问', '广告投放', '其他'],
            datasets: [{
                data: [35, 28, 22, 10, 5],
                backgroundColor: [
                    'rgba(102, 126, 234, 0.8)',
                    'rgba(118, 75, 162, 0.8)',
                    'rgba(240, 147, 251, 0.8)',
                    'rgba(72, 187, 120, 0.8)',
                    'rgba(236, 201, 75, 0.8)'
                ],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '65%',
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(26, 26, 46, 0.95)',
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.raw + '%';
                        }
                    }
                }
            }
        }
    });
}

/* ========================================
   迷你流量图表
   ======================================== */
function initMiniTrafficChart() {
    const ctx = document.getElementById('miniTrafficChart');
    if (!ctx) return;
    
    const data = [];
    for (let i = 0; i < 20; i++) {
        data.push(Math.random() * 100 + 50);
    }
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.map((_, i) => i),
            datasets: [{
                data: data,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.2)',
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: { enabled: false }
            },
            scales: {
                x: { display: false },
                y: { display: false }
            }
        }
    });
}

// 延迟初始化所有图表
setTimeout(() => {
    initInventoryChart();
    initPriceTrendChart();
    initPromoEffectChart();
    initSourceChart();
    initMiniTrafficChart();
}, 2500);
