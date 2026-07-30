const questions = [
  {
    id: 1,
    question: "React is developed by?",
    options: ["Google", "Microsoft", "Facebook", "Apple"],
    answer: "Facebook",
    explanation: "React was developed by Facebook (now Meta)."
  },

  {
    id: 2,
    question: "Which hook is used to manage state in React?",
    options: ["useEffect", "useState", "useContext", "useRef"],
    answer: "useState",
    explanation: "useState is used to manage state in functional components."
  },

  {
    id: 3,
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "Apple"],
    answer: "Netscape",
    explanation: "JavaScript was created by Brendan Eich at Netscape."
  },

  {
    id: 4,
    question: "Which keyword is used to declare a constant in JavaScript?",
    options: ["let", "var", "const", "static"],
    answer: "const",
    explanation: "const is used to declare variables whose value cannot be reassigned."
  },

  {
    id: 5,
    question: "Which method is used to add an element at the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()",
    explanation: "push() adds one or more elements to the end of an array."
  },

  {
    id: 6,
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: "<a>",
    explanation: "The <a> tag is used to create hyperlinks."
  },

  {
    id: 7,
    question: "Which CSS property changes the text color?",
    options: ["font-color", "text-color", "color", "background-color"],
    answer: "color",
    explanation: "The color property changes the text color."
  },

  {
    id: 8,
    question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "#", "<!-- -->", "**"],
    answer: "//",
    explanation: "// is used for single-line comments."
  },

  {
    id: 9,
    question: "Which method converts JSON into a JavaScript object?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.object()"],
    answer: "JSON.parse()",
    explanation: "JSON.parse() converts a JSON string into a JavaScript object."
  },

  {
    id: 10,
    question: "Which hook runs side effects in React?",
    options: ["useMemo", "useState", "useEffect", "useReducer"],
    answer: "useEffect",
    explanation: "useEffect is used for side effects such as API calls."
  },

  {
    id: 11,
    question: "Which operator checks both value and data type?",
    options: ["==", "=", "===", "!="],
    answer: "===",
    explanation: "=== checks both value and type."
  },

  {
    id: 12,
    question: "Which HTML element is used for the largest heading?",
    options: ["<h6>", "<head>", "<h1>", "<heading>"],
    answer: "<h1>",
    explanation: "<h1> is the largest heading element."
  },

  {
    id: 13,
    question: "Which CSS property is used to make text bold?",
    options: ["font-style", "font-weight", "text-weight", "bold"],
    answer: "font-weight",
    explanation: "font-weight: bold makes text bold."
  },

  {
    id: 14,
    question: "What is the default port for React development server (Vite)?",
    options: ["3000", "8080", "5173", "5000"],
    answer: "5173",
    explanation: "Vite uses port 5173 by default."
  },

  {
    id: 15,
    question: "Which JavaScript function displays an alert box?",
    options: ["prompt()", "alert()", "confirm()", "console.log()"],
    answer: "alert()",
    explanation: "alert() displays a popup message."
  },

  {
    id: 16,
    question: "Which array method removes the last element?",
    options: ["shift()", "slice()", "pop()", "splice()"],
    answer: "pop()",
    explanation: "pop() removes the last element of an array."
  },

  {
    id: 17,
    question: "Which tag is used to insert an image in HTML?",
    options: ["<image>", "<img>", "<picture>", "<src>"],
    answer: "<img>",
    explanation: "The <img> tag displays images."
  },

  {
    id: 18,
    question: "Which property sets the background color in CSS?",
    options: ["bg-color", "background", "background-color", "color"],
    answer: "background-color",
    explanation: "background-color changes the background color."
  },

  {
    id: 19,
    question: "Which keyword is used to define a function in JavaScript?",
    options: ["method", "func", "function", "define"],
    answer: "function",
    explanation: "The function keyword defines a function."
  },

  {
    id: 20,
    question: "Which hook is used to reference a DOM element in React?",
    options: ["useState", "useRef", "useMemo", "useContext"],
    answer: "useRef",
    explanation: "useRef is commonly used to access DOM elements."
  },

  {
    id: 21,
    question: "Which JavaScript method converts an object into JSON?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.object()", "JSON.encode()"],
    answer: "JSON.stringify()",
    explanation: "JSON.stringify() converts an object into a JSON string."
  },

  {
    id: 22,
    question: "Which HTML tag creates an unordered list?",
    options: ["<ol>", "<ul>", "<li>", "<list>"],
    answer: "<ul>",
    explanation: "The <ul> tag creates an unordered list."
  },

  {
    id: 23,
    question: "Which CSS property controls the space inside an element?",
    options: ["margin", "padding", "spacing", "border"],
    answer: "padding",
    explanation: "Padding is the space inside an element."
  },

  {
    id: 24,
    question: "Which JavaScript loop executes at least once?",
    options: ["for", "while", "forEach", "do...while"],
    answer: "do...while",
    explanation: "The do...while loop always executes at least once."
  },

  {
    id: 25,
    question: "Which React hook is used for global state sharing?",
    options: ["useContext", "useState", "useRef", "useEffect"],
    answer: "useContext",
    explanation: "useContext shares data across components."
  },

  {
    id: 26,
    question: "Which HTML attribute specifies the image path?",
    options: ["href", "src", "link", "path"],
    answer: "src",
    explanation: "The src attribute specifies the image source."
  },

  {
    id: 27,
    question: "Which CSS property rounds the corners of an element?",
    options: ["border-style", "border-radius", "radius", "corner-radius"],
    answer: "border-radius",
    explanation: "border-radius creates rounded corners."
  },

  {
    id: 28,
    question: "Which method is used to print output in the browser console?",
    options: ["console.print()", "console.write()", "console.log()", "print()"],
    answer: "console.log()",
    explanation: "console.log() prints output to the browser console."
  },

  {
    id: 29,
    question: "Which operator is used for logical AND in JavaScript?",
    options: ["&", "&&", "||", "!"],
    answer: "&&",
    explanation: "&& is the logical AND operator."
  },

  {
    id: 30,
    question: "Which React hook is used to optimize expensive calculations?",
    options: ["useMemo", "useState", "useEffect", "useRef"],
    answer: "useMemo",
    explanation: "useMemo memoizes expensive computations."
  }
];

export default questions;