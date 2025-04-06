import MovieCard from "../components/MovieCard";

function Home() {
    const movies = [
        {
            id: 1,
            title: "Movie 1",
            release_date: "2023-10-01",
        },
        {
            id: 2,
            title: "Movie 2",
            release_date: "2023-10-02",
        },
        {
            id: 3,
            title: "Movie 3",
            release_date: "2023-10-03",
        },
    ]
    return (
        <div className="home">
            <div className="movies-grid">
                {movies.map(movie => <MovieCard movie={movie} key={movie.id}/>)}
            </div>
        </div>
    );
}

export default Home;