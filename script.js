const API_KEY = '849c165f';

const searchInput = document.querySelector('#searchInput');

const searchForm = document.querySelector('#searchForm');

const sortSelect = document.querySelector('#sortSelect');

const moviesGrid = document.querySelector('#moviesGrid');

const resultsInfo = document.querySelector('#resultsInfo');

let currentMovies = [];






function searchMovies(searchTerm) {
searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const searchTerm = searchInput.value.trim();
  if (searchTerm) {
    fetchMovies(searchTerm);
  }

}

);}

async function fetchMovies(searchTerm) {
  showSkeleton();
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`,
  );
  const data = await response.json();
  if (data.Response === "True") {
    currentMovies = data.Search;
    resultsInfo.textContent = `Showing: ${searchTerm}`;
    sortSelect.value = "default";
    displayMovies(currentMovies);
  } else {
    resultsInfo.textContent = `Showing: ${searchTerm}`;
    moviesGrid.innerHTML = "<p>No movies found.</p>";
    
  }
  
}

function showSkeleton() {
  const skeletons = Array(10).fill(0)
    .map(
      () => `
        <div class="movie-card movie-card--skeleton">
          <div class="movie-card__img"></i></div>
          <h2 class="movie-card__title"></h2>
          <p class="movie-card__year"></p>
          <i class="fa-solid fa-spinner"></i>
        </div>
      `,
    )
    .join("");

  moviesGrid.innerHTML = skeletons;
}

function displayMovies(movies) {
  const movieResult = movies
    
    .map((movie) => {
      const poster = movie.Poster !== "N/A" ? movie.Poster : "";
      return `
        <div class="movie-card">
          ${poster ? `<img class="movie-card__img" src="${poster}" alt="Movie Poster<br>Not Available">` : ""}
          <h2 class="movie-card__title">${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p>
        </div>
      `;
    })
    .join("");

  moviesGrid.innerHTML = movieResult;
 


  moviesGrid.querySelectorAll('.movie-card__img').forEach(img => {
    img.addEventListener('error', () => {
      const placeholder = document.createElement('div');
      placeholder.className = 'movie-card__poster-placeholder';
      placeholder.innerHTML = 'Movie Poster<br>Not Available';
      img.replaceWith(placeholder);
    });
  });
}
sortSelect.addEventListener('change', (e) => {
  sortMovies(e.target.value);
});

function sortMovies(sortType) {
 let sortedMovies = [...currentMovies];
  if (sortType === 'a-z') {console.log(sortedMovies);
    sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
  }
  if (sortType === 'z-a') {
    sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
  }
  if (sortType === 'newest') {
    sortedMovies.sort((a, b) => Number(b.Year) - Number(a.Year));
  }
  if (sortType === 'oldest') {
    sortedMovies.sort((a, b) => Number(a.Year) - Number(b.Year));
  }
  
  return displayMovies(sortedMovies);
  
}


searchMovies();

const movieHTML = getMovies()
  .map(movie => {
    return `<div class="movie-card">
          <img
            class="movie-card__img"
            src="${movie.Poster}"
            alt=""
          />
          <h2 class="movie-card__title">${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p>
        </div>
      `
  } )
  .join('');
  moviesGrid.innerHTML = movieHTML;

function getMovies(){
  return [
    {
      Title: "The Avengers",
      Year: "2012",
      Poster: "https://m.media-amazon.com/images/M/MV5BNGE0YTVjNzUtNzJjOS00NGNlLTgxMzctZTY4YTE1Y2Y1ZTU4XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
    },
    {
      Title: "Avengers: Endgame",
      Year: "2019",
      Poster: "https://m.media-amazon.com/images/M/MV5BMWEyNDM2ZmQtMmFkNi00MTQ1LTk1MjItMzdlZGJlYmIyYzZlXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
    },
    {
      Title: "Avengers: Infinity War",
      Year: "2018",
      Poster: "https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_QL75_UX380_CR0,0,380,562_.jpg"
    },
    {
      Title: "Avengers: Age of Ultron",
      Year: "2015",
      Poster: "https://m.media-amazon.com/images/M/MV5BODBhYTg1NGQtNGVmNS00ZTdiLThjYTYtZDFkNzRiNTZmNDZjXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
    },
    {
      Title: "The Avengers",
      Year: "1998",
      Poster: "https://m.media-amazon.com/images/M/MV5BZTA4ZmZlZWQtZDRlYS00ZWZhLTk0MzEtYjExMGIzMTBlZDNlXkEyXkFqcGc@._V1_SX300.jpg"
    },
    
  ]
}



