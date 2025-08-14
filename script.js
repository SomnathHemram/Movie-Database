const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input');
const moviesContainer = document.getElementById('movies-container');

const modal = document.getElementById('movie-modal');
const closeBtn = document.querySelector('.close-btn');
const movieDetails = document.getElementById('movie-details');

const API_KEY = 'fe0d419'; // replace

// Fetch movies list
async function fetchMovies(query) {
  const response = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
  const data = await response.json();
  console.log(data);
  return data.Response === "True" ? data.Search : [];
}

// Fetch single movie details
async function fetchMovieDetails(id) {
  const response = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`);
  const data = await response.json();
  return data;
}

function displayMovies(movies) {
  moviesContainer.innerHTML = '';
  if (movies.length === 0) {
    moviesContainer.innerHTML = `<p>No movies found.</p>`;
    return;
  }
  movies.forEach(movie => {
    const movieCard = document.createElement('div');
    movieCard.classList.add('movie-card');
    movieCard.innerHTML = `
      <img src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/200x300?text=No+Image'}" alt="${movie.Title}">
      <h3>${movie.Title}</h3>
    `;
    movieCard.addEventListener('click', async () => {
      const details = await fetchMovieDetails(movie.imdbID);
      showModal(details);
    });
    moviesContainer.appendChild(movieCard);
  });
}

function showModal(details) {
  movieDetails.innerHTML = `
    <h2>${details.Title} (${details.Year})</h2>
    <img src="${details.Poster !== "N/A" ? details.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}" alt="${details.Title}" style="width:200px;">
    <p><strong>Genre:</strong> ${details.Genre}</p>
    <p><strong>Actors:</strong> ${details.Actors}</p>
    <p><strong>Plot:</strong> ${details.Plot}</p>
    <p><strong>IMDB Rating:</strong> ${details.imdbRating}</p>
  `;
  modal.style.display = 'block';
}

// Close modal
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});
window.addEventListener('click', (e) => {
  if (e.target === modal) modal.style.display = 'none';
});

// Search button click
searchBtn.addEventListener('click', async () => {
  const query = searchInput.value.trim();
  if (query) {
    const movies = await fetchMovies(query);
    displayMovies(movies);
  }
});

// Press Enter to search
searchInput.addEventListener('keypress', async (e) => {
  if (e.key === 'Enter') {
    const query = searchInput.value.trim();
    if (query) {
      const movies = await fetchMovies(query);
      displayMovies(movies);
    }
  }
});
