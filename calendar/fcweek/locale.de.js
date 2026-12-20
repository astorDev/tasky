window.calendarLocale = {
  dayHeaderContent(arg) {
    const germanDay = new Intl.DateTimeFormat("de-DE", { weekday: "long" }).format(arg.date);
    const germanLabel = document.createElement("span");
    germanLabel.className = "fc-day-header-german";
    germanLabel.textContent = germanDay;
    const englishLabel = document.createElement("span");
    englishLabel.className = "fc-day-header-english";
    englishLabel.textContent = arg.text;
    return { domNodes: [germanLabel, englishLabel] };
  },
};
