# Figma Make Backup

This project originally came from Figma Make export files.

To keep a safe backup before full migration:

- Original Figma Make generated React/Tailwind source remains in the existing root structure (`src`, `package.json`, `vite.config.ts`, etc.).
- New beginner-friendly frontend is placed in `frontend/` using plain HTML, CSS, and JavaScript.

When backend integration starts, you can either:

1. Continue from `frontend/` and gradually remove old exported files, or
2. Keep both until final migration is complete.
