NAME ?= buffer

combo:
	@sed 's|buffer.data.js|$(NAME).data.js|' calendar.html | inline-source --compress false --root . > $(NAME).combo.html

init-data:
	@test -e $(NAME).data.js || printf '%s\n' 'window.calendarData = { schedule: [] };' > $(NAME).data.js
