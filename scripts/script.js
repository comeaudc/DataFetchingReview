// (async function getInitialData() {
//   try {
//     let res = await fetch("https://api.jikan.moe/v4/anime");
//     res = await res.json();
//     displayDropDown(res.data);
//   } catch (err) {
//     console.error(`❌ ${err.message}`);
//   }
// })();

(async function getInitialData() {
  try {
    let res = await axios.get("https://api.jikan.moe/v4/anime");
    displayDropDown(res.data.data);
  } catch (err) {
    console.error(`❌ ${err.message}`);
  }
})();

const gallery = document.getElementById("gallery");
gallery.addEventListener("click", handleSearch);

function displayDropDown(arr) {
  for (let anime of arr) {
    let card = document.createElement("div");
    let img = document.createElement("img");
    let title = document.createElement("h3");
    let desc = document.createElement("p");

    title.textContent = anime.title;

    img.setAttribute("src", anime.images.jpg.image_url);
    card.setAttribute("name", anime.mal_id);
    desc.textContent = anime.synopsis;
    card.append(title, img, desc);
    card.classList.add("card");

    gallery.appendChild(card);
  }
}

async function handleSearch(e) {
  let id = e.target.attributes.name.value;

  try {
    let res = await axios.get(`https://api.jikan.moe/v4/anime/${id}/full`);
    console.log(res.data.data.trailer.embed_url);
    let vid = document.createElement("div");

    vid.innerHTML = `<iframe width="560" height="315" src=${res.data.data.trailer.embed_url} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;

    while (gallery.firstChild) {
      gallery.removeChild(gallery.firstChild);
    }

    gallery.appendChild(vid);
  } catch (err) {
    console.error(err.message);
  }
}
