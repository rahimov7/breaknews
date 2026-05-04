
function toggleDetail(id) {
    const detail = document.getElementById('detail-' + id);
    if (detail.style.maxHeight) {
        detail.style.maxHeight = null;
    } else {
        detail.style.maxHeight = detail.scrollHeight + "px";
    }
}

function openModal() {
    document.getElementById('modal').style.display = 'flex';
}

function register() {
    const name = document.getElementById('username').value;
    if (name === "") {
        alert("Iltimos ismingizni kiriting!");
        return;
    }

    // 1. Modalni yopish
    document.getElementById('modal').style.display = 'none';

    // 2. Tabrikni ko'rsatish
    const congrats = document.getElementById('congrats');
    congrats.style.display = 'block';
    congrats.innerHTML = `<h2>Congratulations, ${name}! 🎉</h2><p>Siz muvaffaqiyatli ro'yxatdan o'tdingiz!</p>`;

    // 3. Yangi Menu qo'shish
    const navList = document.getElementById('navList');
    const newMenu = document.createElement('li');
    newMenu.innerHTML = '<a href="#" style="color: #4dfd63;">Maxsus Bo\'lim (VIP)</a>';
    navList.appendChild(newMenu);

    // 4. Register tugmasini o'chirish (ismini chiqarish)
    document.getElementById('authSection').innerHTML = `<span>Salom, ${name}</span>`;
}