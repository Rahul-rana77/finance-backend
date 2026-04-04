# Finance Backend 

The Finance Backend System is a server-side application designed to manage financial data, transactions, and user-related operations. It provides APIs for handling core financial functionalities such as account management, transactions, and reporting.

This backend is built with scalability and modularity in mind, making it suitable for fintech applications, personal finance tools, or enterprise financial systems.

## Table of Contents
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
  - [User Routes](#user-routes)
  - [Record Routes](#record-routes)
- [Tech Stack Used](#tech-stack-used)
- [Middleware](#middleware)
- [Database](#database)
- [Project Structure](#project-structure)
- [Testing Credentials](#testing-credentials)

## LIVE LINK 
- https://finance-backend-8xcm.onrender.com

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)
- MongoDB

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/Rahul-rana77/finance-backend.git
   ```
2. Navigate to the project directory:
   ```bash
   cd finance-backend/backend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Set up environment variables by creating a `.env` file in the `backend` directory. Include the following:
   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```
5. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

### User Routes
| Method | Endpoint              | Description              |
|--------|-----------------------|--------------------------|
| POST   | `/user/register`      | Register a new user      |
| POST   | `/user/login`         | Log in a user            |
| POST   | `/user/logout`        | logs out the profile (auth) |
| GET    | `/user `              | Get all Users(Only Admin) |
| PUT    | `/user/:id/role`      | Update the role the user(Only Admin) |
| PUT    | `/user/:id/deactivate`| Set the User as Active or Deactive(Only Admin) |

### Record Routes
| Method | Endpoint          | Description              |
|--------|-------------------|--------------------------|
| GET    | `/record/`        | Get all records (Accessed by all)   |
| POST   | `/record/create`  | Create a new record (Only Admin) |
| PUT    | `/record/:id`     | Update a record (Only Admin)   |
| DELETE | `/record/:id`     | Delete a record (Only Admin)   |
| GET    | `/record/summary` | Get all the insights of the records like total income, total expanse and category wise trends (Only Admin and Analyst)   |

## Tech Stack Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JSON Web Tokens (JWT),bcryptjs
- **Middleware**: Custom middleware for authentication and role-based access control
- **API Testing**: Postman


## Middleware

### Authentication Middleware
- File: `middlewares/auth.middleware.js`
- Ensures that the user is authenticated before accessing protected routes.

### Role Middleware
- File: `middlewares/role.middleware.js`
- Restricts access to certain routes based on user roles.

## Database
- MongoDB is used as the database.
- Connection is established in `src/db/index.js`.

## Project Structure
```
backend/
├── package.json
├── server.js
├── src/
│   ├── app.js
│   ├── controllers/
│   │   ├── record.controller.js
│   │   ├── user.controller.js
│   ├── db/
│   │   └── index.js
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   ├── role.middleware.js
│   ├── models/
│   │   ├── record.model.js
│   │   ├── user.model.js
│   ├── routes/
│       ├── record.route.js
│       ├── user.route.js
```

## User Roles

- **Viewer**: By default, all users are assigned the Viewer role upon registration.
- **Analyst**: The Analyst role can be assigned by updating the user's role directly in the database.
- **Admin**: The Admin role can also be assigned by updating the user's role directly in the database.

### Role-Based Access Control

- **Admin**:
  - Can create, delete, and update records.
  - Can access the summary of the records.

- **Analyst**:
  - Can access the summary of the records.

- **Viewer**:
  - Can only view all records.
  - Has access to the dashboard.

## Testing Credentials

For testing Admin login:
- **Email**: `rahulrana@gmail.com`,
- **Password**: `test`

For testing Analyst login:
- **Email**:`test@gmail.com`,
- **Password**: `test`

## Sample Input for Record Creation

To create a new record, send a POST request to the `/record/create` endpoint with the following JSON payload:

```json
{
  "amount": "5000",
  "type": "expense",
  "category": "food"
}
```

- **amount**: The amount of the record (e.g., "5000").
- **type**: The type of the record, either "expense" or "income".
- **category**: The category of the record (e.g., "food", "transport", etc.).

## Sample Output for Record Creation

Upon successfully creating a record, the API will return the following JSON response:

```json
{
  "message": "Record created successfully",
  "record": {
    "user": "69cfc93a1b435e3013709c15",
    "amount": 5000,
    "type": "expense",
    "category": "food",
    "date": "2026-04-04T07:02:30.264Z",
    "_id": "69d0b786942cbab8265c55ac",
    "createdAt": "2026-04-04T07:02:30.266Z",
    "updatedAt": "2026-04-04T07:02:30.266Z",
    "__v": 0
  }
}
```

- **message**: A success message indicating the record was created.
- **record**: Contains the details of the created record, including:
  - **user**: The ID of the user who created the record.
  - **amount**: The amount of the record.
  - **type**: The type of the record (e.g., "expense").
  - **category**: The category of the record (e.g., "food").
  - **date**: The date the record was created.
  - **_id**: The unique identifier of the record.
  - **createdAt**: The timestamp when the record was created.
  - **updatedAt**: The timestamp when the record was last updated.
  - **__v**: The version key of the record.

## Sample Output for Record Summary

To get the insights of the expenses send a GET request to `/record/summary` endpoint (Make sure that you are logged In as an Admin or Analyst)

```json
{
    "totalIncome": 14000,
    "totalExpense": 11410,
    "balance": 2590,
    "categoryTotals": {
        "undefined": 14000,
        "rent": 4855,
        "food": 6555
    }
}
```