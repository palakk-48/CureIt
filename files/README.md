# NutriWise – Nutrition Dashboard App

A fully functional React application for nutritionists/dietitians to manage clients, appointments, diet plans, messages, billing, and more.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16+ installed
- npm or yarn

### Installation

```bash
# 1. Navigate to the project folder
cd nutriwise

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at **http://localhost:3000**

---

## 📁 Project Structure

```
nutriwise/
├── public/
│   └── index.html              # HTML template with Google Fonts
├── src/
│   ├── index.js                # React entry point
│   ├── App.js                  # Root component with Router + Routes
│   ├── index.css               # Global styles & CSS variables
│   ├── context/
│   │   └── AppContext.js       # Global state (useContext + useState)
│   ├── data/
│   │   └── mockData.js         # All mock data (clients, appointments, diets…)
│   ├── components/
│   │   ├── Sidebar.jsx         # Left navigation sidebar
│   │   ├── Topbar.jsx          # Top header with search & notifications
│   │   ├── Toast.jsx           # Dismissible toast notifications
│   │   └── AddClientModal.jsx  # Modal form to add new clients
│   └── pages/
│       ├── Dashboard.jsx       # Main dashboard (stats, calendar, follow-ups)
│       ├── Clients.jsx         # Client list with CRUD, filter, pagination
│       ├── Appointments.jsx    # Appointment requests + booking
│       ├── Diets.jsx           # Diet plan cards with edit functionality
│       ├── Messages.jsx        # Real-time-style chat interface
│       ├── Goals.jsx           # Client goal progress tracker
│       ├── Feedback.jsx        # Client reviews and ratings
│       ├── Billing.jsx         # Invoices and revenue tracking
│       └── Reports.jsx         # Charts and analytics
└── package.json
```

---

## ✨ Features

### Dashboard (`/`)
- Greeting banner with today's summary
- 4 stat pills: Today's Appointments, Pending Diets, Requests, Active Clients
- Accept/Reject appointment requests inline
- Upcoming appointments list
- Pending diet charts queue
- Client growth line chart (Recharts)
- Mini calendar with appointment indicators
- Follow-up feed with meal photos

### Clients (`/clients`)
- Full client table with avatar, ID, status, join date, objective, phone
- Filter by All / Active / Inactive
- Search globally from topbar
- Add new client (modal form with validation)
- Toggle Active/Inactive status per client
- Delete client with confirmation dialog
- Pagination (7 per page)

### Appointments (`/appointments`)
- Tab view: Requests | Upcoming | All
- Accept or reject pending requests
- Book new appointment modal (client picker, date, time slot)
- Visual confirmation cards for upcoming sessions

### Diet Plans (`/diets`)
- Card grid view of all diet plans
- Click any card to view full meal schedule
- Edit meals inline within the detail modal
- Create new diet plan (client, name, calorie slider, 4 meals)
- Status badges (Active / Pending)

### Messages (`/messages`)
- Left sidebar conversation list with unread indicators
- Full chat window per conversation
- Send/receive messages with timestamps
- Auto-scroll to latest message
- Read receipts (marks message as read on open)

### Goals (`/goals`)
- Progress bars per client goal
- Color-coded status: On Track / In Progress / Needs Attention

### Feedback (`/feedback`)
- Rating breakdown with visual bar chart
- Individual review cards
- Reply button with toast confirmation

### Billing (`/billing`)
- Revenue summary cards (paid, pending)
- Invoice table with status badges
- Mark as paid / Download PDF actions

### Reports (`/reports`)
- Monthly clients bar chart
- Revenue trend line chart
- Client objectives pie/donut chart
- Key metrics table

---

## 🛠 Tech Stack

| Library | Version | Purpose |
|---|---|---|
| React | 18.2 | UI framework |
| React Router DOM | 6.x | Client-side routing |
| Recharts | 2.x | Charts & graphs |
| CSS Variables | — | Theming & design tokens |
| Google Fonts | — | Plus Jakarta Sans + Sora |

---

## 🎨 Design System

CSS custom properties in `index.css`:

```css
--primary: #3D35C8        /* Deep indigo */
--primary-light: #6C63FF  /* Purple */
--accent: #C8F135         /* Lime green CTA */
--accent2: #43B89C        /* Teal */
--bg: #F4F5FA             /* Page background */
--sidebar-bg: #1E1A6E     /* Dark navy */
```

---

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.22.0",
  "recharts": "^2.10.0",
  "react-scripts": "5.0.1"
}
```

---

## 🔮 Extending the App

- **Backend**: Replace `mockData.js` with real API calls using `useEffect` + `fetch`/`axios`
- **Auth**: Add a login page and protect routes with a `<PrivateRoute>` wrapper
- **State**: For larger scale, replace Context with Redux Toolkit or Zustand
- **Database**: Connect to Firebase, Supabase, or a REST API
