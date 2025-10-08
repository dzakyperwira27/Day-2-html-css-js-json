// 🔹 AMBIL DATA ARTIKEL DARI JSON
fetch('data/articles.json')
    .then(response => response.json())
    .then(data => {
        const container = document.getElementById('articles-container');
        container.innerHTML = '';

        data.forEach((article, index) => {
            const card = document.createElement('div');
            card.className = 'article-card';
            card.innerHTML = `
                <img src="${article.gambar}" alt="${article.judul}">
                <div class="content">
                    <h3>${article.judul}</h3>
                    <p><strong>${article.author}</strong> | ${article.tanggal}</p>
                    <p>${article.isi.substring(0, 80)}...</p>
                    <button class="read-btn" data-index="${index}">Read More</button>
                </div>
            `;
            container.appendChild(card);
        });

        aktifkanModal(data);
    })
    .catch(error => console.error('⚠️ Gagal memuat artikel:', error));

// 🔹 MODAL DETAIL ARTIKEL
function aktifkanModal(data) {
    const modal = document.getElementById('article-modal');
    const closeModal = document.getElementById('close-modal');

    document.querySelectorAll('.read-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = btn.dataset.index;
            const art = data[index];

            document.getElementById('modal-img').src = art.gambar;
            document.getElementById('modal-title').textContent = art.judul;
            document.getElementById('modal-meta').textContent = `${art.author} | ${art.tanggal}`;
            document.getElementById('modal-body').textContent = art.isi;

            modal.style.display = 'flex';
        });
    });

    closeModal.addEventListener('click', () => { modal.style.display = 'none'; });
    window.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
}

// 🔹 DARK MODE
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
});

window.addEventListener('load', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }
});
