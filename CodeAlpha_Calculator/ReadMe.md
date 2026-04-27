# 🧮 Calculator Web App

A simple and responsive calculator built using **HTML, CSS, and JavaScript**.
It supports basic arithmetic operations and keyboard input for a smooth user experience.

---

## 🚀 Features

- Basic arithmetic operations:
  - Addition (+)
  - Subtraction (−)
  - Multiplication (×)
  - Division (÷)

- Decimal number support
- Keyboard input support
- Clear/reset functionality
- Responsive UI layout

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)

---

## 📂 Project Structure

```
calculator/
│── index.html
│── style.css
│── script.js
│── README.md
```

---

## ⚙️ How It Works

- Numbers are displayed dynamically when buttons are clicked.
- Operators store the current value and perform calculations when the next value is entered.
- The calculator uses an internal object (`calculate`) to map operators to functions.
- Keyboard events are handled using `keydown` to allow typing input.

---

## 🎮 Controls

### 🖱️ Mouse

- Click buttons to input numbers and operations

### ⌨️ Keyboard

| Key        | Action           |
| ---------- | ---------------- |
| 0–9        | Enter numbers    |
| + − \* /   | Operators        |
| .          | Decimal          |
| Enter or = | Calculate result |
| C or Esc   | Clear display    |

---

## 🔁 Example Usage

1. Click `5`
2. Click `+`
3. Click `3`
4. Click `=`
5. Result → `8`

---

## ⚠️ Known Limitations

- No support for advanced operations (e.g., %, square root)
- No history of calculations
- Division by zero is not handled explicitly

---

## 💡 Future Improvements

- Add scientific calculator functions
- Improve UI design and animations
- Add calculation history
- Handle edge cases (e.g., divide by zero)

---

## 📌 Setup Instructions

1. Clone or download the project
2. Open `index.html` in your browser

```bash
git clone <your-repo-link>
cd calculator
open index.html
```

---

## 👨‍💻 Author

Developed by **Gideon Appianing**

---

## 📄 License

This project is open-source and free to use.
