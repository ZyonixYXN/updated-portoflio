const projects = [
  {
    id: 1,
    title: "Портфолио сайт",
    category: "Web",
    description: "Личен уеб сайт."
  },
  {
    id: 2,
    title: "Калкулатор",
    category: "JavaScript",
    description: "Прост калкулатор."
  },
  {
    id: 3,
    title: "Console App",
    category: "C#",
    description: "Програма на C#."
  }
];

const container = document.getElementById("projectsContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function displayProjects(projectList) {

  container.innerHTML = "";

  projectList.forEach(project => {

    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <strong>${project.category}</strong>
    `;

    container.appendChild(card);
  });
}

function filterProjects() {

  const searchValue = searchInput.value.toLowerCase();

  const categoryValue = categoryFilter.value;

  const filteredProjects = projects.filter(project => {

    const matchesSearch =
      project.title.toLowerCase().includes(searchValue);

    const matchesCategory =
      categoryValue === "all" ||
      project.category === categoryValue;

    return matchesSearch && matchesCategory;
  });

  displayProjects(filteredProjects);
}

searchInput.addEventListener("input", filterProjects);

categoryFilter.addEventListener("change", filterProjects);

displayProjects(projects);