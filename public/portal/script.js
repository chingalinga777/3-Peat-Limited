class PortalDashboard {
    constructor() {
        this.sessionId = localStorage.getItem('portalSessionId');
        this.loadingState = document.getElementById('loading-state');
        this.errorState = document.getElementById('error-state');
        this.portalContent = document.getElementById('portal-content');
        this.errorMessage = document.getElementById('error-message');
        this.retryButton = document.getElementById('retry-button');
        this.logoutButton = document.getElementById('logout-button');
        this.clientLogo = document.getElementById('client-logo');
        this.welcomeMessage = document.getElementById('welcome-message');
        this.resourcesGrid = document.getElementById('resources-grid');
        
        this.init();
    }

    init() {
        if (!this.sessionId) {
            this.redirectToLogin();
            return;
        }

        this.setupEventListeners();
        this.loadPortalData();
    }

    setupEventListeners() {
        this.retryButton.addEventListener('click', () => {
            this.loadPortalData();
        });

        this.logoutButton.addEventListener('click', () => {
            this.logout();
        });
    }

    async loadPortalData() {
        this.showLoading();

        try {
            const response = await fetch('/api/portal/data', {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${this.sessionId}`,
                    'Content-Type': 'application/json'
                }
            });

            if (response.status === 401) {
                // Session expired or invalid
                this.redirectToLogin();
                return;
            }

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();
            this.renderPortalData(data);
            this.showContent();

        } catch (error) {
            console.error('Failed to load portal data:', error);
            this.showError('Failed to load your resources. Please check your connection and try again.');
        }
    }

    renderPortalData(data) {
        // Update welcome message and logo
        this.welcomeMessage.textContent = `Welcome, ${data.clientName}!`;
        
        if (data.logoUrl) {
            this.clientLogo.src = data.logoUrl;
            this.clientLogo.alt = `${data.clientName} Logo`;
            this.clientLogo.style.display = 'block';
        } else {
            this.clientLogo.style.display = 'none';
        }

        // Render resources
        this.renderResources(data.resources);
    }

    renderResources(resources) {
        if (!resources || resources.length === 0) {
            this.resourcesGrid.innerHTML = `
                <div class="empty-state">
                    <h3>No Resources Available</h3>
                    <p>Your resources will appear here when they become available.</p>
                </div>
            `;
            return;
        }

        this.resourcesGrid.innerHTML = resources.map(resource => {
            const fileType = this.getFileType(resource.url);
            const icon = this.getResourceIcon(fileType);
            
            return `
                <a href="${resource.url}" target="_blank" rel="noopener noreferrer" class="resource-card">
                    <div class="resource-icon">${icon}</div>
                    <h3 class="resource-title">${this.escapeHtml(resource.title)}</h3>
                    <p class="resource-description">
                        ${resource.description ? this.escapeHtml(resource.description) : 'Click to access this resource'}
                    </p>
                    <div class="resource-meta">
                        <span class="resource-type">${fileType.toUpperCase()}</span>
                        <span class="resource-arrow">→</span>
                    </div>
                </a>
            `;
        }).join('');
    }

    getFileType(url) {
        const extension = url.split('.').pop()?.toLowerCase();
        
        const typeMap = {
            'pdf': 'pdf',
            'doc': 'document',
            'docx': 'document',
            'xls': 'spreadsheet',
            'xlsx': 'spreadsheet',
            'ppt': 'presentation',
            'pptx': 'presentation',
            'zip': 'archive',
            'rar': 'archive',
            'txt': 'text',
            'csv': 'data'
        };

        return typeMap[extension] || 'file';
    }

    getResourceIcon(fileType) {
        const iconMap = {
            'pdf': '📄',
            'document': '📝',
            'spreadsheet': '📊',
            'presentation': '📋',
            'archive': '📦',
            'text': '📄',
            'data': '💾',
            'file': '📁'
        };

        return iconMap[fileType] || '📁';
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    async logout() {
        try {
            await fetch('/api/portal/logout', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.sessionId}`,
                    'Content-Type': 'application/json'
                }
            });
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            localStorage.removeItem('portalSessionId');
            this.redirectToLogin();
        }
    }

    redirectToLogin() {
        window.location.href = '/portal/login';
    }

    showLoading() {
        this.loadingState.style.display = 'flex';
        this.errorState.style.display = 'none';
        this.portalContent.style.display = 'none';
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.loadingState.style.display = 'none';
        this.errorState.style.display = 'flex';
        this.portalContent.style.display = 'none';
    }

    showContent() {
        this.loadingState.style.display = 'none';
        this.errorState.style.display = 'none';
        this.portalContent.style.display = 'block';
    }
}

// Initialize the portal when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortalDashboard();
});

// Handle browser back/forward navigation
window.addEventListener('popstate', () => {
    const sessionId = localStorage.getItem('portalSessionId');
    if (!sessionId) {
        window.location.href = '/portal/login';
    }
});