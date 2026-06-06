async function loadProjects() {

    const response = await fetch("/projects");
    const projects = await response.json();

    const container = document.getElementById("projectList");

    projects.forEach(project => {

        const div = document.createElement("div");

        div.className = "project";

        div.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <strong>${project.technologies}</strong>
        `;

        container.appendChild(div);
    });
}

loadProjects();