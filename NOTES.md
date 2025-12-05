# 🚀 Project Notes: Routing & Paths Server

## 🌟 Overview

This project is a simple Node.js server that serves static files (HTML, CSS, JS, images) from a `public` directory. It uses custom utility functions for modularity and clarity.

---

## 📦 Folder Structure

```
project-root/
│
├── public/           # Static files (HTML, CSS, JS, images)
│   ├── index.html
│   ├── 404.html
│   ├── ...
│
├── utils.js/         # Utility functions
│   ├── serveStatic.js
│   ├── sendResponse.js
│   └── getContentType.js
│
├── server.js         # Main server file
└── package.json      # Project config
```

---

## 🛠️ Main Components

### 1️⃣ server.js

- **Purpose:** Starts the HTTP server and routes all requests to `serveStatic`.
- **Key Points:**
  - Uses ES module syntax (`import`/`export`).
  - Dynamically determines `__dirname` for file paths.
  - Handles all requests with a single handler.

### 2️⃣ serveStatic.js

- **Purpose:** Handles serving static files based on the request URL.
- **How it works:**
  - Joins the base directory with `public` and the requested path.
  - Determines the content type using `getContentType`.
  - Reads the file asynchronously and sends it using `sendResponse`.
  - **Error Handling:**
    - If file not found (`ENOENT`): serves `404.html`.
    - For other errors: sends a 500 error with a custom HTML message.

### 3️⃣ sendResponse.js

- **Purpose:** Sends HTTP responses in a DRY, reusable way.
- **How it works:**
  - Sets status code and content type.
  - Ends the response with the provided content.

### 4️⃣ getContentType.js

- **Purpose:** Returns the correct MIME type for a file extension.
- **Why:** Ensures browsers interpret files correctly (e.g., images, CSS, JS).

---

## ✨ Creative Flow

```
[User Request] ---> [server.js] ---> [serveStatic.js] ---> [sendResponse.js]
                                         |                     ↑
                                         |                     |
                                         +---> [getContentType.js]
```

- All requests flow through `server.js`.
- `serveStatic.js` decides what file to serve and how.
- `sendResponse.js` is the final step for sending data to the browser.
- `getContentType.js` helps with correct file types.

---

## ⭐ Why This Structure?

- **Separation of Concerns:** Each file does one job.
- **Reusability:** Utility functions can be used elsewhere.
- **Error Handling:** User-friendly 404 and 500 pages.
- **Scalability:** Easy to add more routes or file types.

---

## 📝 Example Request Flow

1. 🌐 User requests `/images/gameboy.png`:

   - `server.js` receives the request.
   - Passes it to `serveStatic.js`.
   - Looks for `public/images/gameboy.png`.
   - Uses `getContentType.js` to set `image/png`.
   - Sends the image with `sendResponse.js`.

2. 🌐 User requests `/notfound`:

   - File not found triggers `ENOENT`.
   - `serveStatic.js` serves `404.html`.

3. 🌐 Server error:
   - Any other error returns a 500 error page.

---

## 💡 Tips

- Use `npm start` to run the server.
- Make sure all static files are in the `public` folder.
- Update utility functions for new features as needed.

---

---

## 🌍 Deployment & Hosting

- You can deploy this project on platforms like **Render**, **Railway**, or a VPS.
- For Render:
  - Push your code to GitHub.
  - Create a new Web Service on [https://render.com/](https://render.com/).
  - Set the start command to `npm start`.
  - Leave "Root Directory" blank if your `server.js` is in the root.
  - Choose any region (e.g., US East) — your app will be accessible globally.
- **Free plan note:**
  - Your site will "sleep" after ~15 minutes of inactivity.
  - First request after sleep may take 50+ seconds to respond.
  - Your site/data are not deleted, just slow to wake up.
  - Upgrade for always-on performance.

---

## 🔗 API & Live News Flow

**API Endpoints:**

- `/api` — Main API for GET/POST sightings
- `/api/news` — Live news updates (Server-Sent Events)

**How live news works:**

```
┌─────────────┐        ┌──────────────┐        ┌──────────────┐
│  news.js    │ <====> │  /api/news   │ <====> │ stories.js   │
└─────────────┘        └──────────────┘        └──────────────┘
  (EventSource)         (SSE endpoint)         (news array)
```

- The frontend uses `EventSource` to connect to `/api/news`.
- The server sends a random story every 3 seconds.
- The client updates the DOM with each new story.

**API URL after deployment:**

- `https://your-app-name.onrender.com/api`
- `https://your-app-name.onrender.com/api/news`

---

## 🛡️ Common Issues & Solutions

- **Slow loading after inactivity:** This is normal on Render's free plan. Wait and refresh.
- **Page not loading:** Check Render dashboard logs for errors. Make sure your build succeeded.
- **Module not found:** Always use `.js` extension in ES module imports.
- **Static files not loading:** Ensure your server serves the `public` directory for all static assets.

---

## 🗺️ Project File Flowchart / Mind Map

```
project-root/
│
├── server.js
│     │
│     ├───> utils.js/serveStatic.js
│     │         ├───> utils.js/sendResponse.js
│     │         └───> utils.js/getContentType.js
│     │
│     ├───> handlers/handleRoutes.js
│     │         ├───> utils.js/getData.js
│     │         │         └───> data/data.json
│     │         ├───> utils.js/addNewSighting.js
│     │         │         └───> utils.js/getData.js
│     │         ├───> utils.js/sanitizedInput.js
│     │         ├───> utils.js/parseJsonBody.js
│     │         └───> data/stories.js (for live news)
│     │
│     └───> public/ (static files: html, css, js, images)
│
├── events/sightingEvents.js
│     └───> utils.js/createAlert.js
│
└── package.json
```

**Legend:**

- Arrows (`───>`) show which files import or use which modules.
- Indentation shows dependency or usage hierarchy.
- `public/` contains all static assets served to the browser.

This mind map helps you visualize how all files are connected and how data flows through your project!

---

## 🎉 You now have a modular, creative static file server with live news, API, and deployment notes!
