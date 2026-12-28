/* KALENDER */

/* Wöchentliche Öffnungszeiten.
   month: 0 = Januar ... 11 = Dezember
   weekday: 0 = Sonntag, 1 = Montag ... 6 = Samstag */
const recurringEvents = [
  { title: 'Museum geöffnet', month: 0, weekday: 0, start: '10:00', end: '12:00' },
];

/* Einzelne Öffnungstage, Datum im Format JJJJ-MM-TT */
const singleEvents = [
  { title: 'Museum geöffnet', date: '2027-01-13', start: '18:00', end: '20:00' },
  { title: 'Museum geöffnet', date: '2027-01-21', start: '18:00', end: '20:00' },
  { title: 'Museum geöffnet', date: '2027-01-26', start: '18:00', end: '20:00' },
];

/* Deutsche Datumsformate */
const monthFormat = new Intl.DateTimeFormat('de-DE', { month: 'long' });
const dayFormat = new Intl.DateTimeFormat('de-DE', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
});

/* Angezeigter Monat: beim Start der aktuelle Monat */
const today = new Date();
let shownMonth = new Date(today.getFullYear(), today.getMonth(), 1);

/* Alle Termine eines Tages ermitteln */
function eventsFor(date) {
  const iso = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');

  return [
    ...recurringEvents.filter((item) =>
      item.month === date.getMonth() && item.weekday === date.getDay()),
    ...singleEvents.filter((item) => item.date === iso),
  ];
}

/* Hinweis zum angeklickten Tag unter dem Kalender anzeigen */
function showDayInfo(date, events) {
  const list = document.querySelector('.calendar-events');

  list.replaceChildren(...events.map((item) => {
    const entry = document.createElement('li');
    entry.textContent = `${item.title}: ${dayFormat.format(date)}, ${item.start}–${item.end} Uhr`;
    return entry;
  }));
}

/* Auswahlliste mit den zwölf Monaten füllen */
function fillMonthSelect() {
  const options = Array.from({ length: 12 }, (_, month) =>
    new Option(monthFormat.format(new Date(2000, month, 1)), month));
  document.querySelector('.calendar-month').replaceChildren(...options);
}

/* Monatstabelle neu aufbauen */
function renderCalendar() {
  const body = document.querySelector('.calendar-days');
  const yearSelect = document.querySelector('.calendar-year');
  const year = shownMonth.getFullYear();
  const month = shownMonth.getMonth();

  /* Jahresliste: fünf Jahre vor und nach dem angezeigten Jahr */
  yearSelect.replaceChildren(...Array.from({ length: 11 }, (_, i) =>
    new Option(year - 5 + i, year - 5 + i)));
  yearSelect.value = year;
  document.querySelector('.calendar-month').value = month;

  /* Anzahl der Tage und leere Felder vor dem 1. (Woche beginnt am Montag) */
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = (shownMonth.getDay() + 6) % 7;

  body.replaceChildren();
  document.querySelector('.calendar-events').replaceChildren();

  let row = body.insertRow();
  for (let i = 0; i < offset; i++) row.insertCell();

  for (let day = 1; day <= daysInMonth; day++) {
    if (row.cells.length === 7) row = body.insertRow();

    const date = new Date(year, month, day);
    const cell = row.insertCell();
    cell.textContent = day;

    /* Heutigen Tag kennzeichnen */
    if (date.toDateString() === today.toDateString()) {
      cell.setAttribute('aria-current', 'date');
    }

    /* Öffnungstage: farbig, anklickbar (Maus oder Eingabetaste) */
    const events = eventsFor(date);
    if (events.length > 0) {
      cell.classList.add('event');
      cell.style.cursor = 'pointer';
      cell.tabIndex = 0;
      cell.addEventListener('click', () => showDayInfo(date, events));
      cell.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') showDayInfo(date, events);
      });
    }
  }

  /* Letzte Zeile auffüllen */
  while (row.cells.length < 7) row.insertCell();
}

/* Start, sobald das HTML nachgeladen ist */
document.addEventListener('includes:loaded', () => {
  fillMonthSelect();
  renderCalendar();

  /* Pfeile: ein Monat zurück oder vor */
  document.querySelector('.calendar-prev').addEventListener('click', () => {
    shownMonth.setMonth(shownMonth.getMonth() - 1);
    renderCalendar();
  });

  document.querySelector('.calendar-next').addEventListener('click', () => {
    shownMonth.setMonth(shownMonth.getMonth() + 1);
    renderCalendar();
  });

  /* Auswahllisten: direkt zu Monat oder Jahr springen */
  document.querySelector('.calendar-month').addEventListener('change', (event) => {
    shownMonth.setMonth(Number(event.target.value));
    renderCalendar();
  });

  document.querySelector('.calendar-year').addEventListener('change', (event) => {
    shownMonth.setFullYear(Number(event.target.value));
    renderCalendar();
  });
});
