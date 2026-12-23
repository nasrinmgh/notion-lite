# Notion Lite

A lightweight, installable notes and tasks app. Create notes with labels, due dates and checklists, track progress, and keep everything on your own device. No account and no server.

**Live demo:** [YOUR-DEMO-URL](YOUR-DEMO-URL)

![Notion Lite on desktop](docs/screenshots/desktop-notes.png)

## Features

**Notes**

- Create, edit, pin and delete notes (with a confirmation dialog)
- Status per note: To do, In progress, Completed
- Due dates with a custom calendar picker and overdue / due-today highlighting
- Checklists inside a note, with a progress bar on the card

**Organize**

- Search by title and description
- Filter by label, status and due date
- Sort by newest, oldest, due date or title (pinned notes always stay on top)
- Label manager: add, rename and delete labels, with changes applied to existing notes

**Insights**

- Productivity page with totals, overall completion and a task distribution chart
- A growing baby bear that collects one fish for every completed note

**App experience**

- Light and dark theme
- Fully responsive, from small phones to desktop
- Installable as a PWA and usable offline
- Data saved automatically in your browser (localStorage)
- Export and import your data as a JSON backup

## Screenshots

### Desktop

| Notes                                        | Labels                                         | Productivity                                               |
| -------------------------------------------- | ---------------------------------------------- | ---------------------------------------------------------- |
| ![Notes](docs/screenshots/desktop-notes.png) | ![Labels](docs/screenshots/desktop-labels.png) | ![Productivity](docs/screenshots/desktop-productivity.png) |

### Mobile

| Notes                                                                             | Labels                                                                              | Productivity                                                                                    |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/mobile-notes.png" width="220" alt="Notes on mobile" /> | <img src="docs/screenshots/mobile-labels.png" width="220" alt="Labels on mobile" /> | <img src="docs/screenshots/mobile-productivity.png" width="220" alt="Productivity on mobile" /> |

### Editor, dialogs and theme

| Note editor                                                                  | Delete confirmation                                                                    | Sidebar (light)                                                                          | Sidebar (dark)                                                                         |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/note-editor.png" width="200" alt="Note editor" /> | <img src="docs/screenshots/delete-dialog.png" width="200" alt="Delete confirmation" /> | <img src="docs/screenshots/sidebar-light.png" width="200" alt="Sidebar in light mode" /> | <img src="docs/screenshots/sidebar-dark.png" width="200" alt="Sidebar in dark mode" /> |

## Tech stack

- [React](https://react.dev/) with [Vite](https://vite.dev/)
- Custom CSS with design tokens, responsive layouts and animations
- [lucide-react](https://lucide.dev/) icons
- [vite-plugin-pwa](https://github.com/vite-pwa/vite-plugin-pwa) for the manifest and service worker
- [DummyJSON Quotes API](https://dummyjson.com/docs/quotes) for a fresh sidebar quote on each page load
- Browser `localStorage` for persistence

## Getting started

Requirements: Node.js 20.19 or newer (or 22.12 or newer).

```bash
# Clone the repository
git clone https://github.com/nasrinmgh/notion-lite.git
cd notion-lite

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open the URL printed in the terminal (usually http://localhost:5173).

### Build and preview

```bash
npm run build
npm run preview
```

The service worker only runs in a production build, so use `npm run preview` to test installing and offline mode (http://localhost:4173).

## Install as an app

- **Android (Chrome):** open the site, then menu → **Install app**
- **iPhone (Safari):** open the site, then **Share → Add to Home Screen**
- **Desktop (Chrome / Edge):** click the install icon in the address bar

## Project structure

```
src/
├── App.jsx                  # Theme state and root layout
├── main.jsx                 # Entry point
├── index.css                # Global theme variables and base styles
├── hooks/
│   ├── useLocalStorage.js   # Persistent state helper
│   ├── useDialogA11y.js     # Dialog focus trap, Escape and scroll lock
│   └── useRandomQuote.js    # Sidebar quote fetch with local fallback
├── utils/
│   └── data.js              # Stored-data sanitizing and backup validation
└── components/
    ├── layout/              # AppLayout, Header, SideBar
    ├── pages/               # TasksContainer, TaskPreview, LabelsPage, ProductivityPage
    ├── TaskCard/            # Note editor and DatePicker
    ├── AddNoteBtn/          # Shared button
    ├── Togglemode/          # Light / dark switch
    └── ui/                  # SearchInput, EmptyState, DeleteTaskModal, ...
public/                      # PWA icons and manifest screenshots
docs/screenshots/            # Screenshots used in this README
```

## Data and privacy

Your notes, labels and theme preference are stored in your browser's `localStorage` under the keys `notion-lite-tasks`, `notion-lite-labels` and `notion-lite-theme`. Nothing about your notes is sent to a server. On each page load the sidebar requests one random quote from the public DummyJSON API; if that request fails, a built-in fallback quote is shown.

Because of this:

- Notes are **not synced** between devices or browsers.
- Clearing site data deletes your notes.
- Browser storage is limited to about 5 MB.

Use **Export data** in the sidebar to back up your notes, and **Import data** to restore them or move them to another device.

## Deployment

The project deploys as a static Vite site. On [Vercel](https://vercel.com/), import the repository and deploy. The build command (`npm run build`) and output directory (`dist`) are detected automatically.

## Roadmap

- [ ] File attachments (the "Attach a file" button is currently a placeholder)
- [ ] Overdue counter in the sidebar
- [ ] Undo toast after deleting a note
- [ ] Markdown support in descriptions
- [ ] Archive instead of delete
- [ ] Keyboard shortcuts
- [ ] Working "Assign" option (currently a placeholder)
- [ ] Optional cloud sync with login
