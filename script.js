console.log("script.js подключен");

// ===== Данные: 1000 билетов по фамилии — готовы =====
const SURNAMES = [
  "Абенов",
  "Ахметов",
  "Байжанов",
  "Бейсенов",
  "Бекенов",
  "Валиев",
  "Габдуллин",
  "Галиев",
  "Демеуов",
  "Дюсенов",
  "Ержанов",
  "Есенов",
  "Жакупов",
  "Жумабаев",
  "Жунусов",
  "Ибраев",
  "Исаев",
  "Кайратов",
  "Касымов",
  "Куанышев",
  "Лукпанов",
  "Мамыров",
  "Муканов",
  "Нуржанов",
  "Нурланов",
  "Омаров",
  "Оспанов",
  "Рахимов",
  "Сабитов",
  "Сапаров",
  "Сейтов",
  "Смагулов",
  "Сулейменов",
  "Тажибаев",
  "Темиров",
  "Токтаров",
  "Уалиев",
  "Утепов",
  "Хамитов",
  "Шаяхметов",
];
const LETTERS = [
  "А",
  "Б",
  "В",
  "Г",
  "Д",
  "Е",
  "Ж",
  "З",
  "И",
  "К",
  "Л",
  "М",
  "Н",
  "О",
  "П",
  "Р",
  "С",
  "Т",
  "У",
  "Ф",
  "Х",
  "Ч",
  "Ш",
  "Э",
  "Ю",
];
const TICKETS = [];
SURNAMES.forEach((surname) => {
  LETTERS.forEach((letter) => {
    const id = TICKETS.length + 1;
    const row = Math.ceil(id / 25);
    const seat = `ряд ${row}, место ${id - (row - 1) * 25}`;
    TICKETS.push({ id: id, name: `${surname} ${letter}.`, seat: seat });
  });
});
// ошибки кассы: три места проданы дважды
TICKETS[399].seat = TICKETS[14].seat;
TICKETS[700].seat = TICKETS[699].seat;
TICKETS[901].seat = TICKETS[45].seat;

// ===== Элементы =====
const statsEl = document.querySelector("#stats");
const methods = document.querySelector("#methods");
const queryInput = document.querySelector("#query");
const resultEl = document.querySelector("#result");
const logBody = document.querySelector("#log");
const dupsOut = document.querySelector("#dups-out");
const toast = document.querySelector("#toast");

// ===== Способы поиска: заполним по шагам =====
const METHOD_NAMES = {
  linear: "Перебором",
  binary: "Делением пополам",
  index: "По индексу",
};
const SEARCHERS = {};

function linearSearch(list, name) {
  let steps = 0;
  for (let i = 0; i < list.length; i++) {
    steps = steps + 1;
    if (list[i].name === name) {
      return { index: i, steps: steps };
    }
  }
  return { index: -1, steps: steps };
}

SEARCHERS.linear = linearSearch;

function linearSearch(list, name) {
  let steps = 0;
  for (let i = 0; i < list.length; i++) {
    steps = steps + 1;
    if (list[i].name === name) {
      return { index: i, steps: steps };
    }
  }
  return { index: -1, steps: steps };
}

SEARCHERS.linear = linearSearch;

function binarySearch(list, name) {
  let low = 0;
  let high = list.length - 1;
  let steps = 0;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    steps = steps + 1;

    if (list[mid].name === name) {
      return { index: mid, steps: steps };
    }
    if (list[mid].name < name) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return { index: -1, steps: steps };
}

SEARCHERS.binary = binarySearch;

function buildIndex(list) {
  const index = new Map();
  list.forEach((ticket, i) => {
    index.set(ticket.name, i);
  });
  return index;
}

const nameIndex = buildIndex(TICKETS);
console.log("Индекс построен, фамилий:", nameIndex.size);

SEARCHERS.index = (list, name) => {
  if (!nameIndex.has(name)) {
    return { index: -1, steps: 1 };
  }
  return { index: nameIndex.get(name), steps: 1 };
};

const casesBtn = document.querySelector("#cases");

casesBtn.addEventListener("click", () => {
  const last = TICKETS[TICKETS.length - 1].name;
  const names = [TICKETS[0].name, TICKETS[499].name, last, "Нет Такого"];
  names.forEach((name) => {
    showResult("linear", name, linearSearch(TICKETS, name));
  });
});

const dupsSlowBtn = document.querySelector("#dups-slow");

function findDupsSlow(list) {
  const dups = [];
  let steps = 0;
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      steps = steps + 1;
      if (list[i].seat === list[j].seat) {
        dups.push(list[j].seat);
      }
    }
  }
  return { dups: dups, steps: steps };
}

dupsSlowBtn.addEventListener("click", () => {
  showDups("Цикл в цикле", findDupsSlow(TICKETS));
});

const orderBtn = document.querySelector("#order");
const orderOut = document.querySelector("#order-out");

function isSorted(list) {
  let steps = 0;
  for (let i = 1; i < list.length; i++) {
    steps = steps + 1;
    if (list[i - 1].name > list[i].name) {
      return { ok: false, steps: steps };
    }
  }
  return { ok: true, steps: steps };
}

orderBtn.addEventListener("click", () => {
  const res = isSorted(TICKETS);
  const back = isSorted([...TICKETS].reverse());
  orderOut.textContent = `По алфавиту: ${res.ok ? "да" : "нет"} · сравнений: ${res.steps}`;
  console.log("Копия наоборот:", back.ok, back.steps);
});

const dupsFastBtn = document.querySelector("#dups-fast");

function findDupsFast(list) {
  const seen = new Set();
  const dups = [];
  let steps = 0;

  list.forEach((ticket) => {
    steps = steps + 1;
    if (seen.has(ticket.seat)) {
      dups.push(ticket.seat);
    } else {
      seen.add(ticket.seat);
    }
  });

  return { dups: dups, steps: steps };
}

dupsFastBtn.addEventListener("click", () => {
  showDups("Через Set", findDupsFast(TICKETS));
});

const benchBtn = document.querySelector("#bench");
const benchOut = document.querySelector("#bench-out");

function measure(search) {
  let total = 0;
  let worst = 0;

  TICKETS.forEach((ticket) => {
    const res = search(TICKETS, ticket.name);
    total = total + res.steps;
    if (res.steps > worst) {
      worst = res.steps;
    }
  });

  const average = Math.round(total / TICKETS.length);
  return { average: average, worst: worst };
}

benchBtn.addEventListener("click", () => {
  const lin = measure(linearSearch);
  const bin = measure(binarySearch);

  benchOut.textContent =
    `Перебором: в среднем ${lin.average}, худший ${lin.worst} · ` +
    `Пополам: ${bin.average} и ${bin.worst}`;
  console.log("Перебором:", lin, "Пополам:", bin);
});

// ===== Вывод: результат, строка таблицы, повторы — готово =====
function addRow(cells) {
  const tr = document.createElement("tr");
  cells.forEach((text) => {
    const td = document.createElement("td");
    td.textContent = text;
    tr.append(td);
  });
  logBody.append(tr);
}

function showResult(method, query, res) {
  const steps = res.steps === undefined ? "?" : res.steps;
  const found = res.index !== -1;
  const ticket = TICKETS[res.index];
  resultEl.textContent = found
    ? `${ticket.name}: ${ticket.seat} · сравнений: ${steps}`
    : `«${query}» не найден · сравнений: ${steps}`;
  addRow([METHOD_NAMES[method], query, found ? "да" : "нет", steps]);
  console.log(`${METHOD_NAMES[method]}: «${query}» → ${res.index},`, `сравнений: ${steps}`);
}

function showDups(label, res) {
  dupsOut.textContent = `${label}: повторов ${res.dups.length}` + ` · сравнений: ${res.steps}`;
  console.log(label, res.dups.join(" | "), res.steps);
}

let toastTimer = 0;

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("is-visible");
  console.log("Сообщение:", text);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2500);
}

// ===== Кнопки поиска: способ — в data-method =====
methods.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-method]");
  if (btn === null) {
    return;
  }
  const method = btn.dataset.method;
  const search = SEARCHERS[method];
  if (search === undefined) {
    showToast(`«${METHOD_NAMES[method]}» пока не написан`);
    return;
  }
  const query = queryInput.value.trim();
  showResult(method, query, search(TICKETS, query));
});

// ===== Запуск =====
statsEl.textContent = `Билетов: ${TICKETS.length}`;
