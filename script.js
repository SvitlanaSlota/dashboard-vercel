const activeDepositsData = [
  {
    address: "771 Lost Round",
    city: "Sacramento CA",
    date: "25 February 2020",
    rent: "$3000",
    deposit: "$9000",
    depositType: "First, Last & Security",
    status: "Awaiting Bank Processing",
    statusColor: "#F6C549", 
    img: "./images/image1.png" 
  },
  {
    address: "1491 Jagged Arbor",
    city: "San Antonio TX",
    date: "12 March 2020",
    rent: "$2300",
    deposit: "$4600",
    depositType: "First & Last",
    status: "Payment Processed",
    statusColor: "#4CBC76", 
    img: "./images/image2.png"
  }
];

const closedDepositsData = [
  {
    address: "1694 Noble Cape",
    city: "Las Vegas NV",
    date: "3 February 2020",
    rent: "$3300",
    deposit: "$6900",
    depositType: "Complete",
    status: "Awaiting Bank Processing",
    statusColor: "#4CBC76", 
    img: "./images/image3.png"
  },
  {
    address: "1141 Tawny Maze",
    city: "Raleigh NC",
    date: "12 January 2020",
    rent: "$2500",
    deposit: "$7500",
    depositType: "First, Last & Security",
    status: "Expired: No Payment Received",
    statusColor: "#E35B5B", 
    img: "./images/image4.png"
  }
];

// ФУНКЦІЇ ВІДОБРАЖЕННЯ 
// Функція для створення HTML одного рядка
function createRow(item) {
  return `
    <div class="table-row">
      <div class="col property">
        <img src="${item.img}" alt="property" class="prop-img">
        <div>
          <div class="address">${item.address}</div>
          <div class="city">${item.city}</div>
        </div>
      </div>
      <div class="col">${item.date}</div>
      <div class="col">${item.rent}</div>
      <div class="col">
        <div class="money">${item.deposit}</div>
        <div class="sub-text">${item.depositType}</div>
      </div>
      <div class="col status-col">
        <span>${item.status}</span>
        <span class="status-dot" style="background-color: ${item.statusColor}"></span>
      </div>
    </div>
  `;
}

// Функція для заповнення контейнера даними
function renderTable(containerId, data) {
  const container = document.getElementById(containerId);
  if (container) {
    // map повертає масив рядків, join об'єднує їх в один великий рядок HTML
    container.innerHTML = data.map(item => createRow(item)).join('');
  }
}

// Ініціалізація

// Рендеримо після завантаження сторінки
document.addEventListener('DOMContentLoaded', () => {
  renderTable('active-deposits-list', activeDepositsData);
  renderTable('closed-deposits-list', closedDepositsData);
});

// Функція для перемикання активного пункту меню
function setActive(element) {
  // 1. Знаходимо всі елементи меню
  const navItems = document.querySelectorAll('.nav-item');
  
  // 2. Прибираємо клас 'active' у всіх
  navItems.forEach(item => item.classList.remove('active'));
  
  // 3. Додаємо клас 'active' тому, на який натиснули
  element.classList.add('active');
}