// Menampilkan satu proyek berdasarkan alamat: proyek.html?id=1
const id = Number(new URLSearchParams(location.search).get('id'));
const p = proyek[id - 1] || proyek[0];

document.title = p.judul + ' | ' + data.nama;
document.querySelectorAll('[data-text]').forEach(el => {
  el.textContent = data[el.dataset.text];
});

const media = p.media || p.gambar.map(g => ({ foto: g, judul: '', teks: '' }));
const next = id >= 1 && id < proyek.length ? id + 1 : 1;

document.getElementById('detail').innerHTML = `
  <header class="hero detail-hero">
    <div class="container">
      <div>
        <p class="soft">Portofolio ${p.tanggal ? '· ' + p.tanggal : ''}</p>
        <h1>${p.judul}</h1>
        <p>${p.deskripsi}</p>
        <a class="btn" href="index.html#portfolio">Kembali ke portofolio</a>
        <a class="btn btn-line" href="proyek.html?id=${next}">Proyek berikutnya</a>
      </div>
    </div>
  </header>
  <section class="band">
    <div class="container">
      <h2>Dokumentasi proyek</h2>
      <div class="media">
        ${media.map(m => `
          <article class="media-item">
            <img src="${m.foto}" alt="${m.judul || p.judul}">
            <div><h3>${m.judul}</h3><p class="soft">${m.teks}</p></div>
          </article>`).join('')}
      </div>
    </div>
  </section>`;

// ===== Zoom gambar: klik untuk memperbesar =====
const zoom = document.createElement('dialog');
zoom.className = 'zoom';
zoom.innerHTML = '<img alt=""><button type="button" aria-label="Tutup">×</button>';
document.body.append(zoom);

document.querySelectorAll('#detail img').forEach(img => {
  const open = () => {
    const big = zoom.querySelector('img');
    big.src = img.src;
    big.alt = img.alt;
    zoom.showModal();
  };
  img.tabIndex = 0;
  img.addEventListener('click', open);
  img.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
});

// Klik di mana saja atau tekan Esc untuk menutup
zoom.addEventListener('click', () => zoom.close());
