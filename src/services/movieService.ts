import type {Movie} from "@/types/movie"

interface MoviesResponse {
    results: Movie[]
}


export async function fetchMovies(query: string): Promise<Movie[]> {
    const param = new URLSearchParams ({query})

    const res = await fetch(`https://api.themoviedb.org/3/search/movie?${param}`, 
        {headers: {
  Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
},})

if (!res.ok) {
    throw new Error('Request failed: {res.status}')
}
 const data: MoviesResponse = await res.json()
 return data.results
}