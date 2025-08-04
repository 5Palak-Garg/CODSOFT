// Get reference to the input field where numbers and result are displayed
  const input = document.getElementById('num');

  // Select all buttons with the class 'btn'
  const buttons = document.querySelectorAll('.btn');

  // Select the Clear (C) and Equals (=) buttons by their IDs
  const clear = document.getElementById('clear');
  const equals = document.getElementById('equals');

  // Variable to store the current mathematical expression
  let expression = '';

  // Loop through each button and add a click event listener
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const value = button.textContent; // Get the text value of the clicked button

      // Skip if it's the '=' or 'C' button since they have their own handlers
      if (value === '=' || value === 'C') return;

      // Append the button value (number/operator) to the expression
      expression += value;

      // Display the updated expression in the input field
      input.value = expression;
    });
  });

  // Clear button click event - resets everything
  clear.addEventListener('click', () => {
    expression = '';      // Clear the expression
    input.value = '';     // Clear the input display
  });

  // Equals button click event - evaluates the expression
  equals.addEventListener('click', () => {
    try {
      // Evaluate the expression using JavaScript's eval()
      const result = eval(expression);

      // Display the result in the input field
      input.value = result;

      // Store the result for further calculations
      expression = result.toString();
    } catch (error) {
      // If the expression is invalid, show an error message
      input.value = 'Error';

      // Clear the expression
      expression = '';
    }
  });