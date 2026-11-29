class Calculator {
    constructor(num1, num2) {
        this.num1 = num1;
        this.num2 = num2;
    }

    // function for addition
    add(num1 = this.num1, num2 = this.num2) {
        console.log(num1 + num2);
        return num1 + num2;
    }

    // function for subtraction
    subtract(num1 = this.num1, num2 = this.num2) {
        console.log(num1 - num2);
        return num1 - num2;
    }

    // function for multiplication
    multiply(num1 = this.num1, num2 = this.num2) {
        console.log(num1 * num2);
        return num1 * num2;
    }

    // function for division
    divide(num1 = this.num1, num2 = this.num2) {
        if (num2 === 0) {
            console.log("Cannot divide by zero");
            return undefined;
        }
        console.log(num1 / num2);
        return num1 / num2;
    }
}

// implememting the calculator functions
addition_result  = new Calculator(10, 5).add();
subtraction_result  = new Calculator(10, 5).subtract();
multiplication_result  = new Calculator(10, 5).multiply();
division_result  = new Calculator(10, 5).divide();