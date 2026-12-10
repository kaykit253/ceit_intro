document.addEventListener('DOMContentLoaded', () => {

    // ================= LANGUAGE STATE =================
    let isEnglish = true;

    // ================= PRESENTATION LOGIC (Bilingual Data) =================
    const pptData = [
        { 
            titleEn: "Warmly Welcome to CEIT", 
            titleMm: "CEIT မှ နွေးထွေးစွာကြိုဆိုပါတယ်",
            descEn: "Department of Computer Engineering and Information Technology.<br><br>Ma Kay Zarchi Nwe,<br> VI Year.", 
            descMm: "ကွန်ပျူတာအင်ဂျင်နီယာနှင့် သတင်းအချက်အလက်နည်းပညာဌာန။<br><br> မကေဇာခြည်နွယ်, VI Year",
            listEn: [],
            listMm: [],
            icon: null, 
            image: "assets/images/tgo.png" 
        },
        { 
            titleEn: "What is CEIT?", 
            titleMm: "CEIT ဆိုတာဘာလဲ?",
            descEn: "CEIT combines Computer Engineering and Information Technology into one engineering discipline.", 
            descMm: "Computer Engineering နှင့် Information Technology ကို ပေါင်းစပ်ထားတဲ့ အင်ဂျင်နီယာပညာရပ် ဖြစ်ပါတယ်။",
            listEn: [],
            listMm: [],
            icon: null,
            image: "assets/images/ceit_2.jpeg" 
        },
        { 
            titleEn: "Fields of Lives", 
            titleMm: "IT နှင့် အတူ",
            descEn: "Key areas where IT is essential:", 
            descMm: "IT ရဲ့အသုံးချ နေရာများ -",
            listEn: ["Education & Healthcare", "Banking & Finance", "Transportation & E-Business", "Entertainment", "Agriculture", "Government Services", "Home Automation", "Smart Cities"],
            listMm: ["Education & Healthcare", "Banking & Finance", "Transportation & E-Business", "Entertainment", "Agriculture", "Government Services", "Home Automation", "Smart Cities"],
            icon: null,
            images: ["assets/images/ceit_daily_live.jpg", "assets/images/communication.jpg", "assets/images/document.jpg"]
        },
        { 
            titleEn: "Vision & Mission", 
            titleMm: "မျှော်မှန်းချက်နှင့် ရည်မှန်းချက်",
            descEn: `
                <div class="vm-box">
                    <strong>Vision:</strong> Nurture qualified IT professionals for national development.
                </div>
                <div class="vm-box">
                    <strong>Mission:</strong> Produce confident IT leaders via theory & practical ICT training.
                </div>
            `, 
            descMm: `
                <div class="vm-box">
                    <strong>Vision -</strong> နိုင်ငံတော်အတွက် အကျိုးပြုမည့် အရည်အချင်းပြည့်ဝသော IT ပညာရှင်များ မွေးထုတ်ရန်။
                </div>
                <div class="vm-box">
                    <strong>Mission -</strong> Theory နှင့် Practical သင်ကြားမှုဖြင့် ယုံကြည်မှုရှိသော IT အင်ဂျင်နီယာများ မွေးထုတ်ရန်။
                </div>
            `,
            listEn: [],
            listMm: [],
            icon: "fas fa-bullseye", 
            image: null 
        },
        { 
            titleEn: "Offered Degrees", 
            titleMm: "ပေးအပ်သော ဘွဲ့များ",
            descEn: "", 
            descMm: "",
            listEn: ["B.E (CEIT) <br>Bachelor of Engineering (CEIT)", "M.E (CEIT) <br>Master of Engineering (CEIT)"],
            listMm: ["B.E (CEIT) <br>Bachelor of Engineering (CEIT)", "M.E (CEIT) <br>Master of Engineering (CEIT)"],
            icon: null,
            image: "assets/images/degree_1.jpeg"
        }
        // { 
        //     titleEn: "Career Pathways", 
        //     titleMm: "အလုပ်အကိုင် လမ်းကြောင်းများ",
        //     descEn: "", 
        //     descMm: "",
        //     listEn: ["Software Developer", "Network Engineer", "Graphic Designer", "AI Specialist", "Cybersecurity Analyst"],
        //     listMm: ["Software Developer", "Network Engineer", "Graphic Designer", "AI Specialist", "Cybersecurity Analyst"],
        //     icon: "",
        //     image: null 
        // }
    ];

    let currentSlideIndex = 0;
    const slideContent = document.getElementById('slideContent');
    const slideMenu = document.getElementById('slideMenu');
    const slideCounter = document.getElementById('slideCounter');
    

            function renderSlide(index) {
        if (!slideContent) return; 
        const slide = pptData[index];
        
        const title = isEnglish ? slide.titleEn : slide.titleMm;
        const desc = isEnglish ? slide.descEn : slide.descMm;
        const list = isEnglish ? slide.listEn : slide.listMm;

        slideContent.style.opacity = 0;
        setTimeout(() => {
            let listHTML = list.length > 0 ? `<ul>${list.map(item => `<li>${item}</li>`).join('')}</ul>` : '';
            
            let visualHTML = '';
            
            // check if slide has multiple images
            if (slide.images && slide.images.length > 0) {
                visualHTML = `<div class="slide-image-grid">`;
                slide.images.forEach(imgSrc => {
                    // popup click image
                    visualHTML += `<img src="${imgSrc}" alt="${title}" class="slide-image-clickable">`;
                });
                visualHTML += `</div>`;
            } else if (slide.image) {
                // popup click image
                visualHTML = `<img src="${slide.image}" alt="${title}" class="slide-image-clickable">`;
            } else if (slide.icon) {
                visualHTML = `<div class="slide-icon"><i class="${slide.icon}"></i></div>`;
            }

            let layoutHTML = '';
            if (visualHTML) {
                layoutHTML = `
                    <div class="slide-layout">
                        <div class="slide-text-content">
                            <h2>${title}</h2>
                            <p>${desc}</p>
                            ${listHTML}
                        </div>
                        <div class="slide-image-content">
                            ${visualHTML}
                        </div>
                    </div>
                `;
            } else {
                layoutHTML = `<h2>${title}</h2><p>${desc}</p>${listHTML}`;
            }

            slideContent.innerHTML = layoutHTML;
            slideContent.style.opacity = 1;

            // Add click event listeners 
            const newImgs = slideContent.querySelectorAll('.slide-image-clickable');
            newImgs.forEach(img => {
                img.addEventListener('click', function() {
                    const modal = document.getElementById("imageModal");
                    const modalImg = document.getElementById("modalImage");
                    
                    if (modal && modalImg) {
                        if (document.fullscreenElement) {
                            document.fullscreenElement.appendChild(modal);
                        } else {
                            document.body.appendChild(modal);
                        }
                        modal.classList.add("active");
                        modalImg.src = this.src;
                    }
                });
            });
        }, 200);

        if (slideCounter) slideCounter.textContent = `${index + 1} / ${pptData.length}`;
    }

    function updateSlideMenu() {
        if (!slideMenu) return;
        slideMenu.innerHTML = ''; 
        pptData.forEach((slide, i) => {
            const li = document.createElement('li');
            li.textContent = `${i + 1}. ${isEnglish ? slide.titleEn : slide.titleMm}`;
            li.onclick = () => { currentSlideIndex = i; renderSlide(i); };
            slideMenu.appendChild(li);
        });
        document.querySelectorAll('#slideMenu li').forEach((li, i) => {
            li.classList.toggle('active', i === currentSlideIndex);
        });
    }

    function initPresentation() {
        if (!slideMenu) return;
        updateSlideMenu();
        renderSlide(0);

        const prevBtn = document.getElementById('prevSlide');
        const nextBtn = document.getElementById('nextSlide');
        const fullscreenBtn = document.getElementById('fullScreenBtn');
        const slideViewer = document.querySelector('.slide-viewer'); // slide-viewer 

        if (prevBtn) prevBtn.onclick = () => { currentSlideIndex = (currentSlideIndex - 1 + pptData.length) % pptData.length; renderSlide(currentSlideIndex); };
        if (nextBtn) nextBtn.onclick = () => { currentSlideIndex = (currentSlideIndex + 1) % pptData.length; renderSlide(currentSlideIndex); };
        
        // Fullscreen Logic
        if (fullscreenBtn && slideViewer) {
            fullscreenBtn.onclick = () => {
                if (!document.fullscreenElement) { 
                    slideViewer.requestFullscreen().catch(err => console.log(err.message)); 
                } else { 
                    document.exitFullscreen(); 
                }
            };

            // Fullscreen change event listener
            document.addEventListener('fullscreenchange', () => {
                if (document.fullscreenElement) {
                    fullscreenBtn.innerHTML = '⛶ Exit'; 
                } else {
                    fullscreenBtn.innerHTML = '⛶ Fullscreen'; 
                }
            });
        }

        document.addEventListener('keydown', (e) => {
            const section = document.getElementById('presentation');
            if (!section) return;
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight / 2 && rect.bottom > window.innerHeight / 2) {
                if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
                if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
            }
        });
    }

    initPresentation();

        // ================= LANGUAGE TOGGLE LOGIC =================
    const langBtn = document.getElementById('langBtn');
    
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            // record current scroll position
            const currentScrollPosition = window.scrollY;

            // language state toggle
            isEnglish = !isEnglish;
            langBtn.textContent = isEnglish ? 'မြန်မာ' : 'English';
            
            // 3. Text content 
            document.querySelectorAll('[data-en]').forEach(el => {
                const text = isEnglish ? el.getAttribute('data-en') : el.getAttribute('data-mm');
                if (text) {
                    if (text.includes('<br>') || text.includes('<em>')) {
                        el.innerHTML = text;
                    } else {
                        el.textContent = text;
                    }
                }
            });

            // 4. peace Icon 
            const smileIcon = document.getElementById('smileIcon');
            if (smileIcon) {
                if (isEnglish) {
                    smileIcon.style.display = 'none';
                } else {
                    smileIcon.style.display = 'inline-block';
                    smileIcon.classList.add('animate-smile'); 
                }
            }

            // 5. Slide Menu and Slide Content
            updateSlideMenu(); 
            renderSlide(currentSlideIndex); 

            // 6. Scroll position restore (still)
            requestAnimationFrame(() => {
                window.scrollTo({
                    top: currentScrollPosition,
                    behavior: 'instant' 
                });
            });
        });
    }

    // ================= MOBILE MENU LOGIC (UPDATED: Click Outside to Close) =================
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');

    if (menuToggle && mainNav) {
        // Menu 
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation(); 
            mainNav.classList.toggle('active');
            if (mainNav.classList.contains('active')) {
                menuToggle.textContent = '✕';
            } else {
                menuToggle.textContent = '☰';
            }
        });

        // Menu link click event to close menu
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                menuToggle.textContent = '☰';
            });
        });

        // Menu close when clicking outside
        document.addEventListener('click', (e) => {
            // Check if menu is active and click is outside
            if (mainNav.classList.contains('active') && !mainNav.contains(e.target) && e.target !== menuToggle) {
                mainNav.classList.remove('active');
                menuToggle.textContent = '☰';
            }
        });
    }


        // ================= AUTO DATE (YEAR) LOGIC =================
    const yearSpan = document.getElementById('currentDate');
    if (yearSpan) {
        const currentYear = new Date().getFullYear();
        yearSpan.textContent = currentYear;
    }


        // ================= IMAGE POPUP LOGIC =================
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const galleryItems = document.querySelectorAll(".gallery-item img");
    const closeModal = document.querySelector(".close-modal");

    if (modal && modalImg) {
        // Click on gallery images to open modal
        galleryItems.forEach(img => {
            img.addEventListener("click", function(e) {
                e.stopPropagation(); 
                modal.classList.add("active");
                modalImg.src = this.src; 
            });
        });

        // Click on modal background or close button to close modal
        modal.addEventListener("click", function(e) {
            if (e.target === modal || e.target.classList.contains('close-modal')) {
                modal.classList.remove("active");
            }
        });

        // Press Escape key to close modal
        document.addEventListener("keydown", function(e) {
            if (e.key === "Escape" && modal.classList.contains("active")) {
                modal.classList.remove("active");
            }
        });
    }

// ================= BACKGROUND MUSIC LOGIC =================
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    let isMusicPlaying = false;

    if (bgMusic && musicToggle) {
        bgMusic.volume = 0.2; // tone volume 20%

        musicToggle.addEventListener('click', (e) => {
            e.stopPropagation(); 
            if (isMusicPlaying) {
                bgMusic.pause();
                musicToggle.innerHTML = '🔇';
                isMusicPlaying = false;
            } else {
                bgMusic.play().then(() => {
                    musicToggle.innerHTML = '🔊';
                    isMusicPlaying = true;
                }).catch(error => {
                    console.error("Audio Play Error:", error);
                });
            }
        });

        const playMusicOnFirstClick = () => {
            if (!isMusicPlaying) {
                bgMusic.play().then(() => {
                    musicToggle.innerHTML = '🔊';
                    isMusicPlaying = true;
                    document.removeEventListener('click', playMusicOnFirstClick);
                }).catch(err => {
                    console.log("Autoplay prevented:", err);
                });
            }
        };
        document.addEventListener('click', playMusicOnFirstClick);
    }

});
