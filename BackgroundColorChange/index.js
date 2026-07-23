const color = document.getElementById('color');

const body = document.querySelector("body");

color.addEventListener('click', (e) => {
    body.style.backgroundColor = e.target.id;
})