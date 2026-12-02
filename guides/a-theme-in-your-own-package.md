---
description: "Give the Mac app your own colours: one theme file in a package in your configuration folder, checked by the CLI and picked in Settings."
category: Mac app
level: Beginner
needs:
  - "Devmachine for Mac, and a devmachine CLI with the themes command"
related:
  - a-control-panel-home.md
  - wuzapi-as-your-own-package.md
---
# A theme in your own package

The Mac app ships three looks: `app/obsidian` (the default), `app/daylight`
and `app/campfire`. Any other look comes from a package. A package in your
configuration folder with a `themes:` folder is all it takes.

**You need:** Devmachine for Mac, and a CLI that has `devmachine themes`.
`<config>` below is your configuration folder; `devmachine config path`
prints where it is.

## The package

Three files:

```
<config>/packages/acme-look/
  package.yml
  tasks/main.yml
  themes/
    harbor.yml
```

`package.yml` names the themes folder:

```yaml
format: 1
name: acme-look
scope: workspace
summary: The Acme team's look for the app.
themes: themes
```

`tasks/main.yml` is an empty list. A package with only themes is still an
Ansible role:

```yaml
---
[]
```

## The theme

`themes/harbor.yml` is one theme, named `acme-look/harbor`. `name` must
match the file name, and every colour token is required.

```yaml
# An example theme a package carries: a cool blue-grey dark look.
format: 1
name: harbor
title: Harbor
summary: Blue-grey surfaces, pale text and a sea-green accent
appearance: dark
colors:
  # Surfaces, from the back to the front.
  content: "#111A24"
  sidebar: "#0C141C"
  surface: "#1A2633"
  inset: "#0A1118"
  glass: "#111A2480"
  # Text.
  ink: "#F2F6FA"
  text: "#CAD5E0"
  muted: "#8B9BAD"
  # Tints laid over a surface.
  hover: "#CFE4FF0A"
  selection: "#CFE4FF17"
  active: "#CFE4FF21"
  stripe: "#CFE4FF06"
  band: "#00000029"
  skeleton: "#CFE4FF12"
  divider: "#CFE4FF12"
  stroke: "#CFE4FF24"
  shade: "#000000"
  # Accent.
  accent: "#4FD1B5"
  on_accent: "#0A1118"
  link: "#7CC4FF"
  # Status.
  success: "#4FD18B"
  warning: "#F5A65B"
  danger: "#FF7A85"
  caution: "#F2CC60"
  info: "#5AA9F0"
  special: "#B39DFF"
  code: "#F6D58E"
  danger_fill: "#C93A47"
  on_danger: "#FFFFFF"
  # The wallpaper behind Home.
  wallpaper_dim: "#000000"
  on_wallpaper: "#FFFFFF"
  wallpaper_top: "#1F3A52"
  wallpaper_bottom: "#0A1118"
radii:
  control: 6
  card: 14
terminal:
  foreground: "#CAD5E0"
  background: "#111A24"
  cursor: "#4FD1B5"
  selection: "#27405A"
  ansi:
    - "#1A2633"
    - "#FF7A85"
    - "#4FD18B"
    - "#F2CC60"
    - "#5AA9F0"
    - "#B39DFF"
    - "#4FD1B5"
    - "#CAD5E0"
    - "#5F7186"
    - "#FFA3AB"
    - "#86E3B0"
    - "#F8DE8E"
    - "#8EC5F7"
    - "#CDBEFF"
    - "#8AE3D0"
    - "#F2F6FA"
```

A colour is a quoted string, `"#RRGGBB"` or `"#RRGGBBAA"`. Quote it: an
unquoted `#` starts a YAML comment. `radii`, `terminal` and `syntax` are
optional. [The theme format](../reference/theme-format.md) lists every
token and what it colours, and `devmachine themes schema` prints the same.

## Check it

```
devmachine themes validate
```

A theme that passes prints `acme-look/harbor is fine`. Every problem is
reported at once, as `path:line: message`. Text that would be hard to read
is a problem too: the pairs of text and background are checked for
contrast, and a theme under the minimum is refused.

```
devmachine themes list
```

```
acme-look/harbor  (local)  Harbor — Blue-grey surfaces, pale text and a sea-green accent  [dark]
```

## Pick it

Open Settings → Appearance → Theme in the app and pick Harbor. The app
changes at once, and Save keeps it.

You do not add the package to a machine or sync anything. A theme changes
only the app on your computer. It is colours and numbers: it runs no
command and reads no file, so the app never asks before using one.

If the file goes away or gets a problem, the app draws its default look and
keeps the name, so the theme comes back when the file does. See
[Themes come from packages](../how-it-works/themes-come-from-packages.md).
