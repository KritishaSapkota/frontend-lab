
# Assignment 1.2 – UI Frameworks (React)

**Student:** Kritisha Sapkota

**Project:** frontend-lab

**Technologies:**
- React 19
- Vite
- React Router DOM
- JavaScript
- CSS

## Features

1. Multiple pages and navigation.
2. User listing and user details.
3. Dynamic routing using useParams.
4. Light and dark theme using Context API.
5. Authentication using AuthContext.
6. Protected profile route.
7. Custom useLocalStorage hook.
8. Persistent user search.
9. Window resize listener with cleanup.
10. 404 Not Found page.

## StrictMode Observation

React StrictMode runs an additional setup and cleanup cycle for effects
during development to help identify bugs.

I learned that event listeners must be cleaned up properly.
The resize listener is removed when the component unmounts,
which prevents unnecessary listeners and memory leaks.

## Short Answers

### 1. CSR vs SSR vs SSG

CSR (Client-Side Rendering):
The browser renders the page using JavaScript.
Use case: Interactive dashboards.

SSR (Server-Side Rendering):
The server generates HTML for each request.
Use case: Personalized websites.

SSG (Static Site Generation):
HTML pages are generated during the build process.
Use case: Blogs and documentation websites.

### 2. What is Hydration?

Hydration is the process of attaching JavaScript functionality
and event handlers to HTML that was already rendered by the server.

### 3. When is Context the wrong tool?

Context is not ideal for frequently changing or complex global state,
large data-fetching requirements, or state that is only needed by
a small part of the component tree.
