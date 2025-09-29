# ToDo List React App

A modern, responsive ToDo list application built with React and Vite. Stay organized and productive with this clean and intuitive task management tool.

🌐 **Live Demo**: [https://to-do-list-vert-kappa-93.vercel.app/](https://to-do-list-vert-kappa-93.vercel.app/)

## ✨ Features

- **Add Tasks**: Easily add new tasks with a simple input form
- **Mark Complete**: Click the checkbox or complete button to mark tasks as done
- **Filter Tasks**: View all tasks, only completed, or only incomplete tasks
- **Task Statistics**: Real-time stats showing total, completed, and remaining tasks
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, gradient-based design with smooth animations
- **Smart Sorting**: Incomplete tasks appear first, completed tasks at the bottom

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <your-repository-url>
cd shopping2
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint for code linting

## 📁 Project Structure

```
src/
├── App.jsx          # Main application component
├── App.css          # Global app styles
├── index.css        # Main stylesheet with responsive design
├── main.jsx         # Application entry point
├── Task.jsx         # Individual task component
├── TaskForm.jsx     # Form for adding new tasks and filtering
├── TaskList.jsx     # List container for displaying tasks
└── assets/          # Static assets
```

## 🎨 Component Overview

### [`App.jsx`](src/App.jsx)

The main component that manages:

- Task state management with React hooks
- Statistics calculation using `useMemo` for performance
- Filtering logic (all, completed, incomplete)
- Task completion handling

### [`TaskForm.jsx`](src/TaskForm.jsx)

Handles:

- New task input and submission
- Filter dropdown for task visibility
- Form validation and state management

### [`TaskList.jsx`](src/TaskList.jsx)

Responsible for:

- Rendering the list of tasks
- Empty state display when no tasks exist
- Passing task data to individual [`Task`](src/Task.jsx) components

### [`Task.jsx`](src/Task.jsx)

Individual task component featuring:

- Checkbox for marking completion
- Task text display with strikethrough for completed tasks
- Complete button for easy task finishing
- Conditional rendering based on completion status

## 🎯 Key Features Implementation

### Task Management

- **Add Tasks**: Uses controlled components with React state
- **Complete Tasks**: Updates task completion status immutably
- **Filter Tasks**: Real-time filtering with dropdown selection

### Performance Optimizations

- `useMemo` hooks for expensive calculations (filtering, statistics)
- Efficient re-rendering with proper key props
- Optimized CSS animations and transitions

### Responsive Design

- Mobile-first approach with CSS Grid and Flexbox
- Breakpoint at 768px for mobile optimization
- Touch-friendly buttons and inputs on mobile devices

## 🎨 Styling

The application uses a modern design system with:

- **Color Palette**: Gradient backgrounds with purple/blue tones
- **Typography**: Segoe UI font family for clean readability
- **Shadows**: Subtle box shadows for depth and hierarchy
- **Animations**: Smooth transitions and fade-in effects
- **Grid Layout**: CSS Grid for statistics and responsive layouts

## 🚀 Deployment

This project is deployed on Vercel. The `vite.config.js` includes base path configuration for deployment:

```javascript
base: process.env.VITE_BASE_PATH || "/ToDo-List";
```

## 🛡️ Code Quality

- **ESLint**: Configured with React-specific rules and hooks linting
- **Modern React**: Uses functional components with hooks
- **Clean Code**: Well-organized component structure and separation of concerns

## 📱 Browser Compatibility

- Modern browsers supporting ES6+ features
- Responsive design works on all screen sizes
- Optimized for both desktop and mobile experiences

## 🔮 Future Enhancements

Potential features for future development:

- Task editing functionality
- Task deletion with confirmation
- Drag and drop task reordering
- Task categories and tags
- Local storage persistence
- Due dates and reminders
- Dark mode toggle

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

---

Built with ❤️ using React, Vite, and modern web technologies.
