// Impostiamo il fuso orario (puoi cambiarlo, es. 'US/Mountain')
const options = {
    timeZone: "Europe/Rome",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  };
  
  const formatter = new Intl.DateTimeFormat([], options);
  
  function updateTime() {
    const timeSpan = document.querySelector("#time");
    if (!timeSpan) return;
    timeSpan.textContent = formatter.format(new Date());
  }
  
  // Aggiorna ogni secondo
  setInterval(updateTime, 1000);
  // Aggiornamento iniziale immediato
  updateTime();
  