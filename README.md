# Full Stack Web Development Course

A comprehensive collection of web development projects covering HTML, CSS, JavaScript, React, and more. This repository contains learning materials, projects, and code examples for full-stack web development.

## 📁 Repository Structure

```
📦 full-stack-web-development-course
├── 📂 html&css/           # HTML & CSS fundamentals
├── 📂 javascript/         # JavaScript projects and exercises
│   ├── 📂 project-1/      # Password Generator
│   ├── 📂 project-2/      # Tic Tac Toe Game
│   ├── 📂 project-3/      # JavaScript Project 3
│   ├── 📂 project-4/      # JavaScript Project 4
│   ├── 📂 project-5/      # JavaScript Project 5
│   ├── 📂 project-6/      # JavaScript Project 6
│   └── 📂 project-7/      # JavaScript Project 7
├── 📂 react/              # React.js projects
│   ├── 📂 create react app/
│   ├── 📂 project-1 static data/  # Static data React project
│   ├── 📂 project-1 dynamic data/ # Dynamic data React project
│   ├── 📂 project-2/      # React Project 2
│   ├── 📂 project-3/      # React Project 3
│   ├── 📂 project-4/      # Food delivery app (Swiggy clone)
│   └── 📂 vite/           # Vite-based React project
├── 📂 tailwind/           # Tailwind CSS projects
└── 📄 git commands.txt    # Git command reference
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Saumya-bhardwaj04/full-stack-web-development-course.git
   cd full-stack-web-development-course
   ```

2. **Install dependencies for React projects**
   
   For React projects, navigate to the specific project directory and install dependencies:
   ```bash
   # For React project-4 (Food delivery app)
   cd react/project-4
   npm install
   
   # For other React projects
   cd react/project-1\ static\ data
   npm install
   ```

3. **Set up environment variables (for React project-4)**
   
   Copy the environment template and fill in your values:
   ```bash
   cd react/project-4
   cp .env.example .env
   ```
   
   Edit `.env` file and add your Firebase configuration:
   ```env
   VITE_APIKEY=your_firebase_api_key_here
   VITE_AUTHDOMAIN=your_project.firebaseapp.com
   VITE_PROJECTID=your_project_id
   VITE_STORAGEBUCKET=your_project.appspot.com
   VITE_MESSAGINGSENDERID=your_sender_id
   VITE_APPID=your_app_id
   ```

### Running Projects

#### HTML/CSS Projects
Simply open the `index.html` files in your browser.

#### JavaScript Projects
Most JavaScript projects can be run by opening the `index.html` file in a browser.

#### React Projects
```bash
# Navigate to the React project directory
cd react/project-name

# Start development server
npm run dev
```

#### Tailwind Project
```bash
cd tailwind
npm install
npm run dev
```

## 📚 Project Details

### JavaScript Projects

1. **Password Generator** - Generate secure passwords with customizable options
2. **Tic Tac Toe Game** - Classic tic-tac-toe game implementation
3. **Projects 3-7** - Various JavaScript exercises and mini-projects

### React Projects

1. **Static Data Project** - React fundamentals with static data
2. **Dynamic Data Project** - Working with dynamic data and APIs
3. **Food Delivery App (Project-4)** - Swiggy clone with:
   - Firebase authentication
   - Restaurant listings
   - Shopping cart functionality
   - Redux state management
   - Tailwind CSS styling

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+), React.js
- **Styling**: CSS3, Tailwind CSS
- **Build Tools**: Vite, Create React App
- **State Management**: Redux Toolkit
- **Authentication**: Firebase Auth
- **Development**: ESLint, PostCSS

## 📖 Learning Resources

- `git commands.txt` - Comprehensive Git command reference
- Individual project READMEs (where available)
- Code comments and documentation

## 🤝 Contributing

This is a learning repository. Feel free to:

1. Fork the repository
2. Create a feature branch
3. Add your improvements or fixes
4. Submit a pull request

## 📝 Notes

- Some projects may require API keys or external services (Firebase, etc.)
- Check individual project directories for specific setup instructions
- Environment variables are required for Firebase-enabled projects

## 📄 License

This project is for educational purposes. Feel free to use the code for learning and personal projects.

## 🔗 Links

- [Repository](https://github.com/Saumya-bhardwaj04/full-stack-web-development-course)
- [Issues](https://github.com/Saumya-bhardwaj04/full-stack-web-development-course/issues)

---

**Happy Coding! 🚀**