const firstBotArrowBtn = document.querySelector("#firstBotArrowBtn");
const firstCardInfo = document.querySelector("#firstCardInfo");
const secondBotArrowBtn = document.querySelector("#secondBotArrowBtn");
const secondCardInfo = document.querySelector("#secondCardInfo");
const firstBalanceCount = document.querySelector("#firstBalanceCount");
const secondBalanceCount = document.querySelector("#secondBalanceCount");
const firstReplenishBtn = document.querySelector("#firstReplenishBtn");
const secondReplenishBtn = document.querySelector("#secondReplenishBtn");
const firstModal = document.querySelector("#firstReplenishModal");
const secondModal = document.querySelector("#secondReplenishModal");
const firstCloseBtn = document.querySelector("#firstCloseBtn");
const secondCloseBtn = document.querySelector("#secondCloseBtn");
const firstReplenishBtnInModal = document.querySelector(
  "#firstReplenishBtnInModal",
);
const secondReplenishBtnInModal = document.querySelector(
  "#secondReplenishBtnInModal",
);
const firstReplenishInput = document.querySelector("#firstReplenishInput");
const secondReplenishInput = document.querySelector("#secondReplenishInput");
const firstCardStatus = document.querySelector("#firstCardStatus");
const firstCardBanBtn = document.querySelector("#banBtn");
const secondCardStatus = document.querySelector("#secondCardStatus");
const secondCardBanBtn = document.querySelector("#secondCardBanBtn");
const phoneInput = document.querySelector("#phoneInput");
const ruslanBlock = document.querySelector("#ruslanBlock");
const dronBlock = document.querySelector("#dronBlock");
const cardSelector = document.querySelector("#cardSelector");
const transferBtn = document.querySelector("#transferBtn");
const howTransferInput = document.querySelector("#howTransferInput");

firstReplenishBtn.onclick = () => {
  firstModal.classList.add("show");
};

secondReplenishBtn.onclick = () => {
  secondModal.classList.add("show");
};

firstCloseBtn.onclick = () => {
  firstModal.classList.remove("show");
};

secondCloseBtn.onclick = () => {
  secondModal.classList.remove("show");
};

firstModal.onclick = (e) => {
  if (e.target === firstModal) {
    firstModal.classList.remove("show");
  }
};

secondModal.onclick = (e) => {
  if (e.target === secondModal) {
    secondModal.classList.remove("show");
  }
};

firstBotArrowBtn.onclick = () => {
  firstCardInfo.classList.toggle("show");
};

secondBotArrowBtn.onclick = () => {
  secondCardInfo.classList.toggle("show");
};

firstReplenishBtnInModal.onclick = () => {
  if (isFirstCardBlocked) {
    alert(
      "Нельзя пополнить заблокированную карту. Сначала разблокируйте карту.",
    );
    firstModal.classList.remove("show");
    return;
  }

  let amount = +firstReplenishInput.value;
  if (amount > 0) {
    firstBalanceCount.textContent = +firstBalanceCount.textContent + amount;
    firstReplenishInput.value = "";
    firstModal.classList.remove("show");
  } else {
    alert("Введите сумму больше 0");
  }
};

secondReplenishBtnInModal.onclick = () => {
  if (isSecondCardBlocked) {
    alert(
      "Нельзя пополнить заблокированную карту. Сначала разблокируйте карту.",
    );
    secondModal.classList.remove("show");
    return;
  }

  let amount = +secondReplenishInput.value;
  if (amount > 0) {
    secondBalanceCount.textContent = +secondBalanceCount.textContent + amount;
    secondReplenishInput.value = "";
    secondModal.classList.remove("show");
  } else {
    alert("Введите сумму больше 0");
  }
};

let isFirstCardBlocked = false;

updateFirstCardInterface = () => {
  if (isFirstCardBlocked) {
    firstCardStatus.textContent = "Карта заблокирована";
    firstCardBanBtn.textContent = "Разблокировать";
    firstCardStatus.style.color = "red";
    firstCardBanBtn.style.backgroundColor = "green";
  } else {
    firstCardStatus.textContent = "Карта активна";
    firstCardBanBtn.textContent = "Заблокировать";
    firstCardStatus.style.color = "green";
    firstCardBanBtn.style.backgroundColor = "red";
  }
};

firstCardBanBtn.onclick = () => {
  isFirstCardBlocked = !isFirstCardBlocked;
  updateFirstCardInterface();
};

let isSecondCardBlocked = false;

updateSecondCardInterface = () => {
  if (isSecondCardBlocked) {
    secondCardStatus.textContent = "Карта заблокирована";
    secondCardBanBtn.textContent = "Разблокировать";
    secondCardStatus.style.color = "red";
    secondCardBanBtn.style.backgroundColor = "green";
  } else {
    secondCardStatus.textContent = "Карта активна";
    secondCardBanBtn.textContent = "Заблокировать";
    secondCardStatus.style.color = "green";
    secondCardBanBtn.style.backgroundColor = "red";
  }
};

secondCardBanBtn.onclick = () => {
  isSecondCardBlocked = !isSecondCardBlocked;
  updateSecondCardInterface();
};

const users = [
  {
    name: "Ruslan",
    phoneNumber: "89999994300",
  },
  {
    name: "Dron",
    phoneNumber: "88005553535",
  },
];

ruslanBlock.onclick = () => {
  phoneInput.value = users[0].phoneNumber;
};

dronBlock.onclick = () => {
  phoneInput.value = users[1].phoneNumber;
};

let currentIndex = 0;

cardSelector.onchange = () => {
  currentIndex = cardSelector.selectedIndex;
};

transferBtn.onclick = () => {
  const phoneNumber = phoneInput.value.trim();

  if (phoneNumber === "") {
    alert("Введите номер телефона");
    return;
  }

  if (phoneNumber !== "89999994300" && phoneNumber !== "88005553535") {
    alert("Неверный номер телефона");
    return;
  }

  let amount = howTransferInput.value.trim();

  if (amount === "") {
    alert("Введите сумму перевода");
    return;
  }

  amount = Number(amount);

  if (amount <= 0) {
    alert("Сумма должна быть больше 0");
    return;
  }

  let currentBalance;

  if (currentIndex === 0) {
    currentBalance = Number(firstBalanceCount.textContent);
  } else {
    currentBalance = Number(secondBalanceCount.textContent);
  }

  if (currentBalance < amount) {
    alert("Недостаточно средств на карте");
    return;
  }

  if (currentIndex === 0) {
    firstBalanceCount.textContent = currentBalance - amount;
  } else {
    secondBalanceCount.textContent = currentBalance - amount;
  }

  phoneInput.value = "";
  howTransferInput.value = "";

  alert("Перевод совершен");
};

updateFirstCardInterface();
updateSecondCardInterface();
