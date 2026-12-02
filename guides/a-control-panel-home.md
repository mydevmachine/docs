---
description: "A second Home page in the Mac app, built as a control panel: the agent sessions waiting for you, pull request checks, an uptime bar, a log, and buttons to press."
category: Mac app
level: Intermediate
needs:
  - "Devmachine for Mac, and a devmachine CLI with widgets pages"
  - "A machine and a workspace, main and acme here"
related:
  - a-theme-in-your-own-package.md
  - scheduled-tasks.md
---
# A control panel on a second display

Home in the Mac app can have several pages, and it can live in its own
window. Put one page on a second display and it works as a control panel:
what your coding agents ask, whether your site is up, the last errors, and a
few buttons to press.

**You need:** Devmachine for Mac, and a CLI that has `devmachine widgets
pages`. The examples use a machine called `main` and a workspace called
`acme`: write your own names in their place.

## Make the page

Every Home page after the first is a file in `boards/home/` in your
configuration folder. `add --page` on a page that does not exist makes it,
empty:

```
devmachine widgets add devmachine-app/agent-approvals --page panel
devmachine widgets pages
```

The page is now `boards/home/panel.yml`. In the app, the dots under Home show
one more page. See [Home has pages](../how-it-works/home-has-pages.md).

## Write the board

Open `boards/home/panel.yml` and write the whole page. The app, the CLI and
a coding agent all read and write this file.

```yaml
format: 1
surface: home
widgets:
  - id: approvals
    type: devmachine-app/agent-approvals
    frame: {x: 24, y: 24, w: 320}
    size: auto
  - id: sessions
    type: devmachine-app/agent-sessions
    frame: {x: 360, y: 24, w: 320}
    size: auto
  - id: checks
    type: devmachine-app/pull-request-checks
    frame: {x: 696, y: 24, w: 320}
    size: auto
  - id: site
    title: Site
    source: {kind: url, url: "https://example.com/health", every: 60s}
    view: {kind: uptime, ok: "< 300", warn: "< 500", window: 24h, slices: 48}
    frame: {x: 24, y: 400, w: 656}
    size: auto
  - id: signups
    title: Signups today
    source: {kind: url, url: "https://example.com/metrics.json", every: 60s, parse: json}
    view: {kind: stat, value: "{{json.signups}}", window: 1h}
    frame: {x: 696, y: 400, w: 320, h: 160}
    size: medium
  - id: errors
    title: Errors on main
    source: {kind: command, run: tail -n 500 /var/log/syslog, shell: true, target: {machine: main}, every: 30s}
    view: {kind: log, pattern: "error|timeout", ignore_case: true, tail: 50}
    frame: {x: 24, y: 576, w: 640, h: 320}
    size: custom
  - id: pad
    title: Acme
    source: {kind: none}
    view:
      kind: buttons
      buttons:
        - {label: Run tests, icon: checkmark.circle, run: make, args: [test], target: {workspace: acme}}
        - {label: Restart web, icon: arrow.clockwise, run: "docker compose restart web", shell: true, target: {workspace: acme}, hold: true}
    frame: {x: 696, y: 576, w: 320, h: 160}
    size: medium
  - id: status
    title: Status page
    source: {kind: none}
    view: {kind: launcher, icon: safari, url: "https://example.com/status"}
    frame: {x: 696, y: 752, w: 160, h: 160}
    size: small
  - id: acme
    title: Open acme
    source: {kind: none}
    view: {kind: launcher, workspace: acme}
    frame: {x: 856, y: 752, w: 160, h: 160}
    size: small
```

Then check it:

```
devmachine widgets validate
```

With no path it checks every board, the pages too. A machine or a workspace
that `config.yml` does not have is reported by name and line.

## What each widget does

- **`approvals`** lists the agent sessions waiting for you, oldest first,
  with a button per option. An option that plainly refuses goes out on one
  tap. Any other is armed by the first tap and sent by a separate Confirm
  button, so a stray touch never lets an agent run something.
- **`sessions`** lists every agent session by state: waiting for you,
  working, turn ended or idle.
- **`checks`** lists each open pull request by the state of its checks,
  the failing ones first.
- **`site`** is an uptime bar: one check a minute, drawn as 48 slices over
  24 hours, with the share of checks that were up.
- **`signups`** is a stat card: the number now, how it moved in the last
  hour, and its history as a line.
- **`errors`** keeps the last 50 lines of the log that match the pattern
  and marks each match.
- **`pad`** is a grid of buttons. `Restart web` has `hold: true`: it runs
  only after a one second hold.
- **`status`** and **`acme`** are launchers. One opens a web page in your
  browser, the other opens the workspace's sessions. A launcher runs
  nothing.

The three typed widgets come from the `devmachine-app` package. The rest are
written in the board, with a `source` and a `view`. Every field is in
[the widget format](../reference/widget-format.md).

## Allow what runs

The app runs a command written in a board only after you press **Allow** on
it, and asks again whenever it changes. Here that is `errors` and `pad`.
One approval covers every button of the grid, each with its label and its
`hold`. The `url` widgets and the launchers never ask.
[Control widgets](../how-it-works/control-widgets.md) says why.

## Put it on the second display

In the app, choose **Open Home in Its Own Window** in the View menu or in
⌘K. **Move Home to the Next Display** sends that window to the other
display. Turn to the `panel` page with the dots under Home, a sideways
swipe, or ⌃⌘← and ⌃⌘→. Closing the window brings Home back to the main
window.

Only the page on screen runs. A page you turned away from starts no command
and polls nothing, so a stat card or an uptime bar has a gap for that time.
[Dashboard widgets](../how-it-works/dashboard-widgets.md) says where each
widget's past comes from.

## Ask your agent instead

With [devmachine's skills](../concepts/agent-skills.md) in a Claude Code or
Codex session:

```
Make a Home page called panel: the agent approvals, sessions and pull
request checks widgets, an uptime bar for https://example.com/health, and a
button that runs make test on acme.
```

The agent writes `boards/home/panel.yml`. Its commands still wait for your
**Allow** in the app.
