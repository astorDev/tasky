window.bufferCalendar = {
  createEvents(fetchInfo) {
    const formatDate = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };
    const events = [];
    const date = new Date(fetchInfo.start);
    date.setDate(date.getDate() - 1);

    while (date < fetchInfo.end) {
      for (const item of window.calendarData.schedule.filter((event) => event.days.includes(date.getDay()))) {
        const endDate = new Date(date);
        endDate.setDate(endDate.getDate() + (item.endDayOffset || 0));
        events.push({
          title: item.title,
          start: `${formatDate(date)}T${item.start}`,
          end: `${formatDate(endDate)}T${item.end}`,
          backgroundColor: item.color,
          borderColor: item.color,
          textColor: item.textColor,
        });
      }

      date.setDate(date.getDate() + 1);
    }

    return events;
  },
  render() {
    const calendarElement = document.getElementById("calendar");
    const calendar = new FullCalendar.Calendar(calendarElement, {
      initialView: "timeGridWeek",
      height: "100%",
      expandRows: true,
      firstDay: 1,
      dayHeaderFormat: { weekday: "long" },
      dayHeaderContent: (arg) => window.calendarLocale.dayHeaderContent(arg),
      slotLabelFormat: {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      },
      eventTimeFormat: {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      },
      allDaySlot: false,
      slotMinTime: "00:00:00",
      slotMaxTime: "24:00:00",
      slotDuration: "01:00:00",
      nowIndicator: false,
      headerToolbar: false,
      eventContent: (arg) => {
        const title = document.createElement("span");
        title.className = "fc-event-title";
        title.textContent = arg.event.title;
        return { domNodes: [title] };
      },
      events: (fetchInfo, successCallback) => {
        successCallback(window.bufferCalendar.createEvents(fetchInfo));
      },
    });

    calendar.render();
  },
};

document.addEventListener("DOMContentLoaded", () => window.bufferCalendar.render());
