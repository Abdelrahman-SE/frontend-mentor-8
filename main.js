const resultsWrapper = document.querySelector(".results-wrapper");
let cssStyles = ["reaction", "memory", "verbal", "visual"];

async function loadResults() {
  try {
    const response = await fetch("./data.json");

    if (!response.ok) {
      throw new Error("Failed to load data");
    }

    const data = await response.json();

    data.forEach((item, i) => {
      const listItem = document.createElement("div");

      const childDiv_1 = document.createElement("div");
      const img = document.createElement("img");
      const categoryText = document.createElement("p");

      const childDiv_2 = document.createElement("div");
      const scoreText = document.createElement("span");

      listItem.classList.add("list-item", cssStyles[i]);

      img.src = item.icon;
      categoryText.innerHTML = item.category;
      childDiv_1.append(img, categoryText);

      scoreText.innerHTML = item.score;
      childDiv_2.append(scoreText, " / 100");

      listItem.append(childDiv_1, childDiv_2);
      resultsWrapper.appendChild(listItem);
    });
  } catch (error) {
    console.error("Error loading results:", error);
  }
}

loadResults();
