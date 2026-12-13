# TopBar

Web page header: breadcrumbs, page title (the page's h1), search, page actions, notifications and the signed-in user.

64px tall on `surface` with a bottom hairline. Detail pages put the decision actions here (Request changes · Reject · Approve); list pages put "New claim" (accent) here.

**Consumer provides:** `title`, `breadcrumbs` `[{label, href}]`, `search` (true or placeholder), `actions`, `notifications` count, `user` `{initials, name, role}`, `onMenu` on tablet.

- Long titles truncate with an ellipsis; show the claim ID first so it survives truncation.
