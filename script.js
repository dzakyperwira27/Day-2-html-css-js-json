// 🔹 Ambil data JSON dan tampilkan artikel di halaman
fetch('data/articles.json')
    .then(response => response.json())
    .then(data => {
        const container = document.getElementById('articles-container');
        container.innerHTML = ''; // bersihkan isi lama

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

        // Setelah artikel dimuat, aktifkan tombol Read More
        aktifkanModal(data);
    })
    .catch(error => console.error('⚠️ Gagal memuat artikel:', error));


// 🔹 Fungsi untuk menampilkan popup modal artikel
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

    // Tutup modal jika diklik tombol X
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Tutup modal jika klik di luar area popup
    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });
}


// 🌙 Fitur Dark Mode Toggle dengan LocalStorage
const themeToggle = document.getElementById('theme-toggle');

// Saat tombol diklik
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    // Ubah ikon & simpan preferensi
    if (document.body.classList.contains('dark-mode')) {
        themeToggle.textContent = '☀️'; // Mode gelap
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.textContent = '🌙'; // Mode terang
        localStorage.setItem('theme', 'light');
    }
});

// 🔁 Cek preferensi tema saat halaman dimuat
window.addEventListener('load', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }
});
