function goHome() {
    alert("Переход на главную...");

}

const products02 = [
    { id: 1, name: 'Ноутбук', price: 50000, img: 'https://avatars.mds.yandex.net/get-mpic/14671832/2a00000196a46cf7573a295a13c6bc253f2b/orig' }, { id: 2, name: 'Смартфон', price: 30000, img: 'https://img.mvideo.ru/Pdb/small_pic/480/400108496b4.jpg' }, { id: 3, name: 'Планшет', price: 20000, img: 'https://avatars.mds.yandex.net/i?id=8e693a256ca75c2666d73723ba37857c_l-16489467-images-thumbs&n=13' }, { id: 4, name: 'Наушники', price: 5000, img: 'https://image.made-in-china.com/2f0j00yjUolknrSVqO/Enc-Sy-T2-Gaming-Headphones-Wireless-Earphone-on-Ear-Over-Ear-Headset-Digital-Display.jpg' }, { id: 5, name: 'Монитор', price: 15000, img: 'https://avatars.mds.yandex.net/i?id=4224495e13a52c16cba0b74fa53e0110_l-5242177-images-thumbs&n=13' }, { id: 6, name: 'Айфон17', price: 50000, img: 'https://avatars.mds.yandex.net/i?id=b995775c0fc6680ad8d539ea42d0d076707f36ac-16915597-images-thumbs&n=13' }, { id: 7, name: 'духовка', price: 30000, img: 'https://avatars.mds.yandex.net/get-mpic/6425823/img_id7216470250407812367.png/orig' }, { id: 8, name: 'телевизор', price: 35450, img: 'https://avatars.mds.yandex.net/i?id=81448f9739200c6c727b4c011d9e4aac_l-16487771-images-thumbs&n=13' }, { id: 9, name: 'самсунг', price: 12500, img: 'https://www.zdnet.com/a/hub/i/2021/04/19/16cfc8be-eaf5-4e37-b1f9-ec3e13d1081c/image-2.jpg' }, { id: 10, name: 'принтер', price: 15000, img: 'https://static.independent.co.uk/2024/01/31/10/best%20printers%20.png' }, { id: 11, name: 'наклейки', price: 500, img: 'https://avatars.mds.yandex.net/i?id=fe7f4953eb4c43c0265f6ef1f027f1e12085aaf6-16411034-images-thumbs&n=13' }, { id: 12, name: 'электронная гитара', price: 30000, img: 'https://avatars.mds.yandex.net/i?id=1c4e44b5f88dab79932bee270876b20ffd6c036e-12772801-images-thumbs&n=13' }, { id: 13, name: 'скз зо', price: 3500, img: 'https://avatars.mds.yandex.net/i?id=0e052edaf37ee9300bc1207616825d195a02e869-5856211-images-thumbs&n=13' }, { id: 14, name: 'портфель', price: 5000, img: 'https://avatars.mds.yandex.net/i?id=25241c1cc94412b950e33806e4a5126a75d2e4d1-12484792-images-thumbs&n=13' },

];

let cart = [];

const productList = document.getElementById('productList');
const cartCount = document.getElementById('cartCount');
const cardTotal = document.getElementById('cardTotal');
const clearCartBtn = document.getElementById('clearCart');

function renderProducts() {
    productList.innerHTML = '';
    products.forEach(p => {
        let div = document.createElement('div');
        div.classList.add('product');
        div.innerHTML = `
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>Цена: ${p.price} сомов.</p>
            <button onclick="addToCart(${p.id})">Купить</button>
        `;
        productList.appendChild(div);
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCart();
}

function updateCart() {
    cartCount.textContent = cart.length;
    let total = cart.reduce((sum, item) => sum + item.price, 0);
    cardTotal.textContent = total;
}

clearCartBtn.addEventListener('click', () => {
    cart = [];
    updateCart();
});

renderProducts();
updateCart();
fetch(`https://api.example.com/search?q=${encodeURIComponent(query)}`)
    .then(response => response.json())
    .then(data => {
        // Отобразить данные
    });


function goHome() {
    alert("Переход на главную...");

}

function addToCart() {
    const cart = document.getElementById('cart');
    cart.innerHTML = `
    <h2>Товары в корзине:</h2>
    <ul>
      <li>Мохито сироп – 1 шт.</li>
    </ul>
    <button onclick="goHome()">Перейти на главную</button>
  `;
} // const numbers = [1, 2, 3, 4, 5];

// const doubled = numbers.map(num => num * 2);

// console.log("исходный массив:" , numbers)
// console.log("удвоенный массив" , doubled)

// // map всегда возвращает новый массив
// // колличество элементов остается та же


// const numbers = [10, 25, 30, 45, 55, 60];

// const filtered = numbers.filter(num => num > 30);

// console.log("исходный массив:" , numbers)
// console.log("удвоенный массив" , filtered)

// // filter возвращает новый массив только с теми элементами, которые прошли проверку
// // если условие не выполняются ни разу возварщает пустой массив

// const numbers = [1, 2, 3, 4, 5];
// const sum = numbers.reduce((acc, num) => acc + num, 0)

// console.log("Массив", numbers)
// console.log("Сумма", sum)


// const words = ["яблоко", "Груша", "яблоко", "Банан", "яблоко"]

// const wordCount = words.reduce((acc, words) =>{
//     acc[words] = (acc[words] || 0) + 1;
//     return acc;
// }, {});

// console.log(wordCount)

const users = [
    { id: 1, name: "Alina" },
    { id: 2, name: "Dastan" },
    { id: 3, name: "Aiperi" },
    { id: 4, name: "Ayana" },
];

console.log(users[1].name);
const user = users.find(u => u.id === 3);
console.log(user)