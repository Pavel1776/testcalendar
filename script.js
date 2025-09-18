const monthNames = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
];

let currentYear = new Date().getFullYear();
let currentMonth = new Date().getMonth(); // 0-11

function renderCalendar(containerId, storageKey) {
  const calendar = document.getElementById(containerId);
  if (!calendar) return;

  calendar.innerHTML = ""; // очистка перед перерисовкой

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  // Загружаем статус
  let dayStatus = JSON.parse(localStorage.getItem(storageKey)) || {};

  for (let i = 1; i <= daysInMonth; i++) {
    const day = document.createElement("div");
    day.classList.add("day");
    day.textContent = i;

    // проверка сохраненного статуса
    const key = `${currentYear}-${currentMonth}-${i}`;
    if (dayStatus[key] === "success") day.classList.add("success");
    if (dayStatus[key] === "fail") day.classList.add("fail");

    // клик
    day.addEventListener("click", () => {
      if (day.classList.contains("success")) {
        day.classList.remove("success");
        day.classList.add("fail");
        dayStatus[key] = "fail";
      } else if (day.classList.contains("fail")) {
        day.classList.remove("fail");
        delete dayStatus[key];
      } else {
        day.classList.add("success");
        dayStatus[key] = "success";
      }

      localStorage.setItem(storageKey, JSON.stringify(dayStatus));
    });

    calendar.appendChild(day);
  }
}

function renderAllCalendars() {
  document.getElementById("monthLabel").textContent =
    `${monthNames[currentMonth]} ${currentYear}`;

  renderCalendar("calendar1", "morningStatus");
  renderCalendar("calendar2", "bedtimeStatus");
  renderCalendar("calendar3", "napStatus");
}

document.getElementById("prevBtn").addEventListener("click", () => {
  currentMonth--;
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }
  renderAllCalendars();
});

document.getElementById("nextBtn").addEventListener("click", () => {
  currentMonth++;
  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  renderAllCalendars();
});

renderAllCalendars();
