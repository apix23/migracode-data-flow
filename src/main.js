import "./style.css";

import "./components/film-card";
import "./components/film-list";
import "./components/film-form";

const state = {
  films: [
    {
      title: "Killing of Flower Moon",
      director: "Martin Scorsese",
      times: ["15:35"],
      certificate: "15",
      duration: 112,
    },
    {
      title: "Typist Artist Pirate King",
      director: "Carol Morley",
      times: ["15:00", "20:00"],
      certificate: "12A",
      duration: 108,
    },
  ],
  searchTerm: "",
};

function createCard(film) {
  const filmCard = document.createElement("film-card");

  filmCard.setAttribute("title", film.title);
  filmCard.setAttribute("director", film.director);
  filmCard.setAttribute("duration", film.duration);

  return filmCard;
}

function render() {
  const main = document.querySelector("main");
  main.innerHTML = "";

  // Filter using state
  const filtered = state.films.filter((film) =>
    film.title.toLowerCase().includes(state.searchTerm.toLowerCase()),
  );

  filtered.forEach((film) => {
    main.append(createCard(film));
  });
}

const handleInput = (event) => {
  state.searchTerm = event.target.value;

  render();
};

const searchBox = document.getElementById("search");
searchBox.addEventListener("input", handleInput);

render();
