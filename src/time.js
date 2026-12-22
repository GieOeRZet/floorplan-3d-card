/** [godzina, minuta] w podanej strefie czasowej; bez strefy (lub z nieznaną) czas urządzenia. */
export function houseTime(date, timeZone) {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', { hour: 'numeric', minute: 'numeric', hourCycle: 'h23', timeZone }).formatToParts(date);
    return ['hour', 'minute'].map(type => +parts.find(p => p.type === type).value);
  } catch { return [date.getHours(), date.getMinutes()]; }
}

/** Godzina na zegar cyfrowy: zawsze 5 znaków, np. 07:05. */
export const clockText = (hour, minute) => [hour, minute].map(v => String(v).padStart(2, '0')).join(':');
