document.addEventListener('DOMContentLoaded', () => {
    
    // --- V4 Logic: Multilingual Support (i18n) ---
    const translations = {
        en: {
            hero_title: "Create Beautiful <br>Eid Wishes in Seconds",
            hero_sub: "Share personalized, emotional, and premium Eid greetings with your friends and family.",
            form_title: "1. Customize Your Wish",
            label_sender: "Your Name",
            label_receiver: "Receiver's Name (Optional)",
            label_message: "Custom Message",
            label_theme: "2. Choose a Theme",
            theme_luxury: "Luxury Gold",
            theme_emerald: "Emerald Islamic",
            theme_neon: "Neon Modern",
            btn_generate: "Generate Magic Link",
            success_msg: "Your wish is ready to share!",
            btn_copy: "Copy Link",
            btn_share: "Share",
            qr_text: "Or scan this QR Code:",
            live_preview: "Live Preview",
            btn_download: "Download Card",
            btn_create_own: "Create Your Own Wish"
        },
        ar: {
            hero_title: "اصنع أجمل <br>تهاني العيد في ثوانٍ",
            hero_sub: "شارك تهاني العيد بأسلوب راقٍ وشخصي مع عائلتك وأصدقائك.",
            form_title: "١. قم بتخصيص تهنئتك",
            label_sender: "اسمك",
            label_receiver: "اسم المستلم (اختياري)",
            label_message: "رسالتك",
            label_theme: "٢. اختر المظهر",
            theme_luxury: "ذهبي فاخر",
            theme_emerald: "زمردي إسلامي",
            theme_neon: "نيون عصري",
            btn_generate: "إنشاء الرابط السحري",
            success_msg: "تهنئتك جاهزة للمشاركة!",
            btn_copy: "نسخ الرابط",
            btn_share: "مشاركة",
            qr_text: "أو امسح رمز الاستجابة السريعة:",
            live_preview: "معاينة مباشرة",
            btn_download: "تحميل البطاقة",
            btn_create_own: "اصنع تهنئتك الخاصة"
        }
    };

    let currentLang = localStorage.getItem('nooreid_lang') || 'en';
    const langToggleBtn = document.getElementById('langToggle');

    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('nooreid_lang', lang);
        document.body.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        
        if (langToggleBtn) {
            langToggleBtn.textContent = lang === 'ar' ? 'English' : 'عربي';
        }

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if(translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });
        
        // Update placeholders
        const sName = document.getElementById('senderName');
        const rName = document.getElementById('receiverName');
        if(sName) sName.placeholder = lang === 'ar' ? 'مثل: أحمد' : 'e.g. Ahmed';
        if(rName) rName.placeholder = lang === 'ar' ? 'مثل: فاطمة' : 'e.g. Fatima';
    }

    // Apply initial language
    applyLanguage(currentLang);

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            applyLanguage(currentLang === 'en' ? 'ar' : 'en');
        });
    }

    // --- V3 Logic: Time-Aware Greetings ---
    function getTimeAwareGreeting() {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 12) return "Good Morning & Eid Mubarak ✨";
        if (hour >= 12 && hour < 18) return "Good Afternoon & Eid Mubarak ✨";
        if (hour >= 18 || hour < 5) return "Peaceful Eid Night ✨";
        return "Eid Mubarak ✨";
    }

    const greetingElement = document.getElementById('greetingTime');
    if(greetingElement) {
        greetingElement.textContent = getTimeAwareGreeting();
    }

    // --- V3 Logic: Ambient Audio ---
    const audioToggle = document.getElementById('audioToggle');
    const bgAudio = document.getElementById('bgAudio');
    let isPlaying = false;

    if(audioToggle && bgAudio) {
        audioToggle.addEventListener('click', () => {
            if(isPlaying) {
                bgAudio.pause();
                audioToggle.innerHTML = '<i data-lucide="music" style="width: 20px;"></i>';
            } else {
                bgAudio.play();
                audioToggle.innerHTML = '<i data-lucide="volume-x" style="width: 20px;"></i>';
            }
            isPlaying = !isPlaying;
            lucide.createIcons();
        });
    }

    // --- V3 Logic: Interactive Confetti ---
    const cards = document.querySelectorAll('.preview-card, .wish-card');
    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Spawn 10 pieces of confetti around the click
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            for(let i=0; i<10; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = x + (Math.random() * 40 - 20) + 'px';
                confetti.style.top = y + (Math.random() * 40 - 20) + 'px';
                // Randomize animation duration and direction
                confetti.style.animation = `fallConfetti ${1 + Math.random()}s ease-out forwards`;
                
                card.appendChild(confetti);

                // Cleanup
                setTimeout(() => {
                    if(confetti.parentNode) confetti.remove();
                }, 2000);
            }
        });
    });

    // --- Live Preview Syncing ---
    const senderInput = document.getElementById('senderName');
    const receiverInput = document.getElementById('receiverName');
    const messageInput = document.getElementById('message');
    
    const previewFrom = document.getElementById('previewFrom');
    const previewTo = document.getElementById('previewTo');
    const previewMessage = document.getElementById('previewMessage');

    function updatePreview() {
        if(!previewFrom) return; 
        
        const sender = senderInput.value.trim() || '...';
        const receiver = receiverInput.value.trim();
        const msg = messageInput.value.trim() || 'Eid Mubarak!';

        previewFrom.textContent = `From ${sender}`;
        previewMessage.textContent = msg;

        if (receiver) {
            previewTo.textContent = `To ${receiver},`;
            previewTo.style.display = 'block';
        } else {
            previewTo.style.display = 'none';
        }
    }

    if(senderInput) {
        senderInput.addEventListener('input', updatePreview);
        receiverInput.addEventListener('input', updatePreview);
        messageInput.addEventListener('input', updatePreview);
    }

    // --- Theme Switching ---
    const themeBtns = document.querySelectorAll('.theme-btn');
    let selectedTheme = 'luxury'; // default

    themeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            themeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedTheme = btn.getAttribute('data-theme-value');
            document.body.setAttribute('data-theme', selectedTheme);
        });
    });

    // --- Form Submission & Link Generation ---
    const wishForm = document.getElementById('wishForm');
    let currentFinalUrl = '';

    if(wishForm) {
        wishForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const senderName = document.getElementById('senderName').value.trim();
            const receiverName = document.getElementById('receiverName').value.trim();
            const message = document.getElementById('message').value.trim();
            
            const wishData = { s: senderName, r: receiverName, m: message, t: selectedTheme };
            
            // Encode using LZ-String for V2 URL Compression
            const jsonString = JSON.stringify(wishData);
            const encodedData = LZString.compressToEncodedURIComponent(jsonString);
            
            const baseUrl = window.location.href.split('index.html')[0].replace(/\/$/, '');
            currentFinalUrl = `${baseUrl}/wish.html?v=2&d=${encodedData}`;
            
            // Display Result
            document.getElementById('resultArea').style.display = 'block';
            document.getElementById('generatedLink').textContent = currentFinalUrl;
            
            // Update WhatsApp
            const whatsappText = `✨ I made a special Eid wish for you! Open it here: ${currentFinalUrl}`;
            document.getElementById('whatsappBtn').href = `https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappText)}`;
            
            // Generate QR Code
            const qrContainer = document.getElementById('qrcode');
            qrContainer.innerHTML = ''; // Clear old
            new QRCode(qrContainer, {
                text: currentFinalUrl,
                width: 150,
                height: 150,
                colorDark : "#000000",
                colorLight : "#ffffff",
                correctLevel : QRCode.CorrectLevel.L
            });
            
            document.getElementById('resultArea').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // --- Copy Link ---
    const copyBtn = document.getElementById('copyBtn');
    if(copyBtn) {
        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(currentFinalUrl).then(() => {
                const originalHTML = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i data-lucide="check"></i> Copied!';
                lucide.createIcons();
                setTimeout(() => {
                    copyBtn.innerHTML = originalHTML;
                    lucide.createIcons();
                }, 2000);
            });
        });
    }

    // --- Native Share API ---
    const nativeShareBtn = document.getElementById('nativeShareBtn');
    if(nativeShareBtn) {
        if (navigator.share) {
            nativeShareBtn.addEventListener('click', () => {
                navigator.share({
                    title: 'NoorEid Wish',
                    text: '✨ I made a special Eid wish for you!',
                    url: currentFinalUrl
                }).catch(console.error);
            });
        } else {
            nativeShareBtn.style.display = 'none';
        }
    }

    // --- Download as Image (html2canvas) ---
    const downloadImgBtn = document.getElementById('downloadImgBtn');
    if(downloadImgBtn) {
        downloadImgBtn.addEventListener('click', () => {
            const card = document.getElementById('previewCard') || document.getElementById('wishCard');
            const originalText = downloadImgBtn.innerHTML;
            downloadImgBtn.innerHTML = '<i data-lucide="loader"></i> Generating...';
            lucide.createIcons();

            const noise = card.querySelector('.card-noise');
            if(noise) noise.style.display = 'none';
            
            const audioBtn = card.parentNode.querySelector('#audioToggle');
            if(audioBtn) audioBtn.style.display = 'none'; // hide audio button from screenshot

            html2canvas(card, {
                backgroundColor: getComputedStyle(document.body).backgroundColor,
                scale: 2 // High quality
            }).then(canvas => {
                if(noise) noise.style.display = 'block'; 
                if(audioBtn) audioBtn.style.display = 'block';

                const link = document.createElement('a');
                link.download = 'Eid-Mubarak-Wish.png';
                link.href = canvas.toDataURL('image/png');
                link.click();

                downloadImgBtn.innerHTML = '<i data-lucide="check"></i> Downloaded!';
                lucide.createIcons();
                setTimeout(() => {
                    downloadImgBtn.innerHTML = originalText;
                    lucide.createIcons();
                }, 2000);
            });
        });
    }

    // --- Wish Page Receiver Logic (wish.html) ---
    if(window.location.pathname.includes('wish.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const dataParam = urlParams.get('d');
        const version = urlParams.get('v');
        
        if(dataParam) {
            try {
                let jsonString = '';
                if(version === '2') {
                    jsonString = LZString.decompressFromEncodedURIComponent(dataParam);
                } else {
                    jsonString = decodeURIComponent(atob(dataParam));
                }

                const wishData = JSON.parse(jsonString);
                
                if(wishData.t) document.body.setAttribute('data-theme', wishData.t);
                
                const toElement = document.getElementById('wishTo');
                if(wishData.r) {
                    toElement.textContent = `To ${wishData.r},`;
                } else {
                    toElement.style.display = 'none';
                }
                
                // Typewriter effect for the message
                const msgEl = document.getElementById('wishMessage');
                msgEl.textContent = ''; // clear it
                const fullMsg = wishData.m || "Eid Mubarak!";
                let i = 0;
                
                function typeWriter() {
                    if (i < fullMsg.length) {
                        msgEl.textContent += fullMsg.charAt(i);
                        i++;
                        setTimeout(typeWriter, 30); // 30ms per character
                    }
                }
                
                // Start typing after a short delay
                setTimeout(typeWriter, 500);
                document.getElementById('wishFrom').textContent = `From ${wishData.s}`;
                document.title = `An Eid Wish from ${wishData.s} - NoorEid`;
                
            } catch (error) {
                console.error("Failed to decode wish data:", error);
                document.getElementById('wishMessage').textContent = "Something went wrong loading this wish. It might be a broken link.";
            }
        } else {
            document.getElementById('wishMessage').textContent = "No wish data found. Create your own at NoorEid!";
            const toElement = document.getElementById('wishTo');
            if(toElement) toElement.style.display = 'none';
        }
        
        const baseUrl = window.location.href.split('wish.html')[0];
        document.getElementById('createOwnBtn').href = baseUrl + 'index.html';
    }
});
