// Stores the current input expression

let calculate  = '';


// Adds a number or operator to the current input
function calculator(value) {
    calculate += value;
    const display = document.getElementById('display');
    display.value = calculate;
    display.scrollLeft = display.scrollWidth; // keep text visible
    console.log(calculate);
}


// Clears the entire input
function clearAll()
{
    calculate = '';
    document.getElementById('display').value = calculate;
    console.log(calculate);
}




// Evaluates the expression and displays the result
function calculateResult() {
    try {
        // Evaluate the expression
        calculate = eval(calculate);

        // Convert to string so new numbers concatenate correctly
        calculate = calculate.toString();
        console.log(calculate);

        // Update display
        document.getElementById('display').value = calculate;
        document.getElementById('display').scrollLeft = document.getElementById('display').scrollWidth;


    } catch {
        // Show error for invalid expressions
        document.getElementById('display').value = 'Error';
        calculate = '';
    }
}


// Removes the last character from the input (Backspace)
function clearByOne()
{
    calculate = calculate.slice(0, calculate.length - 1);
    document.getElementById('display').value = calculate ;
    console.log(calculate);
}

