# 💰 Expense Tracker – Pennywise

A full-stack personal Expense Tracker application built using **React.js, Node.js, Express.js and SQLite**. It helps users manage daily expenses, monitor spending habits, analyze monthly expenditure and export transaction records.

## 🚀 Features

- **Dashboard:** View total spending, transaction count and average expense.
- **Add Expenses:** Record expenses with title, amount, category, date and notes.
- **Edit Expenses:** Update existing expense records.
- **Delete Expenses:** Remove unwanted transactions.
- **Expense Categories:** Organize expenses into Food, Transport, Shopping, Bills, Health, Education, Entertainment and Other.
- **Monthly Filter:** View expenses for a selected month.
- **Search:** Find transactions quickly.
- **Spending Analytics:** Visualize category-wise expenses using pie charts.
- **CSV Export:** Download expense records for reporting.
- **SQLite Database:** Store expense records locally.

## 🛠️ Tech Stack

**Frontend**
- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- Recharts
- Lucide React

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- SQLite

**Development Tools**
- Visual Studio Code
- Git & GitHub
- npm

## 📁 Project Structure

```text
Expense-Tracker/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── db.js
│   │   └── index.js
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── package.json
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/Expense-Tracker.git
```

### 2. Navigate to the project directory

```bash
cd Expense-Tracker
```

### 3. Install dependencies

```bash
npm install
npm run install:all
```

### 4. Configure environment variables

Create a `.env` file inside the `server` folder.

```env
PORT=5000
CLIENT_URL=http://localhost:5173
```

### 5. Start the application

```bash
npm run dev
```

### 6. Open in your browser

Frontend: http://localhost:5173

Backend API: http://localhost:5000

API Health Check: http://localhost:5000/api/health

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses` | Retrieve expenses |
| POST | `/api/expenses` | Add a new expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |
| GET | `/api/export` | Export expenses as CSV |
| GET | `/api/health` | Check API status |

## 💡 Future Improvements

- User authentication and authorization
- Monthly budget management
- Income and savings tracking
- Recurring expense reminders
- Advanced financial analytics
- PDF report generation
- Cloud database integration
- Mobile application support

## 🎯 Project Objective

The objective of this project is to develop a practical full-stack financial management application while learning frontend development, backend API development, database management and real-world CRUD operations.

## 👨‍💻 Author

**Rajib Maity**

B.Tech – Computer Science and Engineering (AI & ML)

GitHub: [Rajib Maity](https://github.com/Rajib2006-Maity)

---

⭐ If you find this project useful, consider giving it a star!
