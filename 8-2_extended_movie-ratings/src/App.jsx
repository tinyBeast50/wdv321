import { useEffect, useState } from 'react'
import './App.css'
import MovieList from './components/MovieList';
 
function App() {
 
  const [movies, setMovies] = useState([
    { id: 1, title: "Inception", rating: 0, watched: false },
    { id: 2, title: "The Matrix", rating: 0, watched: false }
  ]);

  const [newMovieTitle, setNewMovieTitle] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    console.log(movies);
  }, [movies]);

   useEffect(() => {
    console.log("Movie Title Input: " + newMovieTitle);
  }, [newMovieTitle]);
 
  const handleIncreaseRating = (movie) => {
    setMovies((currentMovies) =>
      currentMovies.map((currentMovie) =>
        currentMovie.id === movie.id ?
          { ...currentMovie, rating: currentMovie.rating + 1 }
        : currentMovie
      )
    )
  }
 
  const handleDecreaseRating = (movie) => {
    if(movie.rating === 0) {
      alert('Stars cannot be negative');
    } else {
      setMovies((currentMovies) =>
        currentMovies.map((currentMovie) =>
          currentMovie.id === movie.id
            ? { ...currentMovie, rating: currentMovie.rating - 1 }
            : currentMovie
        )
      )
    }
  }

  const handleResetRating = (movie) => {
      setMovies((currentMovies) =>
        currentMovies.map((currentMovie) =>
          currentMovie.id === movie.id
            ? { ...currentMovie, rating: 0 }
            : currentMovie
    )
  )
};

//Toggle watched status
const handleToggleWatched = (movie) => {
  setMovies((currentMovies) =>
  currentMovies.map((currentMovie) =>
    currentMovie.id === movie.id
  ? { ...currentMovie, watched: !currentMovie.watched }
  :currentMovie
  )
)
}
const handleAddMovie = (event) => {
  event.preventDefault();
  
  const title = newMovieTitle.trim();
  
  if(title === '') {
    alert('Please enter a movie Title');
      return;
  }
    
    setMovies([...movies, { 
      id: Date.now(), 
      title: title, 
      rating: 0,
    watched: false
  }]);

  setNewMovieTitle('');
    setErrror('')
  }

  return (
    <div>
      <h1>Movie Ratings</h1>
      <input 
      id="movie-title" 
      type="text" 
      placeholder="Enter a movie title" 
      value={newMovieTitle}
      onChange={(event) => setNewMovieTitle(event.target.value)}
      />
      <button type="button" onClick={handleAddMovie}>Add Movie</button>
 
 {error && <p className="error">{error}</p>} 
  
      <MovieList
        movies={movies}
        onIncreaseRating={handleIncreaseRating}
        onDecreaseRating={handleDecreaseRating}
        onResetRating={handleResetRating}
        onToggleWatched={handleToggleWatched}
      />
    </div>
  )
}
 
export default App
 