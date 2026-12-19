
# 🧩 Image Puzzle Game | HTML, CSS & JavaScript

A responsive Image Puzzle Game developed using HTML, CSS, and JavaScript. This interactive browser-based game allows users to arrange shuffled image pieces using drag-and-drop functionality to recreate the original image.

The game includes a move counter, timer, shuffle functionality, restart option, and automatic win detection, providing an engaging puzzle-solving experience.

---

## 📌 Overview

The Image Puzzle Game is a web-based application designed to provide an interactive puzzle-solving experience.

Players need to arrange nine shuffled image pieces in the correct order to complete the original picture.

The application uses JavaScript DOM manipulation, event handling, CSS Grid, and drag-and-drop functionality to manage puzzle interactions.

It also tracks player moves and completion time, making the game more interactive and challenging.

---

## 🚀 Features

### 🧩 Puzzle Management
- Display a 3×3 image puzzle grid.
- Divide an image into nine individual pieces.
- Shuffle puzzle pieces randomly.
- Rearrange pieces using drag-and-drop functionality.
- Detect when the original image is restored.

### ⏱️ Game Tracking
- Count the total number of moves.
- Track game completion time.
- Display time in minutes and seconds.
- Reset moves and timer when restarting.

### 🎮 Game Controls
- Shuffle button to rearrange puzzle pieces.
- Restart button to start a new game.
- Automatic win detection.
- Display a congratulatory message after completion.

### 📱 Responsive Design
- Mobile-friendly interface.
- Responsive puzzle grid.
- Flexible layout for different screen sizes.
- Modern gradient background.
- Attractive buttons and styling.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Game logic and functionality |
| CSS Grid | Puzzle grid arrangement |
| DOM Manipulation | Dynamic puzzle creation |
| Drag and Drop API | Moving puzzle pieces |
| Event Listeners | Handling user interactions |
| setInterval() | Game timer functionality |
| Math.random() | Random puzzle shuffling |

---

## 📂 Project Structure

```text
Image-Puzzle-Game/
│
├── index.html
├── style.css
├── script.js
│
├── image/
│   └── img1.jpg
│
├── LICENSE
└── README.md
```

### 📄 File Description

| File | Description |
|---|---|
| index.html | Main HTML structure of the game |
| style.css | Game styling and responsive design |
| script.js | Puzzle logic, timer, moves, and win detection |
| image/puzzle.jpg | Original image used for the puzzle |
| LICENSE | MIT License information |
| README.md | Project documentation |

**Note:** Keep the puzzle image inside the `image` folder and name it `puzzle.jpg` to match the CSS background-image path.

---

## ⚙️ Installation and Setup

### 📋 Prerequisites

Ensure the following software is installed:

- Visual Studio Code or another code editor.
- Modern web browser (Chrome, Firefox, Edge, etc.).
- Git (optional).

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/aasifkhancse/Image-Puzzle-Game.git
```

### 2️⃣ Navigate to the Project Directory

```bash
cd Image-Puzzle-Game
```

### 3️⃣ Open the Project

Open the project folder in Visual Studio Code.

### 4️⃣ Run the Application

Open `index.html` in your browser.

Alternatively, use the Live Server extension in Visual Studio Code.

---

## 🎮 How to Play

1. Open the Image Puzzle Game in your browser.
2. The puzzle pieces will be shuffled automatically.
3. Drag one puzzle piece and drop it onto another piece to exchange their positions.
4. Continue arranging the pieces until the original image is restored.
5. Monitor your moves and completion time.
6. Click the Shuffle button to create a new puzzle arrangement.
7. Click Restart to reset the game.

---

## 🔄 Application Workflow

```text
             Start Application
                    |
                    v
              Load HTML Page
                    |
                    v
             Create Puzzle Grid
                    |
                    v
              Shuffle Pieces
                    |
                    v
             Start Game Timer
                    |
                    v
             Player Interaction
                    |
                    v
             Drag and Drop
                    |
                    v
             Swap Puzzle Pieces
                    |
                    v
             Update Move Count
                    |
                    v
              Check Completion
                    |
             +------+------+
             |             |
             v             v
         Not Complete   Completed
             |             |
             v             v
        Continue Game   Stop Timer
                           |
                           v
                    Display Success
```

---

## 🧠 Core JavaScript Concepts Implemented

This project demonstrates practical implementation of the following JavaScript concepts:

- Variables and Data Types.
- Arrays and Array Methods.
- Functions and Arrow Functions.
- DOM Manipulation.
- Event Handling.
- Drag and Drop API.
- Conditional Statements.
- For Loops.
- Array.from().
- Math.random().
- Array Destructuring.
- setInterval() and clearInterval().
- String.padStart().
- Template Literals.
- Dynamic CSS Styling.

---

## 🎨 CSS Concepts Implemented

- CSS Grid Layout.
- Flexbox.
- Linear Gradient Background.
- Box Shadow.
- Border Radius.
- CSS Transitions.
- Background Image Positioning.
- Aspect Ratio.
- Responsive Media Queries.
- Box Sizing.

---

## 🔮 Future Enhancements

The application can be extended with additional features:

- Multiple puzzle image selection.
- Difficulty levels (3×3, 4×4, 5×5).
- Touch support for mobile devices.
- Best score tracking.
- Local Storage integration.
- Sound effects.
- Background music.
- Puzzle preview option.
- Completion percentage indicator.
- Leaderboard system.
- Different puzzle themes.
- Animated winning effects.

---

## 📸 Game Preview

The game provides a responsive interface with shuffled image pieces, a move counter, a timer, and game control buttons.

---

## 👨‍💻 Author

**Aasif Khan**

- GitHub Profile: [@aasifkhancse](https://github.com/aasifkhancse)
- Project Repository: [Image Puzzle Game](https://github.com/aasifkhancse/Image-Puzzle-Game)

---

## 📜 License

This project is licensed under the **MIT License**.

See the [LICENSE](LICENSE) file for details.

---

## ⭐ Support

If you find this project useful, consider giving the repository a ⭐ star on GitHub.

Your support and feedback are appreciated!
