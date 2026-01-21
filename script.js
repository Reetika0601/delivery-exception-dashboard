/*
Delivery Exception Management Dashboard
Handles form submission, table updates, and actions
*/
const form = document.querySelector("#exceptionForm");
const tableBody = document.querySelector("#tableBody");

form.addEventListener("submit", function (e) {
  e.preventDefault(); 

  const deliveryId = document.querySelector("#deliveryId").value;
  const customerName = document.querySelector("#customerName").value;
  const issueType = document.querySelector("#issueType").value;
  const notes = document.querySelector("#notes").value;

  const priority = document.querySelector("input[name='priority']:checked");

  if (!priority) {
    alert("Please select priority");
    return;
  }

  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${deliveryId}</td>
    <td>${customerName}</td>
    <td>${issueType}</td>
    <td class="${priority.value === "High" ? "high" : ""}">
      ${priority.value}
    </td>
    <td class="status">Open</td>
    <td>
      <button class="resolve">Resolve</button>
      <button class="delete">Delete</button>
    </td>
  `;

  tableBody.appendChild(row);
  form.reset();
});

tableBody.addEventListener("click", function (e) {

  if (e.target.classList.contains("resolve")) {
    const row = e.target.closest("tr");
    row.querySelector(".status").innerText = "Resolved";
    row.classList.add("resolved");
    e.target.disabled = true;
  }

  if (e.target.classList.contains("delete")) {
    if (confirm("Are you sure?")) {
      e.target.closest("tr").remove();
    }
  }

});
