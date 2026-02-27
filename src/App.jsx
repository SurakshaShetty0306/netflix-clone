import { useState,useEffect } from "react";
import "./App.css";
function App(){
  const[movies,setMovies]=useState([]);
  const[loading,setLoading]=useState(true);
  const[search,setSearch]=useState("batman");
  const[error,setError]=useState("");

  const fetchMovies = (query) => {
  setLoading(true);

  fetch(`https://www.omdbapi.com/?apikey=5f825d74&s=${query}`)
    .then((response) => response.json())
    .then((data) => {
      if (data.Response === "True") {
        setMovies(data.Search);
        setError("");
      } else {
        setMovies([]);
        setError(data.Error);
      }
      setLoading(false);
    })
    .catch((err) => {
      setError("Something went wrong. API blocked in production.");
      setLoading(false);
    });
};

 const handleSearch=()=>{
   fetchMovies(search);
};


useEffect(()=>{
  fetchMovies(search);
},[]);

return (
  <div>
    <input
    type="text"
    placeholder="Search Movies..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    />
    <button onClick={handleSearch}>Search</button>
    <h1>Netflix Clone</h1>

     {loading && <h2>Loading.....</h2>}
     {error && <h2>{error}</h2>}
<div className="movies">
  {movies?.map((movie) => (
  <div key={movie.imdbID}>
    <img src={movie.Poster} alt={movie.Title}/>
    <h3>{movie.Title}</h3>
    <p>{movie.Year}</p>
    </div>
))}
</div>
</div>
);
}
export default App;