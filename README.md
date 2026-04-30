# 💰 Smart Expense Advisor

A full-stack Expense Management System built using **Spring Boot, React, and MySQL** that helps users track, manage, and analyze their daily expenses with secure authentication and interactive dashboards.

---

## 🚀 Features

* 🔐 JWT-based Authentication (Login & Register)
* 💸 Add, Update, Delete Expenses (CRUD)
* 📊 Dashboard with Charts (Category-wise & Monthly analysis)
* ⚡ Real-time data updates
* 🎨 Modern UI with glassmorphism design

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Axios
* Chart.js
* CSS

### Backend

* Spring Boot
* Spring Security (JWT)
* Hibernate (JPA)

### Database

* MySQL (Local)

---

## ⚙️ Installation & Setup

### 🔹 Clone Repository

```bash id="l7f3xk"
git clone https://github.com/your-username/expense-project.git
cd expense-project
```

---

## 🔹 Backend Setup (Spring Boot)

```bash id="cb0sdg"
cd backend
mvn clean install
java -jar target/*.jar
```

Backend runs on:

```text id="q5l7yo"
http://localhost:8080
```

---

## 🔹 Frontend Setup (React)

```bash id="8psn7g"
cd frontend
npm install
npm start
```

Frontend runs on:

```text id="o8l4tc"
http://localhost:3000
```

---

## 🔐 Environment Configuration

### Backend (application.properties)

```properties id="0n1jfc"
spring.datasource.url=jdbc:mysql://localhost:3306/expense_db
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
```

---

### Frontend (API Setup)

```javascript id="z9c7hf"
baseURL: "http://localhost:8080/api"
```

---

## 📊 Screenshots

<img width="1919" height="932" alt="image" src="https://github.com/user-attachments/assets/f8678af3-5464-4216-877a-8ba1d203f8f5" />
<img width="1916" height="905" alt="image" src="https://github.com/user-attachments/assets/42ff4538-26c6-4267-8ba3-6203cc138821" />
<img width="1919" height="874" alt="image" src="https://github.com/user-attachments/assets/458241c9-e2b7-4fb4-bcdf-0281034bd197" />
<img width="1908" height="648" alt="image" src="https://github.com/user-attachments/assets/98e4ea4b-8bab-4ea8-b23c-7a5f4ccfbd88" />



---

## 🧠 Key Learnings

* Built REST APIs using Spring Boot
* Implemented JWT authentication for secure access
* Integrated frontend and backend using Axios
* Designed responsive UI and data visualization

---

## 📌 Future Enhancements

* 🌐 Deployment (Vercel + Railway)
* 📈 Advanced analytics & AI suggestions
* 📱 Mobile responsiveness improvements

---


