/** [godzina, minuta] w podanej strefie czasowej; bez strefy (lub z nieznaną) czas urządzenia. */
export function houseTime(date, timeZone) {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', { hour: 'numeric', minute: 'numeric', hourCycle: 'h23', timeZone }).formatToParts(date);
    return ['hour', 'minute'].map(type => +parts.find(p => p.type === type).value);
  } catch { return [date.getHours(), date.getMinutes()]; }
}
