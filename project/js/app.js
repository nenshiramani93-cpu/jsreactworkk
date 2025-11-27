let users = [];
let filteredUsers = [];
let currentPage = 1;
const rowsPerPage = 10;
let sortField = "";
let sortOrder = "asc";

// Using ONLY querySelector
const tableBody = document.querySelector("#tableBody");
const searchInput = document.querySelector("#searchInput");
const genderFilter = document.querySelector("#genderFilter");
const pageNumber = document.querySelector("#pageNumber");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");

// Fetch users
async function fetchUsers() {
  const res = await fetch("https://dummyjson.com/users");
  const data = await res.json();
  users = data.users;
  filteredUsers = users;
  renderTable();
}

function renderTable() {
  let start = (currentPage - 1) * rowsPerPage;
  let end = start + rowsPerPage;

  let pageData = filteredUsers.slice(start, end);

  tableBody.innerHTML = pageData
    .map(
      (u) => `
      <tr class="border-b hover:bg-blue-200 transition">
        <td class="p-3">${u.id}</td>
        <td class="p-3">${u.firstName}</td>
        <td class="p-3">${u.lastName}</td>
        <td class="p-3">${u.age}</td>
        <td class="p-3 capitalize">${u.gender}</td>
      </tr>
    `
    )
    .join("");

  pageNumber.textContent = `Page ${currentPage}`;
}

// Search
searchInput.addEventListener("input", () => {
  const q = searchInput.value.toLowerCase();
  filteredUsers = users.filter((u) =>
    (u.firstName + " " + u.lastName).toLowerCase().includes(q)
  );
  currentPage = 1;
  renderTable();
});

// Gender Filter
genderFilter.addEventListener("change", () => {
  filteredUsers = genderFilter.value
    ? users.filter((u) => u.gender === genderFilter.value)
    : users;

  currentPage = 1;
  renderTable();
});

// Sorting
document.querySelectorAll("th[data-sort]").forEach((header) => {
  header.addEventListener("click", () => {
    const field = header.dataset.sort;

    sortOrder = sortField === field && sortOrder === "asc" ? "desc" : "asc";
    sortField = field;

    filteredUsers.sort((a, b) => {
      if (a[field] < b[field]) return sortOrder === "asc" ? -1 : 1;
      if (a[field] > b[field]) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    // Reset all arrows
    document.querySelectorAll(".sort-icon").forEach((icon) => {
      icon.innerHTML = "▲ ▼";
      icon.classList.remove("text-yellow-300");
    });

    // Highlight active arrow
    header.querySelector(".sort-icon").innerHTML =
      sortOrder === "asc" ? "▲ ▼" : "▼ ▲";
    header.querySelector(".sort-icon").classList.add("text-yellow-300");

    renderTable();
  });
});

// Pagination
prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderTable();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentPage * rowsPerPage < filteredUsers.length) {
    currentPage++;
    renderTable();
  }
});

fetchUsers();
