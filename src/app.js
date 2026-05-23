import debounce from "../node_modules/lodash.debounce/";

const API_KEY = "55396873-a47aef8e45c54fcf79144888c";
const URL = "https://pixabay.com/api/";
const type = "horizontal";
let page = 1;
let per_page = 12;

const inputRef = document.querySelector('[name="query"]');
const galleryList = document.querySelector(".gallery");
const formRef = document.querySelector(".form");
const loadBtn = document.querySelector(".btn");
let currentSearch = "";

async function getImages(value) {
  const res = await fetch(
    `${URL}?key=${API_KEY}&q=${value}&image_type=${type}&page=${page}&per_page=${per_page}`,
  );
  return res.json();
}

inputRef.addEventListener(
  "input",
  debounce((evt) => {
    galleryList.innerHTML = "";
    const search = evt.target.value.trim();
    currentSearch = evt.target.value.trim();

    getImages(search).then((res) => {
      createImages(res.hits);
    });
  }, 500),
);

function createImages(array) {
  const item = array
    .map(
      ({
        webformatURL,
        largeImageURL,
        likes,
        views,
        comments,
        downloads,
        tags,
      }) => {
        return `<div class="photo-card">
    <img src="${webformatURL}" alt="${tags}" />
    <div class="stats">
        <p class="stats-item">
            <i class="material-icons">thumb_up</i>
            ${likes}
        </p>
        <p class="stats-item">
            <i class="material-icons">visibility</i>
            ${views}
        </p>
        <p class="stats-item">
            <i class="material-icons">comment</i>
            ${comments}
        </p>
        <p class="stats-item">
            <i class="material-icons">cloud_download</i>
            ${downloads}
        </p>
    </div>
</div>`;
      },
    )
    .join("");

  galleryList.insertAdjacentHTML("beforeend", item);
}

formRef.addEventListener("submit", (event) => {
  event.preventDefault();
});

loadBtn.addEventListener("click", () => {
  page += 1;
  getImages(currentSearch).then((res) => {
    const totalPages = Math.ceil(res.totalHits / per_page);
    if (page > totalPages) {
      loadBtn.style.display = "none";
      return;
    } else {
    }
    createImages(res.hits);
  });
});
