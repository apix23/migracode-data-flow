class FilmCard extends HTMLElement {
  constructor() {
    super();

    // local component state
    this.liked = false;
  }

  render() {
    const title = this.getAttribute("title") ?? "Untitled film";
    const director = this.getAttribute("director") ?? "Unknown director";
    const duration = this.getAttribute("duration");

    this.innerHTML = `
      <article class="card" id="card">
        <h3 class="film-card__title">${title}</h3>
        <p class="film-card__director">Director: ${director}</p>
        ${
          duration
            ? `<p class="film-card__duration">Duration: ${duration} minutes</p>`
            : ""
        }
        <button>${this.liked ? "❤️ Liked" : "🤍 Like"}</button>
      </article>
    `;

    this.querySelector("button").addEventListener("click", () => {
      this.toggleLike();
    });
  }

  toggleLike() {
    this.liked = !this.liked;

    this.render();
  }
  connectedCallback() {
    this.render();
  }
}

customElements.define("film-card", FilmCard);
