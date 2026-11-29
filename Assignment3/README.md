## Project Description

Al Karam Kebab is a three-page restaurant website (Home, Menu, AI Food Assistant). In Assignment 3 the original Assignment 2 website was upgraded with JavaScript: a shared dynamic navbar and footer, dynamically generated menu cards, category filtering, search, sorting, an Add to Cart order summary, custom lazy loading, and three individual form-validation pages.

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, media queries)
- Vanilla JavaScript (external files only, syllabus up to Section 10.1: arrays, DOM, events, `.map()`, `.forEach()`, `.filter()`, `.sort()`, `.find()`, `.reduce()`, regular expressions)
- `localStorage` (theme preference)
- VS Code + Live Server (testing), Git/GitHub (version control), Vercel (deployment)

## Implemented Features

### Part 1: Dynamic rendering, shared layout, lazy loading
- Menu products are stored in a JavaScript array of objects (`id, name, category, price, image, description`, plus an optional `badge`) and rendered with `createElement()`, `appendChild()`, `textContent` and `dataset`.
- One shared `index.js` creates the **navbar and footer** for all three pages, highlights the active page, and provides a **hamburger menu** (`classList.toggle/add/remove`, closes after a link click).
- **Custom lazy loading** with `data-src`, the `scroll` event and the `resize` event. Home page has a Food Gallery section and a live "images loaded" counter.

### Part 2: Array functions and events (Menu page)
- Category filter with `.filter()`, live search, and a "No products found" message.
- Sorting with `.sort()`: Price Low to High, Price High to Low, Name A to Z (the original array is never changed).
- Event delegation: one click listener on the product grid, `.find()` to locate the product, quantity update for repeated items, `.reduce()` for total items and total price, live order summary.

### Part 3: Individual form validation (`formValidation/`)
| Member | Form | Files |
|---|---|---|
| Member 1 | Customer Registration | `006_Sharif.html/.css/.js` |
| Member 2 | Food Order | `064_Shukria.html/.css/.js` |
| Member 3 | Delivery Information | `007_Mehmood.html/.css/.js` |

All three use: submit event with `e.preventDefault()`, focus / blur / change listeners, empty-field checks, radio / checkbox / select checks, numeric limits, 3 regular expressions each with `.test()`, email and phone validation, CSS error/valid classes, and `alert()` warnings.

### Part 4: Directory structure
Follows the mandatory structure below.

## Folder Structure

```
Assignment3/
├── assets/
│   └── images/            (all website images)
├── bonuses/
│   ├── 006_Sharif_bonus.html
│   ├── 006_Sharif_bonus.css
│   └── 006_Sharif_bonus.js
├── formValidation/
│   ├── 006_Sharif.html / .css / .js
│   ├── 064_Shukria.html / .css / .js
│   └── 007_Mehmood.html / .css / .js
├── pages/
│   ├── html/  (menu.html, assistant.html)
│   ├── css/   (menu.css, assistant.css)
│   └── js/    (menu.js, assistant.js)
├── index.html
├── index.css
├── index.js
└── README.md
```

How shared code is loaded: `index.html` uses `<script src="index.js" defer>`; the pages in `pages/html/` use `<script src="../../index.js" defer>` followed by their own script. Each page sets `data-page` and `data-root` on `<body>` so `index.js` knows which link is active and how to build correct relative paths.

## Group Member Details

| | Name | Roll No. |
|---|---|---|
| Member 1 | Sharif | 006 |
| Member 2 | Shukria | 064 |
| Member 3 | Mehmood | 007 |

Group Leader: PLACEHOLDER

## Individual Member Contributions

- **Member 1 (Sharif, 006):** project organisation, shared navbar/footer, hamburger menu, shared `index.js`, README, GitHub/Vercel coordination, Customer Registration form validation, Bonus 2 (theme saved in `localStorage`), Bonus 3 (Bill Splitter).
- **Member 2 (Shukria, 064):** product array, dynamic rendering, filter, search, sort, no-results message, Food Order form validation.
- **Member 3 (Mehmood, 007):** lazy loading, scroll/resize events, event delegation, `.find()`, Add to Cart, `.reduce()`, live cart summary, Delivery Information form validation.


## GitHub Repository Links

| Member | Link |
|---|---|
| Member 1 | PLACEHOLDER: add GitHub repository URL |
| Member 2 | PLACEHOLDER: add GitHub repository URL |
| Member 3 | PLACEHOLDER: add GitHub repository URL |

## Vercel Deployment Links

| Member | Link |
|---|---|
| Member 1 | PLACEHOLDER: add Vercel URL after deploying |
| Member 2 | PLACEHOLDER: add Vercel URL after deploying |
| Member 3 | PLACEHOLDER: add Vercel URL after deploying |

## Bonus Implementations

- **Bonus 1 (GitHub collaboration):** PLACEHOLDER: write "Completed" or "Not attempted".
- **Bonus 2 (localStorage):** Completed. The dark/light theme choice is saved with `localStorage.setItem()` and read back with `localStorage.getItem()` on every page (`index.js`).
- **Bonus 3 (individual feature):** Member 1: `bonuses/006_Sharif_bonus.*` (Bill Splitter). Members 2 and 3: PLACEHOLDER (optional).

## Pull Request Links (Bonus 1)

| Member | Pull Request / commits |
|---|---|
| Member 1 | PLACEHOLDER |
| Member 2 | PLACEHOLDER |
| Member 3 | PLACEHOLDER |

## How to Run Locally

Open the `Assignment3` folder in VS Code and use **Live Server** on `index.html`.
