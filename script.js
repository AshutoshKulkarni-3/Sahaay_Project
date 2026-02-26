// ===== PAGE MANAGEMENT =====
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    setTimeout(() => {
        document.getElementById(pageId).classList.add('active');
    }, 100);
}

function showLogin() {
    showPage('loginPage');
}

function showDashboard() {
    showPage('dashboardPage');
    initializeDashboard();
}

// ===== LOGIN FUNCTIONALITY =====
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Simple validation
    if (email && password) {
        // Simulate login success
        showDashboard();
    } else {
        alert('Please enter both email and password');
    }
}

function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.querySelector('.toggle-password');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

// ===== DASHBOARD FUNCTIONALITY =====
function initializeDashboard() {
    animateCounters();
    initializeCharts();
    startProgressAnimations();
    initializeMapMarkers();
    animateSeverityBars();
}

// ===== SIDEBAR NAVIGATION =====
// ===== SIDEBAR NAVIGATION & TAB SYNCING =====
function switchSection(sectionId) {
    // 1. Update nav items visually
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
    });
    
    if (window.event && window.event.target) {
        const clickedNav = window.event.target.closest('.nav-item');
        if (clickedNav) clickedNav.classList.add('active');
    } else {
        // Fallback: auto-select the right sidebar item
        const matchingNav = Array.from(navItems).find(nav => nav.getAttribute('onclick') && nav.getAttribute('onclick').includes(sectionId));
        if(matchingNav) matchingNav.classList.add('active');
    }
    
    // 2. Hide all sections, show the requested one
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');

    // 3. MAGIC FIX FOR ANALYTICS BOARD: 
    // Canvas charts will not draw if the tab is hidden (size is 0). 
    // This forces the charts to draw only when the Analytics tab is fully open!
    if (sectionId === 'analytics') {
        setTimeout(() => {
            initializeCharts();
        }, 100);
    }
}

// ===== PROFILE DROPDOWN =====
function toggleProfileDropdown() {
    const dropdown = document.getElementById('profileDropdown');
    dropdown.classList.toggle('show');
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const profile = document.querySelector('.admin-profile');
    const dropdown = document.getElementById('profileDropdown');
    
    if (!profile.contains(event.target)) {
        dropdown.classList.remove('show');
    }
});

// ===== LOGOUT FUNCTION =====
function logout() {
    showPage('landingPage');
    // Reset form
    document.getElementById('loginForm').reset();
}

// ===== ANIMATED COUNTERS =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target % 1 === 0 ? target : target.toFixed(1);
            }
        };
        
        updateCounter();
    });
}

// ===== COMPLAINT FILTERING =====
function filterComplaints(filter) {
    const rows = document.querySelectorAll('.complaint-row');
    const buttons = document.querySelectorAll('.filter-btn');
    
    // Update active button
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Filter rows
    rows.forEach(row => {
        const status = row.getAttribute('data-status');
        const severity = row.getAttribute('data-severity');
        
        let show = false;
        
        switch(filter) {
            case 'all':
                show = true;
                break;
            case 'pending':
                show = status === 'pending';
                break;
            case 'resolved':
                show = status === 'resolved';
                break;
            case 'critical':
                show = severity === 'critical';
                break;
        }
        
        row.style.display = show ? '' : 'none';
    });
}

// ===== OVERVIEW MAP FUNCTIONS =====
function refreshMapPins() {
    const pins = document.querySelectorAll('.complaint-pin');
    pins.forEach(pin => {
        pin.style.animation = 'none';
        setTimeout(() => {
            pin.style.animation = 'pinPulse 2s infinite';
        }, 100);
    });
    showNotification('Map pins refreshed successfully');
}

function toggleOverviewHeatmap() {
    const mapContainer = document.querySelector('.overview-map-container');
    const button = event.target.closest('.map-control-btn');
    
    mapContainer.classList.toggle('heatmap-active');
    
    if (mapContainer.classList.contains('heatmap-active')) {
        button.style.background = 'linear-gradient(135deg, #dc2626, #ea580c)';
        showNotification('Heatmap view activated');
        
        // Enhanced heatmap effect for pins
        const pins = document.querySelectorAll('.complaint-pin');
        pins.forEach(pin => {
            pin.style.animation = 'pinPulse 1s infinite, heatmapGlow 2s infinite';
        });
    } else {
        button.style.background = '';
        showNotification('Heatmap view deactivated');
        
        // Normal animation for pins
        const pins = document.querySelectorAll('.complaint-pin');
        pins.forEach(pin => {
            pin.style.animation = 'pinPulse 2s infinite';
        });
    }
}

function showComplaintDetails(complaintId) {
    // Complaint details data
    const complaintDetails = {
        'CMP001': {
            location: 'Siddheshwar Temple Area',
            severity: 'Critical',
            type: 'Large Pothole',
            reported: '2 hours ago',
            status: 'Pending',
            estimatedTime: '4 hours'
        },
        'CMP002': {
            location: 'Railway Station',
            severity: 'High',
            type: 'Road Crack',
            reported: '5 hours ago',
            status: 'Assigned',
            estimatedTime: '8 hours'
        },
        'CMP003': {
            location: 'Shukrawar Peth',
            severity: 'Medium',
            type: 'Surface Damage',
            reported: '1 day ago',
            status: 'In Progress',
            estimatedTime: '24 hours'
        },
        'CMP004': {
            location: 'Bhuikot Fort Area',
            severity: 'Low',
            type: 'Minor Crack',
            reported: '2 days ago',
            status: 'Resolved',
            estimatedTime: 'Completed'
        },
        'CMP005': {
            location: 'Main Bazaar',
            severity: 'Critical',
            type: 'Multiple Potholes',
            reported: '3 hours ago',
            status: 'Pending',
            estimatedTime: '6 hours'
        },
        'CMP007': {
            location: 'Indira Gandhi Road',
            severity: 'Medium',
            type: 'Uneven Surface',
            reported: '8 hours ago',
            status: 'Assigned',
            estimatedTime: '12 hours'
        },
        'CMP008': {
            location: 'Civil Hospital',
            severity: 'High',
            type: 'Deep Crack',
            reported: '4 hours ago',
            status: 'Pending',
            estimatedTime: '5 hours'
        },
        'CMP009': {
            location: 'Killa Area',
            severity: 'Low',
            type: 'Surface Wear',
            reported: '1 day ago',
            status: 'Resolved',
            estimatedTime: 'Completed'
        },
        'CMP012': {
            location: 'Bus Stand',
            severity: 'High',
            type: 'Road Damage',
            reported: '6 hours ago',
            status: 'In Progress',
            estimatedTime: '10 hours'
        }
    };
    
    const details = complaintDetails[complaintId];
    if (details) {
        const severityClass = details.severity.toLowerCase();
        const message = `
            <div style="text-align: left;">
                <strong>Complaint ID:</strong> ${complaintId}<br>
                <strong>Location:</strong> ${details.location}<br>
                <strong>Severity:</strong> <span class="severity-badge ${severityClass}">${details.severity}</span><br>
                <strong>Type:</strong> ${details.type}<br>
                <strong>Reported:</strong> ${details.reported}<br>
                <strong>Status:</strong> ${details.status}<br>
                <strong>Est. Time:</strong> ${details.estimatedTime}
            </div>
        `;
        
        showDetailedNotification(`Complaint ${complaintId}`, message);
    }
}

function showDetailedNotification(title, message) {
    const notification = document.createElement('div');
    notification.className = 'detailed-notification';
    notification.innerHTML = `
        <div class="notification-header">
            <h4>${title}</h4>
            <button class="close-btn" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div class="notification-body">
            ${message}
        </div>
        <div class="notification-actions">
            <button class="action-btn primary" onclick="viewComplaintDetails('${title}')">
                <i class="fas fa-eye"></i> View Details
            </button>
            <button class="action-btn secondary" onclick="assignComplaint('${title}')">
                <i class="fas fa-user-plus"></i> Assign
            </button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        border-radius: 16px;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        z-index: 10000;
        min-width: 400px;
        max-width: 500px;
        animation: modalFadeIn 0.3s ease;
    `;
    
    // Add styles for the detailed notification
    if (!document.getElementById('detailed-notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'detailed-notification-styles';
        styles.textContent = `
            .detailed-notification .notification-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.5rem 1.5rem 1rem;
                border-bottom: 1px solid #e5e7eb;
            }
            .detailed-notification .notification-header h4 {
                color: var(--primary-blue);
                margin: 0;
                font-size: 1.2rem;
            }
            .detailed-notification .close-btn {
                background: none;
                border: none;
                color: #6b7280;
                cursor: pointer;
                padding: 0.25rem;
                border-radius: 4px;
                transition: all 0.2s ease;
            }
            .detailed-notification .close-btn:hover {
                background: #f3f4f6;
                color: #374151;
            }
            .detailed-notification .notification-body {
                padding: 1rem 1.5rem;
                color: #374151;
                line-height: 1.6;
            }
            .detailed-notification .notification-actions {
                display: flex;
                gap: 0.75rem;
                padding: 1rem 1.5rem 1.5rem;
                border-top: 1px solid #e5e7eb;
            }
            .detailed-notification .action-btn {
                flex: 1;
                padding: 0.75rem;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 0.5rem;
                transition: all 0.2s ease;
            }
            .detailed-notification .action-btn.primary {
                background: var(--gradient-primary);
                color: white;
            }
            .detailed-notification .action-btn.primary:hover {
                transform: translateY(-1px);
                box-shadow: 0 4px 12px rgba(30, 58, 138, 0.3);
            }
            .detailed-notification .action-btn.secondary {
                background: #f3f4f6;
                color: #374151;
            }
            .detailed-notification .action-btn.secondary:hover {
                background: #e5e7eb;
            }
            @keyframes modalFadeIn {
                from { opacity: 0; transform: translate(-50%, -45%); }
                to { opacity: 1; transform: translate(-50%, -50%); }
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(notification);
    
    // Add backdrop
    const backdrop = document.createElement('div');
    backdrop.className = 'notification-backdrop';
    backdrop.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        z-index: 9999;
        animation: fadeIn 0.3s ease;
    `;
    backdrop.onclick = () => {
        notification.remove();
        backdrop.remove();
    };
    
    document.body.appendChild(backdrop);
}

function viewComplaintDetails(complaintId) {
    // Close the notification
    document.querySelector('.detailed-notification')?.remove();
    document.querySelector('.notification-backdrop')?.remove();
    
    // Switch to complaints section and filter for this complaint
    switchSection('complaints');
    showNotification(`Viewing details for ${complaintId}`);
}

function assignComplaint(complaintId) {
    // Close the notification
    document.querySelector('.detailed-notification')?.remove();
    document.querySelector('.notification-backdrop')?.remove();
    
    showNotification(`Assignment dialog opened for ${complaintId}`);
}

// ===== ENHANCED SEVERITY ANIMATIONS =====
function animateSeverityBars() {
    const severityFills = document.querySelectorAll('.severity-fill');
    severityFills.forEach((fill, index) => {
        const width = fill.style.width;
        fill.style.width = '0';
        setTimeout(() => {
            fill.style.width = width;
        }, 100 * index);
    });
}
let heatmapActive = false;
function toggleHeatmap() {
    heatmapActive = !heatmapActive;
    const mapContent = document.getElementById('mapContent');
    const button = event.target.closest('.heatmap-toggle');
    
    if (heatmapActive) {
        mapContent.classList.add('heatmap-active');
        button.style.background = 'linear-gradient(135deg, #dc2626, #ea580c)';
        
        // Add AI pulse animation to markers
        const markers = document.querySelectorAll('.city-marker');
        markers.forEach(marker => {
            marker.style.animation = 'markerPulse 1s infinite, heatmapGlow 2s infinite';
        });
    } else {
        mapContent.classList.remove('heatmap-active');
        button.style.background = '';
        
        // Remove AI pulse animation
        const markers = document.querySelectorAll('.city-marker');
        markers.forEach(marker => {
            marker.style.animation = 'markerPulse 2s infinite';
        });
    }
}

// ===== MAP LAYER TOGGLE =====
let currentMapLayer = 0;
const mapLayers = [
    'https://www.openstreetmap.org/export/embed.html?bbox=75.8800%2C17.6500%2C75.9500%2C17.7000&layer=mapnik&marker=17.6786%2C75.9142',
    'https://www.openstreetmap.org/export/embed.html?bbox=75.8800%2C17.6500%2C75.9500%2C17.7000&layer=mapnik&marker=17.6786%2C75.9142',
    'https://www.openstreetmap.org/export/embed.html?bbox=75.8800%2C17.6500%2C75.9500%2C17.7000&layer=cyclemap&marker=17.6786%2C75.9142'
];

function toggleMapLayer() {
    currentMapLayer = (currentMapLayer + 1) % mapLayers.length;
    const iframe = document.querySelector('#solapurMap iframe');
    if (iframe) {
        iframe.src = mapLayers[currentMapLayer];
    }
    
    // Show notification
    const layerNames = ['Standard View', 'Satellite View', 'Traffic View'];
    showNotification(`Map view changed to: ${layerNames[currentMapLayer]}`);
}

// ===== LOCATION MARKER INTERACTIONS =====
// ===== REAL GEOLOCATION MAP INITIALIZATION =====
let smartMap; // Keep track of the map so we don't load it twice

function initializeMapMarkers() {
    if (smartMap) return; // Prevent map from loading twice

    // 1. Initialize map centered precisely on Solapur City
    smartMap = L.map('solapurMap').setView([17.6705, 75.9015], 13);

    // 2. Add high-quality OpenStreetMap street tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(smartMap);

    // 3. Real GPS Coordinates for Solapur locations
    const locations = [
        { coords: [17.6786, 75.9142], type: 'critical', name: 'Siddheshwar Temple Area' },
        { coords: [17.6650, 75.9230], type: 'high', name: 'Railway Station' },
        { coords: [17.6740, 75.9050], type: 'medium', name: 'Bhuikot Fort' },
        { coords: [17.6450, 75.9200], type: 'low', name: 'Hotgi Road' },
        { coords: [17.6800, 75.8950], type: 'critical', name: 'Navi Peth Market' }
    ];

    // 4. Attach your custom animated CSS dots to the GPS coordinates
    locations.forEach(loc => {
        // Create an icon using your existing CSS classes
        const iconHtml = `<div class="city-marker ${loc.type}" style="position: relative; top: -15px; left: -15px; pointer-events: auto;"><i class="fas ${loc.type === 'low' ? 'fa-check' : 'fa-exclamation'}"></i></div>`;
        
        const customIcon = L.divIcon({
            className: 'transparent-leaflet-icon',
            html: iconHtml,
            iconSize: [0, 0] // Lets your CSS handle the sizing perfectly
        });

        // Drop the pin on the map
        const marker = L.marker(loc.coords, { icon: customIcon }).addTo(smartMap);
        
        // Add click event to trigger your existing notification system!
        marker.on('click', () => {
            showNotification(`${loc.type.toUpperCase()} damage reported at ${loc.name}`);
        });
    });

    // 5. Auto-fix for maps hidden inside tabs (Forces map to resize correctly when opened)
    const mapObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && smartMap) {
                setTimeout(() => smartMap.invalidateSize(), 100);
            }
        });
    });
    mapObserver.observe(document.getElementById('solapurMap'));
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'map-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--gradient-primary);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: var(--shadow-large);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add notification animations
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(notificationStyles);

// Add AI pulse animation
const style = document.createElement('style');
style.textContent = `
    @keyframes aiPulse {
        0%, 100% { box-shadow: 0 0 10px currentColor; }
        50% { box-shadow: 0 0 30px currentColor, 0 0 50px currentColor; }
    }
    
    .heatmap-active .map-placeholder {
        background: linear-gradient(45deg, 
            rgba(220, 38, 38, 0.1) 25%, 
            transparent 25%, 
            transparent 75%, 
            rgba(220, 38, 38, 0.1) 75%, 
            rgba(220, 38, 38, 0.1)),
            linear-gradient(45deg, 
            rgba(220, 38, 38, 0.1) 25%, 
            transparent 25%, 
            transparent 75%, 
            rgba(220, 38, 38, 0.1) 75%, 
            rgba(220, 38, 38, 0.1));
        background-size: 40px 40px;
        background-position: 0 0, 20px 20px;
    }
`;
document.head.appendChild(style);

// ===== PROGRESS ANIMATIONS =====
function startProgressAnimations() {
    const progressBars = document.querySelectorAll('.progress-fill.animated');
    
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
}

// ===== CHART.JS ANALYTICS DASHBOARD =====
let chartsInitialized = false;

function initializeCharts() {
    // Prevent charts from drawing multiple times if you click the tab again
    if (chartsInitialized) return;
    
    // Common options for clean, modern looking charts
    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'bottom', labels: { font: { family: "'Segoe UI', sans-serif" } } }
        }
    };

    // 1. Complaints per Ward (Bar Chart)
    const ctxBar = document.getElementById('barChart').getContext('2d');
    new Chart(ctxBar, {
        type: 'bar',
        data: {
            labels: ['Ward 3', 'Ward 5', 'Ward 8', 'Ward 12', 'Ward 15', 'Ward 18'],
            datasets: [{
                label: 'Active Complaints',
                data: [12, 19, 35, 58, 22, 14],
                backgroundColor: 'rgba(59, 130, 246, 0.8)', // Primary Blue
                borderRadius: 6
            }]
        },
        options: {
            ...commonOptions,
            scales: { y: { beginAtZero: true, grid: { borderDash: [5, 5] } } }
        }
    });

    // 2. Monthly Repairs Overview (Smooth Area Line Chart)
    const ctxLine = document.getElementById('lineChart').getContext('2d');
    new Chart(ctxLine, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Repairs Completed',
                data: [45, 52, 38, 65, 80, 105],
                borderColor: '#06b6d4', // Cyan
                backgroundColor: 'rgba(6, 182, 212, 0.2)',
                fill: true,
                tension: 0.4, // Makes the line smooth and curved
                borderWidth: 3
            }]
        },
        options: {
            ...commonOptions,
            scales: { y: { beginAtZero: true, grid: { borderDash: [5, 5] } } }
        }
    });

    // 3. Damage Type Distribution (Doughnut Chart)
    const ctxPie = document.getElementById('pieChart').getContext('2d');
    new Chart(ctxPie, {
        type: 'doughnut', // Doughnut looks much more modern than a standard pie chart
        data: {
            labels: ['Critical Potholes', 'Road Cracks', 'Water Logging', 'Other'],
            datasets: [{
                data: [45, 30, 15, 10],
                backgroundColor: ['#dc2626', '#ea580c', '#3b82f6', '#94a3b8'],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            ...commonOptions,
            cutout: '65%' // Creates the hole in the middle
        }
    });

    // 4. Department Performance (Polar Area Chart)
    const ctxRadar = document.getElementById('radarChart').getContext('2d');
    new Chart(ctxRadar, {
        type: 'polarArea', 
        data: {
            labels: ['Engineering', 'Traffic', 'Water Supply', 'Sanitation'],
            datasets: [{
                data: [90, 75, 85, 60],
                backgroundColor: [
                    'rgba(59, 130, 246, 0.7)',
                    'rgba(234, 88, 12, 0.7)',
                    'rgba(6, 182, 212, 0.7)',
                    'rgba(220, 38, 38, 0.7)'
                ],
                borderWidth: 0
            }]
        },
        options: commonOptions
    });

    chartsInitialized = true;
}

function drawBarChart() {
    const canvas = document.getElementById('barChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.offsetWidth;
    const height = canvas.height = canvas.offsetHeight;
    
    // Sample data
    const data = [45, 38, 52, 41, 35, 48, 39];
    const labels = ['Ward 1', 'Ward 2', 'Ward 3', 'Ward 4', 'Ward 5', 'Ward 6', 'Ward 7'];
    
    const barWidth = width / (data.length * 2);
    const maxValue = Math.max(...data);
    const scale = (height - 40) / maxValue;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Draw bars
    data.forEach((value, index) => {
        const x = (index * 2 + 0.5) * barWidth;
        const barHeight = value * scale;
        const y = height - barHeight - 20;
        
        // Create gradient
        const gradient = ctx.createLinearGradient(0, y, 0, height - 20);
        gradient.addColorStop(0, '#06b6d4');
        gradient.addColorStop(1, '#1e3a8a');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);
        
        // Draw labels
        ctx.fillStyle = '#6b7280';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(labels[index], x + barWidth / 2, height - 5);
        
        // Draw values
        ctx.fillStyle = '#1f2937';
        ctx.fillText(value, x + barWidth / 2, y - 5);
    });
}

function drawLineChart() {
    const canvas = document.getElementById('lineChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.offsetWidth;
    const height = canvas.height = canvas.offsetHeight;
    
    // Sample data
    const data = [30, 45, 35, 50, 42, 58, 48, 65, 55, 70, 62, 75];
    const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    const padding = 40;
    const graphWidth = width - padding * 2;
    const graphHeight = height - padding * 2;
    const pointSpacing = graphWidth / (data.length - 1);
    const maxValue = Math.max(...data);
    const scale = graphHeight / maxValue;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Draw grid lines
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (graphHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // Draw line
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    data.forEach((value, index) => {
        const x = padding + index * pointSpacing;
        const y = height - padding - (value * scale);
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.stroke();
    
    // Draw points
    data.forEach((value, index) => {
        const x = padding + index * pointSpacing;
        const y = height - padding - (value * scale);
        
        ctx.fillStyle = '#1e3a8a';
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw labels
        ctx.fillStyle = '#6b7280';
        ctx.font = '10px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(labels[index], x, height - 10);
    });
}

function drawPieChart() {
    const canvas = document.getElementById('pieChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.offsetWidth;
    const height = canvas.height = canvas.offsetHeight;
    
    // Sample data for damage types
    const data = [35, 25, 20, 15, 5];
    const labels = ['Potholes', 'Cracks', 'Road Damage', 'Surface Issues', 'Other'];
    const colors = ['#dc2626', '#ea580c', '#d97706', '#16a34a', '#6b7280'];
    
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 3;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Calculate angles
    const total = data.reduce((sum, value) => sum + value, 0);
    let currentAngle = -Math.PI / 2;
    
    // Draw pie slices
    data.forEach((value, index) => {
        const sliceAngle = (value / total) * 2 * Math.PI;
        
        // Draw slice
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.lineTo(centerX, centerY);
        ctx.fillStyle = colors[index];
        ctx.fill();
        
        // Draw label
        const labelAngle = currentAngle + sliceAngle / 2;
        const labelX = centerX + Math.cos(labelAngle) * (radius + 20);
        const labelY = centerY + Math.sin(labelAngle) * (radius + 20);
        
        ctx.fillStyle = '#1f2937';
        ctx.font = '11px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`${labels[index]}`, labelX, labelY);
        ctx.fillText(`${value}%`, labelX, labelY + 12);
        
        currentAngle += sliceAngle;
    });
    
    // Draw center circle for donut effect
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.3, 0, 2 * Math.PI);
    ctx.fillStyle = 'white';
    ctx.fill();
}

function drawRadarChart() {
    const canvas = document.getElementById('radarChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.offsetWidth;
    const height = canvas.height = canvas.offsetHeight;
    
    // Sample data for department performance
    const departments = ['Engineering', 'Traffic', 'Water', 'Disaster', 'Health'];
    const data = [85, 72, 68, 90, 78];
    const maxValue = 100;
    
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 3;
    const angleStep = (2 * Math.PI) / departments.length;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Draw grid
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    
    for (let level = 1; level <= 5; level++) {
        ctx.beginPath();
        for (let i = 0; i <= departments.length; i++) {
            const angle = i * angleStep - Math.PI / 2;
            const x = centerX + Math.cos(angle) * (radius * level / 5);
            const y = centerY + Math.sin(angle) * (radius * level / 5);
            
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();
    }
    
    // Draw axes
    for (let i = 0; i < departments.length; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x, y);
        ctx.stroke();
    }
    
    // Draw data polygon
    ctx.beginPath();
    ctx.fillStyle = 'rgba(6, 182, 212, 0.3)';
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2;
    
    for (let i = 0; i <= departments.length; i++) {
        const index = i % departments.length;
        const angle = index * angleStep - Math.PI / 2;
        const value = data[index] / maxValue;
        const x = centerX + Math.cos(angle) * (radius * value);
        const y = centerY + Math.sin(angle) * (radius * value);
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    
    ctx.fill();
    ctx.stroke();
    
    // Draw points and labels
    for (let i = 0; i < departments.length; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const value = data[i] / maxValue;
        const x = centerX + Math.cos(angle) * (radius * value);
        const y = centerY + Math.sin(angle) * (radius * value);
        
        // Draw point
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fillStyle = '#1e3a8a';
        ctx.fill();
        
        // Draw label
        const labelX = centerX + Math.cos(angle) * (radius + 15);
        const labelY = centerY + Math.sin(angle) * (radius + 15);
        
        ctx.fillStyle = '#1f2937';
        ctx.font = '10px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(departments[i], labelX, labelY);
    }
}

// ===== NOTIFICATION ANIMATIONS =====
function animateNotifications() {
    const notifications = document.querySelectorAll('.notification-card');
    
    notifications.forEach((notification, index) => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            notification.style.transition = 'all 0.5s ease';
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, index * 200);
    });
}

// Initialize notifications when page loads
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(animateNotifications, 1000);
});

// ===== SMOOTH SCROLL =====
function smoothScroll(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// ===== MOBILE SIDEBAR TOGGLE =====
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('open');
}

// Add mobile menu button if needed
function addMobileMenuButton() {
    if (window.innerWidth <= 1024) {
        const navbar = document.querySelector('.navbar-left');
        const menuButton = document.createElement('button');
        menuButton.innerHTML = '<i class="fas fa-bars"></i>';
        menuButton.className = 'mobile-menu-btn';
        menuButton.onclick = toggleSidebar;
        menuButton.style.cssText = `
            background: var(--gradient-primary);
            color: white;
            border: none;
            padding: 0.5rem;
            border-radius: 8px;
            cursor: pointer;
            margin-right: 1rem;
        `;
        navbar.insertBefore(menuButton, navbar.firstChild);
    }
}

// Initialize mobile menu
window.addEventListener('resize', function() {
    const existingButton = document.querySelector('.mobile-menu-btn');
    if (window.innerWidth <= 1024 && !existingButton) {
        addMobileMenuButton();
    } else if (window.innerWidth > 1024 && existingButton) {
        existingButton.remove();
    }
});

// Call on load
window.addEventListener('load', function() {
    addMobileMenuButton();
});

// ===== ASSIGN WORK FUNCTIONALITY =====
function assignWork(contractorName) {
    alert(`Work assigned to ${contractorName}`);
    // In a real application, this would make an API call
}

// Add click handlers to assign buttons
document.addEventListener('DOMContentLoaded', function() {
    const assignButtons = document.querySelectorAll('.assign-btn');
    assignButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.contractor-card');
            const contractorName = card.querySelector('h3').textContent;
            assignWork(contractorName);
        });
    });
});

// ===== DEPARTMENT ASSIGNMENT =====
function assignDepartment() {
    const select = document.querySelector('.department-select');
    const selectedDepartment = select.value;
    console.log(`Assigned to department: ${selectedDepartment}`);
    // In a real application, this would make an API call
}

// Add change handler to department select
document.addEventListener('DOMContentLoaded', function() {
    const departmentSelect = document.querySelector('.department-select');
    if (departmentSelect) {
        departmentSelect.addEventListener('change', assignDepartment);
    }
});

// ===== REAL-TIME SIMULATION =====
function simulateRealTimeUpdates() {
    // Simulate new complaints
    setInterval(() => {
        const stats = document.querySelectorAll('.stat-number');
        const totalComplaints = stats[0];
        if (totalComplaints) {
            const currentValue = parseInt(totalComplaints.textContent);
            totalComplaints.textContent = currentValue + 1;
        }
    }, 30000); // Every 30 seconds
}

// Start simulation
simulateRealTimeUpdates();

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', function(event) {
    // Ctrl/Cmd + K for quick search (placeholder)
    if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault();
        console.log('Quick search activated');
        // Implement quick search functionality
    }
    
    // Escape to close dropdowns
    if (event.key === 'Escape') {
        const dropdown = document.getElementById('profileDropdown');
        dropdown.classList.remove('show');
    }
});

// ===== PERFORMANCE OPTIMIZATION =====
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

// Debounce resize events
const debouncedResize = debounce(() => {
    // Reinitialize charts on resize
    initializeCharts();
}, 250);

window.addEventListener('resize', debouncedResize);

// ===== ACCESSIBILITY =====
function addAccessibilityFeatures() {
    // Add ARIA labels
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        if (!button.getAttribute('aria-label')) {
            button.setAttribute('aria-label', button.textContent);
        }
    });
    
    // Add keyboard navigation
    const focusableElements = document.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #06b6d4';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
}

// Initialize accessibility
document.addEventListener('DOMContentLoaded', addAccessibilityFeatures);

// ===== ERROR HANDLING =====
window.addEventListener('error', function(event) {
    console.error('JavaScript error:', event.error);
    // In production, you might want to send this to an error tracking service
});

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('SAHAAY Admin Portal initialized');
    
    // Safety fallback: Ensure body is always visible
    document.body.style.opacity = '1';
    document.body.style.transition = 'none';
});
// ===== COMPLAINT DETAILS RESOLVE BUTTON =====
function resolveCurrentComplaint() {
    const statusBadge = document.getElementById('detailStatusBadge');
    const btn = document.getElementById('resolveComplaintBtn');
    
    if(statusBadge) {
        statusBadge.className = 'status-badge resolved';
        statusBadge.textContent = 'Resolved';
        statusBadge.style.background = 'rgba(34, 197, 94, 0.1)';
        statusBadge.style.color = '#16a34a';
    }
    if(btn) {
        btn.innerHTML = '<i class="fas fa-check-double"></i> Resolved';
        btn.style.opacity = '0.7';
        btn.style.cursor = 'not-allowed';
        btn.onclick = null; 
    }
    showNotification('Complaint marked as resolved successfully');
}

// ===== ADD NEW COMPLAINT TO TABLE LOGIC =====
// ===== FINAL SUBMIT & UPDATE MAHARASHTRA MAP LOGIC =====
function handleNewComplaint(event) {
    event.preventDefault(); // Stop page reload
    
    // 1. Get form values
    const loc = document.getElementById('newLocation').value;
    const severity = document.getElementById('newSeverity').value;
    const newId = '#CMP' + (Math.floor(Math.random() * 900) + 100);
    const severityDisplay = severity.charAt(0).toUpperCase() + severity.slice(1);
    
    // 2. Add to Complaints Table (if it exists on page)
    const tbody = document.getElementById('complaintsTableBody');
    if(tbody) {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${newId}</td>
            <td>${loc}</td>
            <td>Reported Pothole</td>
            <td><span class="severity-badge ${severity}">${severityDisplay}</span></td>
            <td><strong>Pending Appt.</strong></td>
            <td><span class="status-badge pending">Pending</span></td>
            <td>
                <select style="padding: 0.4rem; border-radius: 6px; border: 1px solid #ccc; background: white; cursor: pointer;" onchange="showNotification('Assigned to ' + this.value)">
                    <option value="" disabled selected>Assign Dept...</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Traffic">Traffic</option>
                    <option value="Water Supply">Water Supply</option>
                </select>
            </td>
        `;
        // Add to top of list
        tbody.insertBefore(tr, tbody.firstChild);
    }
    
    // 3. MAGIC: ADD NEW SPOT TO MAHARASHTRA MAP boundaries
    const mapOverlay = document.querySelector('.complaint-pins');
    if (mapOverlay) {
        // Simulate coordinates constrained roughly to Maharashtra's shape on the map frame
        // Top (North/South): Keep between 20% and 80% height
        const randomTop = Math.floor(Math.random() * 60) + 20; 
        // Left (East/West): Keep between 15% and 85% width
        const randomLeft = Math.floor(Math.random() * 70) + 15;
        
        const newPin = document.createElement('div');
        // Add 'pulsating' class for heatmap effect
        newPin.className = `complaint-pin pulsating ${severity}`;
        // Place it based on simulated coordinates
        newPin.style.cssText = `top: ${randomTop}%; left: ${randomLeft}%;`;
        // Add tooltip
        newPin.innerHTML = `<span class="pin-tooltip">NEW: ${loc} (${severityDisplay})</span>`;
        
        mapOverlay.appendChild(newPin);
    }

    // 4. Reset Form UI
    event.target.reset();
    const textSpan = document.getElementById('uploadText');
    textSpan.innerText = 'Tap to Open Camera';
    textSpan.style.color = '#0369a1';
    textSpan.parentElement.style.borderColor = '#06b6d4';
    textSpan.parentElement.style.background = '#f0f9ff';
    
    // 5. Notify and redirect to Overview to see the new spot
    showNotification(`Success! Geolocation extracted. Heatmap updated on Maharashtra map.`);
    switchSection('overview');
}

// ===== CAMERA UI UPDATE =====
function updateCameraUI() {
    const textSpan = document.getElementById('uploadText');
    textSpan.innerText = 'Photo Captured Successfully! ✓';
    textSpan.style.color = '#16a34a';
    textSpan.parentElement.style.borderColor = '#16a34a';
    textSpan.parentElement.style.background = '#f0fdf4';
}

// ===== SUBMIT & UPDATE MAP LOGIC =====
function handleNewComplaint(event) {
    event.preventDefault(); // Stop page reload
    
    // 1. Get form values
    const loc = document.getElementById('newLocation').value;
    const severity = document.getElementById('newSeverity').value;
    const newId = '#CMP' + (Math.floor(Math.random() * 900) + 100);
    const severityDisplay = severity.charAt(0).toUpperCase() + severity.slice(1);
    
    // 2. Add to Complaints Table (if it exists)
    const tbody = document.getElementById('complaintsTableBody');
    if(tbody) {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${newId}</td>
            <td>${loc}</td>
            <td>Reported Pothole</td>
            <td><span class="severity-badge ${severity}">${severityDisplay}</span></td>
            <td><strong>Pending</strong></td>
            <td><span class="status-badge pending">Pending</span></td>
            <td><button class="action-btn" onclick="switchSection('complaint-details')">View Details</button></td>
        `;
        tbody.insertBefore(tr, tbody.firstChild);
    }
    
    // 3. MAGIC: ADD NEW SPOT TO THE MAP
    const mapOverlay = document.querySelector('.complaint-pins'); // Overview map
    if (mapOverlay) {
        // Generate a random position on the map for the demo
        const randomTop = Math.floor(Math.random() * 60) + 20; 
        const randomLeft = Math.floor(Math.random() * 60) + 20;
        
        const newPin = document.createElement('div');
        newPin.className = `complaint-pin ${severity}`;
        newPin.style.cssText = `top: ${randomTop}%; left: ${randomLeft}%; transform: scale(2); z-index: 100; transition: transform 0.5s ease;`;
        newPin.innerHTML = `<i class="fas fa-exclamation-triangle"></i><span class="pin-tooltip">NEW - ${loc}</span>`;
        
        mapOverlay.appendChild(newPin);
        
        // Make it pop, then settle
        setTimeout(() => {
            newPin.style.transform = 'scale(1)';
        }, 500);
    }

    // 4. Reset Form
    event.target.reset();
    const textSpan = document.getElementById('uploadText');
    textSpan.innerText = 'Tap to Open Camera';
    textSpan.style.color = '#0369a1';
    textSpan.parentElement.style.borderColor = '#06b6d4';
    textSpan.parentElement.style.background = '#f0f9ff';
    
    // 5. Notify and redirect to the Overview Map to see the new dot!
    showNotification(`Success! Map updated with new pothole at ${loc}`);
    switchSection('overview');

// ===== IMMEDIATE ACTION POPUP DETAILS =====
function showImmediateActionDetails(type) {
    let title = '';
    let message = '';
    
    if (type === 'severe') {
        title = 'Severe Faults Action Plan';
        message = `
            <div style="text-align: left; padding: 10px;">
                <h4 style="color: #dc2626; margin-bottom: 10px;"><i class="fas fa-exclamation-triangle"></i> 2 Critical Faults Require Immediate Action</h4>
                <ul style="list-style-type: none; padding: 0;">
                    <li style="margin-bottom: 10px; padding: 10px; background: #fee2e2; border-radius: 8px; border-left: 4px solid #dc2626;">
                        <strong>#CMP089: VIP Road</strong><br>
                        Major Sinkhole forming. <br><span style="color: #4b5563; font-size: 0.85rem;">Reported 2 hours ago. Contractor: RoadCare Solutions.</span>
                    </li>
                    <li style="padding: 10px; background: #fee2e2; border-radius: 8px; border-left: 4px solid #dc2626;">
                        <strong>#CMP042: Station Road</strong><br>
                        Deep Pothole causing traffic block. <br><span style="color: #4b5563; font-size: 0.85rem;">Reported 5 hours ago. Contractor: Urban Infra.</span>
                    </li>
                </ul>
            </div>
        `;
    } else if (type === 'maintenance') {
        title = 'Upcoming Maintenance Schedule';
        message = `
            <div style="text-align: left; padding: 10px;">
                <h4 style="color: #d97706; margin-bottom: 10px;"><i class="fas fa-wrench"></i> 20 Tasks Scheduled</h4>
                <ul style="list-style-type: none; padding: 0;">
                    <li style="margin-bottom: 10px; padding: 10px; background: #fef3c7; border-radius: 8px; border-left: 4px solid #d97706;">
                        <strong>Tomorrow, 10:00 AM: Hotgi Road</strong><br>
                        Scheduled resurfacing. Assigned to: Engineering Dept.
                    </li>
                    <li style="padding: 10px; background: #fef3c7; border-radius: 8px; border-left: 4px solid #d97706;">
                        <strong>Friday, 08:00 AM: Navi Peth</strong><br>
                        Crack sealing operations. Assigned to: RoadCare Solutions.
                    </li>
                </ul>
            </div>
        `;
    } else if (type === 'requests') {
        title = 'Open Work Requests';
        message = `
            <div style="text-align: left; padding: 10px;">
                <h4 style="color: #0284c7; margin-bottom: 10px;"><i class="fas fa-clipboard-list"></i> 80 Pending Requests</h4>
                <p style="margin-bottom: 8px;"><strong>Department Breakdown:</strong></p>
                <ul style="list-style-type: none; padding: 0;">
                    <li style="margin-bottom: 5px; padding: 8px 12px; background: #e0f2fe; border-radius: 6px; display: flex; justify-content: space-between;"><span>Engineering:</span> <strong>45 Active</strong></li>
                    <li style="margin-bottom: 5px; padding: 8px 12px; background: #e0f2fe; border-radius: 6px; display: flex; justify-content: space-between;"><span>Water Supply:</span> <strong>25 Active</strong></li>
                    <li style="padding: 8px 12px; background: #e0f2fe; border-radius: 6px; display: flex; justify-content: space-between;"><span>Traffic:</span> <strong>10 Active</strong></li>
                </ul>
            </div>
        `;
    }
    
    // Uses the existing notification UI system you already have built!
    showDetailedNotification(title, message);
}
// ===== COMPLAINT CARD RESOLVE LOGIC =====
// ===== COMPLAINT CARD RESOLVE & APP SYNC LOGIC =====
function resolveComplaintCard(btn, complaintId) {
    // 1. Change button appearance to "Done"
    btn.innerHTML = '<i class="fas fa-check-double"></i> Resolved Successfully';
    btn.style.background = '#f1f5f9';
    btn.style.color = '#10b981';
    btn.style.borderColor = '#cbd5e1';
    btn.style.boxShadow = 'none';
    btn.style.cursor = 'not-allowed';
    btn.onclick = null; // Prevent clicking again
    
    // 2. Change the status badge at the top of the details card
    const card = btn.closest('.complaint-card-view');
    const badge = card.querySelector('.status-badge');
    if (badge) {
        badge.className = 'status-badge resolved';
        badge.textContent = 'Resolved';
        badge.style.background = 'rgba(34, 197, 94, 0.1)';
        badge.style.color = '#16a34a';
    }

    // 3. Disable the duration inputs so they can't be edited after resolving
    const inputs = card.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.disabled = true;
        input.style.background = '#f1f5f9';
        input.style.color = '#94a3b8';
    });

    // 4. APP SYNC: Update the main Complaints Table!
    const tbody = document.getElementById('complaintsTableBody');
    if (tbody) {
        const rows = tbody.querySelectorAll('tr');
        rows.forEach(row => {
            const idCell = row.querySelector('td:first-child');
            // If we find the matching row ID in the table...
            if (idCell && idCell.textContent.trim() === complaintId) {
                row.setAttribute('data-status', 'resolved');
                const statusBadge = row.querySelector('.status-badge');
                if (statusBadge) {
                    statusBadge.className = 'status-badge resolved';
                    statusBadge.textContent = 'Resolved';
                    statusBadge.style.background = 'rgba(34, 197, 94, 0.1)';
                    statusBadge.style.color = '#16a34a';
                }
            }
        });
    }

    // 5. APP SYNC: Update the global overview numbers at the top!
    const resolvedStats = document.querySelectorAll('.stat-card:nth-child(2) .stat-number');
    const pendingStats = document.querySelectorAll('.stat-card:nth-child(3) .stat-number');
    
    // Add 1 to Resolved
    resolvedStats.forEach(stat => {
        stat.textContent = parseInt(stat.textContent) + 1;
    });
    // Subtract 1 from Pending
    pendingStats.forEach(stat => {
        const current = parseInt(stat.textContent);
        if (current > 0) stat.textContent = current - 1;
    });

    // 6. Show global success popup
    showNotification(`${complaintId} marked as resolved! System synced.`);
}

}