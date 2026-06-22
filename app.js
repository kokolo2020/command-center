const navItems = document.querySelectorAll(".nav-item");
const mobileItems = document.querySelectorAll(".mobile-nav button");
const commands = document.querySelectorAll(".command");
const tasks = document.querySelectorAll(".task input");

function activate(items, selected) {
  items.forEach((item) => item.classList.toggle("active", item === selected));
}

navItems.forEach((item) => {
  item.addEventListener("click", () => activate(navItems, item));
});

mobileItems.forEach((item) => {
  item.addEventListener("click", () => activate(mobileItems, item));
});

commands.forEach((item) => {
  item.addEventListener("click", () => activate(commands, item));
});

tasks.forEach((task) => {
  task.addEventListener("change", () => {
    task.closest(".task").classList.toggle("done", task.checked);
  });
});
