function calculate() {
    let expression = document.getElementsByName("display")[0].value;

    let numbers = expression.split(/[\+\-\*\/]/);
    let operators = expression.replace(/[0-9\.]/g, "").split("");

    numbers = numbers.map(num => parseFloat(num));

    let result = numbers[0];

    for (let i = 0; i < operators.length; i++) {
        let nextNumber = numbers[i + 1];

        switch (operators[i]) {
            case "+":
                result += nextNumber;
                break;
            case "-":
                result -= nextNumber;
                break;
            case "*":
                result *= nextNumber;
                break;
            case "/":
                if (nextNumber === 0) {
                    result = "Error";
                } else {
                    result /= nextNumber;
                }
                break;
        }
    }

    document.getElementsByName("display")[0].value = result;
}