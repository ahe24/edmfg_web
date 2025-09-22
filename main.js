function initializeHeader() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNav = document.getElementById('mobileNav');
    const mobileNavClose = document.getElementById('mobileNavClose');
    const mobileNavToggles = document.querySelectorAll('.mobile-nav-toggle');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            if (mobileNav) mobileNav.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (mobileNavClose) {
        mobileNavClose.addEventListener('click', function() {
            if (mobileNav) mobileNav.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    if (mobileNav) {
        mobileNav.addEventListener('click', function(e) {
            if (e.target === mobileNav) {
                mobileNav.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    mobileNavToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const targetDropdown = document.getElementById(targetId);

            if (targetDropdown) {
                document.querySelectorAll('.mobile-dropdown').forEach(dropdown => {
                    if (dropdown !== targetDropdown) {
                        dropdown.classList.remove('active');
                        if (dropdown.previousElementSibling) {
                            dropdown.previousElementSibling.classList.remove('active');
                        }
                    }
                });

                targetDropdown.classList.toggle('active');
                this.classList.toggle('active');
            }
        });
    });

    document.querySelectorAll('.nav-item').forEach(item => {
        const dropdown = item.querySelector('.dropdown');
        if (dropdown) {
            item.addEventListener('mouseenter', function() {
                dropdown.style.opacity = '1';
                dropdown.style.visibility = 'visible';
            });

            item.addEventListener('mouseleave', function() {
                dropdown.style.opacity = '0';
                dropdown.style.visibility = 'hidden';
            });
        }
    });

    document.addEventListener('click', function(e) {
        if (!e.target.closest('.nav-item')) {
            document.querySelectorAll('.dropdown').forEach(dropdown => {
                dropdown.style.opacity = '0';
                dropdown.style.visibility = 'hidden';
            });
        }
    });

    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            if (mobileNav) mobileNav.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}
