fetch("https://jsonplaceholder.typicode.com/todos/")
  .then((response) => response.json())
  .then((todo) => {
    todo.forEach((element) => {
      let container = document.querySelector(".container");
      let card = document.createElement("div");
      let h1 = document.createElement("h1");
      let para = document.createElement("p");
      let checkBox = document.createElement("input");
      let lable = document.createElement("label");

      checkBox.setAttribute("type", "checkbox");
      h1.innerText = element.title;
      para.innerText =
        "Lorem ipsum dolor sit amet consectetur adipisicing elit";
      lable.innerText = "Task Completed";

      container.style.display = "flex";
      container.style.flexWrap = "wrap";
      container.style.gap = "20px";
      container.style.color = "white";
      container.style.justifyContent = "center";
      card.style.width = "250px";
      card.style.padding = "12px";
      card.style.background = "#020024";
      card.style.background = "rgba(18, 85, 80, 1)";
      card.style.borderRadius = "8px";

      checkBox.checked = element.completed;

      checkBox.addEventListener("change", () => {
        if (checkBox.checked) {
          h1.classList.add("completed");
        } else {
          h1.classList.remove("completed");
        }
      });

      card.appendChild(h1);
      card.appendChild(para);
      card.appendChild(checkBox);
      card.appendChild(lable);
      container.appendChild(card);
    });
  });
