# E-Commerce Platform with React & Node.js

A modern, full-stack **e-commerce application** built with **React**, **Node.js**, and **MongoDB**. This platform supports **user authentication**, **shopping cart management**, **order tracking**, and a fully functional **admin dashboard** for product management.

---

## Features

### User Features
- **Signup & Login** with JWT authentication
- Browse products in a responsive grid layout
- Add products to cart
- Place orders and view order history

### Admin Features
- Add, edit, and delete products
- Admin dashboard to manage products and monitor inventory

### Technical Features
- Frontend built with **React.js**
- Backend built with **Node.js** and **Express**
- MongoDB database with Mongoose
- RESTful APIs for seamless frontend-backend communication
- JWT authentication for secure login
- Responsive design with modern UI

---

## Folder Structure

ShopEase/
│
├─ frontend/ # React frontend
└─ backend/ # Node.js + Express backend

---

## Installation

1. **Clone the repository**
```bash
git clone https://github.com/rayan495/ShopEase
cd ShopEase
```

2. **Install server dependencies**
```bash
cd backend
npm install
```

3. **Install client dependencies**
```bash
cd frontend
npm install
```

4. **Set environment variables**

- Create a .env file inside backend folder:
```bash
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

5. **Run the application**

Open two terminals:

# Start backend
```bash
cd backend
npm run dev
```

# Start frontend
```bash
cd frontend
npm start
```

Open http://localhost:3000 to see the app.

---

## Contributing

Contributions are welcome! Open issues or submit pull requests.

---