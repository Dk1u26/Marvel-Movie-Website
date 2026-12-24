var swiper = new Swiper('.home', {
    spaceBetween: 30,
    centeredSlides: true,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
});
if (typeof Swiper !== "undefined" && document.querySelector(".home")) {
  var swiper = new Swiper('.home', {
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: {
          delay: 2500,
          disableOnInteraction: false,
      },
      pagination: {
          el: '.swiper-pagination',
          clickable: true,
      },
  });
}
var topBtn = document.querySelector(".top-btn");
window.onscroll = function() {
  if (topBtn) {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 50) {
      topBtn.style.display = "block";
    } else {
      topBtn.style.display = "none";
    }
  }
};
if (topBtn) {
  topBtn.onclick = function() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
}

const myList = [
  { title: "Iron Man", page: "coursework2movies.html"},
  { title: "The Incredible Hulk", page: "coursework2movies.html"},
  { title: "Iron Man 2", page: "coursework2movies.html"},
  { title: "Thor", page: "coursework2movies.html"},
  { title: "Captain America: The First Avenger", page: "coursework2movies.html"},
  { title: "The Avengers", page: "coursework2movies.html"},
  { title: "Iron Man 3 ", page: "coursework2movies.html"},
  { title: "Thor: The Dark World ", page: "coursework2movies.html"},
  { title: "Captain America: The Winter Soldier ", page: "coursework2movies.html"},
  { title: "Guardians of the Galaxy", page: "coursework2movies.html"},
  { title: "Avengers: Age of Ultron ", page: "coursework2movies.html"},
  { title: "Ant-Man", page: "coursework2movies.html"},
  { title: "Captain America: Civil War", page: "coursework2movies.html"},
  { title: "Doctor Strange", page: "coursework2movies.html"},
  { title: "Guardians of the Galaxy Vol. 2", page: "coursework2movies.html"},
  { title: "Spider-Man: Homecoming", page: "coursework2movies.html"},
  { title: "Thor: Ragnarok", page: "coursework2movies.html"},
  { title: "Black Panther", page: "coursework2movies.html"},
  { title: "Avengers: Infinity War", page: "coursework2movies.html"},
  { title: "Ant-Man and the Wasp", page: "coursework2movies.html"},
  { title: "Captain Marvel", page: "coursework2movies.html"},
  { title: "Avengers: Endgame", page: "coursework2movies.html"},
  { title: "Spider-Man: Far From Home", page: "coursework2movies.html"},
  { title: "Black Widow", page: "coursework2movies.html"},
  { title: "Shang-Chi and the Legend of the Ten Rings", page: "coursework2movies.html"},
  { title: "Eternals", page: "coursework2movies.html"},
  { title: "Spider-Man: No Way Home", page: "coursework2movies.html"},
  { title: "Doctor Strange in the Multiverse of Madness", page: "coursework2movies.html"},
  { title: "Thor: Love and Thunder", page: "coursework2movies.html"},
  { title: "Black Panther: Wakanda Forever", page: "coursework2movies.html"},
  { title: "Ant-Man and the Wasp: Quantumania", page: "coursework2movies.html"},
  { title: "Guardians of the Galaxy Vol. 3", page: "coursework2movies.html"},
  { title: "The Marvels", page: "coursework2movies.html"},
  { title: "Deadpool & Wolverine ", page: "coursework2movies.html"},
  { title: "Captain America: Brave New World", page: "coursework2movies.html"},
  { title: "Thunderbolts", page: "coursework2movies.html" },
  { title: "Fantastic Four: First Steps", page: "coursework2movies.html"},
  { title: "Spider-Man: Brand New Day", page: "coursework2movies.html"},
  { title: "Avengers: Doomsday", page: "coursework2movies.html"},

  { title: "Agents of S.H.I.E.L.D.", page: "coursework2tvshows.html"},
  { title: "Daredevil", page: "coursework2tvshows.html"},
  { title: "Jessica Jones", page: "coursework2tvshows.html"},
  { title: "Luke Cage", page: "coursework2tvshows.html"},
  { title: "Iron Fist", page: "coursework2tvshows.html"},
  { title: " The Defenders", page: "coursework2tvshows.html"},
  { title: "Inhumans", page: "coursework2tvshows.html"},
  { title: "  The Punisher", page: "coursework2tvshows.html"},
  { title: " Runaways", page: "coursework2tvshows.html"},
  { title: " Cloak & Dagger", page: "coursework2tvshows.html"},
  { title: " The Falcon and the Winter Soldier", page: "coursework2tvshows.html"},
  { title: "WandaVision", page: "coursework2tvshows.html"},
  { title: " Loki", page: "coursework2tvshows.html"},
  { title: "What If...?", page: "coursework2tvshows.html"},
  { title: " Hawkeye", page: "coursework2tvshows.html"},
  { title: "  She Hulk: Attorney at Law", page: "coursework2tvshows.html"},
  { title: "  Moon Knight", page: "coursework2tvshows.html"},
  { title: "Ms. Marvel", page: "coursework2tvshows.html"},
  { title: " Secret Invasion", page: "coursework2tvshows.html"},
  { title: "  Ironheart", page: "coursework2tvshows.html"},
  { title: "  The Guardians of the Galaxy Holiday Special", page: "coursework2tvshows.html"},
  { title: " I Am Groot", page: "coursework2tvshows.html"},
  { title: " Agatha All Along", page: "coursework2tvshows.html"},
  { title: "  Echo", page: "coursework2tvshows.html"},
  { title: "  Daredevil: Born Again", page: "coursework2tvshows.html"},
  { title: "Werewolf by Night", page: "coursework2tvshows.html"},
  { title: " VisionQuest", page: "coursework2tvshows.html"},
  { title: " Wonder Man", page: "coursework2tvshows.html"},
  { title: "  X-Men '97", page: "coursework2tvshows.html"},
  { title: "  Marvel Zombies", page: "coursework2tvshows.html"},
  { title: " Eyes of Wakanda", page: "coursework2tvshows.html"},
  { title: "  Spider-Noir", page: "coursework2tvshows.html"}
];

const searchBox = document.querySelector(".search-box");
if (searchBox) {
  const searchInput = searchBox.querySelector("input");

  const resultsBox = document.createElement("div");
  resultsBox.className = "results-box";
  searchBox.appendChild(resultsBox);

  searchInput.addEventListener("input", function () {
    const typedText = searchInput.value.toLowerCase(); 
    resultsBox.innerHTML = "";
    if (typedText === "") {
      resultsBox.style.display = "none";
      filterCards("");
      return;
    }
    const matches = myList.filter(function (item) {
      return item.title.toLowerCase().includes(typedText);
    });
    if (matches.length === 0) {
      resultsBox.innerHTML = "<p class='no-match'>Nothing found</p>";
    } else {
      matches.forEach(function (item) {
        const cleanTitle = item.title.trim();
        resultsBox.innerHTML += `<a href="${item.page}" class="search-link" data-title="${cleanTitle}">${cleanTitle}</a>`;
      });

      document.querySelectorAll(".search-link").forEach(function (link) {
        link.addEventListener("click", function (event) {
          event.preventDefault();
          const chosenTitle = this.getAttribute("data-title");
          const targetPage = this.getAttribute("href");
          const cardsOnPage = document.querySelectorAll(".movie-card, .game-card");

          searchInput.value = chosenTitle;
          resultsBox.style.display = "none";

          if (cardsOnPage.length > 0) {
            filterCards(chosenTitle);
          } else {
            localStorage.setItem("savedSearch", chosenTitle);
            window.location.href = targetPage;
          }
        });
      });
    }
    resultsBox.style.display = "block";
    filterCards(typedText);
  });
  searchBox.addEventListener("submit", function (event) {
    event.preventDefault();

    const typedText = searchInput.value.toLowerCase().trim();
    if (typedText === "") return;

    const firstMatch = myList.find(function (item) {
      return item.title.toLowerCase().includes(typedText);
    });
    const cardsOnPage = document.querySelectorAll(".movie-card, .game-card");
    if (cardsOnPage.length > 0) {
      filterCards(typedText);
      resultsBox.style.display = "none";
    } else if (firstMatch) {
      localStorage.setItem("savedSearch", firstMatch.title.trim());
      window.location.href = firstMatch.page;
    }
  });
  document.addEventListener("click", function (event) {
    if (!searchBox.contains(event.target)) {
      resultsBox.style.display = "none";
    }
  });
  const savedSearch = localStorage.getItem("savedSearch");
  if (savedSearch) {
    searchInput.value = savedSearch;
    filterCards(savedSearch);
    localStorage.removeItem("savedSearch");
  }
}

function filterCards(word) {
  const allCards = document.querySelectorAll(".movie-card, .game-card");
  allCards.forEach(function (card) {
    const cardText = card.textContent.toLowerCase();
    if (cardText.includes(word.toLowerCase())) {
      card.style.display = "flex"; 
    } else {
      card.style.display = "none"; 
    }
  });
}
