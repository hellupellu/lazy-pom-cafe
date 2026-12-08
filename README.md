# Lazy Pom Cafe

Lazy Pom Cafe is a dog friendly cafe website made for our Web Software Development course at Metropolia University of Applied Sciences.

**Team 1**: Helena, Johanna and Erza

**Website**: https://lazypomcafe.denmarkeast.cloudapp.azure.com/

## About the project

Our idea was to make a website for a dog friendly cafe where both humans and dogs are welcome.

The website is for customers who want to see the menu, check product information and order food, drinks and/or dog treats for pickup.

We also made an admin page where cafe staff can manage the products, orders and other website content.

## Features

### Customer side

- Homepage with cafe information, opening hours and contact details
- Food, drink and dog menu with prices, allergens and dietary info
- Daily deals
- Shop with product pictures and descriptions
- Shopping cart and pickup ordering
- Customer registration and login
- Customer profile and order history
- Contact form
- Photo gallery
- Map and nearby HSL bus departures
- Spotify playlist

### Admin side

- Admin login and dashboard
- View most ordered products
- Add, edit and delete products
- Upload product pictures
- Edit prices, allergens, dietary info and special offers
- Hide and show products
- View orders and change their status
- Read customer feedback
- Change gallery pictures

The website works both on desktop and mobile devices.

## Technologies

Frontend: React, JavaScript, HTML, CSS, Vite

Backend: Node.js, Express, Rest API

Database: MariaDB

Other: Leaflet, HSL Digitransit API, Multer, Github and Azure

Testing: Playwright, Jest, Supertest and Google Lighthouse

## How to test

**Live website:** https://lazypomcafe.denmarkeast.cloudapp.azure.com/

### Customer

1. Open the website and expole the homepage.
2. Turn the cafe's own Spotify playlist on while exploring the homepage.
3. Check the menu, deals, gallery and location.
4. Go to Shop and view products.
5. Add products to the shopping cart.
6. Open View cart and continue to checkout.
7. Choose a pickup date and time and place an order.
8. Register or log in to test the profile and order history.
9. Try sending a message using the contact form.

### Admin

_Admin login details are provided seperately._

1. Log in using the admin account.
2. Open the admin dashboard.
3. Go to Products to add, edit or delete products.
4. Try changing a product's price or adding a special offer.
5. Go to Orders to view orders and update the status.
6. Open a Feedbacks to see customer messages.
7. Go to Gallery to change a picture.
8. Return to the homepage to see the changes.

## How to run locally

You need Node.js, npm and MariaDB.

**1. Clone the repository**

```bash
git clone -b main https://github.com/hellupellu/lazy-pom-cafe
cd lazy-pom-cafe
```

**2. Set up the database**

Create a MariaDB database called lazy_pom_cafe.

Use database/schema.sql to create the database tables.

You can also use database/seed.sql to add some example data.

Create a .env in the backend folder with the following settings:

```bash
DB_HOST=127.0.0.1
DB_USER=add_your_user_here
DB_PASSWORD=your_password
DB_NAME=lazy_pom_cafe
JWT_SECRET=your_secret_key
DIGITRANSIT_API_KEY=your_own_HSL_key
```

_Replace the example values with your own database username, password, JWT secret and Digitransit API key._

3. Start the backend

```bash
cd backend
npm install
npm run dev
```

4. Start the frontend

You can open another terminal in the project folder and write:

```bash
cd frontend
npm install
npm run dev
```

Open the local address shown in the terminal.

To use your own local backend, change the proxy target in vite.config.js to http://127.0.0.1:3000.

## Wireframes

We first planned our website by drawing wireframes on paper.

- [Homepage](wireframes/homepage_wireframe.png)
- [Menu and location](wireframes/menu_wireframe.png)
- [Gallery and contact](wireframes/gallerycontact_wireframe.png)
- [Shop](wireframes/shop_wireframe.png)
- [Shopping cart](wireframes/cart_wireframe.png)
- [Login and register](wireframes/loginregister_wireframe.png)
- [Admin page](wireframes/admin_wireframe.png)

## Testing

We tested the website during development and fixed problems we found.

During week 6, we also did user testing with students from other groups. We used our wireframes for the testing.

We used Playwright for automated testing. We tested the homepage, navigation, shop, shopping cart, checkout and other pages.

We also used Jest and Supertest to test our API.

All 28 automated test passed on 8.12.2026.

We also used Google Lighthouse to test the homepage and made some improvements to the loading speed and accessibility.
