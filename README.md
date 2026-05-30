# Markdown Editor

A live markdown editor built with ReactJS and the `marked` npm package for the Geekster HW10 assignment.

## What it does

- Split-screen layout — Editor on the left, live Preview on the right
- Preview updates in real time as you type
- Download your content as a `README.md` file
- Clear button to reset the editor
- Comes with some default markdown to get started

## How it works

- `useState` stores the markdown text
- `marked(markdown)` from the `marked` package converts it to HTML
- `dangerouslySetInnerHTML` renders the HTML in the preview panel
- Download uses the browser's `Blob` and `URL.createObjectURL` to generate the file

## Project structure

```
src/
├── App.jsx    ← all logic, editor, preview, download
├── App.css    ← styles for both panels
└── index.js
```

## Tech used

- ReactJS (useState)
- marked (npm package for markdown parsing)
- CSS
