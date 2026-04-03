function saveEmail() {
  const input = document.getElementById("emailInput");
  const email = input.value;

  if (!email) {
    alert("Enter email!");
    return;
  }

  let emails = JSON.parse(localStorage.getItem("emails")) || [];
  emails.push(email);
  localStorage.setItem("emails", JSON.stringify(emails));

  // 👉 Add instantly to UI
  addEmailToList(email);

  input.value = "";
}

// Show all emails (for emails.html page)
function showEmails() {
  let emails = JSON.parse(localStorage.getItem("emails")) || [];
  const list = document.getElementById("emailList");

  if (!list) return;

  list.innerHTML = "";

  emails.forEach(email => {
    addEmailToList(email);
  });
}

// 👉 New function to add email in UI
function addEmailToList(email) {
  const list = document.getElementById("emailList");
  if (!list) return;

  const li = document.createElement("li");
  li.textContent = email;

  list.appendChild(li);
}
li.onclick = function() {
  li.remove();
};