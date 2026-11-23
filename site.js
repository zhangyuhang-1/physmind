"use strict";

const benchmark = globalThis.benchmark;
const byId = (id) => document.getElementById(id);

function projectLink(value, protocols = ["https:", "http:"]) {
  if (!value) return null;
  try {
    const url = new URL(value, document.baseURI);
    return protocols.includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function showLink(anchor, url) {
  if (!url) return;
  anchor.href = url;
  anchor.hidden = false;
}

document.title = `${benchmark.name} | Benchmark`;
document.querySelector('meta[name="description"]').content = benchmark.description;
document.querySelectorAll("[data-project-name]").forEach((node) => {
  node.textContent = benchmark.name;
});
byId("project-description").textContent = benchmark.description;
byId("overview-copy").textContent = benchmark.overview || "The benchmark description is in preparation.";
if (benchmark.team.length) {
  const team = byId("project-team");
  team.textContent = benchmark.team.join(" · ");
  team.hidden = false;
}
showLink(byId("contact-link"), projectLink(benchmark.contact, ["https:", "http:", "mailto:"]));

const taskSearch = byId("task-search");
const taskCategory = byId("task-category");
const taskGrid = byId("task-grid");

function renderTasks() {
  const query = taskSearch.value.trim().toLocaleLowerCase();
  const category = taskCategory.value;
  const filtered = benchmark.tasks.filter((task) => {
    const searchableText = [task.name, task.category, task.description].join(" ").toLocaleLowerCase();
    return (!category || task.category === category) && searchableText.includes(query);
  });
  taskGrid.replaceChildren(...filtered.map((task) => {
    const card = element("article", "", "panel task-card");
    if (task.category) card.append(element("p", task.category, "eyebrow"));
    card.append(element("h3", task.name));
    if (task.description) card.append(element("p", task.description));
    const url = projectLink(task.url);
    if (url) {
      const link = element("a", "Task details", "text-link");
      link.href = url;
      link.setAttribute("aria-label", `Task details for ${task.name}`);
      card.append(link);
    }
    return card;
  }));
  byId("task-empty").hidden = filtered.length > 0;
  byId("task-status").textContent = `${filtered.length} of ${benchmark.tasks.length} tasks shown.`;
}

if (benchmark.tasks.length) {
  byId("task-tools").hidden = false;
  byId("task-empty-title").textContent = "No matching tasks";
  byId("task-empty-message").textContent = "Try another search or category.";
  const categories = [...new Set(benchmark.tasks.map((task) => task.category).filter(Boolean))].sort();
  categories.forEach((category) => {
    const option = element("option", category);
    option.value = category;
    taskCategory.append(option);
  });
  taskSearch.addEventListener("input", renderTasks);
  taskCategory.addEventListener("change", renderTasks);
  renderTasks();
}

const evaluation = benchmark.evaluation;
byId("protocol-copy").textContent = evaluation.description || "The evaluation protocol and scoring details are in preparation.";
showLink(byId("protocol-link"), projectLink(evaluation.protocolUrl));

const results = evaluation.results.filter(({ score }) => Number.isFinite(score))
  .sort((a, b) => evaluation.higherIsBetter ? b.score - a.score : a.score - b.score);
if (results.length) {
  byId("leaderboard-empty").hidden = true;
  byId("leaderboard-data").hidden = false;
  byId("metric-label").textContent = evaluation.metric || "Score";
  byId("leaderboard-caption").textContent = evaluation.higherIsBetter ? "Higher scores rank first." : "Lower scores rank first.";

  let rank = 1;
  results.forEach((result, index) => {
    if (index > 0 && result.score !== results[index - 1].score) rank = index + 1;
    const row = element("tr");
    const model = element("th");
    model.scope = "row";
    const reference = projectLink(result.reference);
    if (reference) {
      const link = element("a", result.model, "text-link");
      link.href = reference;
      model.append(link);
    } else {
      model.textContent = result.model;
    }
    row.append(element("td", String(rank)), model, element("td", String(result.score)));
    byId("leaderboard-rows").append(row);
  });
}

const resources = [
  { key: "paper", name: "Paper" },
  { key: "code", name: "Code" },
  { key: "data", name: "Dataset" },
];
resources.forEach(({ key, name }) => {
  const item = element("li", "", "resource");
  item.append(element("h3", name));
  const url = projectLink(benchmark.resources[key]);
  if (url) {
    const link = element("a", `Open ${name.toLowerCase()}`, "text-link");
    link.href = url;
    item.append(link);
  } else {
    item.append(element("p", "Link pending"));
  }
  byId("resource-grid").append(item);
});
