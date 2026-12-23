# Image Search App

A responsive web app that searches for photos using the Unsplash API, built with plain HTML, CSS and JavaScript.

**Live demo:** [imagesearchapp.wasmer.app](https://imagesearchapp.wasmer.app/)

## Features

- Search photos by keyword
- Each result links to its Unsplash page, with its description as the caption
- "Show more" button to load further results
- Responsive layout: three columns, two on tablets, one on phones
- Hover effect on images and Poppins font
- Error message if images fail to load

## Tech Stack

- HTML5
- CSS3 (Flexbox and media queries)
- JavaScript (`fetch` with `async`/`await`)
- [Unsplash API](https://unsplash.com/developers)

## Getting Started

1. Clone or download this repository.
2. Create an app at [Unsplash Developers](https://unsplash.com/developers) and copy its **Access Key**.
3. In `script.js`, set your key:

   ```js
   const accesskey = "YOUR_ACCESS_KEY";
   ```

4. Open `index.html` in a browser.

> **Note:** A key placed in front-end JavaScript is visible to anyone using the site. Do not commit a real key. For a public deployment, send requests through a backend that holds the key.

## Project Structure

```
├── index.html   # Page structure
├── style.css    # Styling and responsive layout
└── script.js    # Search, API requests and rendering
```

## Known Issues

- Search terms are not URL-encoded, so characters such as `&` or `#` can break a search.
- Editing the search box before clicking "Show more" mixes results from two searches.
- There is no "no results" message, and "Show more" can stay visible when nothing more is available.
- Sample images appear before the first search.
- Photographers are not credited, which the Unsplash API guidelines require.
