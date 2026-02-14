import { BASE_URL, TOKEN } from "../api.const";

class FilmForm extends HTMLElement {
  connectedCallback() {
    this.render();
  }

  render() {
    this.innerHTML = `
      <form>

        <input
          name="title"
          placeholder="Title"
          required
        />

        <input
          name="director"
          placeholder="Director"
          required
        />

        <input
          name="duration"
          placeholder="Duration"
          required
        />

        <button>Add Film</button>

      </form>
    `;

    this.querySelector("form").addEventListener("submit", (e) => {
      this.handleSubmit(e);
    });
  }

  async handleSubmit(e) {
    e.preventDefault();

    const form = e.target;

    const film = {
      title: form.title.value,
      director: form.director.value,
      duration: form.duration.value,
    };

    try {
      await fetch(BASE_URL + "/films", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + TOKEN,
        },
        body: JSON.stringify(film),
      });

      form.reset();
    } catch {
      alert("Failed to create film");
    }
  }
}

customElements.define("film-form", FilmForm);
