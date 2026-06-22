//Get all needed DOM elements
const form = document.getElementById("checkInForm");
const nameInput = document.getElementById("attendeeName");
const teamSelect = document.getElementById("teamSelect");
const greeting = document.getElementById("greeting");
const attendeeCount = document.getElementById("attendeeCount");

// Track attendance
let count = 0;
const maxCount = 50;
let greetingTimeout;

// Handle form submission
form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Get form values
  const name = nameInput.value.trim();
  const team = teamSelect.value;
  const teamName = teamSelect.selectedOptions[0].text;

  console.log(name, teamName);

  // Increment count
  count++;
  console.log("Total check-ins: ", count);
  attendeeCount.textContent = count;

  // Update progress bar
  const percentage = Math.round((count / maxCount) * 100) + "%";
  console.log(`Progress: ${percentage}`);
  progressBar.style.width = percentage;

  // Update team counter
  const teamCounter = document.getElementById(team + "Count");
  teamCounter.textContent = parseInt(teamCounter.textContent, 10) + 1;

  // Append name to the team list
  const teamList = document.getElementById(team + "List");
  const listItem = document.createElement("li");
  listItem.textContent = name;
  teamList.appendChild(listItem);

  // Show welcome message
  const message = `🎉 Welcome, ${name} from ${teamName}!`;

  greeting.textContent = message;
  greeting.classList.add("success-message");
  greeting.style.display = "block";

  clearTimeout(greetingTimeout);
  greetingTimeout = setTimeout(function () {
    greeting.style.display = "none";
  }, 15000);

  console.log(message);

  form.reset();
});
