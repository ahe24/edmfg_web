// Header loader and initialization script
function loadHeader() {
    // Load the header HTML
    fetch('header.html')
        .then(res => res.text())
        .then(html => {
            const placeholder = document.getElementById('header-placeholder');
            if (placeholder) {
                // Set the HTML content instead of replacing the entire element
                placeholder.innerHTML = html;
                // Add loaded class for smooth transition
                placeholder.classList.add('loaded');

                // Initialize header functionality after main.js is loaded
                if (typeof initializeHeader === 'function') {
                    initializeHeader();
                }
            }
        })
        .catch(error => {
            console.error('Error loading header:', error);
            // Show placeholder even on error
            const placeholder = document.getElementById('header-placeholder');
            if (placeholder) {
                placeholder.classList.add('loaded');
            }
        });
}

// Mobile navigation HTML that should be added to each page
function addMobileNavigation() {
    const mobileNavHTML = `
        <!-- Mobile Navigation Overlay -->
        <div class="mobile-nav" id="mobileNav">
            <div class="mobile-nav-menu">
                <div class="mobile-nav-item">
                    <button class="mobile-nav-toggle" data-target="company-dropdown">
                        회사소개
                    </button>
                    <div class="mobile-dropdown" id="company-dropdown">
                        <a href="company_overview.html" class="mobile-dropdown-item">회사개요</a>
                        <a href="ceo_message.html" class="mobile-dropdown-item">대표인사말</a>
                    </div>
                </div>

                <div class="mobile-nav-item">
                    <button class="mobile-nav-toggle" data-target="products-dropdown">
                        제품
                    </button>
                    <div class="mobile-dropdown" id="products-dropdown">
                        <a href="questa_products_webpage.html" class="mobile-dropdown-item">Questa Product Portfolio</a>
                        <a href="prodesign_systems.html" class="mobile-dropdown-item">PRODESIGN Systems</a>
                        <a href="coventor_platform.html" class="mobile-dropdown-item">COVENTOR Platform</a>
                        <a href="concept_engineering.html" class="mobile-dropdown-item">CONCEPT ENGINEERING</a>
                    </div>
                </div>

                <div class="mobile-nav-item">
                    <button class="mobile-nav-toggle" data-target="solutions-dropdown">
                        솔루션
                    </button>
                    <div class="mobile-dropdown" id="solutions-dropdown">
                        <a href="do254_compliance.html" class="mobile-dropdown-item">DO-254 Compliance</a>
                        <a href="verification_services.html" class="mobile-dropdown-item">Verification Services</a>
                    </div>
                </div>

                <div class="mobile-nav-item">
                    <button class="mobile-nav-toggle" data-target="services-dropdown">
                        서비스
                    </button>
                    <div class="mobile-dropdown" id="services-dropdown">
                        <a href="technical_consulting.html" class="mobile-dropdown-item">기술컨설팅</a>
                        <a href="system_integration.html" class="mobile-dropdown-item">시스템통합</a>
                        <a href="training.html" class="mobile-dropdown-item">교육훈련</a>
                    </div>
                </div>

                <div class="mobile-nav-item">
                    <a href="contact.html" class="mobile-nav-link">문의하기</a>
                </div>
            </div>
        </div>
    `;

    // Add mobile navigation to the page
    const header = document.querySelector('.header');
    if (header && !document.getElementById('mobileNav')) {
        header.insertAdjacentHTML('afterend', mobileNavHTML);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadHeader();
    addMobileNavigation();
});