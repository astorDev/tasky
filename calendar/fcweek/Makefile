NAME ?= buffer
LOCALE ?= en

combo:
	test -f "locale.$(LOCALE).js" || { echo "Unsupported locale: $(LOCALE)" >&2; exit 2; }
	sed 's|buffer.data.js|$(NAME).data.js|' calendar.html | sed 's|locale.en.js|locale.$(LOCALE).js|' | inline-source --compress false --root . > $(NAME).combo.html

init-data:
	test -e $(NAME).data.js || printf '%s\n' 'window.calendarData = { schedule: [] };' > $(NAME).data.js

screenshot:
	NODE_PATH="$$(npm root -g)" node screenshot.js "$(NAME).combo.html" "$(NAME).screenshot.png"
