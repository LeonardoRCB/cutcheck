import { Appointment, OpeningHours } from '../@types/models';
import { isSameDay, minutesToTime, timeToMinutes } from './format';

/** Dias do mês em que a barbearia atende, a partir de hoje. */
export function getOpenDaysOfMonth(hours: OpeningHours, year: number, month: number, now = new Date()) {
  const days: Date[] = [];
  const lastDay = new Date(year, month + 1, 0).getDate();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  for (let day = 1; day <= lastDay; day++) {
    const date = new Date(year, month, day);
    if (date < today) continue;
    if (!hours.weekdays.includes(date.getDay())) continue;
    days.push(date);
  }

  return days;
}

/** Horários livres de um dia: descarta os já agendados e os que já passaram. */
export function getAvailableTimes(
  hours: OpeningHours,
  day: Date,
  appointments: Appointment[],
  now = new Date(),
) {
  const start = timeToMinutes(hours.start);
  const end = timeToMinutes(hours.end);
  const taken = new Set(
    appointments
      .filter(item => item.status === 'scheduled' && isSameDay(new Date(item.date), day))
      .map(item => {
        const date = new Date(item.date);
        return date.getHours() * 60 + date.getMinutes();
      }),
  );

  const times: string[] = [];
  for (let minutes = start; minutes + hours.intervalMinutes <= end; minutes += hours.intervalMinutes) {
    if (taken.has(minutes)) continue;

    const slot = new Date(day.getFullYear(), day.getMonth(), day.getDate(), 0, minutes);
    if (slot <= now) continue;

    times.push(minutesToTime(minutes));
  }

  return times;
}

export function buildDate(day: Date, time: string) {
  const minutes = timeToMinutes(time);
  return new Date(day.getFullYear(), day.getMonth(), day.getDate(), 0, minutes);
}
