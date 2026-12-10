// TM Academy 共用選單
const academyHeader = `<header class="bg-white/95 backdrop-blur-sm shadow-sm fixed w-full z-50 border-b border-tmBorder">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-20">
                <a href="/" class="flex-shrink-0 flex items-center cursor-pointer gap-3 route-link" style="pointer-events: auto;">
                    <img src="TC Logo.png" alt="TC Logo" class="h-10 w-auto">
                    <span class="text-lg font-bold text-black tracking-wide">
                        TM Academy
                    </span>
                </a>
                
                <nav class="hidden lg:flex space-x-8 items-center">
                    <a href="/about" class="nav-item route-link" data-page="about">About</a>
                    <a href="/product" class="nav-item route-link" data-page="product">Product</a>
                    <a href="/certification" class="nav-item route-link" data-page="certification">Certification</a>
                    <a href="/partnership" class="nav-item route-link" data-page="partnership">Industry-Academy Cooperation</a>
                    <a href="/competition" class="nav-item route-link" data-page="competition">Competition</a>
                    <a href="https://moodle.tm-robot.com/mymoodle/login/index.php" target="_blank" rel="noopener noreferrer" class="nav-item flex items-center gap-1 text-tmGreen hover:text-green-700" style="pointer-events: auto;">
                        <i class="fas fa-graduation-cap"></i> Online Training
                    </a>
                    <a href="/contact" class="px-6 py-2 rounded-full border-2 border-tmGreen text-tmGreen font-bold hover:bg-tmGreen hover:text-white transition duration-300 font-noto route-link" data-page="contact">
                        Contact Us
                    </a>
                </nav>

                <div class="lg:hidden">
                    <button onclick="toggleMobileMenu()" class="text-gray-500 hover:text-tmGreen focus:outline-none p-2">
                        <i class="fas fa-bars text-2xl"></i>
                    </button>
                </div>
            </div>
        </div>

        <div id="mobile-menu" class="hidden lg:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg font-noto">
            <div class="px-4 pt-2 pb-6 space-y-2 flex flex-col">
                <a href="/about" class="text-left py-3 border-b border-gray-100 text-gray-600 route-link">About</a>
                <a href="/product" class="text-left py-3 border-b border-gray-100 text-gray-600 route-link">Product</a>
                <a href="/certification" class="text-left py-3 border-b border-gray-100 text-gray-600 route-link">Certification</a>
                <a href="/partnership" class="text-left py-3 border-b border-gray-100 text-gray-600 route-link">Industry-Academy Cooperation</a>
                <a href="/competition" class="text-left py-3 border-b border-gray-100 text-gray-600 route-link">Competition</a>
                <a href="https://moodle.tm-robot.com/mymoodle/login/index.php" target="_blank" rel="noopener noreferrer" class="text-left py-3 border-b border-gray-100 text-tmGreen font-bold"><i class="fas fa-graduation-cap"></i> Online Training</a>
                <a href="/contact" class="text-left py-3 text-tmGreen font-bold route-link">Contact Us</a>
            </div>
        </div>
    </header>`;

// TM Academy 共用頁尾
const academyFooter = `<footer class="bg-gray-900 text-gray-400 py-8 text-center text-sm">
        <div class="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-center items-center gap-16">
            <div class="flex flex-col items-center md:items-start gap-6">
                <div class="flex items-center gap-6 bg-white/10 p-3 rounded-lg">
                    <img src="TM Logo.png" alt="TM Logo" class="h-10 w-auto">
                    <img src="TC Logo.png" alt="TC Logo" class="h-10 w-auto">
                </div>
                <div class="space-x-6 text-2xl flex items-center">
                    <a href="https://www.facebook.com/tmtrainingcenter" target="_blank" rel="noopener noreferrer" class="hover:text-white transition text-[#1877F2]"><i class="fab fa-facebook"></i></a>
                    <a href="https://www.youtube.com/@TMAcademy_TMTC" target="_blank" rel="noopener noreferrer" class="hover:text-white transition text-[#FF0000]"><i class="fab fa-youtube"></i></a>
                    <a href="https://www.linkedin.com/company/103867037" target="_blank" rel="noopener noreferrer" class="hover:text-white transition text-[#0077B5]"><i class="fab fa-linkedin"></i></a>
                    <a href="https://moodle.tm-robot.com/mymoodle/login/index.php" target="_blank" rel="noopener noreferrer" class="hover:text-white transition text-tmGreen" title="Online Training"><i class="fas fa-graduation-cap"></i></a>
                </div>
            </div>
            
            <div class="flex-shrink-0">
                 <img src="images/Skill for one.png" alt="Skill for one" class="h-64 w-auto">
            </div>
        </div>
        
        <div class="mt-8 border-t border-gray-800 pt-8">
            <span>&copy; Techman Robot | Global Training & Academic Collaboration Center</span>
        </div>
    </footer>`;

if (window.tailwind) {
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        tmGreen: '#77BC1F', 
                        tmRed: '#E60012',
                        tmDark: '#2d2d2d',
                        tmText: '#4b5563',
                        tmLight: '#f9fafb',
                        tmBorder: '#e5e7eb',
                    },
                    fontFamily: {
                        sans: ['Noto Sans TC', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
                        noto: ['Noto Sans TC', 'sans-serif'],
                    }
                }
            }
        }
    }


    function showPage(pageId, updateHistory = true) {
        if (updateHistory && !document.getElementById(pageId) && ['home','about','product','certification','partnership','competition','contact'].includes(pageId)) {
            window.location.assign(pageId === 'home' ? '/' : '/' + pageId);
            return;
        }
        document.querySelectorAll('.page-section').forEach(el => el.classList.remove('active'));
        document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
        
        const safePageId = document.getElementById(pageId) ? pageId : (document.getElementById('competition') ? 'competition' : 'home');
        const target = document.getElementById(safePageId);
        
        if (target) {
            target.classList.add('active');
            
            target.style.animation = 'none';
            target.offsetHeight; /* trigger reflow */
            target.style.animation = 'fadeIn 0.4s ease-out';
        }

        const navBtn = document.querySelector(`.nav-item[data-page="${safePageId}"]`);
        if (navBtn) navBtn.classList.add('active');

        if (updateHistory) {
            const newUrl = safePageId === 'home' ? '/' : '/' + safePageId;
            if (window.location.pathname !== newUrl) {
                history.pushState({page: safePageId}, "", newUrl);
            }
        }
        
        window.scrollTo(0, 0);
    }

    function toggleMobileMenu() {
        const menu = document.getElementById('mobile-menu');
        menu.classList.toggle('hidden');
    }

    window.onpopstate = function(event) {
        const path = window.location.pathname.replace(/^\/+|\/+$/g, ''); 
        showPage(path || 'home', false); 
    };

    document.addEventListener('DOMContentLoaded', () => {
        document.getElementById('academy-header').outerHTML = academyHeader;
        document.getElementById('academy-footer').outerHTML = academyFooter;
        if (window.location.pathname === '/' && window.location.hash === '#competition') {
            window.location.replace('/competition' + window.location.search);
            return;
        }
        let path = window.location.pathname.replace(/^\/+|\/+$/g, ''); 
        if (!path) {
            path = window.location.hash.substring(1);
        }

        const initialPage = path || 'home';
        showPage(initialPage, false);

        // 漸進式浮現動畫 (Scroll Reveal)
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.timeline-item').forEach(item => {
            observer.observe(item);
        });

        // 表單處理邏輯
        const form = document.getElementById('contactForm');
        if (form) {
            form.addEventListener('submit', async function(e) {
                e.preventDefault(); 

                const submitBtn = form.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.innerText;
                
                submitBtn.disabled = true;
                submitBtn.innerText = 'Sending...';

                const data = new FormData(form);

                try {
                    const response = await fetch(form.action, {
                        method: form.method,
                        body: data,
                        headers: {
                            'Accept': 'application/json'
                        }
                    });

                    if (response.ok) {
                        Swal.fire({
                            title: 'Success!',
                            text: 'Your message has been sent successfully.',
                            icon: 'success',
                            confirmButtonColor: '#77BC1F'
                        });
                        form.reset(); 
                    } else {
                        const errorData = await response.json();
                        console.error('Formspree Error:', errorData);
                        Swal.fire({
                            title: 'Oops!',
                            text: 'Something went wrong. Please try again later.',
                            icon: 'error',
                            confirmButtonColor: '#E60012'
                        });
                    }
                } catch (error) {
                    console.error('Network Error:', error);
                    Swal.fire({
                        title: 'Error',
                        text: 'Network error. Please check your connection.',
                        icon: 'error',
                        confirmButtonColor: '#E60012'
                    });
                } finally {
                    submitBtn.disabled = false;
                    submitBtn.innerText = originalBtnText;
                }
            });
        }
    });
