let missionName = document.querySelector(".todo");
let missionButton = document.querySelector(".todo-button");
const missionMenu = document.querySelector(".todo-menu");

missionButton.addEventListener("click", function () {
  const missionValue = missionName.value.trim();
  if (missionValue === "") return;

  const li = document.createElement("li");
  li.classList.add("listitem");

  li.innerHTML = `
    <div class="text">${missionValue}</div>
    <div class="icons">
      <i class="fa-solid fa-check my-check-mark"></i>
      <i class="fa-solid fa-xmark my-X-mark"></i>
    </div>
  `;

  missionMenu.appendChild(li);

  missionName.value = "";
});
missionMenu.addEventListener("click", function (e) {
  // إذا ضغط المستخدم على أيقونة check
  if (e.target.classList.contains("my-check-mark")) {
    const textDiv = e.target.closest("li").querySelector(".text");
    textDiv.classList.toggle("completed"); // يضيف أو يزيل الكلاس
  }

  // حذف المهمة عند الضغط على X
  if (e.target.classList.contains("my-X-mark")) {
    const li = e.target.closest("li");
    li.remove();
  }
});
