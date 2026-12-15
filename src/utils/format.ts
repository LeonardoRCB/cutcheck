export const WEEKDAYS_SHORT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export const MONTHS = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

function pad(value: number, size = 2) {
  return String(value).padStart(size, '0');
}

/** 20 -> "R$ 20,00" */
export function formatCurrency(value: number) {
  const [integer, decimals] = value.toFixed(2).split('.');
  const withThousands = integer.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `R$ ${withThousands},${decimals}`;
}

/** "20,50" | "R$ 20" -> 20.5 (NaN quando inválido) */
export function parseCurrency(text: string) {
  const normalized = text
    .replace(/[^\d,.]/g, '')
    .replace(/\./g, '')
    .replace(',', '.');
  return normalized ? Number(normalized) : NaN;
}

/** dd/mm/aaaa */
export function formatDate(date: Date | string) {
  const d = new Date(date);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
}

/** dd/mm */
export function formatShortDate(date: Date | string) {
  const d = new Date(date);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
}

/** HH:mm */
export function formatTime(date: Date | string) {
  const d = new Date(date);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** "Registrado em 25/08/2022 às 11:00" */
export function formatRegisteredAt(date: Date | string) {
  return `Registrado em ${formatDate(date)} às ${formatTime(date)}`;
}

export function formatCheckinNumber(value: number) {
  return pad(value, 7);
}

export function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/** "09:30" -> minutos desde a meia-noite */
export function timeToMinutes(time: string) {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

export function minutesToTime(total: number) {
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/** Compara textos ignorando acentos e maiúsculas. */
export function matchesSearch(text: string, search: string) {
  const normalize = (value: string) =>
    value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  return normalize(text).includes(normalize(search.trim()));
}
