// Menampilkan data dari data.js ke halaman
document.querySelectorAll('[data-text]').forEach(el => {
  el.textContent = data[el.dataset.text];
});

document.getElementById('projects').innerHTML = proyek.map((p, i) => `
  <article class="card">
    <a class="collage n${p.gambar.length}" href="proyek.html?id=${i + 1}">
      ${p.gambar.map(g => `<img src="${g}" alt="Dokumentasi ${p.judul}">`).join('')}
    </a>
    <div>
      <h3>${p.judul}</h3>
      <p class="date">${p.tanggal}</p>
      <p class="desc">${p.deskripsi}</p>
      <a class="more" href="proyek.html?id=${i + 1}">Lihat selengkapnya</a>
    </div>
  </article>`).join('');

