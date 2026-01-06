let currentDate = new Date(2026, 0, 1);

function getTurno(fecha) {
    const diaSemana = fecha.getDay(); // 0 es Domingo
    if (diaSemana === 0) return null; // Domingos sin turno

    // Calcular número de semana
    const primeroEnero = new Date(2026, 0, 1);
    const diasPasados = Math.floor((fecha - primeroEnero) / (24 * 60 * 60 * 1000));
    const numeroSemana = Math.ceil((diasPasados + primeroEnero.getDay() + 1) / 7);

    // Rotación: Semana par vs impar
    // Semana 1 (Ene 5-10): Mañana Gerardo, Tarde Agustin
    // Semana 2 (Ene 12-17): Mañana Agustin, Tarde Gerardo
    if (numeroSemana % 2 !== 0) {
        return { mañana: "Gerardo", tarde: "Agustín" };
    } else {
        return { mañana: "Agustín", tarde: "Gerardo" };
    }
}

function renderCalendar() {
    const calendarEl = document.getElementById('calendar');
    const monthEl = document.getElementById('monthDisplay');
    calendarEl.innerHTML = "";
    
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    monthEl.innerText = new Intl.DateTimeFormat('es-ES', { month: 'long', year: 'numeric' }).format(currentDate);

    // Días de la semana
    ['D', 'L', 'M', 'X', 'J', 'V', 'S'].forEach(d => {
        calendarEl.innerHTML += `<div class="day-name">${d}</div>`;
    });

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) calendarEl.innerHTML += `<div></div>`;

    for (let d = 1; d <= daysInMonth; d++) {
        const date = new Date(year, month, d);
        const turno = getTurno(date);
        const isSunday = date.getDay() === 0;
        
        const dayDiv = document.createElement('div');
        dayDiv.className = `day ${isSunday ? 'sunday' : 'work-day'}`;
        dayDiv.innerText = d;

        if (!isSunday) {
            dayDiv.onclick = () => {
                document.getElementById('modalDate').innerText = `Día ${d} de ${monthEl.innerText}`;
                document.getElementById('staffM').innerText = turno.mañana;
                document.getElementById('staffE').innerText = turno.tarde;
                document.getElementById('modal').style.display = 'flex';
            };
        }
        calendarEl.appendChild(dayDiv);
    }
}

function closeModal() { document.getElementById('modal').style.display = 'none'; }

document.getElementById('prevMonth').onclick = () => { currentDate.setMonth(currentDate.getMonth() - 1); renderCalendar(); };
document.getElementById('nextMonth').onclick = () => { currentDate.setMonth(currentDate.getMonth() + 1); renderCalendar(); };

renderCalendar();