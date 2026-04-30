// =========================
// Efek Hover Card
// =========================
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('mouseover', () => {
        card.style.transform = "scale(1.05)";
        card.style.transition = "0.3s";
    });

    card.addEventListener('mouseout', () => {
        card.style.transform = "scale(1)";
    });
});


// =========================
// Animasi Scroll Muncul
// =========================
window.addEventListener('scroll', () => {
    const trigger = window.innerHeight * 0.8;

    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < trigger) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});


// =========================
// Popup Klik Tombol
// =========================
const buttons = document.querySelectorAll('.btn-book');

buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        alert("Anda akan diarahkan ke halaman pemesanan!");
        window.location.href = btn.getAttribute('href');
    });
});


// =========================
// Efek Loading
// =========================
window.addEventListener('load', () => {
    document.body.style.opacity = "1";
});


// =========================
// Harga Diskon Dinamis
// =========================
const prices = document.querySelectorAll('.card p');

prices.forEach(p => {
    let angka = p.innerText.match(/\d+/g);

    if (angka) {
        let harga = parseInt(angka.join(''));
        let diskon = harga * 0.1;
        let hargaBaru = harga - diskon;

        p.innerHTML += `<br><span style="color:red;">Diskon: Rp ${hargaBaru.toLocaleString()}</span>`;
    }
});