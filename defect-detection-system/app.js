// Manufacturing Defect Detection System JavaScript

// Application Data
const appData = {
  defect_types: [
    {"name": "Surface Scratches", "severity": "Medium", "industry": "Automotive", "frequency": 45},
    {"name": "Missing Components", "severity": "Critical", "industry": "Electronics", "frequency": 12},
    {"name": "Cracks", "severity": "High", "industry": "Automotive", "frequency": 23},
    {"name": "Dents", "severity": "Medium", "industry": "General", "frequency": 34},
    {"name": "Color Variations", "severity": "Low", "industry": "Pharmaceutical", "frequency": 67},
    {"name": "Soldering Defects", "severity": "High", "industry": "Electronics", "frequency": 18},
    {"name": "Contamination", "severity": "Critical", "industry": "Pharmaceutical", "frequency": 8}
  ],
  ai_models: [
    {"name": "YOLOv8", "accuracy": 97.4, "speed": 79, "parameters": "11.2M"},
    {"name": "Faster R-CNN", "accuracy": 99.5, "speed": 15, "parameters": "137M"},
    {"name": "CNN Binary", "accuracy": 99.0, "speed": 45, "parameters": "25M"},
    {"name": "Mask R-CNN", "accuracy": 95.7, "speed": 12, "parameters": "245M"}
  ],
  defect_history: [
    {"timestamp": "2025-08-26 14:30:15", "product_id": "AUTO-2501", "defect": "Surface Scratch", "severity": "Medium", "confidence": 94.2},
    {"timestamp": "2025-08-26 14:28:42", "product_id": "ELEC-1847", "defect": "Missing Component", "severity": "Critical", "confidence": 99.1},
    {"timestamp": "2025-08-26 14:25:33", "product_id": "AUTO-2502", "defect": "Crack", "severity": "High", "confidence": 87.3},
    {"timestamp": "2025-08-26 14:22:18", "product_id": "PHARM-3301", "defect": "Color Variation", "severity": "Low", "confidence": 91.5},
    {"timestamp": "2025-08-26 14:19:07", "product_id": "ELEC-1848", "defect": "Soldering Defect", "severity": "High", "confidence": 96.8}
  ],
  trend_data: [
    {"month": "Jan", "defects": 245, "inspected": 12500},
    {"month": "Feb", "defects": 198, "inspected": 11800},
    {"month": "Mar", "defects": 267, "inspected": 13200},
    {"month": "Apr", "defects": 189, "inspected": 12100},
    {"month": "May", "defects": 223, "inspected": 12800},
    {"month": "Jun", "defects": 201, "inspected": 12300},
    {"month": "Jul", "defects": 178, "inspected": 11900},
    {"month": "Aug", "defects": 156, "inspected": 11500}
  ]
};

// Global variables
let isMonitoring = false;
let monitoringInterval = null;
let charts = {};
let currentFPS = 67;
let itemsProcessed = 1247;
let defectsDetected = 23;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing app...');
  initializeApp();
});

function initializeApp() {
  console.log('Initializing app...');
  
  // Initialize everything in sequence with proper delays
  setupNavigation();
  
  setTimeout(() => {
    setupTime();
    populateDefectTypes();
    populateHistoryTable();
    setupEventListeners();
    setupModal();
    setupSliders();
    setupClassificationFilters();
  }, 100);
  
  setTimeout(() => {
    initializeCharts();
  }, 300);
}

// Navigation - Completely rewritten for reliability
function setupNavigation() {
  console.log('Setting up navigation...');
  
  function initNavigation() {
    const navButtons = document.querySelectorAll('[data-tab]');
    const tabContents = document.querySelectorAll('.tab-content');
    
    console.log('Navigation setup - Found buttons:', navButtons.length, 'Found tabs:', tabContents.length);
    
    if (navButtons.length === 0 || tabContents.length === 0) {
      console.log('Elements not ready, retrying...');
      setTimeout(initNavigation, 100);
      return;
    }
    
    // Log all tab IDs for debugging
    tabContents.forEach(tab => {
      console.log('Found tab:', tab.id);
    });
    
    navButtons.forEach((button) => {
      const tabId = button.getAttribute('data-tab');
      console.log('Setting up button for tab:', tabId);
      
      button.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        console.log('=== TAB CLICK ===');
        console.log('Clicked tab:', tabId);
        
        // Remove active from all buttons
        navButtons.forEach(btn => {
          btn.classList.remove('active');
          console.log('Removed active from button:', btn.getAttribute('data-tab'));
        });
        
        // Remove active from all tabs
        tabContents.forEach(tab => {
          tab.classList.remove('active');
          console.log('Removed active from tab:', tab.id);
        });
        
        // Add active to clicked button
        this.classList.add('active');
        console.log('Added active to button:', tabId);
        
        // Add active to target tab
        const targetTab = document.getElementById(tabId);
        if (targetTab) {
          targetTab.classList.add('active');
          console.log('Added active to tab:', tabId);
          console.log('Tab classes:', targetTab.className);
        } else {
          console.error('Target tab not found:', tabId);
        }
        
        console.log('=== END TAB CLICK ===');
      });
    });
    
    console.log('Navigation setup completed');
  }
  
  initNavigation();
}

// Time updates
function setupTime() {
  updateTime();
  setInterval(updateTime, 1000);
}

function updateTime() {
  const now = new Date();
  const timeString = now.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
  const timeElement = document.getElementById('current-time');
  if (timeElement) {
    timeElement.textContent = timeString;
  }
}

// Charts initialization
function initializeCharts() {
  console.log('Initializing charts...');
  
  if (!window.Chart) {
    console.log('Chart.js not loaded, retrying...');
    setTimeout(initializeCharts, 500);
    return;
  }
  
  // Trends Chart
  const trendsCtx = document.getElementById('trendsChart');
  if (trendsCtx) {
    try {
      charts.trends = new Chart(trendsCtx, {
        type: 'line',
        data: {
          labels: appData.trend_data.map(d => d.month),
          datasets: [{
            label: 'Defects Found',
            data: appData.trend_data.map(d => d.defects),
            borderColor: '#1FB8CD',
            backgroundColor: 'rgba(31, 184, 205, 0.1)',
            tension: 0.4,
            fill: true
          }, {
            label: 'Items Inspected (÷100)',
            data: appData.trend_data.map(d => d.inspected / 100),
            borderColor: '#FFC185',
            backgroundColor: 'rgba(255, 193, 133, 0.1)',
            tension: 0.4,
            fill: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              labels: { color: '#f5f5f5' }
            }
          },
          scales: {
            x: { ticks: { color: '#f5f5f5' } },
            y: { ticks: { color: '#f5f5f5' } }
          }
        }
      });
      console.log('Trends chart created');
    } catch (error) {
      console.error('Error creating trends chart:', error);
    }
  }

  // Performance Chart
  const performanceCtx = document.getElementById('performanceChart');
  if (performanceCtx) {
    try {
      charts.performance = new Chart(performanceCtx, {
        type: 'bar',
        data: {
          labels: appData.ai_models.map(m => m.name),
          datasets: [{
            label: 'Accuracy (%)',
            data: appData.ai_models.map(m => m.accuracy),
            backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              labels: { color: '#f5f5f5' }
            }
          },
          scales: {
            x: { ticks: { color: '#f5f5f5' } },
            y: { 
              ticks: { color: '#f5f5f5' },
              min: 90,
              max: 100
            }
          }
        }
      });
      console.log('Performance chart created');
    } catch (error) {
      console.error('Error creating performance chart:', error);
    }
  }

  // Severity Chart
  const severityCtx = document.getElementById('severityChart');
  if (severityCtx) {
    try {
      const severityCounts = {};
      appData.defect_types.forEach(defect => {
        severityCounts[defect.severity] = (severityCounts[defect.severity] || 0) + 1;
      });

      charts.severity = new Chart(severityCtx, {
        type: 'doughnut',
        data: {
          labels: Object.keys(severityCounts),
          datasets: [{
            data: Object.values(severityCounts),
            backgroundColor: ['#5D878F', '#DB4545', '#D2BA4C', '#964325']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              labels: { color: '#f5f5f5' }
            }
          }
        }
      });
      console.log('Severity chart created');
    } catch (error) {
      console.error('Error creating severity chart:', error);
    }
  }

  // Industry Chart
  const industryCtx = document.getElementById('industryChart');
  if (industryCtx) {
    try {
      const industryCounts = {};
      appData.defect_types.forEach(defect => {
        industryCounts[defect.industry] = (industryCounts[defect.industry] || 0) + 1;
      });

      charts.industry = new Chart(industryCtx, {
        type: 'bar',
        data: {
          labels: Object.keys(industryCounts),
          datasets: [{
            label: 'Defect Types Count',
            data: Object.values(industryCounts),
            backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              labels: { color: '#f5f5f5' }
            }
          },
          scales: {
            x: { ticks: { color: '#f5f5f5' } },
            y: { ticks: { color: '#f5f5f5' } }
          }
        }
      });
      console.log('Industry chart created');
    } catch (error) {
      console.error('Error creating industry chart:', error);
    }
  }
}

// Populate defect types
function populateDefectTypes() {
  const container = document.getElementById('defectTypesGrid');
  if (!container) return;

  container.innerHTML = '';
  appData.defect_types.forEach(defect => {
    const card = document.createElement('div');
    card.className = 'defect-type-card';
    
    const severityClass = `severity-${defect.severity.toLowerCase()}`;
    
    card.innerHTML = `
      <div class="defect-type-header">
        <div class="defect-type-name">${defect.name}</div>
        <div class="severity-badge ${severityClass}">${defect.severity}</div>
      </div>
      <div class="defect-meta">
        <span>Industry: ${defect.industry}</span>
        <span>Frequency: ${defect.frequency}/month</span>
      </div>
    `;
    
    container.appendChild(card);
  });
}

// Populate history table
function populateHistoryTable() {
  const tbody = document.getElementById('historyTable');
  if (!tbody) return;

  tbody.innerHTML = '';
  appData.defect_history.forEach(entry => {
    const row = document.createElement('tr');
    const statusClass = entry.severity === 'Critical' ? 'status--error' : 
                       entry.severity === 'High' ? 'status--warning' : 'status--info';
    
    row.innerHTML = `
      <td>${entry.timestamp}</td>
      <td>${entry.product_id}</td>
      <td>${entry.defect}</td>
      <td><span class="severity-badge severity-${entry.severity.toLowerCase()}">${entry.severity}</span></td>
      <td>${entry.confidence}%</td>
      <td><span class="status ${statusClass}">Review</span></td>
    `;
    
    tbody.appendChild(row);
  });
}

// Event listeners
function setupEventListeners() {
  // Detection controls
  const uploadBtn = document.getElementById('uploadBtn');
  const simulateBtn = document.getElementById('simulateBtn');
  const analyzeBtn = document.getElementById('analyzeBtn');

  if (uploadBtn) {
    uploadBtn.addEventListener('click', () => {
      const modal = document.getElementById('uploadModal');
      if (modal) modal.classList.remove('hidden');
    });
  }

  if (simulateBtn) {
    simulateBtn.addEventListener('click', simulateDetection);
  }

  if (analyzeBtn) {
    analyzeBtn.addEventListener('click', () => {
      simulateDetection();
      const modal = document.getElementById('uploadModal');
      if (modal) modal.classList.add('hidden');
    });
  }

  // Real-time monitoring
  const startBtn = document.getElementById('startMonitoring');
  const stopBtn = document.getElementById('stopMonitoring');

  if (startBtn) {
    startBtn.addEventListener('click', startMonitoring);
  }

  if (stopBtn) {
    stopBtn.addEventListener('click', stopMonitoring);
  }

  // Export functionality
  const exportBtn = document.getElementById('exportBtn');
  if (exportBtn) {
    exportBtn.addEventListener('click', exportReport);
  }

  // Refresh data
  const refreshBtn = document.getElementById('refreshBtn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      populateHistoryTable();
      updateRealTimeMetrics();
    });
  }

  // Upload area click
  const uploadArea = document.querySelector('.upload-area');
  const imageUpload = document.getElementById('imageUpload');
  
  if (uploadArea && imageUpload) {
    uploadArea.addEventListener('click', () => {
      imageUpload.click();
    });

    imageUpload.addEventListener('change', handleImageUpload);
  }
}

// Modal functionality
function setupModal() {
  const modal = document.getElementById('uploadModal');
  const closeButtons = document.querySelectorAll('.modal-close');

  if (modal) {
    closeButtons.forEach(button => {
      button.addEventListener('click', () => {
        modal.classList.add('hidden');
      });
    });

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
      }
    });
  }
}

// Slider functionality
function setupSliders() {
  const sliders = document.querySelectorAll('.slider');
  
  sliders.forEach(slider => {
    const updateValue = () => {
      const valueSpan = slider.nextElementSibling;
      if (valueSpan && valueSpan.classList.contains('slider-value')) {
        valueSpan.textContent = slider.value;
      } else if (valueSpan && valueSpan.classList.contains('threshold-value')) {
        valueSpan.textContent = slider.value + '%';
      }
    };

    slider.addEventListener('input', updateValue);
    updateValue(); // Set initial value
  });
}

// Detection simulation
function simulateDetection() {
  const detectionBox = document.querySelector('.detection-box');
  const imageOverlay = document.querySelector('.image-overlay');
  const resultsTable = document.getElementById('detectionResults');
  
  // Show detection animation
  if (imageOverlay) {
    imageOverlay.style.display = 'flex';
    imageOverlay.textContent = 'Analyzing...';
    
    setTimeout(() => {
      imageOverlay.style.display = 'none';
      if (detectionBox) {
        detectionBox.style.display = 'block';
      }
      
      // Update results table with new random data
      if (resultsTable) {
        const randomDefects = [
          {object: 'Cylinder_01', defect: 'Surface Scratch', confidence: 86.4, severity: 'Medium', status: 'Defect Found'},
          {object: 'Cylinder_02', defect: 'None', confidence: 98.2, severity: '-', status: 'Pass'},
          {object: 'Cylinder_03', defect: 'Crack', confidence: 92.1, severity: 'High', status: 'Defect Found'},
          {object: 'Component_01', defect: 'Missing Part', confidence: 99.5, severity: 'Critical', status: 'Defect Found'}
        ];
        
        resultsTable.innerHTML = '';
        randomDefects.slice(0, Math.floor(Math.random() * 3) + 2).forEach(result => {
          const row = document.createElement('tr');
          const statusClass = result.status === 'Pass' ? 'status--success' : 'status--warning';
          
          row.innerHTML = `
            <td>${result.object}</td>
            <td>${result.defect}</td>
            <td>${result.confidence}%</td>
            <td>${result.severity}</td>
            <td><span class="status ${statusClass}">${result.status}</span></td>
          `;
          
          resultsTable.appendChild(row);
        });
      }
    }, 2000);
  }
}

// Real-time monitoring
function startMonitoring() {
  if (isMonitoring) return;
  
  isMonitoring = true;
  const fpsCounter = document.getElementById('fpsCounter');
  const alertsContainer = document.getElementById('alertsContainer');
  
  monitoringInterval = setInterval(() => {
    // Update FPS
    currentFPS = Math.floor(Math.random() * 10) + 62;
    if (fpsCounter) {
      fpsCounter.textContent = currentFPS;
    }
    
    // Add random alerts
    if (Math.random() < 0.3 && alertsContainer) {
      addAlert(alertsContainer);
    }
    
    // Update metrics
    updateRealTimeMetrics();
  }, 2000);
  
  // Update button states
  const startButton = document.getElementById('startMonitoring');
  const stopButton = document.getElementById('stopMonitoring');
  if (startButton) startButton.disabled = true;
  if (stopButton) stopButton.disabled = false;
}

function stopMonitoring() {
  isMonitoring = false;
  
  if (monitoringInterval) {
    clearInterval(monitoringInterval);
    monitoringInterval = null;
  }
  
  // Update button states
  const startButton = document.getElementById('startMonitoring');
  const stopButton = document.getElementById('stopMonitoring');
  if (startButton) startButton.disabled = false;
  if (stopButton) stopButton.disabled = true;
}

function addAlert(container) {
  const alertTypes = [
    {type: 'warning', defect: 'Surface scratch', product: 'AUTO-2505', confidence: 89.3},
    {type: 'error', defect: 'Missing component', product: 'ELEC-1849', confidence: 96.7},
    {type: 'warning', defect: 'Color variation', product: 'PHARM-3305', confidence: 91.8}
  ];
  
  const alert = alertTypes[Math.floor(Math.random() * alertTypes.length)];
  const now = new Date();
  const timeString = now.toLocaleTimeString();
  
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert--${alert.type}`;
  alertDiv.innerHTML = `
    <div class="alert-time">${timeString}</div>
    <div class="alert-content">
      <strong>Defect Detected:</strong> ${alert.defect} on ${alert.product}
      <div class="alert-details">Confidence: ${alert.confidence}% | Severity: Medium</div>
    </div>
  `;
  
  container.insertBefore(alertDiv, container.firstChild);
  
  // Remove old alerts (keep only 10)
  const alerts = container.querySelectorAll('.alert');
  if (alerts.length > 10) {
    for (let i = 10; i < alerts.length; i++) {
      alerts[i].remove();
    }
  }
}

function updateRealTimeMetrics() {
  itemsProcessed += Math.floor(Math.random() * 5) + 1;
  
  if (Math.random() < 0.1) {
    defectsDetected += 1;
  }
  
  const itemsElement = document.getElementById('itemsProcessed');
  const defectsElement = document.getElementById('defectsDetected');
  
  if (itemsElement) itemsElement.textContent = itemsProcessed.toLocaleString();
  if (defectsElement) defectsElement.textContent = defectsDetected;
}

// File upload handling
function handleImageUpload(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const originalImage = document.getElementById('originalImage');
      const detectionImage = document.getElementById('detectionImage');
      
      if (originalImage) originalImage.src = e.target.result;
      if (detectionImage) detectionImage.src = e.target.result;
      
      // Hide the overlay since we have an image
      const overlay = document.querySelector('.image-overlay');
      if (overlay) overlay.style.display = 'none';
    };
    reader.readAsDataURL(file);
  }
}

// Export functionality
function exportReport() {
  // Create CSV content
  let csvContent = "Timestamp,Product ID,Defect Type,Severity,Confidence\n";
  
  appData.defect_history.forEach(entry => {
    csvContent += `${entry.timestamp},${entry.product_id},${entry.defect},${entry.severity},${entry.confidence}%\n`;
  });
  
  // Create and download file
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'defect_report_' + new Date().toISOString().split('T')[0] + '.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}

// Classification filters
function setupClassificationFilters() {
  const industryFilter = document.getElementById('industryFilter');
  const severityFilter = document.getElementById('severityFilter');
  
  if (industryFilter) {
    industryFilter.addEventListener('change', filterDefectTypes);
  }
  
  if (severityFilter) {
    severityFilter.addEventListener('change', filterDefectTypes);
  }
}

function filterDefectTypes() {
  const industryFilter = document.getElementById('industryFilter');
  const severityFilter = document.getElementById('severityFilter');
  const container = document.getElementById('defectTypesGrid');
  
  if (!container) return;
  
  const industry = industryFilter?.value || 'all';
  const severity = severityFilter?.value || 'all';
  
  let filteredDefects = appData.defect_types;
  
  if (industry !== 'all') {
    filteredDefects = filteredDefects.filter(d => d.industry.toLowerCase() === industry);
  }
  
  if (severity !== 'all') {
    filteredDefects = filteredDefects.filter(d => d.severity.toLowerCase() === severity);
  }
  
  // Re-populate with filtered data
  container.innerHTML = '';
  filteredDefects.forEach(defect => {
    const card = document.createElement('div');
    card.className = 'defect-type-card';
    
    const severityClass = `severity-${defect.severity.toLowerCase()}`;
    
    card.innerHTML = `
      <div class="defect-type-header">
        <div class="defect-type-name">${defect.name}</div>
        <div class="severity-badge ${severityClass}">${defect.severity}</div>
      </div>
      <div class="defect-meta">
        <span>Industry: ${defect.industry}</span>
        <span>Frequency: ${defect.frequency}/month</span>
      </div>
    `;
    
    container.appendChild(card);
  });
}