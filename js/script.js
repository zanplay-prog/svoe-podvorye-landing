document.addEventListener("DOMContentLoaded", function () {
    const items = document.querySelectorAll("ul li"); // находим все пункты списка

    items.forEach(item => {
        item.addEventListener("click", function () {
            alert("Вы кликнули на: " + item.textContent);
        });
    });
});