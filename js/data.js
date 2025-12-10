/* ========================================
   云商汇 - 模拟数据
   ======================================== */

// 平台数据
const platformsData = {
    jd: {
        name: '京东',
        icon: 'https://img10.360buyimg.com/img/jfs/t1/346074/6/4118/8195/68c92b91F1dc4cd05/32f8deaab0e08085.png',
        color: '#e53935',
        api: 'api.jd.com',
        status: 'online',
        latency: 12,
        successRate: 99.98
    },
    taobao: {
        name: '淘宝天猫',
        icon: 'https://img.icons8.com/color/96/taobao.png',
        color: '#ff6f00',
        api: 'api.taobao.com',
        status: 'online',
        latency: 8,
        successRate: 99.99
    },
    pdd: {
        name: '拼多多',
        icon: 'https://www.pinduoduo.com/favicon.png',
        color: '#e91e63',
        api: 'api.pinduoduo.com',
        status: 'online',
        latency: 45,
        successRate: 99.95
    },
    amazon: {
        name: '亚马逊中国',
        icon: 'https://img.icons8.com/color/96/amazon.png',
        color: '#ff9900',
        api: 'api.amazon.cn',
        status: 'online',
        latency: 15,
        successRate: 99.97
    }
};

// 商品数据
const productsData = [
    {
        id: 1,
        name: 'Apple iPhone 15 Pro Max 256GB 原色钛金属',
        image: 'https://picsum.photos/300/300?random=1',
        category: '数码电子',
        badges: ['hot', 'new'],
        prices: {
            jd: 9999,
            taobao: 9899,
            pdd: 9799
        },
        views: 1256000,
        sales: 89000,
        updateTime: '5分钟前'
    },
    {
        id: 2,
        name: '华为 Mate 60 Pro+ 16GB+512GB 宣白',
        image: 'https://picsum.photos/300/300?random=2',
        category: '数码电子',
        badges: ['promo'],
        prices: {
            jd: 8999,
            taobao: 8888,
            pdd: 8799
        },
        views: 982000,
        sales: 65000,
        updateTime: '3分钟前'
    },
    {
        id: 3,
        name: '戴森 V15 Detect 无绳吸尘器 智能激光探测',
        image: 'https://picsum.photos/300/300?random=3',
        category: '家居生活',
        badges: ['hot'],
        prices: {
            jd: 5490,
            taobao: 5290,
            pdd: 5190
        },
        views: 453000,
        sales: 21000,
        updateTime: '8分钟前'
    },
    {
        id: 4,
        name: '索尼 PlayStation 5 光驱版 国行主机',
        image: 'https://picsum.photos/300/300?random=4',
        category: '数码电子',
        badges: ['new'],
        prices: {
            jd: 3899,
            taobao: 3799,
            pdd: 3699
        },
        views: 678000,
        sales: 32000,
        updateTime: '12分钟前'
    },
    {
        id: 5,
        name: 'MacBook Pro 14英寸 M3 Pro芯片 18GB+512GB',
        image: 'https://picsum.photos/300/300?random=5',
        category: '数码电子',
        badges: ['hot', 'new'],
        prices: {
            jd: 16999,
            taobao: 16899,
            pdd: 16499
        },
        views: 567000,
        sales: 18000,
        updateTime: '2分钟前'
    },
    {
        id: 6,
        name: '雅诗兰黛 小棕瓶精华 100ml',
        image: 'https://picsum.photos/300/300?random=6',
        category: '美妆个护',
        badges: ['promo'],
        prices: {
            jd: 1080,
            taobao: 999,
            pdd: 959
        },
        views: 890000,
        sales: 156000,
        updateTime: '1分钟前'
    }
];

// 库存预警数据
const inventoryAlerts = [
    {
        id: 1,
        product: 'iPhone 15 Pro Max 256GB',
        level: 'critical',
        inventory: {
            jd: 0,
            taobao: 156,
            pdd: 89
        }
    },
    {
        id: 2,
        product: '华为 Mate 60 Pro 512GB',
        level: 'warning',
        inventory: {
            jd: 23,
            taobao: 45,
            pdd: 12
        }
    },
    {
        id: 3,
        product: '戴森 V15 吸尘器',
        level: 'warning',
        inventory: {
            jd: 56,
            taobao: 18,
            pdd: 34
        }
    }
];

// 促销活动数据
const promotionsData = [
    {
        id: 1,
        name: '双11预热活动',
        status: 'running',
        startTime: '2024-11-01 00:00',
        endTime: '2024-11-10 23:59',
        platforms: ['jd', 'taobao', 'pdd'],
        products: 1234,
        gmv: 230000000
    },
    {
        id: 2,
        name: '双11正式活动',
        status: 'scheduled',
        startTime: '2024-11-11 00:00',
        endTime: '2024-11-11 23:59',
        platforms: ['jd', 'taobao', 'pdd'],
        products: 2567,
        estimatedGmv: 850000000
    },
    {
        id: 3,
        name: '国庆大促',
        status: 'ended',
        startTime: '2024-10-01 00:00',
        endTime: '2024-10-07 23:59',
        platforms: ['jd', 'taobao'],
        products: 890,
        gmv: 120000000
    }
];

// 优惠券数据
const couponsData = [
    {
        id: 1,
        type: 'amount',
        value: 200,
        condition: 2000,
        name: '数码品类券',
        description: '适用于手机、电脑、平板等',
        claimed: 125000,
        used: 89000,
        platforms: {
            jd: 'synced',
            taobao: 'synced',
            pdd: 'pending'
        }
    },
    {
        id: 2,
        type: 'amount',
        value: 500,
        condition: 5000,
        name: '双11专属大额券',
        description: '全品类通用，限量发放',
        claimed: 56000,
        used: 23000,
        platforms: {
            jd: 'synced',
            taobao: 'synced',
            pdd: 'synced'
        }
    },
    {
        id: 3,
        type: 'discount',
        value: 0.9,
        condition: 0,
        name: '新人专享折扣券',
        description: '新注册用户首单可用',
        claimed: 234000,
        used: 187000,
        platforms: {
            jd: 'synced',
            taobao: 'synced'
        }
    }
];

// AI建议数据
const aiSuggestions = [
    {
        id: 1,
        type: 'price',
        priority: 'high',
        title: '紧急：价格调整建议',
        description: '检测到竞品平台iPhone 15 Pro价格下调5%，建议同步调整以保持竞争力',
        impact: '预计提升销量15%'
    },
    {
        id: 2,
        type: 'inventory',
        priority: 'medium',
        title: '库存优化建议',
        description: '基于历史数据分析，建议增加华为Mate系列库存30%以应对双11需求',
        impact: '避免缺货损失约¥500万'
    },
    {
        id: 3,
        type: 'promotion',
        priority: 'low',
        title: '促销活动建议',
        description: '建议在11月8日启动预热活动，预计可提升转化率18%',
        impact: '预计增加GMV ¥2000万'
    }
];

// 流量数据
const trafficData = {
    realtime: {
        current: 2456789,
        peak: 3456789,
        incoming: 120000000,
        outgoing: 89000000,
        conversionRate: 12.5
    },
    distribution: {
        jd: 35,
        taobao: 40,
        pdd: 25
    },
    sources: {
        search: 35,
        social: 28,
        direct: 22,
        ads: 10,
        other: 5
    },
    cities: [
        { name: '上海', traffic: 34560000, position: { top: '45%', left: '65%' } },
        { name: '北京', traffic: 23450000, position: { top: '25%', left: '55%' } },
        { name: '深圳', traffic: 21000000, position: { top: '68%', left: '55%' } },
        { name: '广州', traffic: 18900000, position: { top: '65%', left: '52%' } },
        { name: '杭州', traffic: 15670000, position: { top: '48%', left: '62%' } }
    ]
};

// 统计数据
const statsData = {
    platforms: 156,
    dailyExchange: 280000000,
    availability: 99.99,
    totalSKU: 12568432,
    inventoryAlerts: 2345,
    syncSuccessRate: 99.8,
    avgSyncLatency: 500,
    avgPrice: 2456,
    priceDiff: 8.5,
    aiSuggestions: 1234,
    priceAnomalies: 56,
    activePromotions: 156,
    promoProducts: 2345,
    estimatedGMV: 1280000000
};

// 格式化数字
function formatNumber(num) {
    if (num >= 100000000) {
        return (num / 100000000).toFixed(1) + '亿';
    } else if (num >= 10000) {
        return (num / 10000).toFixed(1) + '万';
    }
    return num.toLocaleString();
}

// 格式化价格
function formatPrice(price) {
    return '¥' + price.toLocaleString();
}

// 获取随机数据变化
function getRandomChange(base, range) {
    return base + (Math.random() - 0.5) * range;
}

// 导出数据
window.AppData = {
    platforms: platformsData,
    products: productsData,
    inventoryAlerts: inventoryAlerts,
    promotions: promotionsData,
    coupons: couponsData,
    aiSuggestions: aiSuggestions,
    traffic: trafficData,
    stats: statsData,
    formatNumber: formatNumber,
    formatPrice: formatPrice,
    getRandomChange: getRandomChange
};

console.log('数据模块已加载 📊');
