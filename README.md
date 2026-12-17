# React Redux List of Posts

[DEMO LINK](https://Igor-hrm.github.io/react_redux-list-of-posts/)

A React and TypeScript app for browsing posts by author, reading discussions, and managing comments. Redux Toolkit manages shared state across the app.

## Features

- Author selection from a dropdown menu
- Post list filtered by the selected author
- Side panel with the full post and its comments
- Comment form with required field validation
- Comment deletion with immediate feedback
- Loading indicators, error messages, and empty states

## Technologies

- React
- TypeScript
- Redux Toolkit
- React Redux
- SCSS
- Bulma
- REST API with Fetch
- Cypress

## Getting started

```bash
git clone https://github.com/Igor-hrm/react_redux-list-of-posts.git
cd react_redux-list-of-posts
npm install
npm start
```

## Documentation

See the [Redux store](src/app/store.ts) for the app's state structure, the [feature slices](src/features/) for update logic, and the [API modules](src/api/) for server requests.
