/* ============================================================
   📦 BAGIAN: AMBIL DATA ARTIKEL DARI FILE JSON
   Kegunaan: Menampilkan artikel otomatis ke halaman web
============================================================ */

/**
 * 📖 Fungsi utama untuk memuat dan menampilkan artikel
 * Mengambil data dari file JSON dan merender ke HTML
 */
function loadArticles() {
    fetch('data/articles.json')
        .then(response => {
            // Cek jika response berhasil
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            const container = document.getElementById('articles-container');

            // Validasi container exists
            if (!container) {
                console.error('❌ Container artikel tidak ditemukan');
                return;
            }

            // Kosongkan container sebelum render
            container.innerHTML = '';

            // 🔁 Loop setiap artikel dan buat card
            data.forEach((article, index) => {
                const card = createArticleCard(article, index);
                container.appendChild(card);
            });

            // Aktifkan modal functionality setelah artikel dimuat
            activateModal(data);
        })
        .catch(error => {
            console.error('⚠️ Gagal memuat artikel:', error);
            showErrorToUser('Gagal memuat artikel. Silakan refresh halaman.');
        });
}

/**
 * 🎴 Membuat card artikel individual
 * @param {Object} article - Data artikel
 * @param {number} index - Index artikel dalam array
 * @returns {HTMLElement} Elemen card artikel
 */
function createArticleCard(article, index) {
    const card = document.createElement('div');
    card.className = 'article-card';
    card.innerHTML = `
        <img src="${article.gambar}" alt="${article.judul}" loading="lazy">
        <div class="content">
            <h3>${article.judul}</h3>
            <p class="article-meta"><strong>${article.author}</strong> | ${article.tanggal}</p>
            <p class="article-excerpt">${article.isi.substring(0, 80)}...</p>
            <button class="read-btn" data-index="${index}" aria-label="Baca artikel ${article.judul}">
                Read More
            </button>
        </div>
    `;
    return card;
}

/**
 * 🚨 Menampilkan error ke user
 * @param {string} message - Pesan error
 */
function showErrorToUser(message) {
    const container = document.getElementById('articles-container');
    if (container) {
        container.innerHTML = `
            <div class="error-message">
                <p>${message}</p>
                <button onclick="loadArticles()">Coba Lagi</button>
            </div>
        `;
    }
}

/* ============================================================
   📰 BAGIAN: MODAL DETAIL ARTIKEL
   Kegunaan: Menampilkan isi artikel lengkap di jendela popup
============================================================ */

/**
 * 🪟 Mengaktifkan fungsi modal untuk artikel
 * @param {Array} data - Array data artikel
 */
function activateModal(data) {
    const modal = document.getElementById('article-modal');
    const closeModal = document.getElementById('close-modal');

    // Validasi elemen modal exists
    if (!modal || !closeModal) {
        console.warn('⚠️ Elemen modal tidak ditemukan');
        return;
    }

    // Tambahkan event listener ke semua tombol "Read More"
    document.querySelectorAll('.read-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            openArticleModal(btn.dataset.index, data, modal);
        });
    });

    // Setup event listeners untuk menutup modal
    setupModalCloseEvents(modal, closeModal);
}

/**
 * 🔓 Membuka modal dengan artikel lengkap
 * @param {string} index - Index artikel yang dipilih
 * @param {Array} data - Array data artikel
 * @param {HTMLElement} modal - Elemen modal
 */
function openArticleModal(index, data, modal) {
    const article = data[index];

    // Validasi artikel exists
    if (!article) {
        console.error('❌ Artikel tidak ditemukan');
        return;
    }

    // Isi konten modal dengan data artikel
    document.getElementById('modal-img').src = article.gambar;
    document.getElementById('modal-img').alt = article.judul;
    document.getElementById('modal-title').textContent = article.judul;
    document.getElementById('modal-meta').textContent = `${article.author} | ${article.tanggal}`;
    document.getElementById('modal-body').textContent = article.isi;

    // Tampilkan modal
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

/**
 * ❌ Setup event listeners untuk menutup modal
 * @param {HTMLElement} modal - Elemen modal
 * @param {HTMLElement} closeModal - Tombol close modal
 */
function setupModalCloseEvents(modal, closeModal) {
    // Tutup modal saat klik tombol X
    closeModal.addEventListener('click', () => closeArticleModal(modal));

    // Tutup modal saat klik area luar modal
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeArticleModal(modal);
    });

    // Tutup modal saat tekan ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            closeArticleModal(modal);
        }
    });
}

/**
 * 🚪 Menutup modal artikel
 * @param {HTMLElement} modal - Elemen modal
 */
function closeArticleModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Enable scrolling kembali
}

/* ============================================================
   🌙 BAGIAN: FITUR DARK MODE
   Kegunaan: Mengubah tampilan warna halaman ke mode gelap
============================================================ */

/**
 * 🎨 Inisialisasi theme manager
 * Mengatur dark/light mode berdasarkan preferensi user
 */
function initializeThemeManager() {
    const themeToggle = document.getElementById('theme-toggle');

    if (!themeToggle) {
        console.warn('⚠️ Tombol theme toggle tidak ditemukan');
        return;
    }

    // Load saved theme saat halaman dimuat
    loadSavedTheme(themeToggle);

    // Tambahkan event listener untuk toggle theme
    themeToggle.addEventListener('click', () => toggleTheme(themeToggle));
}

/**
 * 💾 Memuat tema yang disimpan sebelumnya
 * @param {HTMLElement} themeToggle - Tombol toggle theme
 */
function loadSavedTheme(themeToggle) {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // Prioritaskan tema yang disimpan, lalu system preference
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
        themeToggle.setAttribute('aria-label', 'Switch to light mode');
    } else {
        document.body.classList.remove('dark-mode');
        themeToggle.textContent = '🌙';
        themeToggle.setAttribute('aria-label', 'Switch to dark mode');
    }
}

/**
 * 🔄 Toggle antara dark dan light mode
 * @param {HTMLElement} themeToggle - Tombol toggle theme
 */
function toggleTheme(themeToggle) {
    const isDarkMode = document.body.classList.toggle('dark-mode');

    // Update tombol dan simpan preferensi
    if (isDarkMode) {
        themeToggle.textContent = '☀️';
        themeToggle.setAttribute('aria-label', 'Switch to light mode');
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.textContent = '🌙';
        themeToggle.setAttribute('aria-label', 'Switch to dark mode');
        localStorage.setItem('theme', 'light');
    }
}

/* ============================================================
   📧 BAGIAN: NEWSLETTER SUBSCRIPTION
   Kegunaan: Menangani form subscription newsletter
============================================================ */

/**
 * 📩 Inisialisasi newsletter form
 * Menangani submit form dan validasi email
 */
function initializeNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');

    if (!newsletterForm) {
        console.warn('⚠️ Form newsletter tidak ditemukan');
        return;
    }

    newsletterForm.addEventListener('submit', handleNewsletterSubmit);
}

/**
 * ✉️ Menangani submit form newsletter
 * @param {Event} e - Event submit
 */
function handleNewsletterSubmit(e) {
    e.preventDefault();

    const emailInput = this.querySelector('.newsletter-input');
    const email = emailInput.value.trim();

    if (validateEmail(email)) {
        submitNewsletter(email, this);
    } else {
        showNewsletterError('Masukkan alamat email yang valid', this);
    }
}

/**
 * ✅ Validasi format email
 * @param {string} email - Email untuk divalidasi
 * @returns {boolean} True jika email valid
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * 🚀 Submit newsletter ke server
 * @param {string} email - Email user
 * @param {HTMLElement} form - Elemen form
 */
function submitNewsletter(email, form) {
    const submitBtn = form.querySelector('.newsletter-btn');
    const originalText = submitBtn.innerHTML;
    const originalBg = submitBtn.style.background;

    // Tampilkan loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
    submitBtn.disabled = true;

    // Simulasi API call (ganti dengan fetch/axios real)
    simulateAPICall()
        .then(() => {
            // Success state
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Terkirim!';
            submitBtn.style.background = 'var(--success-color, #4CAF50)';

            // Reset form setelah 2 detik
            setTimeout(() => {
                resetNewsletterForm(form, submitBtn, originalText, originalBg);
                showNewsletterSuccess('Berhasil subscribe!', form);
            }, 2000);

            console.log('✅ Email berhasil disubscribe:', email);
        })
        .catch(error => {
            // Error state
            console.error('❌ Gagal subscribe:', error);
            showNewsletterError('Gagal mengirim. Coba lagi.', form);
            resetNewsletterButton(submitBtn, originalText, originalBg);
        });
}

/**
 * 🔄 Simulasi API call untuk newsletter
 * @returns {Promise} Promise simulasi
 */
function simulateAPICall() {
    return new Promise((resolve, reject) => {
        // Simulasi delay network
        setTimeout(() => {
            // Simulasi 90% success rate
            Math.random() > 0.1 ? resolve() : reject(new Error('Network error'));
        }, 1500);
    });
}

/**
 * 🔄 Reset form newsletter ke state awal
 * @param {HTMLElement} form - Elemen form
 * @param {HTMLElement} submitBtn - Tombol submit
 * @param {string} originalText - Text original tombol
 * @param {string} originalBg - Background original tombol
 */
function resetNewsletterForm(form, submitBtn, originalText, originalBg) {
    form.reset();
    resetNewsletterButton(submitBtn, originalText, originalBg);
}

/**
 * 🔄 Reset tombol newsletter ke state awal
 * @param {HTMLElement} submitBtn - Tombol submit
 * @param {string} originalText - Text original
 * @param {string} originalBg - Background original
 */
function resetNewsletterButton(submitBtn, originalText, originalBg) {
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
    submitBtn.style.background = originalBg;
}

/**
 * ❌ Menampilkan error newsletter
 * @param {string} message - Pesan error
 * @param {HTMLElement} form - Elemen form
 */
function showNewsletterError(message, form) {
    showNewsletterMessage(message, form, 'error');
}

/**
 * ✅ Menampilkan success message newsletter
 * @param {string} message - Pesan success
 * @param {HTMLElement} form - Elemen form
 */
function showNewsletterSuccess(message, form) {
    showNewsletterMessage(message, form, 'success');
}

/**
 * 💬 Menampilkan message newsletter
 * @param {string} message - Pesan yang ditampilkan
 * @param {HTMLElement} form - Elemen form
 * @param {string} type - Tipe message ('error' atau 'success')
 */
function showNewsletterMessage(message, form, type) {
    const color = type === 'error' ? '#ff6b6b' : '#4CAF50';

    // Hapus message existing
    const existingMessage = form.querySelector('.newsletter-message');
    if (existingMessage) existingMessage.remove();

    // Buat element message baru
    const messageElement = document.createElement('div');
    messageElement.className = `newsletter-message newsletter-${type}`;
    messageElement.style.cssText = `
        color: ${color};
        font-size: 0.85rem;
        margin-top: 0.5rem;
        text-align: center;
        padding: 0.5rem;
        border-radius: 4px;
        background: ${color}15;
    `;
    messageElement.textContent = message;

    form.appendChild(messageElement);

    // Auto-hide message setelah 5 detik
    setTimeout(() => {
        if (messageElement.parentElement) {
            messageElement.remove();
        }
    }, 5000);
}

/* ============================================================
   🚀 INISIALISASI APLIKASI SAAT HALAMAN DIMUAT
============================================================ */

/**
 * 🔧 Initialize semua functionality ketika DOM ready
 */
document.addEventListener('DOMContentLoaded', function () {
    console.log('🚀 Aplikasi dimulai...');

    // Load artikel
    loadArticles();

    // Initialize theme manager
    initializeThemeManager();

    // Initialize newsletter
    initializeNewsletter();
});

/**
 * 📚 Ekspor fungsi untuk akses global (jika needed)
 */
window.articleManager = {
    loadArticles,
    activateModal,
    initializeThemeManager,
    initializeNewsletter
};