function getPilihanComputer() {
  const comp = Math.random();
  if (comp < 0.34) return 'gajah';
  if (comp >= 0.34 && comp < 0.67) return 'orang';
  return 'semut';
}

function getHasil(comp, player) {
  if (player == comp) return 'SERI!';
  if (player == 'gajah') return comp == 'orang' ? 'MENANG!' : 'KALAH!';
  if (player == 'orang') return comp == 'gajah' ? 'KALAH!' : 'MENANG!';
  if (player == 'semut') return comp == 'orang' ? 'KALAH!' : 'MENANG!';
}

function putar() {
  const imgComputer = document.querySelector('.img-computer');
  const gambar = ['gajah', 'orang', 'semut'];
  let i = 0;
  const waktuMulai = new Date().getTime();
  const intervalId = setInterval(function () {
    if (new Date().getTime() - waktuMulai > 1000) {
      clearInterval(intervalId);
      return;
    }
    imgComputer.setAttribute('src', 'img/' + gambar[i++] + '.png');
    if (i == gambar.length) i = 0;
  }, 100);
}

const pilihan = document.querySelectorAll('li img');
pilihan.forEach(function (pil) {
  pil.addEventListener('click', function () {
    const pilihanComputer = getPilihanComputer();
    const pilihanPlayer = pil.className;
    const hasil = getHasil(pilihanComputer, pilihanPlayer);

    putar();

    setTimeout(function () {
      const imgComputer = document.querySelector('.img-computer');
      imgComputer.setAttribute('src', 'img/' + pilihanComputer + '.png');

      const info = document.querySelector('.info');
      info.innerHTML = hasil;
    }, 1000);
  });
});

// const imgGajah = document.querySelector('.gajah');
// imgGajah.addEventListener('click', function () {
//   const pilihanComputer = getPilihanComputer();
//   const pilihanPlayer = imgGajah.className;
//   const hasil = getHasil(pilihanComputer, pilihanPlayer);

//   const imgComputer = document.querySelector('.img-computer');
//   imgComputer.setAttribute('src', 'img/' + pilihanComputer + '.png');
//   const info = document.querySelector('.info');
//   info.innerHTML = hasil;
// });

// const imgOrang = document.querySelector('.orang');
// imgOrang.addEventListener('click', function () {
//   const pilihanComputer = getPilihanComputer();
//   const pilihanPlayer = imgOrang.className;
//   const hasil = getHasil(pilihanComputer, pilihanPlayer);

//   const imgComputer = document.querySelector('.img-computer');
//   imgComputer.setAttribute('src', 'img/' + pilihanComputer + '.png');
//   const info = document.querySelector('.info');
//   info.innerHTML = hasil;
// });

// const imgSemut = document.querySelector('.semut');
// imgSemut.addEventListener('click', function () {
//   const pilihanComputer = getPilihanComputer();
//   const pilihanPlayer = imgSemut.className;
//   const hasil = getHasil(pilihanComputer, pilihanPlayer);

//   const imgComputer = document.querySelector('.img-computer');
//   imgComputer.setAttribute('src', 'img/' + pilihanComputer + '.png');
//   const info = document.querySelector('.info');
//   info.innerHTML = hasil;
// });
