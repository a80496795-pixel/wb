let orders = [
    { id: 1, client: "Алиса", items: ["Кофе", "Круассан"], total: 250 },
    { id: 2, client: "Боб", items: ["Чай", "Пирожное"], total: 300 }
];


let sampleOrder = {
    id: 3,
    client: "Карина",
    items: ["Капучино", "Маффин"],
    total: 400
};

function renderOrders() {
    const container = document.getElementById("orders");
    container.innerHTML = "";

    orders.forEach(order => {
        const { id, client, items, total } = order; // деструктуризация

        const div = document.createElement("div");
        div.className = "order";
        div.innerHTML = `
      <h3>Заказ #${id}</h3>
      <div><b>Клиент:</b> ${client}</div>
      <div class="items"><b>Блюда:</b> ${items.join(", ")}</div>
      <div class="total">Сумма: ${total} ₽</div>
    `;
        container.appendChild(div);
    });

    document.getElementById("summary").textContent =
        "Общая сумма заказов: " + calculateTotal(...orders) + " ₽";
}

function addSampleOrder() {
    orders = [...orders, {...sampleOrder, id: orders.length + 1 }];
    renderOrders();
}

function mergeAllItems() {
    const allItems = orders.reduce((acc, order) => [...acc, ...order.items], []);
    document.getElementById("allItemsArea").textContent =
        "Все блюда: " + allItems.join(", ");
}

function calculateTotal(...ordersList) {
    return ordersList.reduce((sum, o) => sum + o.total, 0);
}


function showDestructuring() {
    if (orders.length > 0) {
        const { client, total } = orders[0];
        let [item1, item2] = orders[1] ? orders[1].items : ["-", "-"];
        document.getElementById("destructuringArea").textContent =
            `Первый заказ: ${client}, сумма ${total} ₽. Из второго заказа: ${item1}, ${item2}`;
    }
}

renderOrders();