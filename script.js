const bohlam = document.getElementById('bohlam');
const cahaya = document.getElementById('cahaya');
const tombol = document.getElementById('tombol');

let menyala = false;

tombol.addEventListener('click', () => {
    menyala = !menyala;

    if (menyala) {
        bohlam.setAttribute('fill', 'yellow');
        cahaya.setAttribute('opacity', '0.5');
        tombol.textContent = 'Off';
    } else {
        bohlam.setAttribute('fill', '#D3D3D3');
        cahaya.setAttribute('opacity', '0');
        tombol.textContent = 'On';
    }
});
