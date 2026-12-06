/* Simple Calculator - logic layer (ES6). No eval() is used anywhere. */

class ArithmeticEngine {
  add(a, b) { return this.round(a + b); }
  subtract(a, b) { return this.round(a - b); }
  multiply(a, b) { return this.round(a * b); }
  divide(a, b) {
    if (b === 0) throw new Error("Cannot divide by zero");
    return this.round(a / b);
  }
  // Round to 10 significant digits to remove floating-point noise
  round(x) { return Number(x.toPrecision(10)); }
}

class Memory {
  constructor() { this.value = 0; this.active = false; }
  add(v) { this.value += v; this.active = true; }
  subtract(v) { this.value -= v; this.active = true; }
  recall() { return this.value; }
  clear() { this.value = 0; this.active = false; }
}

class History {
  constructor(limit = 10) { this.entries = []; this.limit = limit; }
  add(expression, result) {
    this.entries.unshift({ expression, result });
    if (this.entries.length > this.limit) this.entries.pop();
  }
  getAll() { return this.entries; }
  clear() { this.entries = []; }
}

const SYMBOL = { "+": "+", "-": "−", "*": "×", "/": "÷" };

class Calculator {
  constructor() {
    this.engine = new ArithmeticEngine();
    this.memory = new Memory();
    this.history = new History();
    this.clear();
  }

  clear() {
    this.currentValue = "0";
    this.previousValue = null;
    this.operator = null;
    this.waitingForOperand = false;
    this.expression = "";
    this.error = null;
  }

  get display() { return this.error ? this.error : this.currentValue; }

  inputDigit(d) {
    if (this.error) this.clear();
    if (this.waitingForOperand) {
      this.currentValue = String(d);
      this.waitingForOperand = false;
      return;
    }
    if (this.currentValue.replace(/[-.]/g, "").length >= 15) return; // max 15 digits
    this.currentValue = this.currentValue === "0" ? String(d) : this.currentValue + d;
  }

  inputDecimal() {
    if (this.error) this.clear();
    if (this.waitingForOperand) {
      this.currentValue = "0.";
      this.waitingForOperand = false;
      return;
    }
    if (!this.currentValue.includes(".")) this.currentValue += "."; // one point only
  }

  setOperator(op) {
    if (this.error) return;
    // Immediate execution: complete the pending operation first
    if (this.operator && !this.waitingForOperand) this._evaluate(false);
    if (this.error) return;
    this.previousValue = parseFloat(this.currentValue);
    this.operator = op;
    this.waitingForOperand = true;
    this.expression = `${this.currentValue} ${SYMBOL[op]}`;
  }

  calculate() {
    if (this.error || !this.operator || this.waitingForOperand) return;
    this._evaluate(true);
  }

  _evaluate(showEquals) {
    const a = this.previousValue, b = parseFloat(this.currentValue);
    const ops = { "+": "add", "-": "subtract", "*": "multiply", "/": "divide" };
    try {
      const result = this.engine[ops[this.operator]](a, b);
      const expr = `${this._fmt(a)} ${SYMBOL[this.operator]} ${this._fmt(b)} =`;
      if (showEquals) {
        this.history.add(expr, String(result));
        this.expression = expr;
      }
      this.currentValue = String(result);
      this.previousValue = result;
      this.operator = null;
      this.waitingForOperand = true;
    } catch (e) {
      this.error = e.message; // show the message and reset to a safe state
      this.currentValue = "0";
      this.previousValue = null;
      this.operator = null;
      this.waitingForOperand = true;
    }
  }

  _fmt(n) { return String(n); }

  deleteLast() {
    if (this.error || this.waitingForOperand) return;
    this.currentValue = this.currentValue.slice(0, -1);
    if (this.currentValue === "" || this.currentValue === "-") {
      this.currentValue = "0";
    }
  }

  percent() {
    if (this.error) return;
    this.currentValue = String(this.engine.divide(parseFloat(this.currentValue), 100));
  }

  toggleSign() {
    if (this.error || this.currentValue === "0") return;
    this.currentValue = String(-parseFloat(this.currentValue));
  }

  memoryAdd() { this.memory.add(parseFloat(this.currentValue)); }
  memorySubtract() { this.memory.subtract(parseFloat(this.currentValue)); }
  memoryRecall() {
    this.currentValue = String(this.memory.recall());
    this.waitingForOperand = false;
  }
  memoryClear() { this.memory.clear(); }

  // Keyboard support: digits, operators, Enter, Backspace, Escape
  handleKeyboard(key) {
    if (/^[0-9]$/.test(key)) this.inputDigit(key);
    else if (key === ".") this.inputDecimal();
    else if (["+", "-", "*", "/"].includes(key)) this.setOperator(key);
    else if (key === "Enter" || key === "=") this.calculate();
    else if (key === "Backspace") this.deleteLast();
    else if (key === "Escape") this.clear();
  }
}

if (typeof module !== "undefined") {
  module.exports = { Calculator, ArithmeticEngine, Memory, History };
}
