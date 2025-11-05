const images = document.querySelectorAll('.gallery img');
const selectedList = document.getElementById('selected-items');

images.forEach(img => {
    img.addEventListener('click', () => {
        const name = img.dataset.name;
        if (!document.querySelector(`#selected-items li[data-name="${name}"]`)) {
            const li = document.createElement('li');
            li.textContent = name;
            li.dataset.name = name;
            li.addEventListener('click', () => li.remove());
            selectedList.appendChild(li);
        }
    });
});