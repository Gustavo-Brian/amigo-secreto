# Amigo Secreto · Name draw

Add friends to a list and draw one name at a time in Brazilian Portuguese. Each draw removes the selected name.

## Project Background

Gustavo Brian built this exercise for Oracle Next Education (ONE), a program by Oracle and Alura, using the [original challenge materials](https://github.com/Oracle-Next-Education/challenge-amigo-secreto_pt). The December 2026 portfolio revision kept the draw without replacement, improved keyboard navigation and name validation, and added tests for duplicate entries and successive draws. The current interface uses new SVG artwork and system fonts.

## Try it

Open `index.html` in a current Chromium or Firefox browser with JavaScript
enabled. No installation, build or account is required.

1. Type **Ana** and press Enter or **Adicionar**.
2. Add **Caio**. Try adding ` ana ` again to see the duplicate warning.
3. Activate **Sortear amigo**. If Ana appears, only Caio remains.
4. Draw again to empty the list. Reload for a fresh start or close the tab.

Names need at least one letter and can use up to 60 UTF-16 code units.
Extra spaces, casing and equivalent Unicode compositions do not distinguish
two entries. Use a surname for people with the same name. The browser
displays names as text. The app keeps them in memory and sends none to a server.

This is a casual draw using `Math.random`. Everyone looking at the screen
can see the result. It does not assign secret pairs or deliver invitations.

## Verify

Run the logic tests from the repository root with Node.js 22. No packages
are required. Node is only used for development.

```sh
node --check app.js
node --test tests/draw.test.cjs
```

For a browser check, follow the example using Tab, Shift+Tab, Enter and
Space. Check that blank names show an error, focus is visible, and the
draw button is disabled when the list is empty. Repeat at 320 px and
with larger text.

## Static hosting

The static files are `index.html`, `style.css`, `app.js` and
`assets/presente.svg`. Keep these paths together under the project
subdirectory. CI only verifies the code. GitHub Pages deployment is separate.
