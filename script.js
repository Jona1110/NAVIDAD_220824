/* ================= CONFIGURACIÓN DE GOOGLE APPS SCRIPT ================= */
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwzZIP68NEU_UOOxPwSLhcwVB6p4Vks82nREgiyUR38RvJO_JUHiG0trOW-B72w9Ek8YA/exec';

/* ================= ARREGLO DE RECUERDOS CON FRASES NOSTÁLGICAS ================= */
const MEMORIES = [
    { src: 'assets/1.jpeg', tag: 'Complicidad', quote: '“Contigo hasta los detalles más simples se vuelven mis favoritos.”' },
    { src: 'assets/3.jpeg', tag: 'Certeza', quote: '“De tu mano todo tiene sentido, sin importar a dónde vayamos.”' },
    { src: 'assets/11.jpeg', tag: 'Camino', quote: '“Cualquier ruta se convierte en mi viaje favorito si vas a mi lado.”' },
    { src: 'assets/2.jpeg', tag: 'Nosotros', quote: '“Por todas las veces que hemos brindado y las que nos faltan por vivir.”' },
    { src: 'assets/5.jpeg', tag: 'Eternidad', quote: '“Hay momentos que uno quisiera guardar para siempre en un frasquito.”' },
    { src: 'assets/6.jpeg', tag: 'Atardecer', quote: '“Eres mi paz en medio de todo el ruido del mundo.”' },
    { src: 'assets/7.jpeg', tag: 'Mirada', quote: '“Esa forma tuya de iluminar cada lugar al que llegas.”' },
    { src: 'assets/4.jpeg', tag: 'Magia', quote: '“Una noche que se quedó tatuada en mi memoria para siempre.”' },
    { src: 'assets/8.jpeg', tag: 'Refugio', quote: '“No necesito nada más cuando te tengo así de cerquita.”' },
    { src: 'assets/12.jpeg', tag: 'Complicidad', quote: '“Donde las horas pasan volando y las sonrisas nunca faltan.”' },
    { src: 'assets/9.jpeg', tag: 'Encanto', quote: '“Esos ojos que me siguen enamorando igual que el primer día.”' },
    { src: 'assets/13.jpeg', tag: 'Esencia', quote: '“Amo poder ser nosotros mismos, sin filtros y sin prisa.”' },
    { src: 'assets/14.jpeg', tag: 'Calma', quote: '“Abrazarte siempre va a ser mi lugar más seguro.”' },
    { src: 'assets/15.jpeg', tag: 'Instante', quote: '“Contigo cualquier noche ordinaria se vuelve extraordinaria.”' },
    { src: 'assets/16.jpeg', tag: 'Compañía', quote: '“A donde vayas, ahí quiero estar siempre.”' },
    { src: 'assets/17.jpeg', tag: 'Sol', quote: '“Días de calma que valen oro cuando los comparto contigo.”' },
    { src: 'assets/18.jpeg', tag: 'Sintonía', quote: '“Hacemos el mejor equipo en cada etapa y en cada locura.”', rotate: true },
    { src: 'assets/10.jpeg', tag: 'Alegría', quote: '“Gracias por enseñarme a reír así de bonito.”', rotate: true }
];

/* ================= FRASES ROTATIVAS EN INICIO ================= */
const HERO_VERSES = [
    '"Eres mi lugar favorito en todo este mundo..."',
    '"Contigo aprendí que el hogar no es un sitio, eres tú."',
    '"Cada día desde el 22 de agosto ha sido mi mejor historia."',
    '"Gracias por llenar mi vida de luz, calma y sonrisas."'
];

/* ================= ÍCONOS PARA ESFERAS DEL ÁRBOL ================= */
const ORNAMENT_ICONS = ['✨', '❤️', '🌟', '🎄', '🥂', '💫'];

/* ================= FRASQUITO DE RAZONES ================= */
const LOVE_REASONS = [
    'Porque tu sonrisa tiene el poder de arreglar hasta mi día más cansado.',
    'Porque contigo puedo ser completamente yo, sin filtros ni prisas.',
    'Por la forma en que me miras y me haces sentir que todo va a estar bien.',
    'Porque eres mi mejor amiga, mi confidente y mi compañera de equipo.',
    'Por tu nobleza, tu dedicación y lo mucho que te esfuerzas en todo lo que haces.',
    'Porque hasta ir por un café o platicar en el carro contigo es un planazo.',
    'Por tus abrazos que se sienten como llegar a casa después de un día largo.',
    'Porque me inspiras a ser mejor persona y a luchar por nuestros sueños.',
    'Por cómo te brillan los ojos cuando hablas de lo que te apasiona.',
    'Porque cada recuerdo a tu lado se convierte automáticamente en mi favorito.',
    'Por tu paciencia, tu dulzura y esa forma tan bonita que tienes de querer.',
    'Porque simplemente haces que mi vida sea mil veces más feliz desde que estás en ella.'
];

let magicSparkles = [];
let userWishes = [];
let redeemedCoupons = [];

/* ================= REINICIO DE DATOS ANTERIORES ================= */
function resetPreviousStorageOnce() {
    const resetVersion = 'navidad_sheets_reset_v3';
    if (!localStorage.getItem(resetVersion)) {
        localStorage.removeItem('atziri_navidad_vales');
        localStorage.removeItem('atziri_lit_ornaments');
        localStorage.removeItem('atziri_custom_wishes');
        localStorage.removeItem('atziri_user_wishes');
        localStorage.setItem(resetVersion, 'true');
    }
}

function isSheetsConfigured() {
    return GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL.startsWith('https://');
}

async function postToSheets(payload) {
    if (!isSheetsConfigured()) return;
    try {
        await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
        });
    } catch (err) {
        console.warn('Error sincronizando con Google Sheets:', err);
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    resetPreviousStorageOnce();
    initLayeredSnowAndSparkles();
    initSnowglobe();
    initTabs();
    initMusicPlayer();
    initRotatingVerses();
    initCounter();
    renderGallery();
    initWishTree();
    initCoupons();
    initEnvelope3D();
    initReasonJar();
    initPostcardDownload();

    await syncFromGoogleSheets();
});

/* ================= SINCRONIZACIÓN CON GOOGLE SHEETS ================= */
async function syncFromGoogleSheets() {
    const statusEl = document.getElementById('sync-status');
    if (!isSheetsConfigured()) {
        if (statusEl) {
            statusEl.innerHTML = '<i class="fa-solid fa-hard-drive"></i> Modo local (conecta tu URL de Sheets)';
        }
        return;
    }

    try {
        if (statusEl) {
            statusEl.classList.add('syncing');
            statusEl.innerHTML = '<i class="fa-solid fa-rotate fa-spin"></i> Sincronizando con Google Sheets...';
        }

        const res = await fetch(`${GOOGLE_SCRIPT_URL}?action=getAll`);
        const data = await res.json();

        if (data.status === 'ok') {
            userWishes = data.deseos || [];
            localStorage.setItem('atziri_user_wishes', JSON.stringify(userWishes));
            if (window.renderWishTreeUI) window.renderWishTreeUI();

            redeemedCoupons = (data.vales || []).map(v => v.id);
            localStorage.setItem('atziri_navidad_vales', JSON.stringify(redeemedCoupons));
            if (window.refreshCouponsUI) window.refreshCouponsUI();
        }

        if (statusEl) {
            statusEl.classList.remove('syncing');
            statusEl.innerHTML = '<i class="fa-solid fa-cloud-check"></i> Sincronizado con Google Sheets';
        }
    } catch (err) {
        if (statusEl) {
            statusEl.classList.remove('syncing');
            statusEl.innerHTML = '<i class="fa-solid fa-cloud"></i> Guardado en este dispositivo';
        }
    }
}

/* ================= 1. NIEVE EN CAPA TRASERA + DESTELLOS DELANTEROS ================= */
function initLayeredSnowAndSparkles() {
    const bgCanvas = document.getElementById('snow-bg-canvas');
    const bgCtx = bgCanvas.getContext('2d');
    const fgCanvas = document.getElementById('sparkle-fg-canvas');
    const fgCtx = fgCanvas.getContext('2d');

    let width = bgCanvas.width = fgCanvas.width = window.innerWidth;
    let height = bgCanvas.height = fgCanvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = bgCanvas.width = fgCanvas.width = window.innerWidth;
        height = bgCanvas.height = fgCanvas.height = window.innerHeight;
    });

    const spawnTrail = (x, y) => {
        for (let i = 0; i < 2; i++) {
            magicSparkles.push({
                x: x + (Math.random() * 10 - 5),
                y: y + (Math.random() * 10 - 5),
                r: Math.random() * 2.5 + 1,
                vx: Math.random() * 1 - 0.5,
                vy: Math.random() * -1 - 0.3,
                alpha: 1
            });
        }
    };

    window.addEventListener('mousemove', (e) => spawnTrail(e.clientX, e.clientY));
    window.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            spawnTrail(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    const flakes = Array.from({ length: 85 }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 3.2 + 1.2,
        d: Math.random() * 0.9 + 0.35,
        wind: Math.random() * 0.45 - 0.22,
        isGold: i % 5 === 0
    }));

    function draw() {
        bgCtx.clearRect(0, 0, width, height);
        for (let p of flakes) {
            bgCtx.beginPath();
            bgCtx.fillStyle = p.isGold ? 'rgba(245, 195, 107, 0.65)' : 'rgba(255, 255, 255, 0.68)';
            bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            bgCtx.fill();

            p.y += p.d;
            p.x += p.wind;
            if (p.y > height) { p.y = -6; p.x = Math.random() * width; }
            if (p.x > width) p.x = 0;
            if (p.x < 0) p.x = width;
        }

        fgCtx.clearRect(0, 0, width, height);
        for (let i = magicSparkles.length - 1; i >= 0; i--) {
            const s = magicSparkles[i];
            fgCtx.beginPath();
            fgCtx.fillStyle = `rgba(253, 230, 138, ${s.alpha})`;
            fgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            fgCtx.fill();

            s.x += s.vx;
            s.y += s.vy;
            s.alpha -= 0.025;
            if (s.alpha <= 0) magicSparkles.splice(i, 1);
        }

        requestAnimationFrame(draw);
    }
    draw();
}

function burstGoldSparkles(x, y, count = 25) {
    for (let i = 0; i < count; i++) {
        magicSparkles.push({
            x,
            y,
            r: Math.random() * 3 + 1.5,
            vx: (Math.random() - 0.5) * 7,
            vy: (Math.random() - 0.5) * 7,
            alpha: 1
        });
    }
}

/* ================= 2. ESFERA DE NIEVE INTERACTIVA ================= */
function initSnowglobe() {
    const snowglobe = document.getElementById('snowglobe');
    const particlesContainer = document.getElementById('globe-particles');
    const enterBtn = document.getElementById('enter-btn');
    const hintText = document.getElementById('globe-hint');
    const welcomeScreen = document.getElementById('welcome-screen');
    const mainContent = document.getElementById('main-content');
    const audio = document.getElementById('bg-music');

    let shaken = false;

    snowglobe.addEventListener('click', () => {
        snowglobe.classList.remove('shaking');
        void snowglobe.offsetWidth;
        snowglobe.classList.add('shaking');

        for (let i = 0; i < 36; i++) {
            const flake = document.createElement('div');
            flake.classList.add('mini-flake');
            const size = Math.random() * 5 + 2.5;
            flake.style.width = `${size}px`;
            flake.style.height = `${size}px`;
            flake.style.left = `${Math.random() * 195 + 10}px`;
            flake.style.top = `${Math.random() * 80 + 10}px`;
            flake.style.animationDuration = `${Math.random() * 1.4 + 1.4}s`;
            particlesContainer.appendChild(flake);
            setTimeout(() => flake.remove(), 2800);
        }

        if (!shaken) {
            shaken = true;
            hintText.innerHTML = '✨ ¡Magia navideña activada! ✨';
            enterBtn.classList.remove('hidden');
        }
    });

    enterBtn.addEventListener('click', () => {
        welcomeScreen.classList.add('fade-out');
        setTimeout(() => {
            welcomeScreen.style.display = 'none';
            mainContent.classList.remove('hidden-content');
            mainContent.classList.add('visible');
        }, 800);

        audio.play().then(() => updatePlayerUI(true)).catch(() => {});
    });
}

/* ================= 3. NAVEGACIÓN POR PESTAÑAS ================= */
function initTabs() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.target));
    });
}

function switchTab(targetId) {
    document.querySelectorAll('.tab-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.target === targetId);
    });

    document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.remove('active');
        if (panel.id === targetId) {
            void panel.offsetWidth;
            panel.classList.add('active');
        }
    });

    if (targetId === 'tab-recuerdos') renderGallery();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ================= 4. REPRODUCTOR Y FRASES ROTATIVAS ================= */
function initMusicPlayer() {
    const audio = document.getElementById('bg-music');
    const btn = document.getElementById('play-pause-btn');

    btn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().then(() => updatePlayerUI(true)).catch(() => {
                showToast('Coloca el archivo assets/eres.mp3 para escucharla 🎵');
            });
        } else {
            audio.pause();
            updatePlayerUI(false);
        }
    });
}

function updatePlayerUI(isPlaying) {
    const icon = document.querySelector('#play-pause-btn i');
    const disc = document.getElementById('vinyl-disc');
    const eq = document.getElementById('equalizer');

    if (isPlaying) {
        icon.classList.replace('fa-play', 'fa-pause');
        disc.classList.add('spinning');
        eq.classList.add('active');
    } else {
        icon.classList.replace('fa-pause', 'fa-play');
        disc.classList.remove('spinning');
        eq.classList.remove('active');
    }
}

function initRotatingVerses() {
    const verseEl = document.getElementById('rotating-verse');
    let idx = 0;

    setInterval(() => {
        verseEl.classList.add('fading');
        setTimeout(() => {
            idx = (idx + 1) % HERO_VERSES.length;
            verseEl.textContent = HERO_VERSES[idx];
            verseEl.classList.remove('fading');
        }, 550);
    }, 5200);
}

/* ================= 5. CONTADOR (22 AGOSTO 2024) ================= */
function initCounter() {
    const startDate = new Date(2024, 7, 22, 0, 0, 0);

    function updateTimer() {
        const now = new Date();
        const diff = now - startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}

/* ================= 6. GALERÍA POLAROID ================= */
function renderGallery() {
    const container = document.getElementById('gallery-container');
    container.innerHTML = '';

    MEMORIES.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'polaroid glass-card';
        card.style.animationDelay = `${index * 0.055}s`;
        card.innerHTML = `
            <div class="img-wrapper">
                <img src="${item.src}" alt="${item.tag}" class="${item.rotate ? 'rotate-fix' : ''}" loading="lazy">
            </div>
            <span class="photo-tag">${item.tag}</span>
            <p class="quote-preview">${item.quote}</p>
        `;
        card.addEventListener('click', () => openLightbox(item));
        container.appendChild(card);
    });
}

/* ================= 7. ÁRBOL DE DESEOS ================= */
function initWishTree() {
    const tier1 = document.getElementById('tree-tier-1');
    const tier2 = document.getElementById('tree-tier-2');
    const tier3 = document.getElementById('tree-tier-3');
    const wishText = document.getElementById('wish-text');
    const wishCounter = document.getElementById('wish-counter');
    const form = document.getElementById('custom-wish-form');
    const input = document.getElementById('custom-wish-input');
    const list = document.getElementById('custom-wishes-list');
    const resetBtn = document.getElementById('reset-wishes-btn');

    userWishes = JSON.parse(localStorage.getItem('atziri_user_wishes')) || [];

    const renderWishTreeUI = (highlightIndex = -1) => {
        localStorage.setItem('atziri_user_wishes', JSON.stringify(userWishes));

        tier1.innerHTML = '';
        tier2.innerHTML = '';
        tier3.innerHTML = '';
        list.innerHTML = '';

        const total = userWishes.length;
        wishCounter.textContent = total === 1
            ? '1 deseo colgado en el árbol'
            : `${total} deseos colgados en el árbol`;

        if (total === 0) {
            wishText.textContent = 'Aún no hay deseos colgados. ¡Escriban el primero abajo para encender una esfera!';
            resetBtn.classList.add('hidden');
            return;
        }

        resetBtn.classList.remove('hidden');

        if (highlightIndex >= 0 && userWishes[highlightIndex]) {
            wishText.textContent = `“${userWishes[highlightIndex].texto}”`;
        } else {
            wishText.textContent = `“${userWishes[total - 1].texto}”`;
        }

        userWishes.slice(0, 6).forEach((item, idx) => {
            const orb = document.createElement('button');
            orb.type = 'button';
            orb.className = 'ornament';
            orb.textContent = ORNAMENT_ICONS[idx % ORNAMENT_ICONS.length];
            orb.title = `Ver deseo #${idx + 1}`;
            orb.addEventListener('click', (e) => {
                wishText.textContent = `“${item.texto}”`;
                burstGoldSparkles(e.clientX, e.clientY, 16);
            });

            if (idx === 0) tier1.appendChild(orb);
            else if (idx <= 2) tier2.appendChild(orb);
            else tier3.appendChild(orb);
        });

        userWishes.forEach((item, idx) => {
            const li = document.createElement('li');
            const icon = ORNAMENT_ICONS[idx % ORNAMENT_ICONS.length];
            li.innerHTML = `
                <div class="wish-item-left">
                    <span>${icon}</span>
                    <span>${item.texto}</span>
                </div>
                <button type="button" class="delete-wish-btn" title="Quitar deseo" aria-label="Quitar deseo">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            `;

            li.addEventListener('click', () => {
                wishText.textContent = `“${item.texto}”`;
            });

            li.querySelector('.delete-wish-btn').addEventListener('click', async (e) => {
                e.stopPropagation();
                const removed = userWishes.splice(idx, 1)[0];
                renderWishTreeUI();
                showToast('Deseo eliminado del árbol');
                await postToSheets({ action: 'deleteWish', id: removed.id });
            });

            list.appendChild(li);
        });
    };

    window.renderWishTreeUI = renderWishTreeUI;
    renderWishTreeUI();

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const val = input.value.trim();
        if (!val) return;

        const newWish = {
            id: String(Date.now()),
            texto: val,
            autor: 'Atziri & Jony'
        };

        userWishes.push(newWish);
        input.value = '';
        input.blur();
        renderWishTreeUI(userWishes.length - 1);

        const rect = form.getBoundingClientRect();
        burstGoldSparkles(rect.left + rect.width / 2, rect.top, 20);
        showToast('¡Esfera encendida y guardada en nuestro árbol! ✨');

        await postToSheets({
            action: 'addWish',
            id: newWish.id,
            autor: newWish.autor,
            texto: newWish.texto
        });
    });

    resetBtn.addEventListener('click', async () => {
        userWishes = [];
        renderWishTreeUI();
        showToast('Árbol reiniciado desde cero ✨');
        await postToSheets({ action: 'clearWishes' });
    });
}

/* ================= 8. CUPONES INTERACTIVOS ================= */
function initCoupons() {
    redeemedCoupons = JSON.parse(localStorage.getItem('atziri_navidad_vales')) || [];

    const refreshCouponsUI = () => {
        document.querySelectorAll('.coupon-card').forEach(card => {
            const id = card.dataset.id;
            const btn = card.querySelector('.btn-coupon');
            if (redeemedCoupons.includes(id)) {
                markAsRedeemed(card, btn);
            } else {
                card.classList.remove('redeemed');
                btn.innerHTML = 'Canjear Vale';
            }
        });
    };

    window.refreshCouponsUI = refreshCouponsUI;
    refreshCouponsUI();

    document.querySelectorAll('.coupon-card').forEach(card => {
        const id = card.dataset.id;
        const titulo = card.dataset.title || id;
        const btn = card.querySelector('.btn-coupon');

        btn.addEventListener('click', async (e) => {
            if (card.classList.contains('redeemed')) return;
            redeemedCoupons.push(id);
            localStorage.setItem('atziri_navidad_vales', JSON.stringify(redeemedCoupons));
            markAsRedeemed(card, btn);
            burstGoldSparkles(e.clientX, e.clientY, 22);
            showToast('¡Vale canjeado y guardado! ❤️');

            await postToSheets({
                action: 'redeemCoupon',
                id: id,
                titulo: titulo
            });
        });
    });
}

function markAsRedeemed(card, btn) {
    card.classList.add('redeemed');
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Vale Canjeado';
}

/* ================= 9. SOBRE 3D FÍSICO ================= */
function initEnvelope3D() {
    const envelope = document.getElementById('physical-envelope');
    const openBtn = document.getElementById('open-letter-btn');
    const letterPaper = document.getElementById('letter-paper');
    const closeBtn = document.getElementById('close-letter-btn');
    const subHint = document.getElementById('letter-sub-hint');

    const handleOpen = () => {
        if (envelope.classList.contains('is-open')) return;
        envelope.classList.add('is-open');

        const rect = envelope.getBoundingClientRect();
        burstGoldSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2, 30);

        setTimeout(() => {
            envelope.classList.add('hidden');
            letterPaper.classList.remove('hidden', 'closing-paper');
            subHint.textContent = 'Con todo mi corazón para ti ❤️';
        }, 1050);
    };

    envelope.addEventListener('click', handleOpen);
    openBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        handleOpen();
    });

    closeBtn.addEventListener('click', () => {
        letterPaper.classList.add('closing-paper');

        setTimeout(() => {
            letterPaper.classList.add('hidden');
            letterPaper.classList.remove('closing-paper');
            envelope.classList.remove('hidden');

            requestAnimationFrame(() => {
                setTimeout(() => {
                    envelope.classList.remove('is-open');
                    subHint.textContent = 'Toca el sello dorado para romper el lacre y sacar la carta';
                }, 80);
            });
        }, 420);
    });
}

/* ================= 10. FRASQUITO DE RAZONES ================= */
function initReasonJar() {
    const openJarBtn = document.getElementById('open-jar-btn');
    const jarModal = document.getElementById('jar-modal');
    const nextBtn = document.getElementById('next-reason-btn');
    const jarVisual = document.getElementById('jar-visual');
    const reasonNumber = document.getElementById('reason-number');
    const reasonText = document.getElementById('reason-text');

    let currentIdx = -1;

    const pickReason = () => {
        jarVisual.classList.remove('shake-jar');
        void jarVisual.offsetWidth;
        jarVisual.classList.add('shake-jar');

        let nextIdx;
        do {
            nextIdx = Math.floor(Math.random() * LOVE_REASONS.length);
        } while (nextIdx === currentIdx && LOVE_REASONS.length > 1);

        currentIdx = nextIdx;
        reasonNumber.textContent = `RAZÓN #${currentIdx + 1} DE ${LOVE_REASONS.length}`;
        reasonText.textContent = `“${LOVE_REASONS[currentIdx]}”`;
    };

    openJarBtn.addEventListener('click', () => {
        pickReason();
        jarModal.classList.remove('hidden');
    });

    nextBtn.addEventListener('click', (e) => {
        pickReason();
        burstGoldSparkles(e.clientX, e.clientY, 15);
    });
}

function closeJarModal() {
    document.getElementById('jar-modal').classList.add('hidden');
}

/* ================= 11. POSTAL NAVIDEÑA DESCARGABLE (CON SOPORTE NATIVO IPHONE) ================= */
function isIOSDevice() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function initPostcardDownload() {
    const btn = document.getElementById('download-postcard-btn');
    btn.addEventListener('click', () => {
        const canvas = document.getElementById('postcard-canvas');
        const ctx = canvas.getContext('2d');
        const daysCount = document.getElementById('days').textContent;

        showToast('Generando tu postal navideña... ✨');

        const drawPostcard = (loadedImg) => {
            ctx.clearRect(0, 0, 1080, 1350);

            const grad = ctx.createLinearGradient(0, 0, 0, 1350);
            grad.addColorStop(0, '#090e1d');
            grad.addColorStop(1, '#05070e');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, 1080, 1350);

            ctx.strokeStyle = '#f5c36b';
            ctx.lineWidth = 4;
            ctx.strokeRect(48, 48, 984, 1254);
            ctx.lineWidth = 1.5;
            ctx.strokeRect(64, 64, 952, 1222);

            ctx.fillStyle = '#f5c36b';
            ctx.font = '600 28px Montserrat, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('✨ FELIZ NAVIDAD, MI PEQUITAS ✨', 540, 145);

            if (loadedImg && loadedImg.naturalWidth > 0) {
                ctx.save();
                ctx.beginPath();
                ctx.roundRect(165, 195, 750, 680, 28);
                ctx.clip();

                const boxW = 750;
                const boxH = 680;
                const ratio = Math.max(boxW / loadedImg.naturalWidth, boxH / loadedImg.naturalHeight);
                const drawW = loadedImg.naturalWidth * ratio;
                const drawH = loadedImg.naturalHeight * ratio;
                const offsetX = 165 + (boxW - drawW) / 2;
                const offsetY = 195 + (boxH - drawH) * 0.25;

                ctx.drawImage(loadedImg, offsetX, offsetY, drawW, drawH);
                ctx.restore();

                ctx.strokeStyle = 'rgba(245, 195, 107, 0.65)';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.roundRect(165, 195, 750, 680, 28);
                ctx.stroke();
            }

            ctx.fillStyle = '#ffffff';
            ctx.font = 'italic 54px Georgia, serif';
            ctx.fillText('“Mi lugar favorito siempre eres tú.”', 540, 975);

            ctx.fillStyle = '#f5c36b';
            ctx.font = 'bold 42px Georgia, serif';
            ctx.fillText(`${daysCount} días escribiendo nuestra historia`, 540, 1065);

            ctx.fillStyle = '#94a3b8';
            ctx.font = '26px Montserrat, sans-serif';
            ctx.fillText('22 · 08 · 2024  —  25 · 12', 540, 1135);

            ctx.fillStyle = '#fde68a';
            ctx.font = 'italic 44px Georgia, serif';
            ctx.fillText('Atziri & Jony ❤️', 540, 1225);

            // En iPhone mostramos la vista previa directa para que pueda guardar en Fotos con un toque largo
            try {
                const dataUrl = canvas.toDataURL('image/png');
                if (isIOSDevice()) {
                    const previewImg = document.getElementById('postcard-preview-img');
                    previewImg.src = dataUrl;
                    document.getElementById('postcard-modal').classList.remove('hidden');
                    return;
                }
            } catch (e) {}

            try {
                canvas.toBlob((blob) => {
                    if (!blob) {
                        fallbackDataUrlDownload(canvas);
                        return;
                    }
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement('a');
                    link.download = 'Postal_Navidad_Atziri_y_Jony.png';
                    link.href = url;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    setTimeout(() => URL.revokeObjectURL(url), 4000);
                    showToast('¡Postal descargada con tu foto! 📸✨');
                }, 'image/png');
            } catch (err) {
                fallbackDataUrlDownload(canvas);
            }
        };

        const existingThumb = document.querySelector('img[src="assets/3.jpeg"]');
        if (existingThumb && existingThumb.complete && existingThumb.naturalWidth > 0) {
            drawPostcard(existingThumb);
            return;
        }

        const img = new Image();
        img.onload = () => drawPostcard(img);
        img.onerror = () => {
            showToast('No se encontró assets/3.jpeg; revisa el nombre del archivo');
            drawPostcard(null);
        };
        img.src = 'assets/3.jpeg';
    });
}

function closePostcardModal() {
    document.getElementById('postcard-modal').classList.add('hidden');
}

function fallbackDataUrlDownload(canvas) {
    try {
        const link = document.createElement('a');
        link.download = 'Postal_Navidad_Atziri_y_Jony.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        showToast('¡Postal descargada en tu galería! 📸✨');
    } catch (e) {
        showToast('Abre la página desde Netlify o un servidor local para descargar la postal.');
    }
}

/* ================= 12. LIGHTBOX Y TOAST ================= */
function openLightbox(item) {
    const modal = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const tag = document.getElementById('lightbox-tag');
    const quote = document.getElementById('lightbox-quote');

    img.src = item.src;
    img.className = item.rotate ? 'rotate-fix' : '';
    tag.textContent = item.tag;
    quote.textContent = item.quote;
    modal.classList.remove('hidden');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.add('hidden');
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3600);
}
