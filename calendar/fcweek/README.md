# Calendar Week UI Template using FullCalendar

`calendar.html`, `calendar.css`, `palette.css`, and `logic.js` are the reusable calendar template. Event data lives separately in the ad-hoc `buffer.data.js`.

Run `make init-data` to create an empty `buffer.data.js` only when it does not exist. Add events to its `schedule` array, then run `make combo` to generate the git-ignored `buffer.combo.html`. `LOCALE` defaults to `en`; use `make combo LOCALE=de` for German day names above smaller English names.

