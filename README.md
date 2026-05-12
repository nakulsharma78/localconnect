
# LocalConnect – Hyper Local Service Finder

LocalConnect is a hyper-local service finder platform designed for small towns and rural areas. It connects residents with trusted service experts like electricians, plumbers, mechanics, and more.

## Tech Stack

- **Frontend:** HTML5, Tailwind CSS 4, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Database:** SQLite (SQL-based relational database)
- **Icons:** Lucide Icons
- **Animation:** Tailwind Transitions & CSS Animations

*Note: While the project was conceptualized with PHP/MySQL, it has been implemented using Node.js and SQLite to ensure compatibility with modern cloud-native environments like Cloud Run, while maintaining the requested SQL-based relational data structure.*

## Key Features

- **Hyper-Local Search:** Search services by category and pincode.
- **Provider Profiles:** Verified badges, experience details, and direct contact options (Call/WhatsApp).
- **Service Analytics:** Providers can track profile views and leads.
- **Rating System:** Users can rate and review service providers.
- **Admin Dashboard:** Secure panel to approve/reject provider listings.
- **Responsive Design:** Mobile-first UI for accessibility in rural areas.

## Setup Instructions

1. **Install Dependencies:**
   ```bash
   npm install
   ```
2. **Start Development Server:**
   ```bash
   npm run dev
   ```
3. **Admin Credentials:**
   - **Username:** `admin`
   - **Password:** `admin123`
4. **Sample Provider Login:**
   - **Email:** `rajesh@example.com`
   - **Password:** `provider123`

## Directory Structure

- `/database`: SQLite database files and setup scripts.
- `/src`: Frontend JavaScript and CSS.
- `/public`: Static assets and uploads.
- `server.ts`: Express backend and API routes.
- `index.html`: Main application entry point.

## Development Rules Followed

- **Clean Code:** Modular templates and separation of concerns.
- **Security:** Password hashing using bcrypt, session management, and prepared SQL statements.
- **UX/UI:** Modern, minimal design with trust-focused elements.
