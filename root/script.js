        // Banner background changer
        document.addEventListener('DOMContentLoaded', function() {
            const bannerButtons = document.querySelectorAll('.banner-controls button');
            const bannerBackgrounds = document.querySelectorAll('.banner-background');

            bannerButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const targetBg = this.getAttribute('data-bg');

                    // Remove active class from all buttons and backgrounds
                    bannerButtons.forEach(btn => btn.classList.remove('active'));
                    bannerBackgrounds.forEach(bg => bg.classList.remove('active'));

                    // Add active class to clicked button and corresponding background
                    this.classList.add('active');
                    document.getElementById(targetBg).classList.add('active');
                });
            });

            // Auto change banner background every 5 seconds
            let currentBg = 0;
            setInterval(() => {
                bannerButtons[currentBg].classList.remove('active');
                bannerBackgrounds[currentBg].classList.remove('active');

                currentBg = (currentBg + 1) % bannerButtons.length;

                bannerButtons[currentBg].classList.add('active');
                bannerBackgrounds[currentBg].classList.add('active');
            }, 5000);
        });