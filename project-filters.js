const filterBar = document.querySelector(".project-filter-bar");
const filterButtons = filterBar.querySelectorAll("[data-filter]");
const filterStatus = filterBar.querySelector(".project-filter-status");
const groups = Array.from(document.querySelectorAll("#project-list > details"), (disclosure) => ({
  disclosure,
  projects: Array.from(disclosure.querySelectorAll("article"), (card) => ({
    card,
    tags: Array.from(card.querySelectorAll("[data-project-tag]"), (tag) => tag.dataset.projectTag),
  })),
}));

function filterProjects(activeButton) {
  const filter = activeButton.dataset.filter;
  let visibleCount = 0;

  for (const { disclosure, projects } of groups) {
    let groupCount = 0;
    for (const { card, tags } of projects) {
      const matches = filter === "all" || tags.includes(filter);
      card.hidden = !matches;
      if (matches) groupCount += 1;
    }
    disclosure.hidden = groupCount === 0;
    if (groupCount > 0) disclosure.open = true;
    visibleCount += groupCount;
  }

  for (const button of filterButtons) {
    button.setAttribute("aria-pressed", String(button === activeButton));
  }

  filterStatus.textContent = `${visibleCount} ${visibleCount === 1 ? "project" : "projects"}`;
}

for (const button of filterButtons) {
  button.addEventListener("click", () => filterProjects(button));
}

filterProjects(filterBar.querySelector("[data-filter='all']"));
filterBar.hidden = false;
