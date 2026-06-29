# User Management Dashboard

A React-based CRUD application for managing users efficiently with search, filter, sort, pagination, and responsive design.

---

## Project Overview

This project is built as part of a frontend assessment.

The application allows administrators to:

- View users
- Search users in real-time
- Apply advanced filters
- Sort users
- Add new users
- Edit existing users
- Delete users with confirmation
- Navigate through paginated data

The project uses **JSONPlaceholder API** as a mock backend.

---

## Features

### View Users

Fetch and display users from API in a table layout.

### Search

Real-time search across:

- First Name
- Last Name
- Email

### Advanced Filters

Filter users using popup inputs:

- First Name
- Last Name
- Email

### Sort

Sort users by ID:

- Ascending
- Descending

### Pagination

Navigate users with configurable page size.

### Add User

Add a new user with frontend validation.

### Edit User

Edit user details using pre-filled form inputs.

### Delete User

Delete users safely with confirmation popup.

### Responsive Design

Works on:

- Mobile
- Tablet
- Desktop

---

## Tech Stack

- React.js
- JavaScript (ES6+)
- Axios
- HTML5
- CSS3
- Vite

---

## Installation

Clone the repository:

```bash
git clone <your-repo-link>
```

Move into project folder:

```bash
cd user-management-dashboard
```

Install dependencies:

```bash
npm install
```

Run the project:

```bash
npm run dev
```

---

## Project Structure

src/
├── api/
│ └── userService.js
│
├── components/
│ ├── Headers/
│ ├── SearchBar/
│ ├── FilterControls/
│ ├── FilterPopup/
│ ├── UserTable/
│ ├── UserRow/
│ ├── UserForm/
│ ├── ConfirmDelete/
│ └── Pagination/
│
├── hooks/
│ └── useUsers.js
│
├── utils/
│ └── validators.js
│
├── App.jsx
└── main.jsx

---

## API Used

JSONPlaceholder API:

https://jsonplaceholder.typicode.com/users

---

## Data Mapping Assumptions

The API provides user data in this format:

```json
{
  "id": 1,
  "name": "Leanne Graham",
  "email": "leanne@example.com"
}
```

This project maps the data as:

- First Name → First part of `name`
- Last Name → Remaining part of `name`
- Department → Default value `"IT"`

Example:

Leanne Graham →
First Name: Leanne
Last Name: Graham
Department: IT

---

## How It Works

### Custom Hook (`useUsers`)

All user logic is handled inside the custom hook:

- Fetch users
- Add users
- Update users
- Delete users
- Error handling

Example:

```javascript
const { users, error, addUser, updateUser, deleteUser } = useUsers();
```

---

## Application Flow

The data flow follows this order:

Users → Search → Filter → Sort → Pagination → Render Table

This ensures proper filtering and pagination behavior.

---

## Add / Edit Flow

A shared `UserForm` component is used for both Add and Edit.

### Add:

- Opens empty form
- Creates new user

### Edit:

- Opens pre-filled form
- Updates selected user

Form mode is detected automatically.

---

## Delete Flow

When delete is clicked:

- Confirmation popup appears
- User confirms deletion
- User is removed from local state

---

## Validation

Basic validation added for:

- Empty fields
- Invalid email format

This prevents invalid submissions.

---

## Error Handling

Handled using try-catch blocks for:

- Fetch
- Add
- Edit
- Delete

Friendly error messages are shown to users.

---

## Challenges Faced

- Understanding custom hooks
- Managing shared state in App.jsx
- Handling search, filter, sort, and pagination in correct order
- Reusing the same form for Add and Edit
- Building responsive popup layouts

---

## Future Improvements

- Department-based advanced filters
- Multi-field sorting
- Better animations
- Backend database integration
- Authentication system

---
