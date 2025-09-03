# 🌐 Google Clone — Search Engine Experience

> *A sleek recreation of the classic Google search homepage with real-time search functionality, clean design, and responsive UI.*

![Google Clone](https://img.shields.io/badge/Status-Live-brightgreen) ![React](https://img.shields.io/badge/React-18.x-blue) ![Vite](https://img.shields.io/badge/Vite-5.x-purple) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-teal)

---

## ✨ Features

### 🔍 **Core Functionality**
- **Real-time Search Results** using Google Search API (or placeholder API for demo)  
- **Autocomplete Suggestions** as you type  
- **Search by Enter Key or Button Click**  
- **Open Results in New Tab**  

### 🎨 **UI & Design**
- **Pixel-perfect Clone** of Google’s homepage layout  
- **Responsive Design** → works on desktop, tablet, and mobile  
- **Minimalist Style** with focus on functionality  
- **Dark Mode (optional)** toggle for modern look  

### 🚀 **Extra Features**
- **Lucky Search Button** → opens the top search result instantly  
- **Voice Search (optional)** integration with Web Speech API  
- **Customizable Theme Colors** (change accent colors via Tailwind)  

---

## 🎯 How to Use
1. Type a query in the search bar  
2. Press `Enter` or click **Google Search**  
3. Browse results instantly  
4. Try **I’m Feeling Lucky** for a shortcut 🎲  

---

## 🛠️ Installation & Setup

```bash
# Clone the repository
git clone https://github.com/sanidhya-joshi1/Google-Clone.git
cd google-clone

# Install dependencies
npm install

# Start the development server
npm run dev

# Open your browser to http://localhost:5173


  📁 Project Structure
src/
├── components/
│   ├── SearchBar.jsx      # Handles user input & search logic
│   ├── SearchResults.jsx  # Displays results dynamically
│   └── Footer.jsx         # Google-style footer
├── pages/
│   ├── Home.jsx           # Main Google homepage clone
│   └── Results.jsx        # Results page after search
├── App.jsx                # Main routing & layout
├── main.jsx               # React entry point
└── index.css              # TailwindCSS + custom styles

🏗️ Tech Stack

Frontend Framework: React 18+

Build Tool: Vite for blazing fast dev environment

Styling: TailwindCSS

Routing: React Router DOM

API: Google Search API / DummyJSON for demo

🔮 Future Enhancements

 Voice Search via Web Speech API

 Dark Mode with smooth toggle

 Search Filters (Images, Videos, News, Maps)

 Infinite Scroll for results

 Local Search History with persistence

🤝 Contributing

Contributions are welcome! Whether it's:

🐛 Bug fixes

✨ New features

🎨 UI/UX improvements

📚 Documentation updates

Feel free to open an issue or submit a pull request!

📜 License

MIT License - Free to use, modify, and share.

Made with ❤️ by Sanidhya Joshi
