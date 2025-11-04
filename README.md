# 🌦️ Modern Weather Application (MERN Stack + Tailwind + Vite)

A modern, responsive weather application built using the **MERN Stack**, **Tailwind CSS**, and **Vite**, designed to deliver real-time weather updates with a clean and intuitive user interface.

## 🚀 Features

- **Real-Time Weather Data:** Integrated the [OpenWeatherMap API](https://openweathermap.org/api) to fetch and display accurate, up-to-date weather information for any city worldwide.
- **Dynamic UI:** Built with **Tailwind CSS** for a sleek, responsive design that adapts seamlessly to all screen sizes.
- **Optimized Performance:** Utilizes **Vite** for ultra-fast builds, instant hot module reloading, and a smooth development experience.
- **Full-Stack Integration:** Developed using the **MERN Stack (MongoDB, Express.js, React, Node.js)** for robust and scalable performance.

---

## 🧰 Tech Stack

**Frontend:** React, Vite, Tailwind CSS
**Backend:** Node.js, Express.js
**Database:** MongoDB (Though the primary data source is the external API)
**API:** [OpenWeatherMap API](https://openweathermap.org/api)

---

## ⚙️ Installation & Setup

Follow these steps to get the project running locally.

### 1. Clone the Repository

```bash
git clone [https://github.com/Gokulanandr/weather-app.git](https://github.com/Gokulanandr/weather-app.git)
cd weather-app
````

### 2\. Backend Setup (Node.js/Express)

Navigate to the backend directory, install dependencies, and configure environment variables.

```bash
cd backend
npm install
```

**Create a `.env` file** in the `backend` directory and add the following variables, replacing the placeholder with your actual key:

```
PORT=5000
WEATHER_API_KEY=your_openweathermap_api_key
```

### 3\. Frontend Setup (React/Vite/Tailwind)

Navigate to the frontend directory and install dependencies.

```bash
cd ../frontend
npm install
```

### 4\. Running the Application

Start the backend server and the frontend development server concurrently.

**Start Backend:** (From the `backend` directory)

```bash
npm start
```

**Start Frontend:** (From the `frontend` directory)

```bash
npm run dev
```

The application should now be accessible in your browser (usually at `http://localhost:5173/`).

-----

## 🧩 How It Works

1.  **User Input:** Users enter a city name in the search bar.
2.  **API Call (Backend Proxy):** The frontend sends the search query to the custom Express.js backend API.
3.  **External Fetch:** The backend uses the `WEATHER_API_KEY` (securely stored in `.env`) to fetch real-time weather data from the **OpenWeatherMap API**.
4.  **Display:** The weather information (temperature, condition, humidity, and wind speed) is returned to the frontend and displayed in the clean, responsive UI built with Tailwind CSS.

-----

## 🧑‍💻 Author

Gokulanand R |
gokul26.anand@gmail.com | 
[LinkedIn](https://www.linkedin.com/in/gokulanandr) |
[GitHub](https://github.com/Gokulanandr/weather-app.git) |

```
```