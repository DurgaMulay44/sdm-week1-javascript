const exercises = [
  ["1. Sum array values", "Add all numbers in an array.", () => [4, 7, 2, 9].reduce((sum, n) => sum + n, 0)],
  ["2. Find largest number", "Find the largest value in an array.", () => Math.max(...[12, 5, 31, 8, 19])],
  ["3. Filter even numbers", "Return only even values.", () => [1, 2, 3, 4, 5, 6].filter(n => n % 2 === 0)],
  ["4. Reverse an array", "Create a reversed copy of an array.", () => [...["HTML", "CSS", "JavaScript"]].reverse()],
  ["5. Count array items", "Count how many elements are in an array.", () => ["Java", "Python", "C"].length],
  ["6. Student object", "Read values from an object.", () => { const student = {name:"Durga", course:"B.Tech CSE", year:3}; return `${student.name} — ${student.course} — Year ${student.year}`; }],
  ["7. Add two numbers", "Write and call a function that adds two numbers.", () => { function add(a,b){ return a+b; } return add(15,25); }],
  ["8. Check positive or negative", "Use a function and conditional statement.", () => { const check = n => n > 0 ? "Positive" : n < 0 ? "Negative" : "Zero"; return [-4,0,7].map(n => `${n}: ${check(n)}`); }],
  ["9. Change page text (DOM)", "Use DOM selection to update a heading.", () => { document.querySelector("#dom-demo").textContent = "DOM updated successfully!"; return "The demo heading below the cards was updated."; }],
  ["10. Button click event (DOM)", "Handle a button click with addEventListener.", () => { const button = document.querySelector("#event-demo"); button.textContent = "Clicked!"; return "Click event handled successfully."; }]
];

const grid = document.querySelector("#exercises");
const output = document.querySelector("#output");
exercises.forEach(([title, description, run], index) => {
  const card = document.createElement("article");
  card.className = "exercise";
  card.innerHTML = `<h3>${title}</h3><p>${description}</p><button type="button">Run exercise</button>`;
  card.querySelector("button").addEventListener("click", () => {
    const result = run();
    output.textContent = `${title}\nResult: ${Array.isArray(result) ? result.join(", ") : result}`;
  });
  grid.appendChild(card);
});
const demo = document.createElement("section");
demo.className = "output";
demo.innerHTML = '<h2 id="dom-demo">DOM demo heading</h2><button id="event-demo" type="button">Click event demo</button>';
document.querySelector(".wrap").appendChild(demo);
