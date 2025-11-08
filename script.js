    document.addEventListener('DOMContentLoaded', () => {
        
        // --- Your existing elements ---
        const menuBtn = document.getElementById('menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const iconOpen = document.getElementById('menu-icon-open');
        const iconClose = document.getElementById('menu-icon-close');

        // --- Your existing button click listener ---
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            iconOpen.classList.toggle('hidden');
            iconClose.classList.toggle('hidden');
        });

        // --- NEW: Add "click outside" listener ---
        document.addEventListener('click', (event) => {
            // Check if the menu is currently open
            const isMenuOpen = !mobileMenu.classList.contains('hidden');

            // Check if the click was on the button or one of its children
            const isClickOnButton = menuBtn.contains(event.target);
            
            // Check if the click was inside the menu or one of its children
            const isClickInsideMenu = mobileMenu.contains(event.target);

            // If the menu is open AND the click was NOT on the button AND NOT in the menu...
            if (isMenuOpen && !isClickOnButton && !isClickInsideMenu) {
                
                // ...then close the menu.
                mobileMenu.classList.add('hidden');
                iconOpen.classList.remove('hidden');
                iconClose.classList.add('hidden');
            }
        });
    });