# frontend-of-expensetracker
Step 1: User Opens the Application

The user opens the Expense Tracker website. The React frontend loads and displays the Login and Register pages.

Step 2: User Registers

The user enters their name, email, and password and clicks Register.

The React frontend sends the registration data to the Node.js and Express backend.

The backend:

Validates the data.
Checks whether the email already exists.
Encrypts the password using bcrypt.
Stores the user information in MongoDB.

The account is created successfully.

Step 3: User Logs In

The user enters their email and password and clicks Login.

The frontend sends the login request to the backend.

The backend:

Verifies the email and password.
Generates a JWT token.
Sends the token back to the frontend.

The frontend stores the token and grants access to the dashboard.

Step 4: Dashboard Loads

After login, the dashboard page is displayed.

The frontend requests the user's expense data from the backend.

The backend verifies the JWT token and retrieves the user's expenses from MongoDB.

The expenses are displayed on the dashboard.

Step 5: User Adds an Expense

The user clicks "Add Expense" and enters:

Title
Amount
Category
Date

After clicking Save, the frontend sends the expense details to the backend.

The backend stores the expense in MongoDB.

Step 6: Display Expenses

The frontend requests the updated expense list.

The backend retrieves all expenses belonging to that user from MongoDB.

The dashboard displays the expenses in a table.

Step 7: Calculate Total Expenses

The backend fetches all expense records.

The application calculates the sum of all expense amounts.

The total expense value is displayed on the dashboard.

Step 8: Edit an Expense

The user selects an expense and clicks Edit.

The user modifies the required information and saves the changes.

The frontend sends an update request to the backend.

The backend updates the corresponding expense record in MongoDB.

The updated data is displayed on the dashboard.

Step 9: Delete an Expense

The user clicks Delete on an expense.

The frontend sends a delete request to the backend.

The backend removes the expense record from MongoDB.

The dashboard refreshes and no longer shows the deleted expense.

Step 10: Logout

The user clicks Logout.

The JWT token is removed from the frontend.

The user is redirected to the Login page.

Technologies Used

Frontend

React.js
Axios
React Router

Backend

Node.js
Express.js

Database

MongoDB

Authentication

JWT
bcrypt
