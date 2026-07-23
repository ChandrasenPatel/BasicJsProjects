const boy = document.getElementById('male');
const girl = document.getElementById('female');
const res = document.getElementById('res')

const button = document.querySelector('button');


button.addEventListener('click', (e) => {
    e.preventDefault();
    const score = (boy.value.length * girl.value.length) % 41 + 60;

    res.textContent = `Score: ${score}%`


})