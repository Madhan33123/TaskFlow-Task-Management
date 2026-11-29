# TaskFlow – Task Management System

A polished, responsive sample To-Do / Task Management website built with HTML, CSS and vanilla JavaScript.

## Features
- Preloaded fixed sample tasks and demo profile
- Create new tasks
- Edit existing tasks
- Delete tasks (with confirmation)
- Mark tasks complete / active
- Filter by Overview, My Day, Upcoming and Completed
- Filter task status (All / Active / Done)
- Search tasks by title, description or category
- Sort by due date, priority or name
- Dashboard statistics, completion progress and priority focus
- Browser localStorage saves changes on the same browser

## Run locally
1. Extract `TaskFlow_Task_Management_System.zip`.
2. Open the extracted folder.
3. Double-click `index.html` (or use VS Code Live Server).

No backend, database, API key or build step is required.

## Deploy (GitHub Pages)
1. Create a GitHub repository.
2. Upload `index.html`, `style.css`, `script.js` and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Wait for the published Pages URL to appear.

## Demo data note
The initial task list is fixed sample/demo data defined in `script.js`. On first opening, it is loaded into browser localStorage. User changes are saved locally in that browser and do not sync between devices. To restore the original sample data, clear the site's localStorage for this website.

## Project structure
- `index.html` – page structure
- `style.css` – responsive design and styling
- `script.js` – sample data and task functionality
