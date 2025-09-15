// Global state
let currentUser = null;
let isLoggedIn = false;

// DOM Elements
const loginPage = document.getElementById('loginPage');
const dashboardPage = document.getElementById('dashboardPage');
const loginForm = document.getElementById('loginForm');
const hamburgerMenu = document.getElementById('hamburgerMenu');
const sidebar = document.getElementById('sidebar');
const navItems = document.querySelectorAll('.nav-item');
const contentSections = document.querySelectorAll('.content-section');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    setupAnimations();
});

function initializeApp() {
    // Check if user is already logged in (localStorage)
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showDashboard();
    } else {
        showLogin();
    }
}

function setupEventListeners() {
    // Login form submission
    loginForm.addEventListener('submit', handleLogin);
    
    // Navigation items
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const page = item.getAttribute('data-page');
            navigateToPage(page);
        });
    });
    
    // Hamburger menu toggle
    hamburgerMenu.addEventListener('click', toggleSidebar);
    
    // User profile dropdown (logout functionality)
    const userProfile = document.getElementById('userProfile');
    userProfile.addEventListener('click', showUserMenu);
    
    // Quiz buttons
    setupQuizButtons();
    
    // Challenge buttons
    setupChallengeButtons();
    
    // Module buttons
    setupModuleButtons();
    
    // Community interactions
    setupCommunityInteractions();
    
    // Badge interactions
    setupBadgeInteractions();
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Show loading state
    const loginBtn = document.querySelector('.login-btn');
    const originalText = loginBtn.innerHTML;
    loginBtn.innerHTML = '<div class="loading"></div> Signing In...';
    loginBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        if (email && password) {
            // Mock successful login
            currentUser = {
                id: 1,
                name: 'John Doe',
                email: email,
                avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
                ecoPoints: 2450,
                coursesCompleted: 12,
                badges: 8,
                rank: 3
            };
            
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            showDashboard();
        } else {
            // Reset button
            loginBtn.innerHTML = originalText;
            loginBtn.disabled = false;
            showNotification('Please enter valid credentials', 'error');
        }
    }, 1500);
}

function showLogin() {
    loginPage.style.display = 'flex';
    dashboardPage.style.display = 'none';
    isLoggedIn = false;
}

function showDashboard() {
    loginPage.style.display = 'none';
    dashboardPage.style.display = 'block';
    isLoggedIn = true;
    
    // Update user info in header
    updateUserInfo();
    
    // Show dashboard by default
    navigateToPage('dashboard');
}

function updateUserInfo() {
    if (currentUser) {
        const userProfileElements = document.querySelectorAll('.user-profile span');
        userProfileElements.forEach(el => {
            el.textContent = currentUser.name;
        });
        
        const userAvatars = document.querySelectorAll('.user-profile img');
        userAvatars.forEach(img => {
            img.src = currentUser.avatar;
        });
    }
}

function navigateToPage(page) {
    // Update active nav item
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-page') === page) {
            item.classList.add('active');
        }
    });
    
    // Show corresponding content section
    contentSections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(page + 'Content');
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Close sidebar on mobile
    if (window.innerWidth <= 1024) {
        sidebar.classList.remove('open');
    }
}

function toggleSidebar() {
    sidebar.classList.toggle('open');
}

function showUserMenu() {
    const menu = document.createElement('div');
    menu.className = 'user-menu';
    menu.innerHTML = `
        <div class="user-menu-content">
            <div class="user-menu-header">
                <img src="${currentUser.avatar}" alt="Profile">
                <div>
                    <h4>${currentUser.name}</h4>
                    <p>${currentUser.email}</p>
                </div>
            </div>
            <div class="user-menu-actions">
                <button onclick="navigateToPage('profile')">
                    <i class="fas fa-user"></i> Profile
                </button>
                <button onclick="logout()">
                    <i class="fas fa-sign-out-alt"></i> Logout
                </button>
            </div>
        </div>
    `;
    
    // Add menu styles
    const style = document.createElement('style');
    style.textContent = `
        .user-menu {
            position: fixed;
            top: 70px;
            right: 24px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            min-width: 250px;
            animation: slideDown 0.3s ease-out;
        }
        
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
        
        .user-menu-content {
            padding: 20px;
        }
        
        .user-menu-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 16px;
            padding-bottom: 16px;
            border-bottom: 1px solid #e5e7eb;
        }
        
        .user-menu-header img {
            width: 48px;
            height: 48px;
            border-radius: 50%;
            object-fit: cover;
        }
        
        .user-menu-header h4 {
            font-weight: 600;
            color: #1f2937;
            margin-bottom: 2px;
        }
        
        .user-menu-header p {
            color: #6b7280;
            font-size: 14px;
        }
        
        .user-menu-actions {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }
        
        .user-menu-actions button {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px;
            background: none;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            transition: background 0.3s ease;
            text-align: left;
            width: 100%;
        }
        
        .user-menu-actions button:hover {
            background: #f3f4f6;
        }
        
        .user-menu-actions button i {
            width: 16px;
            color: #6b7280;
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(menu);
    
    // Close menu when clicking outside
    setTimeout(() => {
        document.addEventListener('click', function closeMenu(e) {
            if (!menu.contains(e.target) && !document.getElementById('userProfile').contains(e.target)) {
                menu.remove();
                style.remove();
                document.removeEventListener('click', closeMenu);
            }
        });
    }, 100);
}

function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    showLogin();
    
    // Remove any open menus
    const userMenu = document.querySelector('.user-menu');
    if (userMenu) {
        userMenu.remove();
    }
    
    showNotification('Successfully logged out', 'success');
}

function setupQuizButtons() {
    const quizButtons = document.querySelectorAll('.quiz-btn');
    quizButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const quizCard = this.closest('.quiz-card');
            const quizTitle = quizCard.querySelector('h3').textContent;
            
            // Simulate quiz start
            this.innerHTML = '<div class="loading"></div> Starting...';
            this.disabled = true;
            
            setTimeout(() => {
                showNotification(`Starting "${quizTitle}" quiz!`, 'success');
                this.innerHTML = 'Start Quiz';
                this.disabled = false;
            }, 2000);
        });
    });
}

function setupChallengeButtons() {
    const challengeButtons = document.querySelectorAll('.challenge-btn');
    challengeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const challengeCard = this.closest('.challenge-card');
            const challengeTitle = challengeCard.querySelector('h3').textContent;
            
            // Simulate joining challenge
            this.innerHTML = '<div class="loading"></div> Joining...';
            this.disabled = true;
            
            setTimeout(() => {
                showNotification(`Successfully joined "${challengeTitle}"!`, 'success');
                challengeCard.classList.add('active');
                challengeCard.querySelector('.challenge-status').textContent = 'Active';
                this.style.display = 'none';
                
                // Add progress circle
                const progressHTML = `
                    <div class="challenge-progress">
                        <div class="progress-circle">
                            <svg viewBox="0 0 36 36">
                                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#e5e7eb" stroke-width="2"/>
                                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="0, 100"/>
                            </svg>
                            <div class="progress-text">0%</div>
                        </div>
                        <div class="progress-details">
                            <span>Just started!</span>
                            <span>+300 Eco-Points</span>
                        </div>
                    </div>
                `;
                challengeCard.querySelector('p').insertAdjacentHTML('afterend', progressHTML);
            }, 2000);
        });
    });
}

function setupModuleButtons() {
    const moduleButtons = document.querySelectorAll('.module-btn');
    moduleButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const moduleCard = this.closest('.module-card');
            const moduleTitle = moduleCard.querySelector('h3').textContent;
            
            // Simulate module start/continue
            this.innerHTML = '<div class="loading"></div> Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                showNotification(`Opening "${moduleTitle}" module!`, 'success');
                this.innerHTML = 'Continue Learning';
                this.disabled = false;
            }, 1500);
        });
    });
}

function setupCommunityInteractions() {
    // Like buttons
    const likeButtons = document.querySelectorAll('.feed-actions button:first-child');
    likeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const currentLikes = parseInt(this.textContent.trim());
            this.innerHTML = `<i class="fas fa-heart"></i> ${currentLikes + 1}`;
            this.style.color = '#ef4444';
            showNotification('Post liked!', 'success');
        });
    });
    
    // Comment buttons
    const commentButtons = document.querySelectorAll('.feed-actions button:nth-child(2)');
    commentButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Comment feature coming soon!', 'info');
        });
    });
    
    // Share buttons
    const shareButtons = document.querySelectorAll('.feed-actions button:last-child');
    shareButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Post shared!', 'success');
        });
    });
    
    // New post button
    const newPostBtn = document.querySelector('.new-post-btn');
    if (newPostBtn) {
        newPostBtn.addEventListener('click', function() {
            showNotification('Create post feature coming soon!', 'info');
        });
    }
    
    // Group items
    const groupItems = document.querySelectorAll('.group-item');
    groupItems.forEach(item => {
        item.addEventListener('click', function() {
            const groupName = this.querySelector('h4').textContent;
            showNotification(`Opening ${groupName} group!`, 'success');
        });
    });
    
    // Topic items
    const topicItems = document.querySelectorAll('.topic-item');
    topicItems.forEach(item => {
        item.addEventListener('click', function() {
            const topic = this.textContent;
            showNotification(`Exploring ${topic} topic!`, 'success');
        });
    });
}

function setupBadgeInteractions() {
    const badgeCards = document.querySelectorAll('.badge-card');
    badgeCards.forEach(card => {
        card.addEventListener('click', function() {
            if (!this.classList.contains('locked')) {
                const badgeName = this.querySelector('h3').textContent;
                showNotification(`Viewing "${badgeName}" badge details!`, 'info');
            }
        });
    });
}

function setupAnimations() {
    // Animate progress bars on page load
    setTimeout(() => {
        const progressBars = document.querySelectorAll('.progress-fill');
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        });
    }, 500);
    
    // Animate stats on dashboard load
    animateStats();
    
    // Setup intersection observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    });
    
    // Observe all cards for animation
    const cards = document.querySelectorAll('.stat-card, .quiz-card, .module-card, .challenge-card, .badge-card');
    cards.forEach(card => observer.observe(card));
}

function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-info h3, .points-total, .streak-number');
    statNumbers.forEach(stat => {
        const finalValue = parseInt(stat.textContent.replace(/[^\d]/g, ''));
        if (finalValue) {
            animateNumber(stat, 0, finalValue, 2000);
        }
    });
}

function animateNumber(element, start, end, duration) {
    const startTime = performance.now();
    const originalText = element.textContent;
    
    function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(start + (end - start) * easeOutQuart(progress));
        
        if (originalText.includes('#')) {
            element.textContent = '#' + current;
        } else if (originalText.includes(',')) {
            element.textContent = current.toLocaleString();
        } else {
            element.textContent = current;
        }
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        }
    }
    
    requestAnimationFrame(updateNumber);
}

function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icon = type === 'success' ? 'check-circle' : 
                 type === 'error' ? 'exclamation-circle' : 
                 'info-circle';
    
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add notification styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 90px;
                right: 24px;
                background: white;
                padding: 16px 20px;
                border-radius: 12px;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
                display: flex;
                align-items: center;
                gap: 12px;
                z-index: 1000;
                min-width: 300px;
                animation: slideInRight 0.3s ease-out;
                border-left: 4px solid #10b981;
            }
            
            .notification-success {
                border-left-color: #10b981;
            }
            
            .notification-error {
                border-left-color: #ef4444;
            }
            
            .notification-info {
                border-left-color: #3b82f6;
            }
            
            .notification i:first-child {
                color: #10b981;
                font-size: 18px;
            }
            
            .notification-error i:first-child {
                color: #ef4444;
            }
            
            .notification-info i:first-child {
                color: #3b82f6;
            }
            
            .notification span {
                flex: 1;
                font-weight: 500;
                color: #374151;
            }
            
            .notification-close {
                background: none;
                border: none;
                color: #9ca3af;
                cursor: pointer;
                padding: 4px;
                border-radius: 4px;
                transition: color 0.3s ease;
            }
            
            .notification-close:hover {
                color: #6b7280;
            }
            
            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(100%);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideInRight 0.3s ease-out reverse';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
    
    // Manual close
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
}

// Simulate real-time updates
function simulateRealTimeUpdates() {
    if (!isLoggedIn) return;
    
    // Randomly update eco-points
    setInterval(() => {
        if (currentUser && Math.random() > 0.7) {
            currentUser.ecoPoints += Math.floor(Math.random() * 50) + 10;
            
            // Update displayed points
            const pointsElements = document.querySelectorAll('.points-total');
            pointsElements.forEach(el => {
                el.textContent = currentUser.ecoPoints.toLocaleString();
            });
            
            // Update stats
            const statElements = document.querySelectorAll('.stat-info h3');
            if (statElements[1]) {
                statElements[1].textContent = currentUser.ecoPoints.toLocaleString();
            }
            
            showNotification(`+${Math.floor(Math.random() * 50) + 10} Eco-Points earned!`, 'success');
        }
    }, 30000); // Every 30 seconds
}

// Enhanced interactions for better UX
function setupEnhancedInteractions() {
    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Enhanced hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('.stat-card, .quiz-card, .module-card, .challenge-card, .badge-card');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px) scale(1.02)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Initialize enhanced interactions
document.addEventListener('DOMContentLoaded', function() {
    setupEnhancedInteractions();
    simulateRealTimeUpdates();
});

// Handle window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 1024) {
        sidebar.classList.remove('open');
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case '1':
                e.preventDefault();
                navigateToPage('dashboard');
                break;
            case '2':
                e.preventDefault();
                navigateToPage('quizzes');
                break;
            case '3':
                e.preventDefault();
                navigateToPage('profile');
                break;
            case '/':
                e.preventDefault();
                document.querySelector('.search-bar input').focus();
                break;
        }
    }
    
    if (e.key === 'Escape') {
        // Close any open menus
        const userMenu = document.querySelector('.user-menu');
        if (userMenu) {
            userMenu.remove();
        }
        
        // Close sidebar on mobile
        if (window.innerWidth <= 1024) {
            sidebar.classList.remove('open');
        }
    }
});

// Search functionality
document.querySelector('.search-bar input').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    
    if (searchTerm.length > 2) {
        // Simulate search results
        console.log('Searching for:', searchTerm);
        // In a real app, this would filter content or make API calls
    }
});

// Progressive Web App features
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Service worker registration would go here
        console.log('PWA features ready');
    });
}

// Export functions for global access
window.navigateToPage = navigateToPage;
window.logout = logout;
window.showNotification = showNotification;