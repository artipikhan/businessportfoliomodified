# Business Portfolio Website

A complete responsive business portfolio website built with React, HTML, CSS, JavaScript, and Node.js backend. This project demonstrates weeks 8, 9, and 10 requirements with database connectivity.

## Features

### Week 8: HTML, CSS, JavaScript & UI/UX Design
- ✅ Responsive layout that works on all devices
- ✅ Modern, professional design with gradient colors
- ✅ Smooth scrolling navigation
- ✅ Mobile-friendly hamburger menu
- ✅ Interactive hover effects and animations

### Week 9: React Components & Interactive Features
- ✅ React component-based architecture
- ✅ Reusable UI components (Header, Hero, Services, Portfolio, etc.)
- ✅ State management with React hooks (useState, useEffect)
- ✅ Smooth page transitions and animations
- ✅ Professional responsive grid layouts

### Week 10: Database Connectivity
- ✅ Node.js with Express backend
- ✅ File-based JSON storage (no database setup required)
- ✅ Contact form with data persistence
- ✅ View/manage form submissions
- ✅ RESTful API endpoints
- ✅ CORS enabled for cross-origin requests

## Project Structure

```
businessportfolio/
├── src/
│   ├── components/
│   │   ├── Header.js & Header.css
│   │   ├── Hero.js & Hero.css
│   │   ├── Services.js & Services.css
│   │   ├── Portfolio.js & Portfolio.css
│   │   ├── Testimonials.js & Testimonials.css
│   │   ├── Contact.js & Contact.css
│   │   └── Footer.js & Footer.css
│   ├── App.js & App.css
│   ├── index.js
│   └── index.css
├── public/
│   └── index.html
├── backend/
│   ├── server.js
│   └── data/
│       └── submissions.json
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Step 1: Install Dependencies
```bash
npm install
```

This will install both frontend (React) and backend (Express) dependencies.

### Step 2: Start the Application

#### Option 1: Run both frontend and backend together
```bash
npm run dev
```

#### Option 2: Run separately
Terminal 1 - Start Frontend:
```bash
npm start
```

Terminal 2 - Start Backend:
```bash
npm run backend
```

### Step 3: Access the Website
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Health Check: http://localhost:5000/api/health

## Features Explained

### 1. Responsive Design
- Uses CSS Grid and Flexbox
- Mobile-first approach
- Hamburger menu for mobile devices
- Adapts to all screen sizes

### 2. React Components
- **Header**: Navigation with mobile menu
- **Hero**: Eye-catching landing section
- **Services**: Grid of service offerings
- **Portfolio**: Showcase of projects
- **Testimonials**: Client feedback section
- **Contact**: Form with backend integration
- **Footer**: Site footer with links

### 3. Backend API

#### Get All Submissions
```
GET /api/submissions
```

#### Create New Submission
```
POST /api/submissions
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Inquiry",
  "message": "Your message here",
  "timestamp": "2024-12-05T10:30:00Z"
}
```

#### Delete Submission
```
DELETE /api/submissions/:id
```

#### Health Check
```
GET /api/health
```

## Data Storage

Form submissions are automatically saved to `backend/data/submissions.json`:

```json
[
  {
    "id": 1733376600000,
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Website Inquiry",
    "message": "I'm interested in your services",
    "timestamp": "2024-12-05T10:30:00Z",
    "createdAt": "2024-12-05T10:30:00.000Z"
  }
]
```

## Customization

### Change Business Name/Information
Edit `src/components/Contact.js` to update:
- Address
- Phone number
- Email
- Business hours

### Modify Services
Edit `src/components/Services.js` and update the `services` array

### Update Portfolio Projects
Edit `src/components/Portfolio.js` and update the `projects` array

### Change Colors
Update the gradient colors in CSS files:
- Primary gradient: `#667eea` to `#764ba2`
- Secondary color: `#2c3e50`

## Technologies Used

### Frontend
- React 18.2
- CSS3 with Flexbox & Grid
- JavaScript ES6+
- Responsive Design

### Backend
- Node.js
- Express.js
- File System (fs) for JSON storage
- CORS for cross-origin requests

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Responsive Breakpoints
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## API Error Handling
- 400: Bad Request (missing fields)
- 404: Not Found (submission ID not found)
- 500: Server Error (file write failure)

## Future Enhancements
- Add database integration (MongoDB/MySQL)
- User authentication
- Admin dashboard
- Image uploads
- Email notifications
- Search and filter submissions
- Export submissions to CSV

## License
This project is open source and available for educational purposes.

## Support
For questions or issues, please refer to the code comments or contact the development team.

---

**Created for**: Business Portfolio Website Project (Weeks 8-10)
**Last Updated**: December 2024




how to run

-------> npm run dev
