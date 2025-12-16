// 摸鱼黄历应用

// 当前显示的日期
let currentDisplayDate = new Date();

// 日历选择器相关变量
let currentCalendarDate = new Date();
let isCalendarVisible = false;
const calendarPicker = document.getElementById('calendarPicker');
const overlay = document.getElementById('overlay');
const currentMonthElement = document.getElementById('currentMonth');
const daysElement = document.getElementById('days');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');
const closeCalendarBtn = document.getElementById('closeCalendar');
const todayBtn = document.getElementById('todayBtn');

// 国家法定节假日数据（2024-2026年）
const festivals = {
    // 2024年节假日
    '2024-01-01': '元旦',
    '2024-02-10': '春节',
    '2024-02-11': '春节',
    '2024-02-12': '春节',
    '2024-02-13': '春节',
    '2024-02-14': '春节',
    '2024-02-15': '春节',
    '2024-02-16': '春节',
    '2024-02-17': '春节',
    '2024-04-04': '清明节',
    '2024-04-05': '清明节',
    '2024-04-06': '清明节',
    '2024-05-01': '劳动节',
    '2024-05-02': '劳动节',
    '2024-05-03': '劳动节',
    '2024-05-04': '劳动节',
    '2024-05-05': '劳动节',
    '2024-06-10': '端午节',
    '2024-06-11': '端午节',
    '2024-06-12': '端午节',
    '2024-09-15': '中秋节',
    '2024-09-16': '中秋节',
    '2024-09-17': '中秋节',
    '2024-10-01': '国庆节',
    '2024-10-02': '国庆节',
    '2024-10-03': '国庆节',
    '2024-10-04': '国庆节',
    '2024-10-05': '国庆节',
    '2024-10-06': '国庆节',
    '2024-10-07': '国庆节',
    
    // 2025年节假日
    '2025-01-01': '元旦',
    '2025-01-29': '春节',
    '2025-01-30': '春节',
    '2025-01-31': '春节',
    '2025-02-01': '春节',
    '2025-02-02': '春节',
    '2025-02-03': '春节',
    '2025-02-04': '春节',
    '2025-02-05': '春节',
    '2025-04-04': '清明节',
    '2025-04-05': '清明节',
    '2025-04-06': '清明节',
    '2025-05-01': '劳动节',
    '2025-05-02': '劳动节',
    '2025-05-03': '劳动节',
    '2025-05-04': '劳动节',
    '2025-05-05': '劳动节',
    '2025-05-31': '端午节',
    '2025-06-01': '端午节',
    '2025-06-02': '端午节',
    '2025-10-01': '国庆节',
    '2025-10-02': '国庆节',
    '2025-10-03': '国庆节',
    '2025-10-04': '国庆节',
    '2025-10-05': '国庆节',
    '2025-10-06': '国庆节',
    '2025-10-07': '国庆节',
    '2025-10-04': '中秋节',
    '2025-10-05': '中秋节',
    '2025-10-06': '中秋节',
    
    // 2026年节假日
    '2026-01-01': '元旦',
    '2026-02-17': '春节',
    '2026-02-18': '春节',
    '2026-02-19': '春节',
    '2026-02-20': '春节',
    '2026-02-21': '春节',
    '2026-02-22': '春节',
    '2026-02-23': '春节',
    '2026-02-24': '春节',
    '2026-04-04': '清明节',
    '2026-04-05': '清明节',
    '2026-04-06': '清明节',
    '2026-05-01': '劳动节',
    '2026-05-02': '劳动节',
    '2026-05-03': '劳动节',
    '2026-05-04': '劳动节',
    '2026-05-05': '劳动节',
    '2026-06-19': '端午节',
    '2026-06-20': '端午节',
    '2026-06-21': '端午节',
    '2026-09-25': '中秋节',
    '2026-09-26': '中秋节',
    '2026-09-27': '中秋节',
    '2026-10-01': '国庆节',
    '2026-10-02': '国庆节',
    '2026-10-03': '国庆节',
    '2026-10-04': '国庆节',
    '2026-10-05': '国庆节',
    '2026-10-06': '国庆节',
    '2026-10-07': '国庆节'
};

// 摸鱼相关宜事
const auspiciousActivities = [
    '摸鱼',
    '划水',
    '带薪拉屎',
    '聊天',
    '下午茶',
    '刷剧',
    '打游戏',
    '看小说',
    '发呆',
    '散步',
    '听音乐',
    '网购',
    '追剧',
    '摸鱼',
    '摸鱼',
    '摸鱼'
];

// 工作相关忌事
const inauspiciousActivities = [
    '加班',
    '开会',
    '写方案',
    '改需求',
    '写代码',
    '做报表',
    '出差',
    '述职',
    '培训',
    '背锅',
    '接电话',
    '回邮件',
    '工作',
    '工作',
    '工作'
];

// 十二生肖
const zodiacs = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'];

// 农历月份
const lunarMonths = ['正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '冬月', '腊月'];

// 农历日期
const lunarDays = ['初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
                  '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
                  '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'];

// 获取随机元素
function getRandomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// 获取随机宜事（3-5个）
function getRandomAuspicious() {
    const count = Math.floor(Math.random() * 3) + 3;
    const result = [];
    const used = new Set();
    
    while (result.length < count) {
        const activity = getRandomElement(auspiciousActivities);
        if (!used.has(activity)) {
            used.add(activity);
            result.push(activity);
        }
    }
    
    return result;
}

// 获取随机忌事（3-5个）
function getRandomInauspicious() {
    const count = Math.floor(Math.random() * 3) + 3;
    const result = [];
    const used = new Set();
    
    while (result.length < count) {
        const activity = getRandomElement(inauspiciousActivities);
        if (!used.has(activity)) {
            used.add(activity);
            result.push(activity);
        }
    }
    
    return result;
}

// 获取当前显示日期
function getCurrentDate() {
    // 确保 currentDisplayDate 有效，如果无效则使用当前日期
    if (!currentDisplayDate || !(currentDisplayDate instanceof Date)) {
        currentDisplayDate = new Date();
    }
    
    const now = currentDisplayDate;
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    
    return {
        year,
        month,
        day,
        dateString: `${year}-${month}-${day}`,
        monthDayString: `${month}-${day}`
    };
}

// 模拟农历转换（简化版，实际项目中可使用专业库）
function getLunarDate(solarDate) {
    // 这里使用简化的农历计算，实际项目中建议使用专业的农历库
    const now = new Date(solarDate.dateString);
    const lunarMonth = Math.floor(Math.random() * 12);
    const lunarDay = Math.floor(Math.random() * 30);
    
    return `${lunarMonths[lunarMonth]}${lunarDays[lunarDay]}`;
}

// 获取生肖
function getZodiac(year) {
    return zodiacs[(year - 1900) % 12];
}

// 获取节日
function getFestival(dateObj) {
    // 确保 dateObj 有效
    if (!dateObj || !dateObj.dateString) {
        return '';
    }
    
    // 尝试匹配带年份的格式 (YYYY-MM-DD)
    if (festivals[dateObj.dateString]) {
        return festivals[dateObj.dateString];
    }
    
    // 如果没有找到带年份的节日，尝试匹配不带年份的格式 (MM-DD)
    return festivals[dateObj.monthDayString] || '';
}

// 摸鱼氛围描述
function getWeather() {
    const fishAtmospheres = ['摸鱼天堂', '划水友好', '带薪摸鱼', '摸鱼安全', '摸鱼危险', '适合摸鱼', '禁止摸鱼', '摸鱼大吉', '摸鱼小吉', '摸鱼不宜'];
    return getRandomElement(fishAtmospheres);
}

// 幸运颜色
const luckyColors = ['红色', '橙色', '黄色', '绿色', '青色', '蓝色', '紫色', '粉色', '黑色', '白色', '灰色'];

// 获取幸运颜色
function getLuckyColor() {
    return getRandomElement(luckyColors);
}

// 获取幸运数字
function getLuckyNumber() {
    return Math.floor(Math.random() * 9) + 1;
}

// 获取摸鱼指数
function getFishIndex() {
    const index = Math.floor(Math.random() * 100) + 1;
    return `${index}%`;
}

// 时辰运势
const hourlyLucks = ['大吉', '吉', '中吉', '小吉', '凶', '大凶'];

// 获取时辰运势
function getHourlyLuck() {
    return getRandomElement(hourlyLucks);
}

// 摸鱼名言
const quotes = [
    '摸鱼一时爽，一直摸鱼一直爽',
    '工作再累，摸鱼无罪',
    '摸鱼是为了更好地工作',
    '今天摸鱼，明天继续摸鱼',
    '摸鱼使我快乐',
    '带薪摸鱼，人生赢家',
    '摸鱼是一门艺术',
    '摸鱼有理，划水无罪',
    '今天的摸鱼是为了明天的不摸鱼',
    '摸鱼是对生活的尊重'
];

// 获取摸鱼名言
function getQuote() {
    return getRandomElement(quotes);
}

// 渲染日历
function renderCalendar() {
    // 获取当前月份的第一天
    const firstDay = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth(), 1);
    // 获取当前月份的最后一天
    const lastDay = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth() + 1, 0);
    // 获取当前月份的第一天是星期几（0是周日，6是周六）
    const firstDayWeekday = firstDay.getDay();
    // 获取当前月份的天数
    const daysInMonth = lastDay.getDate();
    // 获取上个月的最后一天
    const lastDayOfPrevMonth = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth(), 0);
    // 获取上个月的天数
    const daysInPrevMonth = lastDayOfPrevMonth.getDate();
    
    // 更新当前月份显示
    currentMonthElement.textContent = `${currentCalendarDate.getFullYear()}年${currentCalendarDate.getMonth() + 1}月`;
    
    // 清空之前的日期
    daysElement.innerHTML = '';
    
    // 渲染上个月的日期
    for (let i = firstDayWeekday - 1; i >= 0; i--) {
        const dayElement = document.createElement('div');
        dayElement.classList.add('day', 'other-month');
        dayElement.textContent = daysInPrevMonth - i;
        daysElement.appendChild(dayElement);
    }
    
    // 渲染当前月份的日期
    for (let i = 1; i <= daysInMonth; i++) {
        const dayElement = document.createElement('div');
        dayElement.classList.add('day');
        dayElement.textContent = i;
        
        // 检查是否是今天
        const today = new Date();
        if (i === today.getDate() && 
            currentCalendarDate.getMonth() === today.getMonth() && 
            currentCalendarDate.getFullYear() === today.getFullYear()) {
            dayElement.classList.add('today');
        }
        
        // 检查是否是当前显示的日期
        if (i === currentDisplayDate.getDate() && 
            currentCalendarDate.getMonth() === currentDisplayDate.getMonth() && 
            currentCalendarDate.getFullYear() === currentDisplayDate.getFullYear()) {
            dayElement.classList.add('selected');
        }
        
        // 添加点击事件
        dayElement.addEventListener('click', () => {
            selectDate(i);
        });
        
        daysElement.appendChild(dayElement);
    }
    
    // 计算需要显示的下个月的日期数量
    const totalDaysDisplayed = firstDayWeekday + daysInMonth;
    const daysToAddFromNextMonth = 42 - totalDaysDisplayed; // 42是6行7列
    
    // 渲染下个月的日期
    for (let i = 1; i <= daysToAddFromNextMonth; i++) {
        const dayElement = document.createElement('div');
        dayElement.classList.add('day', 'other-month');
        dayElement.textContent = i;
        daysElement.appendChild(dayElement);
    }
}

// 选择日期
function selectDate(day) {
    currentDisplayDate = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth(), day);
    updateCalendar();
    hideCalendar();
}

// 显示日历
function showCalendar() {
    currentCalendarDate = new Date(currentDisplayDate);
    renderCalendar();
    calendarPicker.classList.remove('hidden');
    overlay.classList.remove('hidden');
    isCalendarVisible = true;
}

// 隐藏日历
function hideCalendar() {
    calendarPicker.classList.add('hidden');
    overlay.classList.add('hidden');
    isCalendarVisible = false;
}

// 切换到上个月
function goToPrevMonth() {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
    renderCalendar();
}

// 切换到下个月
function goToNextMonth() {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
    renderCalendar();
}

// 更新黄历内容
function updateCalendar() {
    const currentDate = getCurrentDate();
    const solarDateElement = document.getElementById('solarDate');
    const lunarDateElement = document.getElementById('lunarDate');
    const festivalElement = document.getElementById('festival');
    const auspiciousContentElement = document.getElementById('auspiciousContent');
    const inauspiciousContentElement = document.getElementById('inauspiciousContent');
    const zodiacElement = document.getElementById('zodiac');
    const weatherElement = document.getElementById('weather');
    
    // 新添加的信息元素
    const fishIndexElement = document.getElementById('fishIndex');
    const luckyNumberElement = document.getElementById('luckyNumber');
    const luckyColorElement = document.getElementById('luckyColor');
    const hourlyLuckElement = document.getElementById('hourlyLuck');
    const quoteElement = document.getElementById('quote');
    
    // 更新阳历日期
    solarDateElement.textContent = `${currentDate.year}年${currentDate.month}月${currentDate.day}日`;
    
    // 更新农历日期
    const lunarDate = getLunarDate(currentDate);
    lunarDateElement.textContent = lunarDate;
    
    // 更新节日
    const festival = getFestival(currentDate.date);
    festivalElement.textContent = festival;
    
    // 更新宜事
    const auspicious = getRandomAuspicious();
    auspiciousContentElement.textContent = auspicious.join('、');
    
    // 更新忌事
    const inauspicious = getRandomInauspicious();
    inauspiciousContentElement.textContent = inauspicious.join('、');
    
    // 更新生肖
    const zodiac = getZodiac(currentDate.year);
    zodiacElement.textContent = `今日生肖：${zodiac}`;
    
    // 更新摸鱼氛围
    const fishAtmosphere = getWeather();
    weatherElement.textContent = `摸鱼氛围：${fishAtmosphere}`;
    
    // 更新摸鱼指数
    const fishIndex = getFishIndex();
    fishIndexElement.textContent = fishIndex;
    
    // 更新幸运数字
    const luckyNumber = getLuckyNumber();
    luckyNumberElement.textContent = luckyNumber;
    
    // 更新幸运颜色
    const luckyColor = getLuckyColor();
    luckyColorElement.textContent = luckyColor;
    
    // 更新时辰运势
    const hourlyLuck = getHourlyLuck();
    hourlyLuckElement.textContent = hourlyLuck;
    
    // 更新名言
    const quote = getQuote();
    quoteElement.textContent = quote;
}

// 页面加载完成后初始化
window.addEventListener('load', () => {
    updateCalendar();
    
    // 添加导航按钮事件监听
    const prevDayBtn = document.getElementById('prevDay');
    const nextDayBtn = document.getElementById('nextDay');
    
    // 上一天按钮点击事件
    prevDayBtn.addEventListener('click', () => {
        currentDisplayDate.setDate(currentDisplayDate.getDate() - 1);
        updateCalendar();
    });
    
    // 下一天按钮点击事件
    nextDayBtn.addEventListener('click', () => {
        currentDisplayDate.setDate(currentDisplayDate.getDate() + 1);
        updateCalendar();
    });
    
    // 本月按钮点击事件（显示日历）
    todayBtn.addEventListener('click', () => {
        showCalendar();
    });
    
    // 日历选择器相关事件监听
    prevMonthBtn.addEventListener('click', goToPrevMonth);
    nextMonthBtn.addEventListener('click', goToNextMonth);
    closeCalendarBtn.addEventListener('click', hideCalendar);
    
    // 点击遮罩层关闭日历
    overlay.addEventListener('click', hideCalendar);
});

// 每分钟更新一次
setInterval(updateCalendar, 60000);