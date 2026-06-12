// Taiwan Weather Web Application JavaScript Logic

// ==========================================
// 1. Taiwan Cities Database Setup
// ==========================================
const TAIWAN_CITIES = [
  // 北部 Region
  { id: 'taipei', name: '臺北市', englishName: 'Taipei', region: 'north', lat: 25.032969, lon: 121.565418, bgUrl: 'https://images.unsplash.com/photo-1508248467877-9cd687624706?auto=format&fit=crop&w=1600&q=80' },
  { id: 'new-taipei', name: '新北市', englishName: 'New Taipei', region: 'north', lat: 25.016982, lon: 121.462787, bgUrl: 'https://images.unsplash.com/photo-1543157145-f78c636d023d?auto=format&fit=crop&w=1600&q=80' },
  { id: 'keelung', name: '基隆市', englishName: 'Keelung', region: 'north', lat: 25.128254, lon: 121.741907, bgUrl: 'https://images.unsplash.com/photo-1622325372861-ff6f26487103?auto=format&fit=crop&w=1600&q=80' },
  { id: 'taoyuan', name: '桃園市', englishName: 'Taoyuan', region: 'north', lat: 24.993628, lon: 121.300980, bgUrl: 'https://images.unsplash.com/photo-1571932371900-51c068305c74?auto=format&fit=crop&w=1600&q=80' },
  { id: 'hsinchu-city', name: '新竹市', englishName: 'Hsinchu City', region: 'north', lat: 24.813828, lon: 120.967479, bgUrl: 'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1600&q=80' },
  { id: 'hsinchu-county', name: '新竹縣', englishName: 'Hsinchu County', region: 'north', lat: 24.838323, lon: 121.017724, bgUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80' },
  { id: 'miaoli', name: '苗栗縣', englishName: 'Miaoli', region: 'north', lat: 24.560158, lon: 120.820762, bgUrl: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80' },

  // 中部 Region
  { id: 'taichung', name: '臺中市', englishName: 'Taichung', region: 'central', lat: 24.147736, lon: 120.673648, bgUrl: 'https://images.unsplash.com/photo-1599831969476-eb34d852a420?auto=format&fit=crop&w=1600&q=80' },
  { id: 'changhua', name: '彰化縣', englishName: 'Changhua', region: 'central', lat: 24.051796, lon: 120.516135, bgUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1600&q=80' },
  { id: 'nantou', name: '南投縣', englishName: 'Nantou', region: 'central', lat: 23.918116, lon: 120.696129, bgUrl: 'https://images.unsplash.com/photo-1494548162494-384bba4ab999?auto=format&fit=crop&w=1600&q=80' },
  { id: 'yunlin', name: '雲林縣', englishName: 'Yunlin', region: 'central', lat: 23.697810, lon: 120.526279, bgUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80' },
  { id: 'chiayi-city', name: '嘉義市', englishName: 'Chiayi City', region: 'central', lat: 23.480075, lon: 120.449111, bgUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1600&q=80' },
  { id: 'chiayi-county', name: '嘉義縣', englishName: 'Chiayi County', region: 'central', lat: 23.451897, lon: 120.255461, bgUrl: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1600&q=80' },

  // 南部 Region
  { id: 'tainan', name: '臺南市', englishName: 'Tainan', region: 'south', lat: 22.999728, lon: 120.227028, bgUrl: 'https://images.unsplash.com/photo-1627580354010-090c29f60cb0?auto=format&fit=crop&w=1600&q=80' },
  { id: 'kaohsiung', name: '高雄市', englishName: 'Kaohsiung', region: 'south', lat: 22.627278, lon: 120.301435, bgUrl: 'https://images.unsplash.com/photo-1558231264-a6902264c8d5?auto=format&fit=crop&w=1600&q=80' },
  { id: 'pingtung', name: '屏東縣', englishName: 'Pingtung', region: 'south', lat: 22.682813, lon: 120.488352, bgUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80' },

  // 東部 Region
  { id: 'yilan', name: '宜蘭縣', englishName: 'Yilan', region: 'east', lat: 24.757048, lon: 121.753043, bgUrl: 'https://images.unsplash.com/photo-1623847522591-626a575a7c29?auto=format&fit=crop&w=1600&q=80' },
  { id: 'hualien', name: '花蓮縣', englishName: 'Hualien', region: 'east', lat: 23.987159, lon: 121.601571, bgUrl: 'https://images.unsplash.com/photo-1582260655610-d81ff1fecf64?auto=format&fit=crop&w=1600&q=80' },
  { id: 'taitung', name: '臺東縣', englishName: 'Taitung', region: 'east', lat: 22.797244, lon: 121.071374, bgUrl: 'https://images.unsplash.com/photo-1594916893699-bd72e61dfbe2?auto=format&fit=crop&w=1600&q=80' },

  // 離島 Region
  { id: 'penghu', name: '澎湖縣', englishName: 'Penghu', region: 'islands', lat: 23.571120, lon: 119.579315, bgUrl: 'https://images.unsplash.com/photo-1473116763269-25544724c6ce?auto=format&fit=crop&w=1600&q=80' },
  { id: 'kinmen', name: '金門縣', englishName: 'Kinmen', region: 'islands', lat: 24.448325, lon: 118.378732, bgUrl: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=80' },
  { id: 'matsu', name: '連江縣', englishName: 'Matsu', region: 'islands', lat: 26.151891, lon: 119.939223, bgUrl: 'https://images.unsplash.com/photo-1472214222541-d510753a4907?auto=format&fit=crop&w=1600&q=80' }
];

// OpenWeather Configuration
const API_KEY = '39596c73782eacaa1293839dfd69a243';
const DEFAULT_CITY_ID = 'taipei';

// Application State Variables
let currentCity = TAIWAN_CITIES.find(c => c.id === DEFAULT_CITY_ID);
let currentTheme = localStorage.getItem('weather-theme') || 'system';
let backgroundLayerIndex = 1;
let autocompleteIndex = -1;

// ==========================================
// 2. DOM Elements Selection
// ==========================================
const elements = {
  themeLight: document.getElementById('theme-light'),
  themeDark: document.getElementById('theme-dark'),
  themeSystem: document.getElementById('theme-system'),
  themeIndicator: document.querySelector('.theme-indicator'),
  
  bgLayer1: document.getElementById('bg-layer-1'),
  bgLayer2: document.getElementById('bg-layer-2'),
  
  loadingOverlay: document.getElementById('loading-overlay'),
  weatherVisualContainer: document.getElementById('weather-visual-container'),
  
  currentCityName: document.getElementById('current-city-name'),
  currentLocalTime: document.getElementById('current-local-time'),
  currentTemp: document.getElementById('current-temp'),
  weatherDescription: document.getElementById('weather-description'),
  tempMax: document.getElementById('temp-max'),
  tempMin: document.getElementById('temp-min'),
  
  citySearch: document.getElementById('city-search'),
  searchClearBtn: document.getElementById('search-clear-btn'),
  searchSuggestions: document.getElementById('search-suggestions'),
  regionTabs: document.getElementById('region-tabs'),
  cityChipsContainer: document.getElementById('city-chips-container'),
  
  detailFeelsLike: document.getElementById('detail-feels-like'),
  detailHumidity: document.getElementById('detail-humidity'),
  detailWind: document.getElementById('detail-wind'),
  detailPressure: document.getElementById('detail-pressure'),
  detailSunTimes: document.getElementById('detail-sun-times'),
  detailVisibility: document.getElementById('detail-visibility'),
  windPropeller: document.getElementById('wind-propeller'),
  
  forecastContainer: document.getElementById('forecast-container')
};

// ==========================================
// 3. Theme Management System
// ==========================================
function initTheme() {
  applyTheme(currentTheme);
  // Initial slide indicator position
  setTimeout(updateThemeIndicator, 100);

  // Event Listeners for theme switchers
  elements.themeLight.addEventListener('click', () => setTheme('light'));
  elements.themeDark.addEventListener('click', () => setTheme('dark'));
  elements.themeSystem.addEventListener('click', () => setTheme('system'));

  // Listen to system preference changes if 'system' theme is active
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (currentTheme === 'system') {
      applyTheme('system');
    }
  });

  // Watch for window resize to fix sliding indicator position
  window.addEventListener('resize', updateThemeIndicator);
}

function setTheme(theme) {
  currentTheme = theme;
  localStorage.setItem('weather-theme', theme);
  applyTheme(theme);
  updateThemeIndicator();
}

function applyTheme(theme) {
  let resolvedTheme = theme;
  if (theme === 'system') {
    resolvedTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', resolvedTheme);
}

function updateThemeIndicator() {
  const activeBtn = document.getElementById(`theme-${currentTheme}`);
  if (!activeBtn || !elements.themeIndicator) return;
  
  const width = activeBtn.offsetWidth;
  const left = activeBtn.offsetLeft;
  
  elements.themeIndicator.style.width = `${width}px`;
  elements.themeIndicator.style.transform = `translateX(${left}px)`;
  
  // Update button active state classes
  [elements.themeLight, elements.themeDark, elements.themeSystem].forEach(btn => {
    if (btn === activeBtn) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

// ==========================================
// 4. City Render & Selection UI
// ==========================================
function initCityUI() {
  // Render initial chips for 'north' region
  renderCityChips('north');
  
  // Set up region tab switching
  elements.regionTabs.addEventListener('click', (e) => {
    const tab = e.target.closest('.region-tab');
    if (!tab) return;
    
    // Switch active class
    elements.regionTabs.querySelectorAll('.region-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    // Render the chips
    const region = tab.dataset.region;
    renderCityChips(region);
  });

  // Init Search Functionality
  initSearch();
}

function renderCityChips(region) {
  elements.cityChipsContainer.innerHTML = '';
  const filtered = TAIWAN_CITIES.filter(c => c.region === region);
  
  filtered.forEach(city => {
    const chip = document.createElement('button');
    chip.className = `city-chip ${city.id === currentCity.id ? 'active' : ''}`;
    chip.dataset.cityId = city.id;
    chip.innerHTML = `${city.name} <span style="font-size:0.75rem; margin-left: 4px; opacity: 0.8;">${city.englishName}</span>`;
    
    chip.addEventListener('click', () => {
      selectCity(city.id);
    });
    
    elements.cityChipsContainer.appendChild(chip);
  });
}

function selectCity(cityId) {
  const city = TAIWAN_CITIES.find(c => c.id === cityId);
  if (!city) return;
  
  currentCity = city;
  
  // Update chip active classes
  document.querySelectorAll('.city-chip').forEach(chip => {
    if (chip.dataset.cityId === cityId) {
      chip.classList.add('active');
    } else {
      chip.classList.remove('active');
    }
  });

  // Switch tab active classes if city region changes
  const activeTab = elements.regionTabs.querySelector('.region-tab.active');
  if (activeTab.dataset.region !== city.region) {
    elements.regionTabs.querySelectorAll('.region-tab').forEach(t => {
      if (t.dataset.region === city.region) {
        t.classList.add('active');
      } else {
        t.classList.remove('active');
      }
    });
    renderCityChips(city.region);
  }

  // Load weather and transitions
  fetchWeatherData(city);
  transitionBackground(city.bgUrl);
}

// ==========================================
// 5. Dynamic Background Transitions
// ==========================================
function transitionBackground(imageUrl) {
  const currentLayer = document.getElementById(`bg-layer-${backgroundLayerIndex}`);
  backgroundLayerIndex = backgroundLayerIndex === 1 ? 2 : 1;
  const nextLayer = document.getElementById(`bg-layer-${backgroundLayerIndex}`);

  // Preload Image
  const img = new Image();
  img.src = imageUrl;
  img.onload = () => {
    nextLayer.style.backgroundImage = `url('${imageUrl}')`;
    nextLayer.classList.add('active');
    currentLayer.classList.remove('active');
  };
}

// ==========================================
// 6. Search Bar Autocomplete Logic
// ==========================================
function initSearch() {
  const input = elements.citySearch;
  const suggestions = elements.searchSuggestions;
  const clearBtn = elements.searchClearBtn;

  input.addEventListener('input', () => {
    const val = input.value.trim().toLowerCase();
    autocompleteIndex = -1;
    
    if (!val) {
      suggestions.style.display = 'none';
      clearBtn.style.display = 'none';
      return;
    }
    
    clearBtn.style.display = 'block';
    
    // Filter suggestions based on name or English name or pinyin/phonetic
    const matches = TAIWAN_CITIES.filter(c => 
      c.name.includes(val) || 
      c.englishName.toLowerCase().includes(val) ||
      c.id.replace('-', '').includes(val)
    );
    
    renderSuggestions(matches);
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    suggestions.style.display = 'none';
    clearBtn.style.display = 'none';
    input.focus();
  });

  // Keyboard navigation for suggestions
  input.addEventListener('keydown', (e) => {
    const items = suggestions.querySelectorAll('li');
    if (!items.length || suggestions.style.display === 'none') return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      autocompleteIndex = (autocompleteIndex + 1) % items.length;
      highlightSuggestion(items);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      autocompleteIndex = (autocompleteIndex - 1 + items.length) % items.length;
      highlightSuggestion(items);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (autocompleteIndex > -1 && items[autocompleteIndex]) {
        items[autocompleteIndex].click();
      } else if (items[0]) {
        items[0].click();
      }
    } else if (e.key === 'Escape') {
      suggestions.style.display = 'none';
      input.blur();
    }
  });

  // Click outside to close suggestion box
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-bar-container')) {
      suggestions.style.display = 'none';
    }
  });
}

function renderSuggestions(matches) {
  const container = elements.searchSuggestions;
  container.innerHTML = '';
  
  if (matches.length === 0) {
    const emptyLi = document.createElement('li');
    emptyLi.style.cursor = 'default';
    emptyLi.style.justifyContent = 'center';
    emptyLi.textContent = '無相符的縣市';
    container.appendChild(emptyLi);
    container.style.display = 'block';
    return;
  }
  
  matches.forEach((city) => {
    const li = document.createElement('li');
    li.dataset.cityId = city.id;
    
    // Format regional string
    const regionNames = { north: '北部', central: '中部', south: '南部', east: '東部', islands: '離島' };
    const regionStr = regionNames[city.region];
    
    li.innerHTML = `
      <span>${city.name} <span style="font-size:0.75rem; color: var(--text-muted); font-weight: normal; margin-left:6px;">${city.englishName}</span></span>
      <span class="suggest-desc">${regionStr}</span>
    `;
    
    li.addEventListener('click', () => {
      selectCity(city.id);
      elements.citySearch.value = '';
      container.style.display = 'none';
      elements.searchClearBtn.style.display = 'none';
    });
    
    container.appendChild(li);
  });
  
  container.style.display = 'block';
}

function highlightSuggestion(items) {
  items.forEach((item, index) => {
    if (index === autocompleteIndex) {
      item.classList.add('highlighted');
      // Scroll into view if needed
      item.scrollIntoView({ block: 'nearest' });
    } else {
      item.classList.remove('highlighted');
    }
  });
}

// ==========================================
// 7. API Communication & Data Processing
// ==========================================
async function fetchWeatherData(city) {
  elements.loadingOverlay.classList.add('active');
  
  const currentUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${city.lat}&lon=${city.lon}&appid=${API_KEY}&units=metric&lang=zh_tw`;
  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${city.lat}&lon=${city.lon}&appid=${API_KEY}&units=metric&lang=zh_tw`;
  
  try {
    const [currentRes, forecastRes] = await Promise.all([
      fetch(currentUrl),
      fetch(forecastUrl)
    ]);
    
    if (!currentRes.ok || !forecastRes.ok) {
      throw new Error('氣象伺服器讀取錯誤，請稍後再試！');
    }
    
    const currentData = await currentRes.json();
    const forecastData = await forecastRes.json();
    
    renderCurrentWeather(currentData, city);
    renderForecast(forecastData);
  } catch (error) {
    console.error('API Error:', error);
    alert(error.message || '無法取得氣象資料，請檢查網路連線！');
  } finally {
    // Artificial small delay for visual feedback of a premium loader
    setTimeout(() => {
      elements.loadingOverlay.classList.remove('active');
    }, 450);
  }
}

// Render current weather details
function renderCurrentWeather(data, city) {
  elements.currentCityName.textContent = city.name;
  elements.currentTemp.textContent = Math.round(data.main.temp);
  elements.weatherDescription.textContent = data.weather[0].description;
  
  elements.tempMax.innerHTML = `<i class="fa-solid fa-temperature-arrow-up"></i> ${Math.round(data.main.temp_max)}°`;
  elements.tempMin.innerHTML = `<i class="fa-solid fa-temperature-arrow-down"></i> ${Math.round(data.main.temp_min)}°`;
  
  // Detailed weather grids
  elements.detailFeelsLike.textContent = `${Math.round(data.main.feels_like)} °C`;
  elements.detailHumidity.textContent = `${data.main.humidity} %`;
  
  // Wind: speed + direction conversion
  const windSpeed = data.wind.speed.toFixed(1);
  const windDirDeg = data.wind.deg;
  const windDirText = getWindDirectionText(windDirDeg);
  elements.detailWind.textContent = `${windSpeed} m/s (${windDirText})`;
  
  // Propeller animation speed control
  const propeller = elements.windPropeller;
  propeller.className = 'fa-solid fa-wind'; // reset classes
  if (data.wind.speed > 0) {
    if (data.wind.speed < 2.5) {
      propeller.classList.add('spinning-slow');
    } else if (data.wind.speed < 6) {
      propeller.classList.add('spinning-medium');
    } else {
      propeller.classList.add('spinning-fast');
    }
  }

  elements.detailPressure.textContent = `${data.main.pressure} hPa`;
  
  // Sunrise & Sunset (Convert UNIX timestamp to Local HH:MM)
  const sunriseStr = formatUnixTime(data.sys.sunrise);
  const sunsetStr = formatUnixTime(data.sys.sunset);
  elements.detailSunTimes.textContent = `${sunriseStr} / ${sunsetStr}`;
  
  // Visibility
  const visKm = (data.visibility / 1000).toFixed(1);
  elements.detailVisibility.textContent = `${visKm} km`;
  
  // Dynamic CSS Weather Illustrations
  setWeatherIllustration(data.weather[0].icon);
}

// Convert wind angle (degrees) to Chinese direction strings
function getWindDirectionText(deg) {
  if (deg === undefined) return '無風';
  const directions = ['北風', '東北風', '東風', '東南風', '南風', '西南風', '西風', '西北風'];
  const index = Math.round(((deg % 360) / 45)) % 8;
  return directions[index];
}

// Parse UNIX timestamp to local short string HH:MM
function formatUnixTime(unixTime) {
  const date = new Date(unixTime * 1000);
  return date.toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', hour12: false });
}

// Render dynamic animated CSS graphics matching OpenWeather icon codes
function setWeatherIllustration(iconCode) {
  const container = elements.weatherVisualContainer;
  container.innerHTML = '';
  
  let effectClass = 'clear-day-effect';
  let innerHtml = '';
  
  // Map OpenWeather icon code prefixes (01, 02, etc.) to animations
  const iconPrefix = iconCode.substring(0, 2);
  const isNight = iconCode.endsWith('n');
  
  switch (iconPrefix) {
    case '01': // Clear
      if (isNight) {
        effectClass = 'clear-night-effect';
        innerHtml = '<div class="moon-body"></div>';
      } else {
        effectClass = 'clear-day-effect';
        innerHtml = '<div class="sun-glow"></div><div class="sun-body"></div>';
      }
      break;
      
    case '02': // Partly Cloudy
    case '03': // Scattered Clouds
      if (isNight) {
        effectClass = 'cloudy-effect';
        innerHtml = '<div class="moon-body" style="transform: scale(0.65) rotate(-20deg); position: absolute; top: 35px; left: 35px; z-index: -1;"></div><div class="cloud-body main"></div><div class="cloud-body back"></div>';
      } else {
        effectClass = 'cloudy-day-effect';
        innerHtml = '<div class="sun-back"></div><div class="cloud-body main"></div><div class="cloud-body back"></div>';
      }
      break;
      
    case '04': // Broken/Overcast Clouds
      effectClass = 'cloudy-effect';
      innerHtml = '<div class="cloud-body main"></div><div class="cloud-body back"></div>';
      break;
      
    case '09': // Shower Rain
    case '10': // Rain
      effectClass = 'rain-effect';
      innerHtml = `
        <div class="cloud-body main"></div>
        <div class="rain-drops">
          <div class="drop drop-1"></div>
          <div class="drop drop-2"></div>
          <div class="drop drop-3"></div>
          <div class="drop drop-4"></div>
        </div>`;
      break;
      
    case '11': // Thunderstorm
      effectClass = 'thunderstorm-effect';
      innerHtml = `
        <div class="cloud-body main"></div>
        <div class="lightning"><i class="fa-solid fa-bolt"></i></div>
        <div class="rain-drops">
          <div class="drop drop-1"></div>
          <div class="drop drop-2"></div>
          <div class="drop drop-3"></div>
        </div>`;
      break;
      
    case '13': // Snow
      effectClass = 'snow-effect';
      innerHtml = `
        <div class="cloud-body main"></div>
        <div class="snow-flakes">
          <div class="flake flake-1"></div>
          <div class="flake flake-2"></div>
          <div class="flake flake-3"></div>
          <div class="flake flake-4"></div>
        </div>`;
      break;
      
    case '50': // Mist/Haze
      effectClass = 'mist-effect';
      innerHtml = `
        <div class="mist-line mist-1"></div>
        <div class="mist-line mist-2"></div>
        <div class="mist-line mist-3"></div>`;
      break;
      
    default:
      effectClass = 'clear-day-effect';
      innerHtml = '<div class="sun-glow"></div><div class="sun-body"></div>';
  }
  
  const wrapper = document.createElement('div');
  wrapper.className = `weather-effect-wrapper ${effectClass}`;
  wrapper.innerHTML = innerHtml;
  container.appendChild(wrapper);
}

// Map OpenWeather weather icon IDs to high-quality FontAwesome weather icons
function getFontAwesomeIconClass(iconCode) {
  const mapping = {
    '01d': 'fa-sun text-yellow-500',
    '01n': 'fa-moon text-indigo-200',
    '02d': 'fa-cloud-sun text-orange-300',
    '02n': 'fa-cloud-moon text-blue-200',
    '03d': 'fa-cloud text-gray-200',
    '03n': 'fa-cloud text-gray-400',
    '04d': 'fa-cloud text-gray-400',
    '04n': 'fa-cloud text-gray-600',
    '09d': 'fa-cloud-showers-heavy text-sky-400',
    '09n': 'fa-cloud-showers-heavy text-sky-600',
    '10d': 'fa-cloud-sun-rain text-sky-400',
    '10n': 'fa-cloud-moon-rain text-sky-500',
    '11d': 'fa-bolt-lightning text-yellow-400',
    '11n': 'fa-bolt-lightning text-yellow-500',
    '13d': 'fa-snowflake text-sky-100',
    '13n': 'fa-snowflake text-sky-200',
    '50d': 'fa-smog text-gray-300',
    '50n': 'fa-smog text-gray-400'
  };
  
  return mapping[iconCode] || 'fa-cloud-sun';
}

// Aggregating 5-Day forecast data (3-hourly slots grouped by day)
function renderForecast(forecastData) {
  elements.forecastContainer.innerHTML = '';
  
  // Group slots by local date string
  const groupedData = {};
  
  forecastData.list.forEach(slot => {
    const localDate = new Date(slot.dt * 1000);
    const dateKey = localDate.toLocaleDateString('zh-TW', { month: '2-digit', day: '2-digit' });
    
    if (!groupedData[dateKey]) {
      groupedData[dateKey] = [];
    }
    groupedData[dateKey].push(slot);
  });

  // Extract maximum 5 forecast days (skipping current day if it's already mostly passed, or including it depending on availability)
  const dateKeys = Object.keys(groupedData).slice(0, 5); // get 5 days of forecast
  
  // Determine absolute min and max of the forecast to calculate proportional bars
  let absoluteMin = 100;
  let absoluteMax = -100;
  
  const dailySummary = dateKeys.map(dateKey => {
    const slots = groupedData[dateKey];
    let maxTemp = -100;
    let minTemp = 100;
    
    // Find min and max temperature
    slots.forEach(slot => {
      if (slot.main.temp_max > maxTemp) maxTemp = slot.main.temp_max;
      if (slot.main.temp_min < minTemp) minTemp = slot.main.temp_min;
    });

    if (maxTemp > absoluteMax) absoluteMax = maxTemp;
    if (minTemp < absoluteMin) absoluteMin = minTemp;

    // Pick midday weather state (around 12:00 or 15:00)
    let selectedSlot = slots[0];
    slots.forEach(slot => {
      const hours = new Date(slot.dt * 1000).getHours();
      if (hours >= 11 && hours <= 16) {
        selectedSlot = slot;
      }
    });

    const dayName = getDayOfWeekChinese(new Date(slots[0].dt * 1000));

    return {
      date: dateKey,
      dayName: dayName,
      min: Math.round(minTemp),
      max: Math.round(maxTemp),
      description: selectedSlot.weather[0].description,
      icon: selectedSlot.weather[0].icon
    };
  });

  // Generate cards
  dailySummary.forEach(day => {
    const card = document.createElement('div');
    card.className = 'forecast-card';
    
    const iconClass = getFontAwesomeIconClass(day.icon);
    
    // Proportional bar calculation
    const totalRange = absoluteMax - absoluteMin;
    const leftPercent = totalRange > 0 ? ((day.min - absoluteMin) / totalRange) * 100 : 0;
    const widthPercent = totalRange > 0 ? ((day.max - day.min) / totalRange) * 100 : 100;

    card.innerHTML = `
      <div style="display:flex; flex-direction:column; align-items:center;">
        <span class="fc-day">${day.dayName}</span>
        <span class="fc-date">${day.date}</span>
      </div>
      <div class="fc-icon-wrapper">
        <i class="fa-solid ${iconClass}"></i>
      </div>
      <span class="fc-desc">${day.description}</span>
      <div class="fc-temp-range">
        <span class="fc-temp-text">${day.max}° <span>/ ${day.min}°</span></span>
        <div class="fc-temp-bar-container">
          <div class="fc-temp-bar-fill" style="left: ${leftPercent}%; width: ${Math.max(widthPercent, 8)}%;"></div>
        </div>
      </div>
    `;
    
    elements.forecastContainer.appendChild(card);
  });
}

// Helper to translate weekday numbers to Traditional Chinese terms
function getDayOfWeekChinese(date) {
  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  
  // If date is today, we can label it as "今天"
  const today = new Date();
  if (date.toDateString() === today.toDateString()) {
    return '今天';
  }
  
  return weekdays[date.getDay()];
}

// ==========================================
// 8. Time Updater Clock
// ==========================================
function updateClock() {
  const formatter = new Intl.DateTimeFormat('zh-TW', {
    month: 'long',
    day: 'numeric',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
  
  if (elements.currentLocalTime) {
    elements.currentLocalTime.textContent = formatter.format(new Date());
  }
}

// ==========================================
// 9. Initializer Entry Point
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme initialization
  initTheme();
  
  // 2. City Chips and Tabs UI rendering
  initCityUI();
  
  // 3. Keep time clock tick
  updateClock();
  setInterval(updateClock, 30000);
  
  // 4. Initial fetch for default city (Taipei)
  elements.bgLayer1.style.backgroundImage = `url('${currentCity.bgUrl}')`;
  elements.bgLayer1.classList.add('active');
  fetchWeatherData(currentCity);
});
