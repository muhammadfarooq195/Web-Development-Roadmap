const loadValidBtn = document.querySelector("#load-valid-btn");
const loadEmptyBtn = document.querySelector("#load-empty-btn");
const loadErrorBtn = document.querySelector("#load-error-btn");
const reloadFromEmptyBtn = document.querySelector("#reload-from-empty-btn");
const retryBtn = document.querySelector("#retry-btn");

const requestStatus = document.querySelector("#request-status");
const endpointLabel = document.querySelector("#endpoint-label");

const loadingState = document.querySelector("#loading-state");
const emptyState = document.querySelector("#empty-state");
const errorState = document.querySelector("#error-state");
const errorMessage = document.querySelector("#error-message");
const successState = document.querySelector("#success-state");

const projectsCount = document.querySelector("#projects-count");
const projectsGrid = document.querySelector("#projects-grid");

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

function setButtonsDisabled(disabled) {
    loadValidBtn.disabled = disabled;
    loadEmptyBtn.disabled = disabled;
    loadErrorBtn.disabled = disabled;
}

function showView(stateName) {
    loadingState.classList.add("hidden");
    emptyState.classList.add("hidden");
    errorState.classList.add("hidden");
    successState.classList.add("hidden");

    requestStatus.textContent = stateName.toUpperCase();

    if (stateName === "loading") {
        loadingState.classList.remove("hidden");
    } else if (stateName === "empty") {
        emptyState.classList.remove("hidden");
    } else if (stateName === "error") {
        errorState.classList.remove("hidden");
    } else if (stateName === "success") {
        successState.classList.remove("hidden");
    }
}

function renderProjects(projects) {
    projectsCount.textContent = `${projects.length} Projects Loaded`;

    projectsGrid.innerHTML = projects
        .map(project => {
            const { title, category, client, status, summary } = project;

            return `
        <article class="card project-card">
          <div>
            <div class="card-top">
              <span class="project-cat">${category}</span>
              <span class="project-status">${status}</span>
            </div>
            <h3 class="project-title">${title}</h3>
            <p class="project-summary">${summary}</p>
          </div>
          <div class="project-footer">Client: ${client}</div>
        </article>
      `;
        })
        .join("");
}

async function fetchProjects({ url = "./data/projects.json", simulateEmpty = false } = {}) {
    setButtonsDisabled(true);
    showView("loading");
    endpointLabel.textContent = simulateEmpty ? "GET ./data/projects.json (empty)" : `GET ${url}`;

    try {
        await wait(700);

        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: Could not find "${url}"`);
        }

        const data = await response.json();
        const projects = simulateEmpty ? [] : data;

        if (projects.length === 0) {
            showView("empty");
            return;
        }

        renderProjects(projects);
        showView("success");
    } catch (error) {
        errorMessage.textContent = error.message;
        showView("error");
    } finally {
        setButtonsDisabled(false);
    }
}

loadValidBtn.addEventListener("click", () => {
    fetchProjects({ url: "./data/projects.json" });
});

loadEmptyBtn.addEventListener("click", () => {
    fetchProjects({ url: "./data/projects.json", simulateEmpty: true });
});

loadErrorBtn.addEventListener("click", () => {
    fetchProjects({ url: "./data/missing-projects.json" });
});

reloadFromEmptyBtn.addEventListener("click", () => {
    fetchProjects({ url: "./data/projects.json" });
});

retryBtn.addEventListener("click", () => {
    fetchProjects({ url: "./data/projects.json" });
});

fetchProjects();
