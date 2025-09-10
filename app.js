// Application Data and Translations
const APP_DATA = {
  "crops": [
    {
      "name": "Rice",
      "hindiName": "चावल",
      "category": "Cereal",
      "suitabilityScore": 88,
      "confidenceLevel": 92,
      "soilRequirements": {
        "pH": "6.0-7.0",
        "organicMatter": "High (>3%)",
        "texture": "Clay loam",
        "drainage": "Poor to moderate"
      },
      "climateRequirements": {
        "temperature": "25-35°C",
        "rainfall": "1000-1500mm",
        "humidity": "60-80%",
        "growingDays": "120-150"
      },
      "expectedYield": {
        "average": 3.5,
        "range": "2.8-4.2",
        "unit": "tonnes/hectare"
      },
      "profitAnalysis": {
        "inputCosts": 35000,
        "expectedRevenue": 84000,
        "profitMargin": 58.3,
        "roi": 140,
        "breakEvenYield": 2.1
      },
      "sustainabilityScore": 75,
      "plantingWindow": "June-July",
      "harvestWindow": "October-November",
      "waterRequirement": "Very High",
      "fertilizerNeeds": "High NPK",
      "pestRisk": "Medium",
      "marketDemand": "High",
      "priceVolatility": "Low"
    },
    {
      "name": "Wheat",
      "hindiName": "गेहूं",
      "category": "Cereal",
      "suitabilityScore": 82,
      "confidenceLevel": 89,
      "soilRequirements": {
        "pH": "6.5-7.5",
        "organicMatter": "Medium (2-3%)",
        "texture": "Sandy loam",
        "drainage": "Well-drained"
      },
      "climateRequirements": {
        "temperature": "15-25°C",
        "rainfall": "400-600mm",
        "humidity": "50-70%",
        "growingDays": "120-140"
      },
      "expectedYield": {
        "average": 3.2,
        "range": "2.5-3.8",
        "unit": "tonnes/hectare"
      },
      "profitAnalysis": {
        "inputCosts": 28000,
        "expectedRevenue": 76800,
        "profitMargin": 63.5,
        "roi": 174,
        "breakEvenYield": 1.4
      },
      "sustainabilityScore": 82,
      "plantingWindow": "November-December",
      "harvestWindow": "March-April",
      "waterRequirement": "Medium",
      "fertilizerNeeds": "Medium NPK",
      "pestRisk": "Low",
      "marketDemand": "Very High",
      "priceVolatility": "Medium"
    },
    {
      "name": "Cotton",
      "hindiName": "कपास",
      "category": "Cash Crop",
      "suitabilityScore": 76,
      "confidenceLevel": 85,
      "soilRequirements": {
        "pH": "6.0-8.0",
        "organicMatter": "Medium (2-3%)",
        "texture": "Black cotton soil",
        "drainage": "Moderate"
      },
      "climateRequirements": {
        "temperature": "25-35°C",
        "rainfall": "500-1000mm",
        "humidity": "60-70%",
        "growingDays": "180-200"
      },
      "expectedYield": {
        "average": 2.1,
        "range": "1.5-2.8",
        "unit": "tonnes/hectare"
      },
      "profitAnalysis": {
        "inputCosts": 45000,
        "expectedRevenue": 126000,
        "profitMargin": 64.3,
        "roi": 180,
        "breakEvenYield": 0.75
      },
      "sustainabilityScore": 68,
      "plantingWindow": "April-May",
      "harvestWindow": "October-December",
      "waterRequirement": "High",
      "fertilizerNeeds": "High NPK + Micronutrients",
      "pestRisk": "High",
      "marketDemand": "High",
      "priceVolatility": "High"
    },
    {
      "name": "Sugarcane",
      "hindiName": "गन्ना",
      "category": "Cash Crop",
      "suitabilityScore": 84,
      "confidenceLevel": 91,
      "soilRequirements": {
        "pH": "6.5-7.5",
        "organicMatter": "High (>3%)",
        "texture": "Rich loamy soil",
        "drainage": "Well-drained"
      },
      "climateRequirements": {
        "temperature": "26-32°C",
        "rainfall": "1000-1500mm",
        "humidity": "70-80%",
        "growingDays": "300-365"
      },
      "expectedYield": {
        "average": 72,
        "range": "60-85",
        "unit": "tonnes/hectare"
      },
      "profitAnalysis": {
        "inputCosts": 85000,
        "expectedRevenue": 216000,
        "profitMargin": 60.6,
        "roi": 154,
        "breakEvenYield": 28.3
      },
      "sustainabilityScore": 71,
      "plantingWindow": "February-April",
      "harvestWindow": "December-March",
      "waterRequirement": "Very High",
      "fertilizerNeeds": "Very High NPK",
      "pestRisk": "Medium",
      "marketDemand": "High",
      "priceVolatility": "Low"
    },
    {
      "name": "Soybean",
      "hindiName": "सोयाबीन",
      "category": "Oilseed",
      "suitabilityScore": 79,
      "confidenceLevel": 87,
      "soilRequirements": {
        "pH": "6.0-7.0",
        "organicMatter": "Medium (2-3%)",
        "texture": "Well-drained loam",
        "drainage": "Good"
      },
      "climateRequirements": {
        "temperature": "25-30°C",
        "rainfall": "500-800mm",
        "humidity": "60-75%",
        "growingDays": "90-120"
      },
      "expectedYield": {
        "average": 1.8,
        "range": "1.2-2.4",
        "unit": "tonnes/hectare"
      },
      "profitAnalysis": {
        "inputCosts": 32000,
        "expectedRevenue": 72000,
        "profitMargin": 55.6,
        "roi": 125,
        "breakEvenYield": 0.8
      },
      "sustainabilityScore": 89,
      "plantingWindow": "June-July",
      "harvestWindow": "September-October",
      "waterRequirement": "Medium",
      "fertilizerNeeds": "Low NPK (Nitrogen fixing)",
      "pestRisk": "Medium",
      "marketDemand": "High",
      "priceVolatility": "Medium"
    }
  ],
  "soilData": {
    "current": {
      "pH": 6.8,
      "organicCarbon": 2.4,
      "nitrogen": 180,
      "phosphorus": 25,
      "potassium": 210,
      "moisture": 22,
      "temperature": 28,
      "salinity": 0.8,
      "texture": "Sandy loam"
    },
    "historical": [
      {"month": "Jan", "pH": 6.9, "moisture": 18, "temp": 24},
      {"month": "Feb", "pH": 6.8, "moisture": 16, "temp": 26},
      {"month": "Mar", "pH": 6.7, "moisture": 14, "temp": 30},
      {"month": "Apr", "pH": 6.8, "moisture": 12, "temp": 34},
      {"month": "May", "pH": 6.9, "moisture": 10, "temp": 36},
      {"month": "Jun", "pH": 6.8, "moisture": 28, "temp": 32}
    ]
  },
  "weatherData": {
    "current": {
      "temperature": 31,
      "humidity": 68,
      "windSpeed": 12,
      "pressure": 1013,
      "uvIndex": 7,
      "rainfall": 0,
      "soilTemp": 28
    },
    "forecast": [
      {"day": "Today", "temp": 31, "humidity": 68, "rainfall": 0, "condition": "Sunny", "icon": "☀️"},
      {"day": "Tomorrow", "temp": 29, "humidity": 72, "rainfall": 2, "condition": "Partly Cloudy", "icon": "⛅"},
      {"day": "Day 3", "temp": 27, "humidity": 78, "rainfall": 8, "condition": "Light Rain", "icon": "🌦️"},
      {"day": "Day 4", "temp": 28, "humidity": 75, "rainfall": 5, "condition": "Cloudy", "icon": "☁️"},
      {"day": "Day 5", "temp": 30, "humidity": 70, "rainfall": 0, "condition": "Sunny", "icon": "☀️"},
      {"day": "Day 6", "temp": 32, "humidity": 65, "rainfall": 0, "condition": "Clear", "icon": "🌤️"},
      {"day": "Day 7", "temp": 33, "humidity": 63, "rainfall": 0, "condition": "Hot", "icon": "🌡️"}
    ]
  },
  "marketData": {
    "prices": [
      {"crop": "Rice", "currentPrice": 2400, "change": "+5.2%", "demand": "High"},
      {"crop": "Wheat", "currentPrice": 2100, "change": "+2.8%", "demand": "Very High"},
      {"crop": "Cotton", "currentPrice": 6000, "change": "-1.5%", "demand": "Medium"},
      {"crop": "Sugarcane", "currentPrice": 300, "change": "+3.1%", "demand": "High"},
      {"crop": "Soybean", "currentPrice": 4200, "change": "+7.3%", "demand": "High"}
    ],
    "trends": [
      {"month": "Jan", "rice": 2200, "wheat": 2000, "cotton": 5800},
      {"month": "Feb", "rice": 2250, "wheat": 2050, "cotton": 5900},
      {"month": "Mar", "rice": 2300, "wheat": 2080, "cotton": 6100},
      {"month": "Apr", "rice": 2350, "wheat": 2100, "cotton": 6000},
      {"month": "May", "rice": 2380, "wheat": 2080, "cotton": 5950},
      {"month": "Jun", "rice": 2400, "wheat": 2100, "cotton": 6000}
    ]
  },
  "iotSensors": [
    {
      "id": "sensor_001",
      "type": "Soil Moisture",
      "location": "Field A",
      "value": 22,
      "unit": "%",
      "status": "Active",
      "battery": 78,
      "lastUpdate": "2 mins ago"
    },
    {
      "id": "sensor_002",
      "type": "pH Meter",
      "location": "Field A",
      "value": 6.8,
      "unit": "pH",
      "status": "Active",
      "battery": 82,
      "lastUpdate": "1 min ago"
    },
    {
      "id": "sensor_003",
      "type": "Weather Station",
      "location": "Farm Center",
      "value": 31,
      "unit": "°C",
      "status": "Active",
      "battery": 91,
      "lastUpdate": "30 secs ago"
    }
  ],
  "translations": {
    "hindi": {
      "dashboard": "डैशबोर्ड",
      "soilAnalysis": "मिट्टी विश्लेषण",
      "weather": "मौसम",
      "crops": "फसल",
      "market": "बाजार",
      "refresh": "रिफ्रेश करें",
      "temperature": "तापमान",
      "soilMoisture": "मिट्टी की नमी",
      "soilpH": "मिट्टी का pH",
      "marketTrend": "बाजार ट्रेंड",
      "current": "वर्तमान",
      "optimal": "अच्छी",
      "neutral": "न्यूट्रल",
      "rising": "बढ़ रहा",
      "aiRecommendations": "AI सिफारिशें",
      "topCrop": "शीर्ष सिफारिश: चावल",
      "cropReason": "वर्तमान मिट्टी और मौसम की स्थिति के आधार पर 85% उपयुक्तता",
      "alert": "मौसम अलर्ट",
      "rainAlert": "2 दिनों में हल्की बारिश की उम्मीद - बुआई के लिए आदर्श",
      "getFullAnalysis": "पूर्ण विश्लेषण प्राप्त करें",
      "radius": "त्रिज्या:",
      "nutrients": "पोषक तत्व (किलो/हेक्टेयर)",
      "soilTrends": "ऐतिहासिक रुझान",
      "weatherCenter": "मौसम केंद्र",
      "lastUpdated": "2 मिनट पहले अपडेट किया गया",
      "humidity": "आर्द्रता:",
      "windSpeed": "हवा:",
      "uvIndex": "UV इंडेक्स:",
      "sunny": "धूप",
      "sevenDayForecast": "7-दिन का पूर्वानुमान",
      "agriculturalAlerts": "कृषि अलर्ट",
      "rainExpected": "बारिश की उम्मीद",
      "rainMessage": "2 दिनों में हल्की बारिश - फसल बुआई के लिए अच्छा",
      "optimalTemp": "आदर्श तापमान",
      "tempMessage": "चावल की खेती के लिए वर्तमान परिस्थितियां आदर्श",
      "cropAdvisor": "फसल सलाहकार",
      "analyzeNow": "अभी विश्लेषण करें",
      "analyzingData": "आपके डेटा का विश्लेषण कर रहे हैं...",
      "analyzingSoil": "मिट्टी की संरचना का विश्लेषण",
      "fetchingWeather": "मौसम डेटा प्राप्त कर रहे हैं",
      "analyzingMarket": "बाजार के रुझान का विश्लेषण",
      "generatingRecommendations": "सिफारिशें तैयार कर रहे हैं",
      "marketIntelligence": "बाजार बुद्धि",
      "currentPrices": "वर्तमान कीमतें (₹/क्विंटल)",
      "pricetrends": "कीमत के रुझान",
      "iotDevices": "IoT डिवाइस",
      "smsService": "SMS सेवा",
      "smsDescription": "ऑफ़लाइन पहुंच के लिए SMS के माध्यम से फसल की सिफारिशें भेजें",
      "mobileNumber": "मोबाइल नंबर:",
      "selectCrop": "फसल चुनें:",
      "sendSms": "SMS भेजें",
      "cancel": "रद्द करें",
      "enableLocation": "स्थान सक्षम करें",
      "locationDescription": "सटीक मिट्टी और मौसम डेटा प्रदान करने के लिए हमें आपके स्थान की आवश्यकता है।",
      "allowLocation": "स्थान की अनुमति दें",
      "enterManually": "मैन्युअल रूप से दर्ज करें"
    },
    "english": {
      "dashboard": "Dashboard",
      "soilAnalysis": "Soil Analysis",
      "weather": "Weather",
      "crops": "Crops",
      "market": "Market",
      "refresh": "Refresh",
      "temperature": "Temperature",
      "soilMoisture": "Soil Moisture",
      "soilpH": "Soil pH",
      "marketTrend": "Market Trend",
      "current": "Current",
      "optimal": "Good",
      "neutral": "Neutral",
      "rising": "Rising",
      "aiRecommendations": "AI Recommendations",
      "topCrop": "Top Recommendation: Rice",
      "cropReason": "85% suitability based on current soil and weather conditions",
      "alert": "Weather Alert",
      "rainAlert": "Light rain expected in 2 days - ideal for planting",
      "getFullAnalysis": "Get Full Analysis",
      "radius": "Radius:",
      "nutrients": "Nutrients (kg/ha)",
      "soilTrends": "Historical Trends",
      "weatherCenter": "Weather Center",
      "lastUpdated": "Updated 2 mins ago",
      "humidity": "Humidity:",
      "windSpeed": "Wind:",
      "uvIndex": "UV Index:",
      "sunny": "Sunny",
      "sevenDayForecast": "7-Day Forecast",
      "agriculturalAlerts": "Agricultural Alerts",
      "rainExpected": "Rain Expected",
      "rainMessage": "Light rain in 2 days - good for crop planting",
      "optimalTemp": "Optimal Temperature",
      "tempMessage": "Current conditions ideal for rice cultivation",
      "cropAdvisor": "Crop Advisor",
      "analyzeNow": "Analyze Now",
      "analyzingData": "Analyzing Your Data...",
      "analyzingSoil": "Analyzing soil composition",
      "fetchingWeather": "Fetching weather data",
      "analyzingMarket": "Analyzing market trends",
      "generatingRecommendations": "Generating recommendations",
      "marketIntelligence": "Market Intelligence",
      "currentPrices": "Current Prices (₹/quintal)",
      "pricetrends": "Price Trends",
      "iotDevices": "IoT Devices",
      "smsService": "SMS Service",
      "smsDescription": "Send crop recommendations via SMS for offline access",
      "mobileNumber": "Mobile Number:",
      "selectCrop": "Select Crop:",
      "sendSms": "Send SMS",
      "cancel": "Cancel",
      "enableLocation": "Enable Location",
      "locationDescription": "We need your location to provide accurate soil and weather data.",
      "allowLocation": "Allow Location",
      "enterManually": "Enter Manually"
    }
  }
};

// Application State
class AgriAIApp {
  constructor() {
    this.currentLanguage = 'english';
    this.currentModule = 'dashboard';
    this.location = null;
    this.analysisRadius = 500;
    this.isOnline = navigator.onLine;
    this.charts = {};
    this.serviceWorkerRegistered = false;
    
    this.init();
  }

  async init() {
    this.initializeElements();
    this.bindEvents();
    this.registerServiceWorker();
    this.setupConnectivityHandlers();
    this.updateLanguage();
    this.populateData();
    this.showModule('dashboard');
    
    // Initialize charts after a short delay to ensure DOM is ready
    setTimeout(() => {
      this.initializeCharts();
    }, 100);
    
    // Request location permission after app is loaded
    setTimeout(() => {
      this.requestLocationPermission();
    }, 1000);
  }

  initializeElements() {
    // Navigation
    this.navItems = document.querySelectorAll('.nav-item');
    this.modules = document.querySelectorAll('.module');
    
    // Language toggle
    this.languageToggle = document.getElementById('languageToggle');
    this.languageText = document.getElementById('languageText');
    
    // Location and connectivity
    this.locationDisplay = document.getElementById('locationDisplay');
    this.statusIndicator = document.getElementById('statusIndicator');
    this.statusText = document.getElementById('statusText');
    
    // Buttons
    this.analyzeButton = document.getElementById('analyzeButton');
    this.getRecommendationsBtn = document.getElementById('getRecommendationsBtn');
    this.refreshDataBtn = document.getElementById('refreshDataBtn');
    
    // Modals
    this.locationModal = document.getElementById('locationModal');
    this.smsModal = document.getElementById('smsModal');
    
    // IoT and SMS
    this.iotPanel = document.getElementById('iotPanel');
    this.iotFab = document.getElementById('iotFab');
    this.smsFab = document.getElementById('smsFab');
    
    // Analysis progress
    this.analysisProgress = document.getElementById('analysisProgress');
    this.cropRecommendations = document.getElementById('cropRecommendations');
  }

  bindEvents() {
    // Navigation
    this.navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        const module = e.currentTarget.dataset.module;
        this.showModule(module);
      });
    });

    // Language toggle
    if (this.languageToggle) {
      this.languageToggle.addEventListener('click', () => this.toggleLanguage());
    }

    // Action buttons
    if (this.analyzeButton) {
      this.analyzeButton.addEventListener('click', () => this.startCropAnalysis());
    }
    if (this.getRecommendationsBtn) {
      this.getRecommendationsBtn.addEventListener('click', () => this.showModule('crops'));
    }
    if (this.refreshDataBtn) {
      this.refreshDataBtn.addEventListener('click', () => this.refreshData());
    }

    // IoT Panel
    if (this.iotFab) {
      this.iotFab.addEventListener('click', () => this.toggleIoTPanel());
    }
    const closeSensorsBtn = document.getElementById('closeSensors');
    if (closeSensorsBtn) {
      closeSensorsBtn.addEventListener('click', () => this.toggleIoTPanel());
    }

    // SMS Service
    if (this.smsFab) {
      this.smsFab.addEventListener('click', () => this.showSmsModal());
    }
    const closeSmsBtn = document.getElementById('closeSmsModal');
    if (closeSmsBtn) {
      closeSmsBtn.addEventListener('click', () => this.hideSmsModal());
    }
    const sendSmsBtn = document.getElementById('sendSmsBtn');
    if (sendSmsBtn) {
      sendSmsBtn.addEventListener('click', () => this.sendSMS());
    }
    const cancelSmsBtn = document.getElementById('cancelSmsBtn');
    if (cancelSmsBtn) {
      cancelSmsBtn.addEventListener('click', () => this.hideSmsModal());
    }

    // Location Modal - Fixed event binding
    const allowLocationBtn = document.getElementById('allowLocationBtn');
    const manualLocationBtn = document.getElementById('manualLocationBtn');
    
    if (allowLocationBtn) {
      allowLocationBtn.addEventListener('click', (e) => {
        e.preventDefault();
        console.log('Allow location clicked');
        this.requestLocation();
      });
    }
    
    if (manualLocationBtn) {
      manualLocationBtn.addEventListener('click', (e) => {
        e.preventDefault();
        console.log('Manual location clicked');
        this.manualLocationEntry();
      });
    }

    // Modal background click to close
    if (this.locationModal) {
      this.locationModal.addEventListener('click', (e) => {
        if (e.target === this.locationModal) {
          this.hideLocationModal();
        }
      });
    }

    if (this.smsModal) {
      this.smsModal.addEventListener('click', (e) => {
        if (e.target === this.smsModal) {
          this.hideSmsModal();
        }
      });
    }

    // Radius change
    const soilRadius = document.getElementById('soilRadius');
    if (soilRadius) {
      soilRadius.addEventListener('change', (e) => {
        this.analysisRadius = parseInt(e.target.value);
        this.updateSoilData();
      });
    }

    // Escape key to close modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.hideLocationModal();
        this.hideSmsModal();
      }
    });
  }

  async registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      try {
        // Skip service worker registration for this demo
        console.log('Service Worker registration skipped for demo');
        this.serviceWorkerRegistered = false;
      } catch (error) {
        console.log('Service Worker registration failed:', error);
      }
    }
  }

  setupConnectivityHandlers() {
    window.addEventListener('online', () => {
      this.isOnline = true;
      this.updateConnectivityStatus();
      this.syncOfflineData();
    });

    window.addEventListener('offline', () => {
      this.isOnline = false;
      this.updateConnectivityStatus();
    });

    this.updateConnectivityStatus();
  }

  updateConnectivityStatus() {
    if (this.statusIndicator) {
      this.statusIndicator.className = this.isOnline ? 'status-indicator online' : 'status-indicator';
    }
    if (this.statusText) {
      this.statusText.textContent = this.isOnline ? 'Online' : 'Offline';
    }
  }

  toggleLanguage() {
    this.currentLanguage = this.currentLanguage === 'english' ? 'hindi' : 'english';
    this.updateLanguage();
  }

  updateLanguage() {
    const t = APP_DATA.translations[this.currentLanguage];
    
    // Update language toggle button
    if (this.languageText) {
      this.languageText.textContent = this.currentLanguage === 'english' ? 'हिं' : 'Eng';
    }
    
    // Update all translatable elements
    document.querySelectorAll('[data-translate]').forEach(element => {
      const key = element.getAttribute('data-translate');
      if (t[key]) {
        element.textContent = t[key];
      }
    });

    // Update charts if they exist
    this.updateChartLanguages();
  }

  showModule(moduleId) {
    // Update navigation
    this.navItems.forEach(item => {
      item.classList.toggle('active', item.dataset.module === moduleId);
    });

    // Update modules
    this.modules.forEach(module => {
      module.classList.toggle('active', module.id === `${moduleId}-module`);
    });

    this.currentModule = moduleId;

    // Load module-specific data
    switch(moduleId) {
      case 'soil':
        this.updateSoilData();
        break;
      case 'weather':
        this.updateWeatherData();
        break;
      case 'market':
        this.updateMarketData();
        break;
    }
  }

  async requestLocationPermission() {
    if (!this.location) {
      this.showLocationModal();
    }
  }

  showLocationModal() {
    if (this.locationModal) {
      this.locationModal.classList.remove('hidden');
    }
  }

  hideLocationModal() {
    if (this.locationModal) {
      this.locationModal.classList.add('hidden');
    }
  }

  async requestLocation() {
    console.log('Requesting location...');
    this.hideLocationModal();
    
    if ('geolocation' in navigator) {
      try {
        const position = await new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 300000
          });
        });
        
        this.location = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          type: 'gps'
        };
        
        console.log('Location obtained:', this.location);
        this.updateLocationDisplay();
        this.refreshData();
      } catch (error) {
        console.error('Location error:', error);
        this.manualLocationEntry();
      }
    } else {
      this.manualLocationEntry();
    }
  }

  manualLocationEntry() {
    console.log('Using manual location...');
    this.hideLocationModal();
    
    // Simulate manual location for demo
    this.location = {
      state: 'Maharashtra',
      district: 'Pune',
      type: 'manual'
    };
    
    this.updateLocationDisplay();
    this.refreshData();
  }

  updateLocationDisplay() {
    if (this.location && this.locationDisplay) {
      const display = this.location.type === 'gps' 
        ? `${this.location.lat.toFixed(2)}, ${this.location.lng.toFixed(2)}`
        : `${this.location.district}, ${this.location.state}`;
      this.locationDisplay.textContent = display;
    }
  }

  populateData() {
    this.updateDashboardData();
    this.updateWeatherForecast();
    this.updateMarketPrices();
    this.updateIoTSensors();
  }

  updateDashboardData() {
    // Update overview cards
    const currentTemp = document.getElementById('currentTemp');
    const currentMoisture = document.getElementById('currentMoisture');
    const currentPH = document.getElementById('currentPH');
    const marketTrend = document.getElementById('marketTrend');
    
    if (currentTemp) currentTemp.textContent = `${APP_DATA.weatherData.current.temperature}°C`;
    if (currentMoisture) currentMoisture.textContent = `${APP_DATA.soilData.current.moisture}%`;
    if (currentPH) currentPH.textContent = APP_DATA.soilData.current.pH;
    if (marketTrend) marketTrend.textContent = '+5.2%';
  }

  updateWeatherForecast() {
    const forecastList = document.getElementById('forecastList');
    if (!forecastList) return;

    forecastList.innerHTML = APP_DATA.weatherData.forecast.map(item => `
      <div class="forecast-item">
        <div class="forecast-day">${item.day}</div>
        <div class="forecast-icon">${item.icon}</div>
        <div class="forecast-temp">${item.temp}°C</div>
        <div class="forecast-rain">${item.rainfall}mm</div>
      </div>
    `).join('');
  }

  updateMarketPrices() {
    const priceCards = document.getElementById('priceCards');
    if (!priceCards) return;

    priceCards.innerHTML = APP_DATA.marketData.prices.map(item => `
      <div class="price-card">
        <div class="price-header">
          <span class="price-crop">${item.crop}</span>
          <span class="price-change ${item.change.startsWith('+') ? 'positive' : 'negative'}">${item.change}</span>
        </div>
        <div class="price-value">₹${item.currentPrice.toLocaleString()}</div>
        <div class="price-demand">Demand: ${item.demand}</div>
      </div>
    `).join('');
  }

  updateIoTSensors() {
    const sensorList = document.getElementById('sensorList');
    if (!sensorList) return;

    sensorList.innerHTML = APP_DATA.iotSensors.map(sensor => `
      <div class="sensor-item">
        <div class="sensor-info">
          <h4>${sensor.type}</h4>
          <div class="sensor-location">${sensor.location}</div>
          <div class="sensor-value">${sensor.value} ${sensor.unit}</div>
        </div>
        <div class="sensor-status">
          <div class="sensor-battery">🔋 ${sensor.battery}%</div>
          <div class="sensor-updated">${sensor.lastUpdate}</div>
        </div>
      </div>
    `).join('');
  }

  initializeCharts() {
    // Soil trends chart
    const soilCtx = document.getElementById('soilTrendsChart');
    if (soilCtx) {
      this.charts.soilTrends = new Chart(soilCtx, {
        type: 'line',
        data: {
          labels: APP_DATA.soilData.historical.map(item => item.month),
          datasets: [{
            label: 'pH',
            data: APP_DATA.soilData.historical.map(item => item.pH),
            borderColor: '#1FB8CD',
            backgroundColor: '#1FB8CD',
            tension: 0.4,
            fill: false
          }, {
            label: 'Moisture (%)',
            data: APP_DATA.soilData.historical.map(item => item.moisture),
            borderColor: '#FFC185',
            backgroundColor: '#FFC185',
            tension: 0.4,
            fill: false,
            yAxisID: 'y1'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              type: 'linear',
              display: true,
              position: 'left',
            },
            y1: {
              type: 'linear',
              display: true,
              position: 'right',
              grid: {
                drawOnChartArea: false,
              },
            },
          }
        }
      });
    }

    // Market trends chart
    const marketCtx = document.getElementById('marketTrendsChart');
    if (marketCtx) {
      this.charts.marketTrends = new Chart(marketCtx, {
        type: 'line',
        data: {
          labels: APP_DATA.marketData.trends.map(item => item.month),
          datasets: [{
            label: 'Rice',
            data: APP_DATA.marketData.trends.map(item => item.rice),
            borderColor: '#1FB8CD',
            backgroundColor: '#1FB8CD',
            tension: 0.4,
            fill: false
          }, {
            label: 'Wheat',
            data: APP_DATA.marketData.trends.map(item => item.wheat),
            borderColor: '#FFC185',
            backgroundColor: '#FFC185',
            tension: 0.4,
            fill: false
          }, {
            label: 'Cotton',
            data: APP_DATA.marketData.trends.map(item => item.cotton),
            borderColor: '#B4413C',
            backgroundColor: '#B4413C',
            tension: 0.4,
            fill: false
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: false
            }
          }
        }
      });
    }
  }

  updateChartLanguages() {
    // Update chart labels based on current language
    if (this.charts.soilTrends) {
      const isHindi = this.currentLanguage === 'hindi';
      this.charts.soilTrends.data.datasets[0].label = isHindi ? 'pH' : 'pH';
      this.charts.soilTrends.data.datasets[1].label = isHindi ? 'नमी (%)' : 'Moisture (%)';
      this.charts.soilTrends.update();
    }
  }

  async startCropAnalysis() {
    if (this.analysisProgress) {
      this.analysisProgress.classList.remove('hidden');
    }
    if (this.cropRecommendations) {
      this.cropRecommendations.innerHTML = '';
    }
    
    // Simulate AI analysis steps
    const steps = ['step1', 'step2', 'step3', 'step4'];
    
    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1500)); // 1.5 second delay
      
      const step = document.getElementById(steps[i]);
      if (step) {
        const status = step.querySelector('.step-status');
        if (status) {
          status.textContent = '✅';
          status.style.color = '#218085';
        }
      }
    }

    // Hide progress and show recommendations
    setTimeout(() => {
      if (this.analysisProgress) {
        this.analysisProgress.classList.add('hidden');
      }
      this.displayCropRecommendations();
    }, 500);
  }

  displayCropRecommendations() {
    // Get top 4 crops sorted by suitability
    const topCrops = APP_DATA.crops
      .sort((a, b) => b.suitabilityScore - a.suitabilityScore)
      .slice(0, 4);

    if (this.cropRecommendations) {
      this.cropRecommendations.innerHTML = topCrops.map(crop => this.createCropCard(crop)).join('');
    }

    // Populate SMS dropdown
    const smsSelect = document.getElementById('smsSelectCrop');
    if (smsSelect) {
      smsSelect.innerHTML = '<option value="">Choose crop...</option>' + 
        topCrops.map(crop => `<option value="${crop.name}">${crop.name} (${crop.hindiName})</option>`).join('');
    }
  }

  createCropCard(crop) {
    return `
      <div class="crop-card">
        <div class="crop-header">
          <div class="crop-name-section">
            <h3>${crop.name}</h3>
            <div class="crop-hindi">${crop.hindiName}</div>
          </div>
          <div class="suitability-badge">${crop.suitabilityScore}%</div>
        </div>
        
        <div class="crop-metrics">
          <div class="crop-metric">
            <span class="metric-label-small">Expected Yield</span>
            <span class="metric-value-small">${crop.expectedYield.average} ${crop.expectedYield.unit}</span>
          </div>
          <div class="crop-metric">
            <span class="metric-label-small">Profit Margin</span>
            <span class="metric-value-small">${crop.profitAnalysis.profitMargin.toFixed(1)}%</span>
          </div>
          <div class="crop-metric">
            <span class="metric-label-small">ROI</span>
            <span class="metric-value-small">${crop.profitAnalysis.roi}%</span>
          </div>
          <div class="crop-metric">
            <span class="metric-label-small">Sustainability</span>
            <span class="metric-value-small">${crop.sustainabilityScore}/100</span>
          </div>
        </div>
        
        <div class="crop-details-section">
          <div class="details-grid">
            <div class="crop-metric">
              <span class="metric-label-small">Planting</span>
              <span class="metric-value-small">${crop.plantingWindow}</span>
            </div>
            <div class="crop-metric">
              <span class="metric-label-small">Harvest</span>
              <span class="metric-value-small">${crop.harvestWindow}</span>
            </div>
            <div class="crop-metric">
              <span class="metric-label-small">Water Need</span>
              <span class="metric-value-small">${crop.waterRequirement}</span>
            </div>
            <div class="crop-metric">
              <span class="metric-label-small">Market Demand</span>
              <span class="metric-value-small">${crop.marketDemand}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  updateSoilData() {
    // Simulate different data based on radius
    const baseData = APP_DATA.soilData.current;
    const radiusEffect = this.analysisRadius / 1000; // Convert to km
    
    // Update pH indicator position
    const phIndicator = document.getElementById('phIndicator');
    if (phIndicator) {
      const phValue = baseData.pH + (Math.random() - 0.5) * radiusEffect * 0.2;
      const phPosition = ((phValue - 0) / 14) * 100; // pH scale 0-14
      phIndicator.style.left = `${Math.max(0, Math.min(100, phPosition))}%`;
    }

    // Update pH value
    const soilPHValue = document.getElementById('soilPHValue');
    if (soilPHValue) {
      soilPHValue.textContent = (baseData.pH + (Math.random() - 0.5) * 0.2).toFixed(1);
    }
  }

  updateWeatherData() {
    // Weather data is already populated - could add real-time updates here
  }

  updateMarketData() {
    // Market data is already populated - could add real-time updates here
  }

  toggleIoTPanel() {
    if (this.iotPanel) {
      this.iotPanel.classList.toggle('open');
    }
  }

  showSmsModal() {
    if (this.smsModal) {
      this.smsModal.classList.remove('hidden');
    }
  }

  hideSmsModal() {
    if (this.smsModal) {
      this.smsModal.classList.add('hidden');
    }
  }

  sendSMS() {
    const mobileNumber = document.getElementById('mobileNumber');
    const selectedCropSelect = document.getElementById('smsSelectCrop');
    
    if (!mobileNumber || !selectedCropSelect) return;
    
    const mobileValue = mobileNumber.value;
    const selectedCrop = selectedCropSelect.value;
    
    if (!mobileValue || !selectedCrop) {
      alert('Please fill all fields');
      return;
    }

    // Simulate SMS sending
    const crop = APP_DATA.crops.find(c => c.name === selectedCrop);
    if (crop) {
      const message = `AgriAI Recommendation: ${crop.name} (${crop.hindiName}) - ${crop.suitabilityScore}% suitable. Expected yield: ${crop.expectedYield.average} ${crop.expectedYield.unit}. Plant in: ${crop.plantingWindow}`;
      
      console.log(`SMS to ${mobileValue}: ${message}`);
      
      // Show success message
      alert(`SMS sent successfully to ${mobileValue}!`);
      this.hideSmsModal();
      
      // Clear form
      mobileNumber.value = '';
      selectedCropSelect.value = '';
    }
  }

  refreshData() {
    // Simulate data refresh
    this.populateData();
    
    // Update charts if they exist
    Object.values(this.charts).forEach(chart => {
      if (chart) chart.update();
    });

    // Show refresh animation
    if (this.refreshDataBtn) {
      this.refreshDataBtn.textContent = '🔄';
      setTimeout(() => {
        const t = APP_DATA.translations[this.currentLanguage];
        this.refreshDataBtn.textContent = t.refresh;
      }, 1000);
    }
  }

  syncOfflineData() {
    // Sync any offline data when connection is restored
    console.log('Syncing offline data...');
  }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded, initializing AgriAI app...');
  window.agriAI = new AgriAIApp();
});

// PWA installation prompt
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  console.log('PWA install prompt available');
});