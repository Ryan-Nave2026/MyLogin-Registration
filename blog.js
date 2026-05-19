const a = document.getElementById('mais');
const img = document.getElementById('img');

a.addEventListener('click', () => {
    img.style.display = 'block';
});

a.addEventListener('dblclick', () => {
    img.style.display = 'none';
});