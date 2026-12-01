# TaskNest — Interactive To-Do List

A simple, responsive to-do list app built with HTML, CSS, and JavaScript. Tasks can be added, marked complete, deleted, and filtered. The app also shows how many active tasks remain and lets you clear completed tasks.

## Features
- Add tasks using the button or Enter key
- Mark tasks as complete or active again
- Delete individual tasks
- Filter tasks by All, Active, or Done
- Clear all completed tasks
- Keep tasks saved after refreshing the page with browser localStorage
- Handle invalid saved data without stopping the app

## Built with
- HTML
- CSS
- JavaScript
- Browser localStorage

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a browser, or use the Live Server extension in VS Code.

## How task storage works
The app converts the tasks array to JSON text with `JSON.stringify()` and saves it in localStorage. When the app starts, it reads the saved text and uses `JSON.parse()` to restore the tasks. The task list is then rendered from that array.

## Project files
- `index.html` — page structure
- `style.css` — layout and styling
- `app.js` — task interactions, filters, and localStorage

## Live demo
Add your GitHub Pages URL here after publishing: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`

## Author
Aashish kishor 
