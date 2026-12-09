import { useState } from "react";
 
function MovieCard({ movie, onIncreaseRating, onDecreaseRating, onResetRating, onToggleWatched
}) {
  //const [rating, setRating] = useState(0);
 
  return (
    <div>
      <h2>{movie.title}</h2>
      
      <p>Rating: {movie.rating} ⭐</p>

      <p>Status: {movie.watched ? "Watched": 'Not Watched'}</p>
 
      <button onClick={() => onIncreaseRating(movie)}>Add Star</button>
      <button onClick={() => onDecreaseRating(movie)}>Remove Star</button>
      <button onClick={() => onResetRating(movie)}>Reset</button>
      <button onClick={() => onToggleWatched(movie)}>{movie.watched ? 'Mark as Not Watched': "Mark as Watched"}</button>
    </div>
  );
}
 
export default MovieCard;