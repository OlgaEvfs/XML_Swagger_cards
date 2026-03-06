# XML Swagger Cards API

This is an educational **Node.js** project featuring a web server to manage a list of product cards (or any other data) stored in **XML** format. The project includes automated API documentation via **Swagger**.

## 🚀 Key Features
- **XML Storage:** All data is read from and written to the `Dat/dat.xml` file.
- **Swagger UI:** A user-friendly interface for testing all API endpoints.
- **REST API:** Support for searching, filtering, adding, and updating data.
- **Static Frontend:** A web interface is available in the `public` folder.

## 🛠 Tech Stack
- **Backend:** Node.js, Express.
- **XML Processing:** `xml2js` (parsing and generation).
- **Documentation:** `swagger-jsdoc`, `swagger-ui-express`.

## 📋 Installation Instructions

1. Ensure you have [Node.js](https://nodejs.org/) installed.
2. Clone the repository or download the project files.
3. Install dependencies:
   ```bash
   npm install
   ```

## 🏃 Running the Project

Start the server using the following command:
```bash
node server.js
```

Once started, the server will be available at:
- **Website:** [http://localhost:3000](http://localhost:3000)
- **API Documentation (Swagger):** [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

## 📌 API Endpoint Examples

| Method | Route | Description |
|-------|---------|----------|
| GET | `/api/cards` | Get all cards from the XML file |
| GET | `/cards/:id` | Get a card by its ID |
| GET | `/cards/search?title=...` | Search for cards by title |
| GET | `/cards/count` | Get the total number of records |
| POST | `/cards` | Create a new card (via JSON) |
| POST | `/cards/update` | Update an existing card's data |

## 📁 Project Structure
- `server.js` — Main server file and API route definitions.
- `swagger.js` — Swagger documentation configuration.
- `Dat/dat.xml` — XML database file.
- `public/` — Static assets for the frontend (HTML, CSS, JS).
- `package.json` — Project dependencies and settings.

---
*Created for educational purposes.*
