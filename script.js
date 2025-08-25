import { API } from "./env.js";

const url = `https://newsapi.org/v2/everything?q=tesla&from=2025-07-25&sortBy=publishedAt&apiKey=${API}`;
const main = document.getElementById("main");

async function getNews() {
  const cached = localStorage.getItem("teslaNews");
  if (cached) {
    return JSON.parse(cached);
  }

  const data = await fetch(url);
  const resData = await data.json();

  const articles = resData.articles || [];
  localStorage.setItem("teslaNews", JSON.stringify(articles));
  return articles;
}

function renderNews(news) {
  news.forEach(a => {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = a.urlToImage || "";
    img.alt = a.title || "";

    const title = document.createElement("h3");
    title.textContent = a.title || "";

    const author = document.createElement("p");
    author.className = "author";
    author.textContent = a.author || "לא ידוע";

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(author);

    const hiddenPart = document.createElement("div");
    hiddenPart.className = "hidden-part";
    hiddenPart.style.display = "none";

    const description = document.createElement("p");
    description.textContent = a.description || "";

    hiddenPart.appendChild(description);
    card.appendChild(hiddenPart);

    card.addEventListener("click", () => {
      hiddenPart.style.display = hiddenPart.style.display === "none" ? "block" : "none";
    });

    main.appendChild(card);
  });
}

getNews().then(renderNews);
