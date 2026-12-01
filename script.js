/* ============================================================
   THE BAKERY & CAFE — ALL DOM INTERACTIONS
   Modules 6 & 7 only: let/const, functions, arrays, objects,
   for...of, classList, textContent, addEventListener, setInterval.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* --------------------------------------------------------
       1. Mobile navigation toggle
       -------------------------------------------------------- */
    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const navLinksList = document.getElementById('nav-links-list');

    if (menuToggleBtn !== null && navLinksList !== null) {
        menuToggleBtn.addEventListener('click', function () {
            navLinksList.classList.toggle('open');
        });
    }

    /* --------------------------------------------------------
       3. Menu category filter (menu page only)
       -------------------------------------------------------- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    if (filterButtons.length > 0) {
        for (const button of filterButtons) {
            button.addEventListener('click', function () {
                for (const otherButton of filterButtons) {
                    otherButton.classList.remove('active');
                }
                button.classList.add('active');

                const chosenFilter = button.getAttribute('data-filter');

                for (const card of menuCards) {
                    const cardCategory = card.getAttribute('data-category');

                    if (chosenFilter === 'all' || cardCategory === chosenFilter) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                }
            });
        }
    }

    /* --------------------------------------------------------
       4. Back-to-top button (all pages)
       -------------------------------------------------------- */
    const backToTopButton = document.getElementById('back-to-top');

    if (backToTopButton !== null) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 300) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        });

        backToTopButton.addEventListener('click', function () {
            window.scrollTo(0, 0);
        });
    }

    /* --------------------------------------------------------
       5. Inquiry form feedback (contact page only)
       -------------------------------------------------------- */
    const inquiryButton = document.getElementById('inquiry-submit-btn');
    const formFeedback = document.getElementById('form-feedback');

    if (inquiryButton !== null && formFeedback !== null) {
        inquiryButton.addEventListener('click', function () {
            const fullName = document.getElementById('full-name');
            const mobile = document.getElementById('mobile-number');
            const preferredDate = document.getElementById('preferred-date');
            const confirmBox = document.getElementById('confirm-box');

            let message = '';

            if (fullName.value.trim().length < 2) {
                message = 'Please enter your full name (at least 2 characters).';
            } else if (mobile.value.trim().length !== 10 || isNaN(Number(mobile.value.trim()))) {
                message = 'Please enter a 10-digit mobile or WhatsApp number.';
            } else if (preferredDate.value.trim() === '') {
                message = 'Please add your preferred date (DD/MM/YYYY).';
            } else if (confirmBox.checked === false) {
                message = 'Please tick the confirmation checkbox before sending.';
            } else {
                message = `Thank you, ${fullName.value.trim()}! Your inquiry has been received. Our team will call or message you shortly to confirm.`;
            }

            formFeedback.textContent = message;
        });
    }

});
