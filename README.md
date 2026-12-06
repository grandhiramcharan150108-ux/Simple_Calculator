# Simple Calculator

## Project Overview
The **Simple Calculator** is a lightweight, responsive, browser-based web application built with **HTML5**, **CSS3**, and **JavaScript (ES6)** to perform everyday arithmetic accurately without requiring installation or a backend server[cite: 2]. Designed using a three-layer architecture (Presentation, Logic, and Storage layers) and modular components, it runs entirely on the client side and follows the immediate-execution model of a standard calculator[cite: 2].

### Key Features
- **Basic Arithmetic Operations:** Addition (`+`), subtraction (`−`), multiplication (`×`), and division (`÷`) with results rounded to 10 significant digits to prevent binary floating-point errors (e.g., `0.1 + 0.2 = 0.3`)[cite: 2].
- **Decimal, Percentage & Sign Controls:** Supports single decimal point validation (up to 15 digits), percentage conversion (`%`), and positive/negative sign toggling (`±`)[cite: 2].
- **Memory & History:** Built-in memory registers (`MC`, `MR`, `M+`, `M−`) with an active indicator and a history log storing the 10 most recent calculations[cite: 2].
- **Clear & Backspace:** Full reset (`C` / `Escape`) and single-digit deletion (`Backspace`)[cite: 2].
- **Keyboard & Mouse Support:** Full physical keyboard mapping alongside a responsive on-screen keypad[cite: 2].
- **Safe Error Handling:** Gracefully catches invalid operations such as division by zero (`Cannot divide by zero`) without using `eval()`[cite: 2].

---

## APIs Used or Developed

### External / Web APIs
- **None (Not Applicable):** All calculations, memory operations, history tracking, and input validation execute locally on the client side in JavaScript—no external REST APIs, databases, or network calls are used[cite: 2].

### Internal Module API (`calculator.js`)
The logic layer (`calculator.js`) is decoupled from the browser UI and exposes an ES6 / CommonJS (`module.exports`) programmatic interface for calculations and automated testing[cite: 2]:

- **`Calculator` (Controller Class):**
  - `inputDigit(d)` / `inputDecimal()` — Appends digits (up to 15) and validates decimal points[cite: 2].
  - `setOperator(op)` / `calculate()` — Sets the active operator (`+`, `-`, `*`, `/`) with immediate execution and evaluates expressions[cite: 2].
  - `percent()` / `toggleSign()` — Computes percentages and toggles the sign of the current value[cite: 2].
  - `clear()` / `deleteLast()` — Resets calculator state or deletes the last entered character[cite: 2].
  - `memoryAdd()` / `memorySubtract()` / `memoryRecall()` / `memoryClear()` — Manages memory register operations[cite: 2].
  - `handleKeyboard(key)` — Maps keyboard events (`0–9`, `.`, `+`, `-`, `*`, `/`, `Enter`, `=`, `Backspace`, `Escape`) to calculator actions[cite: 2].
- **`ArithmeticEngine`:** `add(a, b)`, `subtract(a, b)`, `multiply(a, b)`, `divide(a, b)`, and `round(x)` (10-significant-digit rounding and zero-division checks)[cite: 2].
- **`Memory`:** `add(v)`, `subtract(v)`, `recall()`, and `clear()`[cite: 2].
- **`History`:** `add(expression, result)`, `getAll()`, and `clear()`[cite: 2].
