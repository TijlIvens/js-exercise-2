---
theme: seriph

background: https://images.pexels.com/photos/5483077/pexels-photo-5483077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2

class: "text-center"
highlighter: shiki
lineNumbers: false
info: |
  ## JavaScript course
  Starter course for JavaScript

  Exercises
drawings:
  persist: false
favicon: '/favicon.ico'
css: unocss
---

# Interactive webapps

## A guide to JavaScript

<p class="color-stone-400">Exercises</p>

---

# Exercise: Counter app

- Open the [start project](/counter/SetupCounter.zip)
- Run `npm install` in the root of the project
- Run `npm run start` in the root of the project to spin up the server
- The html, css is already written for this project
- Complete the index.js file to make it a functioning Counter app


---

# Overview of the app

- A user sees a counter 
- The value can be changed by clicking + or -
- The user can set a value by entering it in the input
- The value will be stored in local storage

---

# Counter: Part 1

- Store the current count in a global variable
- Add a function: `saveCount` with input parameter: count
- This function saves the count in localStorage
- Add a function: `setCount` with input parameter: count
- This function will update the counter on screen to have the value of it's input
- After that is calls `saveCount` with the count value
- When the + button is clicked the global count will be increased by 1 then the `setCount` function will be called
- Implement the - button the same way
- The reset button is similar but there the count will be set to 0

[Solution](/counter/part1.js)

---

# Counter: Part 2

- Save the input in a global variable every time it changes
- Add a function: `clearInput`
- This function will clear the input text, the global variable of the input text and the alert text
- When the set button is clicked the following happens: 
- Check if the input was a number
- If the input was not a number, the alertText should show: `Enter a number!`
- If it was a number the number can be stored in the global counter (make sure the count is an integer)
- Call the `clearInput` function
- Call `setCount`

[Solution](/counter/part2.js)

---

# Counter: Part 3

- Add a function `setInitialCount`
- Implement it so it sets the counter from localStorage
- Call it on startup
- Make sure it also works when localStorage is empty

[Solution](/counter/part3.js)

---

# Exercise: ToDo app

- Open the [start project](/ToDo/ToDoStart.zip)
- Run `npm install` in the root of the project
- Run `npm run start` in the root of the project to spin up the server
- The html, css is already written for this project
- Complete the index.js file to make it a functioning ToDo app

---

# Overview of the app

- A user inputs the todo text in the input
- When clicked on the Add button: 
  - The Text will be added to the list in its own element
  - The input of the user will be cleared
  - The input will be stored in localStorage
- After each item in the list there will be an X button to remove the item from the list and from the local storage
- When the app loads in, the items will be fetched from localStorage and added to the list on the screen

---

# ToDo: Part 1

- Store the input of the user in a global variable everytime it changes
- Add a function: `addTodoItemToDom` this function gets text as an input parameter
- The function will create 3 elements: `div`, `p`, `button`
- The div gets the className: `todoBox`,
- The p element displays the text parameter
- The button has X as text to display
- The p and button element will be inside the div element
- The div element will be added to the list, so the user sees the list item
- The `addTodoItemToDom` will be called when the user clicks on the Add button

[Solution](/ToDo/part1.js)

---

# ToDo: Part 2

- Add a function: `saveItem` that gets the inputText as input parameter
- Add the item to localStorage
- Save all items under the `listItems` key
- Separate all items with `_`
- Call the `saveItem` function when the Add button is clicked
- Add a function: `clearInput`
- The function clears the input of the user
- That function will be called when the user clicks the Add button

[Solution](/ToDo/part2.js)

--- 

# ToDo: Part 3

- Add a function `loadSavedItems`
- The function gets the items from localStorage and adds them to the list
- Use the `addTodoItemToDom` to add the items

[Solution](/ToDo/part3.js)

---

# ToDo: Part 4

- Add a function: `handleRemove` with 3 input parameters: a remove button element, the item div element, item text
- The function adds a handler that triggers a new function when the remove button is clicked: `onRemoveItem`
- This function has2 input parameters: the item div element, item text
- It removes the div element form the screen
- It removes the item out of localStorage, by comparing the text with the texts in localStorage

[Solution](/ToDo/part4.js)

---

# Exercise: Calculator app

- Open the [start project](/calculator/CalculatorStart.zip)
- Run `npm install` in the root of the project
- Run `npm run start` in the root of the project to spin up the server
- The html, css is already written for this project
- Complete the index.js file to make it a functioning Calculator app

---

# Overview of the app

- A user can input 2 numbers
- When an operation is clicked the calculation will be done and shown in the history
- A history of all results will be shown and saved for when the page reloads
- With the reset button everything will be cleared

---

# Calculator: Part 1

- When the clear button is pressed the corresponding input should be cleared
- Create a function for each operation that gets the 2 inputs as parameters and returns the correct result

[Solution](/calculator/part1.js)

---

# Calculator: Part 2

- Create a function `saveResult` that gets a result as parameter and saves it in `localStorage`
- Separate the different items in storage by a `-`
- Make sure the code will still work when there is no data in `localStorage`

[Solution](/calculator/part2.js)

---

# Calculator: Part 3

- Create a function `showInHistory` that gets a result as parameter and shows the result in the history list
- Every history item is a `p` tag with the result as text
- Create a function `handleResult` that gets a result as parameter the function will round the result to show max 2 digits after the comma
- The `showInHistory` and `saveResult` functions should be called with the rounded result
- It should also show the result in the result text

[Solution](/calculator/part3.js)

---

# Calculator: Part 4

- Implement the 4 calculate buttons
- Every button should call the corresponding calculate function and then pass the result to `handleResult`
- When the rest button is clicked the localStorage should be cleared, the history list and result should be empty and both inputs should be cleared
- Make sure the history list is loaded from `localStorage` when the page reloads

[Solution](/calculator/part4.js)

---

# Exercise: Advent calendar

- Open the [start project](/calculator/CalculatorStart.zip)
- Run `npm install` in the root of the project
- Run `npm run start` in the root of the project to spin up the server
- The html, css is already written for this project
- Complete the index.js file to make it a functioning Advent calendar app

---

# Overview of the app

- The screen is filled with all 24 boxes 
- A user can click on a box
- If the box is allowed to be opened (the day is today or in the past) the box opens and shows a message
- If the box is not allowed to be opened an alert message is shown
- The opened boxes are stored in localStorage so they stay opened on reload
- The color of a box is a random color

---

# Advent calendar: Part 1

- Create a function `hasOpenedAdventItem` that gets an itemNumber as input and returns a boolean whether that adventItem has already been opened. Store the itemNumbers of all opened items in localStorage.
- Create a function `displayItems`, in this function create a variable `mappedAdventItems` that is the same list of adventItems that is given, plus the property `isOpened` which you then calculate with the function above.
- Then for each item in this mapped list call the function `addAdventItem`.

--- 

# Advent calendar: Part 1 (continued)

- In the function `addAdventItem` the following html should be created based on the item.
```javascript
<button class="advent_box_item">
  <div class="day_number_box">
    <h1>{day_number}</h1>
  </div>
  <div class="advent_content"><p>{title}</p></div>
</button>
```


- Add all items to the DOM. After clearing the existing items.

[Solution](/advent/part1.js)

--- 

# Advent calendar: Part 2

- The opacity of the button should be 1 if the item is opened otherwise 0.5
- The content of the title is the name of the item if opened otherwise it should say locked
- The color of day_number_box should be a random color each time

[Solution](/advent/part2.js)

---

# Advent calendar: Part 3

- The click on the button should call the function `onClickAdventItem` and pass the item as parameter
- In the `onClickAdventItem` function you need to convert the day of the item to a JS date object. You make the date the current year, the month December and the day is the daynumber of that item.
- If the item date is greater than the current date a message should be shown that the item is still locked
- Otherwise a message should appear that says which item you have opened
- The opened list should be updated (make sure an item does not come in the list twice if the item was already in the list)
- Then the screen should be cleared and all items should come back on the screen with the `displayItems` function
- Call that function also when starting up the app

[Solution](/advent/part3.js)

---

# Exercise: Quiz App

- Open the [start project](/quiz/SetupQuiz.zip)
- Run `npm install` in the root of the project
- Run `npm run start` in the root of the project
- The html, css is already written for this project
- Complete the index.js file to make it a functioning Quiz app

---

# Overview of the app

- A user sees a question and multiple choice answers
- The user can select an answer
- Feedback is shown (correct/incorrect)
- The user can go to the next question
- At the end, the total score is shown
- High score is saved in localStorage

---

# Quiz: Part 1

- Define a `currentQuestionIndex` variable
- Define a `score` variable
- Create a function `showQuestion` that displays the current question and answers from the `questions` array
- Add a button for each answer and add an event listener to each button that calls `selectAnswer` with the index of the answer and the button element 
- Call `showQuestion` when the page loads

[Solution](/quiz/part1.js)

---

# Quiz: Part 2

- Implement the `selectAnswer` function that handles the click on an answer
- Check if the answer is correct (compare index). Get the current question from the `questions` array using the `currentQuestionIndex`  
- If correct: increment the score variable, show "Correct!" in green in the feedback element. The `correct` class should be added to the button element
- If incorrect: show "Incorrect!" in red in the feedback element and highlight the correct answer. The `incorrect` class should be added to the button element. The `correct` class should be added to the correct answer button element.
- Disable all buttons after selection
- Make sure the feedback element is hidden when the page loads (add the `hidden` class) it should only be shown when a selection is made

[Solution](/quiz/part2.js)

---

# Quiz: Part 3

- Implement the `Next Question` button functionality
- When clicked, increment `currentQuestionIndex` and call `showQuestion`
- If it was the last question, call th function `showScore`
- This function should hide the question, answers and feedback by adding the `hidden` class
- The score should be displayed in the `finalScoreElement`
- The `hidden` class should be removed from the `scoreContainer` 
- Implement the restart button functionality
- When clicked, reset the `currentQuestionIndex` and `score` variables
- Call `showQuestion` to show the first question and remove the `hidden` class from the `quizContainer`, add it to the `scoreContainer` 


[Solution](/quiz/part3.js)

---

# Quiz: Part 4

- Save the high score in `localStorage`
- When showing the score, check if it's a new high score and update it
- Display the high score on the screen (load it on startup)

[Solution](/quiz/part4.js)

---

# Exercise: Memory Game

- Open the [start project](/memory/SetupMemory.zip)
- Run `npm install` in the root of the project
- Run `npm run start` in the root of the project
- The html, css is already written for this project
- Complete the index.js file to make it a functioning Memory Game

---

# Overview of the app

- A grid of cards is shown (face down)
- Click a card to flip it
- Find matching pairs of emojis
- Count the number of moves

---

# Memory: Part 1

- Create a `shuffle` function to shuffle the emojis array
- Create an `initGame` function that:
  - Shuffles the cards and stores them in a variable
  - Clears the `game-board` element
  - Generates the HTML for each card (div with class `card`)
  - Adds a click listener to each card calling `flipCard` passing the card element as an argument
- Example HTML for a card:

```html
<div class="card">
  <div class="content">
    🍎
  </div>
</div>
``` 

[Solution](/memory/part1.js)

---

# Memory: Part 2

- Implement `flipCard` function
- Allow flipping a card (add `flipped` class)
- Keep track of flipped cards in an array `flippedCards`
- Allow maximum 2 cards to be flipped at once
- If two cards are flipped, call `checkMatch` function
- Prevent clicking the same card or matched cards
- Example HTML for a flipped card:
```html
<div class="card flipped">
  <div class="content">
    🍎
  </div>
</div>
```

[Solution](/memory/part2.js)

---

# Memory: Part 3

- Implement `checkMatch` function
- Compare the emojis of the two flipped cards
- If match: add `matched` class, clear `flippedCards`
- If no match: remove `flipped` class after 1 second (use `setTimeout`), clear `flippedCards`
- Example HTML for a matched card:
```html
<div class="card matched">
  <div class="content">
    🍎
  </div>
</div>
```

[Solution](/memory/part3.js)

---

# Memory: Part 4

- Add `moves` counter
- Increment moves when checking for a match
- Update the moves display on the screen
- Implement the Restart button which calls `initGame`

[Solution](/memory/part4.js)

---

# Exercise: Tic-Tac-Toe

- Open the [start project](/tictactoe/SetupTicTacToe.zip)
- Run `npm install` in the root of the project
- Run `npm run start` in the root of the project
- The html, css is already written for this project
- Complete the index.js file to make it a functioning Tic-Tac-Toe game

---

# Overview of the app

- A 3x3 grid for the game board
- Two players (X and O) take turns
- Check for win or draw
- Restart button
- Score tracking (X wins vs O wins)

---

# Tic-Tac-Toe: Part 1.1

- Define `currentPlayer` initializes as "X", `gameState` initializes as an array of 9 empty strings and `gameActive` as true
- Create `handleCellClick` function that takes a `clickedCellEvent` as parameter
- Inside `handleCellClick`:
  - Get the clicked cell element from `clickedCellEvent.target`
  - Get the `data-index` attribute of the clicked cell and parse it to an integer
  - Check if the cell is already taken (gameState[index] is not empty) or if the game is not active (gameActive is false). If so, return

---

# Tic-Tac-Toe: Part 1.2

- Inside `handleCellClick`:
  - Update `gameState` array with current player symbol at the clicked index
  - Update the clicked cell's `innerText` to `currentPlayer`
  - Add class `x` or `o` to the clicked cell based on current player (lowercase)
  - Switch `currentPlayer` (X -> O, O -> X)
  - Update status display text to show whose turn it is in the `status` element
- Add click event listeners to all elements with class `cell` to call `handleCellClick` use `document.querySelectorAll(".cell")`

[Solution](/tictactoe/part1.js)

---

# Tic-Tac-Toe: Part 2.1

- Create `checkResult` function
- Use this code to check for a win:
```javascript
const roundWon = winningConditions.reduce((roundWon, condition) => {
    const a = gameState[condition[0]];
    const b = gameState[condition[1]];
    const c = gameState[condition[2]];
    if (a === "" || b === "" || c === "") {
      return roundWon;
    }
    if (a === b && b === c) {
      return true;
    }
  }, false);
```

--- 

# Tic-Tac-Toe: Part 2.2

- If a win is found:
  - Display winner message "Player X Wins!" or "Player O Wins!"
  - Set `gameActive` to false
  - Return from function
- Call `checkResult` at the end of `handleCellClick`

[Solution](/tictactoe/part2.js)

---

# Tic-Tac-Toe: Part 3

- Implement Draw condition in `checkResult`
  - If no empty strings in `gameState` and no winner, display "Draw!"
  - Set `gameActive` to false
  - Show restart button (remove `hidden` class)
- Create `restartGame` function
  - Reset `gameActive` to true
  - Reset `currentPlayer` to "X"
  - Reset `gameState` to empty strings
  - Clear all cells text and remove `x` and `o` classes
  - Hide restart button
- Add click listener to restart button calling `restartGame`

[Solution](/tictactoe/part3.js)

---

# Tic-Tac-Toe: Part 4.1

- Add `scoreX` and `scoreO` variables
- Create `updateScore` function taking `winner` as argument
  - Increment appropriate score variable
  - Update `localStorage` with new score
  - Update score display on screen
- Call `updateScore` when a player wins
- Create `init` function to load scores from `localStorage` on startup
- Call `init` at the start of the script

--- 

# Tic-Tac-Toe: Part 4.2

- Create `resetScore` function
  - Set `scoreX` and `scoreO` to 0
  - Remove scores from `localStorage`
  - Update score display
  - Call `restartGame`
- Add listener to `reset-score-btn` calling `resetScore`

[Solution](/tictactoe/part4.js)

---

# Exercise: Pomodoro Timer

- Open the [start project](/pomodoro/SetupPomodoro.zip)
- Run `npm install` in the root of the project
- Run `npm run start` in the root of the project
- The html, css is already written for this project
- Complete the index.js file to make it a functioning Pomodoro Timer

---

# Overview of the app

- A countdown timer (default 25 min)
- Start, Pause, Reset buttons
- Work mode (25 min) and Break mode (5 min)
- Custom time input
- Notification when time is up

---

# Pomodoro: Part 1

- Create `updateTimerDisplay` arrow function to format `timeLeft` (in seconds) to MM:SS format and update the `timerDisplay` element's innerText
- Create `startTimer` arrow function:
  - Check if `timerInterval` exists, if so return
  - Create `setInterval` that runs every 1 second
  - Decrement `timeLeft`
  - Call `updateTimerDisplay`
  - If `timeLeft` reaches 0, stop interval, alert "Time's up!"
- Add click listener to start button calling `startTimer`
- Call `updateTimerDisplay` on initialization

[Solution](/pomodoro/part1.js)

---

# Pomodoro: Part 2

- Create `pauseTimer` arrow function
  - Clear `timerInterval`
  - Set `timerInterval` to null
  - Show start button (remove `hidden` class), hide pause button (add `hidden` class)
- Create `resetTimer` arrow function
  - Call `pauseTimer`
  - Reset `timeLeft` based on `isWorkMode` (25 min for work, 5 min for break)
  - Call `updateTimerDisplay`
- Update `startTimer` to hide start button and show pause button
- Add click listeners for pause and reset buttons

[Solution](/pomodoro/part2.js)

---

# Pomodoro: Part 3

- Create `switchMode` arrow function taking `mode` string argument
  - Check if already in requested mode, if so return
  - Update `isWorkMode` boolean
  - Update active class on work/break buttons
  - Toggle `break-mode` class on body for background color change
  - Update `modeDisplay` text ("Work Time" or "Break Time")
  - Set `timeLeft` to 25*60 (work) or 5*60 (break)
  - Call `pauseTimer` and `updateTimerDisplay`
- Add click listeners to mode buttons calling `switchMode` with "work" or "break"

[Solution](/pomodoro/part3.js)

---

# Pomodoro: Part 4

- Create `setCustomTime` arrow function
  - Parse value from `customTimeInput`
  - Validate (must be > 0 and <= 60)
  - Call `pauseTimer`
  - Update `timeLeft` (minutes * 60)
  - Call `updateTimerDisplay`
  - Clear input field
- Add click listener to `setTimeBtn`
- Add sound notification to `startTimer` when time is up (use `new Audio()`)

[Solution](/pomodoro/part4.js)