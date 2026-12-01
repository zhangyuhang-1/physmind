"use strict";

const benchmark = globalThis.benchmark;
const projectRoot = new URL("../", document.currentScript.src);
const currentPath = location.pathname.replace(/\/index\.html$/, "/");
const taskGroups = new Map();
for (const task of benchmark.tasks) {
  if (task.platform !== "Simulation" || !task.url) continue;
  const category = task.category || "Other Tasks";
  if (!taskGroups.has(category)) taskGroups.set(category, []);
  taskGroups.get(category).push(task);
}

document.title += " | " + benchmark.name;
document.querySelectorAll("[data-project-name]").forEach((name) => {
  name.textContent = benchmark.name;
});

function docElement(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}

const taskSpecs = document.querySelector(".doc-specs");
if (taskSpecs) {
  const currentTask = benchmark.tasks.find(({ url }) => url && new URL(url, projectRoot).pathname === currentPath);
  if (currentTask?.category) {
    const category = docElement("div");
    category.append(docElement("dt", "Category"), docElement("dd", currentTask.category));
    taskSpecs.prepend(category);
  }
}

function docLink(label, path, markCurrent = false) {
  const node = docElement("a", label);
  const url = new URL(path, projectRoot);
  node.href = url.href;
  if (markCurrent && url.origin === location.origin && url.pathname === currentPath && !url.hash) {
    node.setAttribute("aria-current", "page");
  }
  return node;
}

function directoryGroup(title, entries, headingTag = "h2") {
  const section = docElement("section");
  section.className = "doc-directory-group";
  section.append(docElement(headingTag, title));
  const list = docElement("ul");
  for (const [label, path] of entries) {
    const item = docElement("li");
    item.append(docLink(label, path, true));
    list.append(item);
  }
  section.append(list);
  return section;
}

function navigationPanel(label, contents, open) {
  const panel = docElement("details");
  panel.open = open;
  panel.append(docElement("summary", label), contents);
  return panel;
}

const directory = docElement("nav");
directory.setAttribute("aria-label", "Documentation directory");
const simulation = directoryGroup("Simulation Tasks", [["Overview", "doc/sim-tasks/"]]);
const sortedTaskGroups = [...taskGroups].sort(([first], [second]) => first.localeCompare(second));
for (const [category, tasks] of sortedTaskGroups) {
  simulation.append(directoryGroup(category, tasks.map(({ name, url }) => [name, url]), "h3"));
}

directory.append(
  directoryGroup("Home", [["Overview", "doc/"]]),
  directoryGroup("Usage", [
    ["Overview", "doc/#usage"],
    ["Install & Download", "doc/#install"],
    ["Configurations", "doc/#configurations"],
    ["Quick Evaluation", "doc/#quick-evaluation"],
  ]),
  directoryGroup("Common Issues", [["Overview", "doc/#common-issues"]]),
  simulation,
  directoryGroup("Real Robot Tasks", [["Overview", "doc/#real-robot-tasks"]]),
  directoryGroup("Community", [["Overview", "doc/#community"]]),
  directoryGroup("Leaderboard", [["View leaderboard", "#leaderboard"]]),
);
const wideLayout = matchMedia("(min-width: 60rem)").matches;
document.querySelector("[data-doc-sidebar]").append(navigationPanel("Documentation", directory, wideLayout));

const toc = docElement("nav");
toc.setAttribute("aria-label", "On this page");
for (const heading of document.querySelectorAll("main h2[id]")) {
  const anchor = docElement("a", heading.textContent);
  anchor.href = "#" + heading.id;
  toc.append(anchor);
}
document.querySelector("[data-doc-toc]").append(navigationPanel("On this page", toc, wideLayout));

const catalog = document.querySelector("[data-simulation-catalog]");
if (catalog) {
  for (const [category, tasks] of sortedTaskGroups) {
    const section = docElement("section");
    section.append(docElement("h3", category));
    const list = docElement("ul");
    for (const task of tasks) {
      const item = docElement("li");
      item.append(docLink(task.name, task.url), docElement("p", task.description));
      list.append(item);
    }
    section.append(list);
    catalog.append(section);
  }
  if (!taskGroups.size) catalog.append(docElement("p", "The simulation task catalog is in preparation."));
}

for (const panel of document.querySelectorAll(".doc-layout-replay, .doc-comparison")) {
  panel.addEventListener("toggle", () => {
    if (!panel.open) panel.querySelectorAll("video").forEach((video) => video.pause());
  });
}
