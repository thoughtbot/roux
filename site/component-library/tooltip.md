---
title: Tooltip
description: Tooltips show contextual information in a popup.
permalink: /component-library/tooltip.html
---

## Considerations

Avoid tooltips in most cases. If information is important enough, show it directly on the page. If it's so unimportant that it can be hidden, maybe it's not necessary at all. Don't use tooltips for form hints or labeling buttons. Especially never use a tooltip if its content is required to complete a task.

Some alright use cases for tooltips are:

- As labels for icons or shortened content in data tables where there's not enough room for the full text.
- Explaining symbols, icons, or badges (but consider making them more intuitive instead).
- As a preview or quick-access for content that can be found on another page.
- As a way to dig into more detail about something that's not needed very often (like explaining that "2 hours ago" was at 2:45PM on Friday, December 4 2026)

Tooltips must be accessible by keyboard and read out by screen readers. So never put tooltips on non-focusable elements. A keyboard should appear on hover or focus. They don't work well on touch devices where there is no hover or focus behavior. A long-press can be used instead, but this sometimes conflicts with contextual menus. Don't plan on your tooltips being discovered on mobile.

Generally avoid interactive content and complex layouts in tooltips. This kind of feature works well for mouse users with good vision. But extra care is needed to make a tooltip's content navigable via keyboard. A one-off interactive tooltip can be set up so it's part of the normal tab flow. But this forces keyboard users to tab through all its contents before proceeding to the next element on the page. A better solution might be to only navigate into the tooltip's contents using a keyboard shortcut. This is what GitHub does in its hovercards. But you need to teach the user that this hotkey exists.

Don't use a `title` attribute in place of a tooltip. It doesn't usually appear to keyboard users and is inconsitently announced by screen readers.







You can build tooltips without JavaScript using the new popover API and interestfor as an invoker. Interestfor is supported in Chrome but will probably never be supported by Safari and Firefox because of concerns about how it works on mobile. Use it with a [polyfill](https://github.com/mfreed7/interestfor). Use a JavaScript library if you need to support older browsers, but remember to test it for screen reader and keyboard usability. Never use plain CSS for tooltips.





## Implementation

Tooltips use a native `popover="hint"` element opened by the [`interestfor` attribute](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using_interest_invokers) on its trigger. The browser shows it on hover or focus, hides it on Escape, and positions it next to the trigger with CSS anchor positioning. No JavaScript is needed in browsers that support `interestfor`. Others need the [interestfor polyfill](https://github.com/mfreed7/interestfor).

Only `<a href>` and `<button>` elements can be triggers, which also keeps tooltips keyboard accessible.

- **Plain text:** give the tooltip `role="tooltip"` and point the trigger's `aria-describedby` at it, so screen readers announce it with the trigger.
- **Interactive:** give the tooltip `role="group"` and an `aria-label`, and place it right after its trigger so keyboard users can tab into it.
- **Repeated interactive:** keep the tooltip's contents out of the tab order, and let keyboard users press a hotkey (here the up arrow, announced with `aria-keyshortcuts`) to move into it. Escape returns focus to the trigger.

Add the `tooltip--arrow` class to point a plain text tooltip at its trigger. The arrow only appears in browsers that support anchored container queries, which leaves out Safari because of a [WebKit bug](https://bugs.webkit.org/show_bug.cgi?id=302008) that freezes the page.

HTML sanitizers, like the one Rails uses for rich text, strip the `popover` and `interestfor` attributes. The tooltip's content is then hidden rather than shown inline.

## Examples

### Plain text

::preview{file="tooltip/plain.html" id="example_plain"}::

### Interactive content

::preview{file="tooltip/interactive.html" id="example_interactive"}::

### Repeated interactive content

When the tooltip is used repeatedly, it should not be part of the normal tab flow. Use a hotkey to allow keyboard users to navigate into it.

::preview{file="tooltip/repeated-interactive.html" id="example_repeated_interactive"}::
