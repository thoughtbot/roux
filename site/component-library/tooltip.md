---
title: Tooltip
description: Tooltips show contextual information in a popup.
permalink: /component-library/tooltip.html
---

## Considerations

Avoid tooltips in most cases. If information is important enough, show it directly on the page. Don't use tooltips for form hints. Especially never use a tooltip if its content is required to complete a task.

Some alright use cases for tooltips are:

- As labels for icons or shortened content in data tables where there's not enough room for the full text.
- Explaining symbols, icons, or badges (but consider making them more intuitive instead).
- As a preview or quick-access for content that can be found on another page.
- As a way to dig into more detail about something that's not needed very often (like explaining that "2 hours ago" was at 2:45PM on Friday, December 4 2026)

A tooltip should appear on hover and focus. Tooltips must be accessible by keyboard and read by screen readers. So never put tooltips on non-focusable elements. They don't work well on touch devices where there is no hover or focus behavior. A long-press can be used, but this sometimes conflicts with contextual menus. Don't plan on your tooltips being discovered on mobile.

Generally avoid interactive content and complex layouts in tooltips. This kind of feature only works well for mouse users with good vision. Extra care is needed to make a tooltip's content navigable via keyboard.

Don't use a `title` attribute in place of a tooltip. It doesn't usually appear to keyboard users and is inconsistently announced by screen readers.

## Implementation

Tooltips use a native `popover="hint"` element opened by the [`interestfor` attribute](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using_interest_invokers) on its trigger. The browser shows it on hover or focus, hides it on Escape. `interestfor` is supported in Chrome but not other browsers. Use it with a [polyfill](https://github.com/mfreed7/interestfor). Never use plain CSS for tooltips - it doesn't handle the escape key and they get clipped by their container.

- **Plain text that adds information:** give the tooltip `role="tooltip"` and point the trigger's `aria-describedby` at it, so screen readers announce it with the trigger.
- **Plain text that repeats the trigger's label** (like an icon button's name): give the trigger an `aria-label`, give the tooltip `aria-hidden="true"`, and add an empty `aria-description=""` to the trigger.
- **Interactive:** give the tooltip `role="group"` and an `aria-label`, and place it right after its trigger so keyboard users can tab into it.

## Examples

### Plain text

Tooltips show above their trigger and flip below when there's no room. Add `tooltip--left` or `tooltip--right` to show one beside its trigger instead. Add the `tooltip--arrow` class to point a plain text tooltip at its trigger. The arrow only appears in browsers that support anchored container queries.

The `--interest-delay` variable sets how long to wait before showing and hiding every `interestfor` tooltip.

The timestamps' tooltips add information, so they describe their links. The icon buttons' tooltips repeat the buttons' labels, so they're kept out of the description.

::preview{file="tooltip/plain.html" id="example_plain"}::

### Toggletip

A toggletip is a tooltip that opens on click instead of hover. Use a `<button>` with `popovertarget` pointing at a `popover` (not `popover="hint"`), placed right after the button. It's a nice alternative to a hover tooltip because it works on touch screens, and people can read it at their own pace without hovering.

::preview{file="tooltip/toggletip.html" id="example_toggletip"}::

### Interactive content

When the tooltip is a one-off, keyboard users should be able to tab into it.

When the tooltip is used repeatedly, it should not be part of the normal tab flow. Keyboard users will get bogged down by having to tab into and out of each tooltip. Instead use a hotkey to allow keyboard users to navigate into a tooltip's content (announced with `aria-keyshortcuts`). Here we use <kbd>↑</kbd> (keyboard up arrow) to focus the tooltip content.

::preview{file="tooltip/interactive.html" id="example_interactive"}::
