const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const keypad = document.getElementById("keypad");

let rawExpression = "";
let evaluated = false;

function formatDisplay(expr) {
    return expr
        .split("*").join(" × ")
        .split("/").join(" ÷ ")
        .split("+").join(" + ")
        .split("-").join(" − ")
        .replace(/\s+/g, " ")
        .trim();
}

function tokenize(expr) {
    const tokens = [];
    let i = 0;

    while (i < expr.length) {
        const ch = expr[i];
        if (ch === " ") {
            i += 1;
            continue;
        }
        if ((ch >= "0" && ch <= "9") || ch === ".") {
            let numStr = "";
            while (i < expr.length && ((expr[i] >= "0" && expr[i] <= "9") || expr[i] === ".")) {
                numStr += expr[i];
                i += 1;
            }
            const parsed = Number(numStr);
            if (Number.isNaN(parsed)) {
                throw new Error("Invalid number");
            }
            tokens.push({ type: "number", value: parsed });
            continue;
        }
        if ("+-/%()*".includes(ch)) {
            tokens.push({ type: "op", value: ch });
            i += 1;
            continue;
        }
        throw new Error("Invalid character");
    }

    return tokens;
}

function evaluateExpression(expr) {
    const tokens = tokenize(expr);
    let pos = 0;

    function peek() {
        return tokens[pos];
    }

    function consume() {
        const token = tokens[pos];
        pos += 1;
        return token;
    }

    function parseExpression() {
        let left = parseTerm();
        while (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
            const op = consume().value;
            const right = parseTerm();
            left = op === "+" ? left + right : left - right;
        }
        return left;
    }

    function parseTerm() {
        let left = parseUnary();
        while (peek() && peek().type === "op" && (peek().value === "*" || peek().value === "/")) {
            const op = consume().value;
            const right = parseUnary();
            if (op === "*") {
                left = left * right;
            } else {
                if (right === 0) {
                    throw new Error("Division by zero");
                }
                left = left / right;
            }
        }
        return left;
    }

    function parseUnary() {
        if (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
            const op = consume().value;
            const val = parseUnary();
            return op === "-" ? -val : val;
        }
        return parsePostfix();
    }

    function parsePostfix() {
        let val = parsePrimary();
        while (peek() && peek().type === "op" && peek().value === "%") {
            consume();
            val = val / 100;
        }
        return val;
    }

    function parsePrimary() {
        const token = peek();
        if (!token) {
            throw new Error("Unexpected end");
        }
        if (token.type === "number") {
            consume();
            return token.value;
        }
        if (token.type === "op" && token.value === "(") {
            consume();
            const val = parseExpression();
            if (!peek() || peek().value !== ")") {
                throw new Error("Missing closing parenthesis");
            }
            consume();
            return val;
        }
        throw new Error("Unexpected token");
    }

    const answer = parseExpression();
    if (pos !== tokens.length || !Number.isFinite(answer)) {
        throw new Error("Invalid expression");
    }
    return Math.round(answer * 1e10) / 1e10;
}

function updateScreen(resultText) {
    expressionDisplay.textContent = formatDisplay(rawExpression);
    if (resultText !== undefined) {
        resultDisplay.textContent = resultText;
    } else {
        resultDisplay.textContent = rawExpression ? formatDisplay(rawExpression) : "0";
    }
}

function appendValue(value) {
    const isOperator = "*+-/".includes(value);

    if (evaluated) {
        if (isOperator || value === "%") {
            rawExpression = resultDisplay.textContent === "Lỗi" ? "" : resultDisplay.textContent;
        } else {
            rawExpression = "";
        }
        evaluated = false;
    }

    const lastChar = rawExpression.slice(-1);
    if (isOperator) {
        if (!rawExpression && value !== "-") {
            return;
        }
        if ("*+-/".includes(lastChar)) {
            rawExpression = rawExpression.slice(0, -1) + value;
            updateScreen();
            return;
        }
    }

    if (value === ".") {
        const parts = rawExpression.split(/[+\-/%()*]/);
        const currentNumber = parts[parts.length - 1];
        if (currentNumber.includes(".")) {
            return;
        }
        if (!currentNumber) {
            rawExpression += "0";
        }
    }

    rawExpression += value;
    updateScreen();
}

function handleParenthesis() {
    if (evaluated) {
        rawExpression = "";
        evaluated = false;
    }

    const openCount = (rawExpression.match(/\(/g) || []).length;
    const closeCount = (rawExpression.match(/\)/g) || []).length;
    const lastChar = rawExpression.slice(-1);

    if (openCount > closeCount && lastChar && !"*+-/(".includes(lastChar)) {
        rawExpression += ")";
    } else {
        if (lastChar && ((lastChar >= "0" && lastChar <= "9") || lastChar === ")" || lastChar === "%")) {
            rawExpression += "*";
        }
        rawExpression += "(";
    }

    updateScreen();
}

function clearAll() {
    rawExpression = "";
    evaluated = false;
    updateScreen("0");
}

function calculate() {
    if (!rawExpression) {
        return;
    }
    try {
        const value = evaluateExpression(rawExpression);
        updateScreen(String(value));
        evaluated = true;
    } catch (error) {
        updateScreen("Lỗi");
        evaluated = true;
    }
}

keypad.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }

    const action = button.dataset.action;
    const value = button.dataset.value;

    if (action === "clear") {
        clearAll();
    } else if (action === "paren") {
        handleParenthesis();
    } else if (action === "equal") {
        calculate();
    } else if (value) {
        appendValue(value);
    }
});

document.addEventListener("keydown", function (event) {
    if ((event.key >= "0" && event.key <= "9") || "+-/.%*".includes(event.key)) {
        appendValue(event.key);
    } else if (event.key === "(" || event.key === ")") {
        handleParenthesis();
    } else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    } else if (event.key === "Escape") {
        clearAll();
    } else if (event.key === "Backspace") {
        if (!evaluated) {
            rawExpression = rawExpression.slice(0, -1);
            updateScreen();
        }
    }
});
