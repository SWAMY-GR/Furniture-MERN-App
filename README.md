🪑 FurniPro – Furniture E-Commerce Web Application (MERN)

FurniPro is a modern full-stack furniture e-commerce application built using the MERN Stack. It provides a seamless shopping experience with product browsing, cart management, checkout flow, order tracking, and a powerful admin dashboard with analytics.

🚀 Features

User Features:

User registration & login with JWT authentication

Browse furniture by category, price, and style

Product details with images & specifications

Add to Cart, remove or update quantity

Checkout & place orders

Track order status

Manage profile & account

Wishlist/Favorites (optional)

View order history


Admin Features:

Admin login with protected access

Dashboard with charts & analytics

Add, edit, delete, or approve products

Manage orders & update status

Manage users with details view

Category & stock management


🏗️ Tech Stack

Frontend: React.js

Backend: Node.js, Express.js

Database: MongoDB Atlas

Authentication: JWT

Charts & Analytics: Chart.js

📁 Project Structure
furniture-Website-using-React-js/
├── backend/
│   └── Api/
│       ├── models/
│       ├── controllers/
│       ├── routes/
│       └── config/
├── frontend/
│   ├── public/
│   └── src/
│       ├── componants/
│       ├── admin/
│       ├── services/
│       └── layouts/
└── README.md

⚙️ Setup & Installation
1. Backend Setup
cd backend/Api
npm install



Create a .env file:

MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
PORT=5000


Start backend:

npm run dev

2. Frontend Setup
cd frontend
npm install
npm start


Frontend → http://localhost:3000

Backend → http://localhost:5000

🧩 Key Highlights

Clean & responsive UI

Secure authentication system

Complete e-commerce workflow (products → cart → checkout → orders)

Admin dashboard with charts

Modular MERN architecture

Cloud database with MongoDB Atlas

🚀 Deployment

Frontend: Vercel / Netlify

Backend: Render / Railway

Database: MongoDB Atlas

🤝 Contributing

Contributions, issues, and suggestions are welcome.

📄 License

Licensed under the MIT License.