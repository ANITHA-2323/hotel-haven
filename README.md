# GrandAzure Hotel Booking Web Application

A responsive and user-friendly hotel booking web application built for academic evaluation and real-world demonstration.

## 🏨 Project Overview

GrandAzure Hotel is a modern web application that allows users to:
- Browse available hotel rooms with detailed information
- Filter rooms by type and price range
- Make reservations through an interactive booking form
- Contact the hotel through a dedicated contact page

## ✨ Features

### Pages
- **Home Page**: Hero section with hotel introduction and call-to-action buttons
- **Rooms Page**: Display of all rooms with filtering capabilities (price range, room type)
- **Booking Page**: Complete booking form with validation and confirmation
- **Contact Page**: Contact form with hotel information and embedded Google Map

### Technical Features
- ✅ Responsive design (mobile + desktop)
- ✅ Form validation with error messages
- ✅ Automatic Booking ID generation
- ✅ Price calculation based on number of nights
- ✅ Bookings stored in localStorage
- ✅ Toast/modal confirmation messages
- ✅ Clean and modern UI with animations

## 🛠 Technologies Used

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Routing**: React Router DOM
- **Date Handling**: date-fns
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Data Storage**: localStorage (for bookings)

## 📁 Project Structure

```
src/
├── assets/              # Images and static assets
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Header.tsx      # Navigation header
│   ├── Footer.tsx      # Site footer
│   ├── Layout.tsx      # Page layout wrapper
│   └── RoomCard.tsx    # Room display card
├── data/               # Static JSON data
│   └── rooms.json      # Room information
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
│   ├── utils.ts        # General utilities
│   └── bookingUtils.ts # Booking-related utilities
├── pages/              # Page components
│   ├── Home.tsx        # Landing page
│   ├── Rooms.tsx       # Room listing page
│   ├── Booking.tsx     # Booking form page
│   ├── Contact.tsx     # Contact page
│   └── NotFound.tsx    # 404 page
├── types/              # TypeScript type definitions
│   └── hotel.ts        # Hotel-related types
├── App.tsx             # Main app component
├── main.tsx            # Entry point
└── index.css           # Global styles & design system
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hotel-booking-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:8080`

## 📝 Form Validation

The booking form includes comprehensive validation:
- **Name**: Required, minimum 2 characters
- **Email**: Required, valid email format
- **Phone**: Required, valid phone format
- **Room**: Required selection
- **Dates**: Required, check-out must be after check-in

## 🎨 Design System

The application uses a custom design system with:
- Elegant serif fonts (Playfair Display) for headings
- Clean sans-serif fonts (DM Sans) for body text
- Warm color palette with navy and gold accents
- Smooth animations and transitions
- Responsive breakpoints for all devices

## 👤 Author

Built with ❤️ for academic demonstration purposes.

## 📄 License

This project is open source and available under the MIT License.
