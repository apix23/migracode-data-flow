import { BASE_URL, TOKEN } from "../api.const";

class FilmList extends HTMLElement {
  constructor() {
    super();

    this.state = {
      films: [],
      favourites: [],
      loading: false,
      error: null,
    };
  }
  render() {
    if (this.state.loading) {
      this.innerHTML = "<p>Films are loading...</p>";
    } else {
      this.innerHTML = "<film-form></film-form>";

      this.state.films.forEach((film) => {
        const filmCard = this.createCard(film);

        return this.append(filmCard);
      });
    }
  }

  async fetchFilms() {
    this.state.loading = true;
    this.render();
    try {
      const response = await fetch(BASE_URL + "/films");

      if (!response.ok) {
        throw new Error("Error fetching films");
      }

      const films = await response.json();
      this.state.films = films;
    } catch (error) {
      this.state.error = error;
    }

    this.state.loading = false;
    this.render();
  }

  createCard(film) {
    const filmCard = document.createElement("film-card");

    filmCard.setAttribute("title", film.title);
    filmCard.setAttribute("director", film.director);
    filmCard.setAttribute("duration", film.duration);

    return filmCard;
  }

  connectedCallback() {
    this.fetchFilms();
    this.fetchFavourites();
  }
}

customElements.define("film-list", FilmList);
