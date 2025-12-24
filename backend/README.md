# URL Shortener API

A simple RESTful API built with **Node.js**, **Express**, and **MongoDB** to shorten long URLs and track usage.

---

## **Project Structure**

```

URL-Shortener-API
│
├─ config/
│ └─ db.js # MongoDB connection setup
│
├─ controllers/
│ └─ url.controller.js # Handles API logic (create, read, update, delete URLs)
│
├─ models/
│ └─ url.model.js # Mongoose schema for URLs
│
├─ routes/
│ └─ url.routes.js # Defines API endpoints
│
├─ utils/
│ └─ generateCode.js # Generates short codes for URLs
│
├─ .env # Environment variables
├─ index.js # Entry point for Express server
├─ package.json # Project dependencies
└─ package-lock.json

```

---

## **Features**

- Shorten long URLs.
- Redirect short URLs to original URLs.
- Update or delete shortened URLs.
- Track click counts for each URL.
- RESTful API endpoints.

---

## **Environment Variables (.env)**

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
BASE_URL=http://localhost:4000
SHORTCODE_LENGTH=6
```

- `PORT` – Port where the server will run.
- `MONGODB_URI` – MongoDB connection string.
- `BASE_URL` – Base URL for short links.
- `SHORTCODE_LENGTH` – Length of generated short codes.

---

## **Installation**

1. Clone the repository:

```bash
git clone <repo-url>
cd URL-Shortener-API
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file in the root directory with your environment variables.

4. Start the server:

```bash
npm run dev
```

The server will start on `http://localhost:4000`.

---

## **API Endpoints**

| Method | Endpoint   | Description                   |
| ------ | ---------- | ----------------------------- |
| POST   | `/shorten` | Create a new short URL        |
| GET    | `/`        | Get all shortened URLs        |
| GET    | `/:code`   | Redirect to original URL      |
| PUT    | `/:code`   | Update a URL or its shortcode |
| DELETE | `/:code`   | Delete a shortened URL        |

---

## **Dependencies**

- express
- mongoose
- dotenv
- nodemon (dev dependency)
