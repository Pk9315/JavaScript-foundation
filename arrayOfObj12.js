const movieCollection = [
    {
        name: "Kabhi khushi kabhi gham",
        genre: "Drama",
        boxOffice: 500,
        satelliteRight: 120,
        ottRight: 70,
        musicRight: 20,
    },
    {
        name: "Dilwale Dulhania Le Jayenge",
        genre: "Rommance",
        boxOffice: 550,
        satelliteRight: 130,
        ottRight: 80,
        musicRight: 25,
    },
    {
        name: "3 idiots",
        genre: "comedy",
        boxOffice: 600,
        satelliteRight: 140,
        ottRight: 90,
        musicRight: 30,
    },
    {
        name: "Bajrangi bhaijaan",
        genre: "action",
        boxOffice: 700,
        satelliteRight: 160,
        ottRight: 100,
        musicRight: 40,
    },
    {
        name: "Padmawat",
        genre: "Historical",
        boxOffice: 800,
        satelliteRight: 180,
        ottRight: 110,
        musicRight: 45,
    }
]
console.log(movieCollection)

console.log("===== Movie Cost Card =====")
for(let i = 0; i<movieCollection.length; i++){
    let totalCost = movieCollection[i].boxOffice + movieCollection[i].musicRight + movieCollection[i].satelliteRight
    + movieCollection[i].ottRight

    movieCollection[i].totalCost = totalCost

    generateCostCard(movieCollection[i])
}


function generateCostCard(movie){
    console.log(
        "Name: " + movie.name + "\n" + "Genre: " + movie.genre + "\n" + "Total Cost: " + movie.totalCost + "\n----------"

    )
}

// Generate Movie Report for all the movies

function getExpensiveMovie(moviesReport){
    let expensiveMovie = moviesReport[0]
    for(let i=1; i<moviesReport.length; i++){
        if(moviesReport[i].totalCost > expensiveMovie.totalCost){
            expensiveMovie= moviesReport[i]
        }
    }
    return expensiveMovie
}

function getTotalMoviesCost(movies){
    let totalCostOfMovies = 0
    for(let i=0; i<movies.length; i++){
        totalCostOfMovies += movies[i].totalCost
    }
    return totalCostOfMovies
}
function getCalculateMoviesAverage(movies, collection){
    let totalAverageCollection = 0
    for(let i=0; i<movies.length; i++){
        totalAverageCollection += movies[i][collection]
    }
    return totalAverageCollection / movies.length
}
function generateMovieReport(movies){
    let calculateExpensive = getExpensiveMovie(movies)
    let calculateTotalCost = getTotalMoviesCost(movies)
    let caculateBoxAverage = getCalculateMoviesAverage(movies, "boxOffice")
    let caculateSatelliteAverage = getCalculateMoviesAverage(movies, "satelliteRight")
    let caculateOttAverage = getCalculateMoviesAverage(movies, "ottRight")
    let caculateMusicAverage = getCalculateMoviesAverage(movies, "musicRight")
    
    let report = "====== Movie Report =====" + "\n"
    report += "Most Expensive Movie" + "\n--------\n"
    report += "Name: " + calculateExpensive.name + "\n"
    report += "Genre: " + calculateExpensive.genre + "\n"
    report += "Total Cost: " + calculateExpensive.totalCost + "\n"

    report += "Movies Average" + "\n----------\n"
    report += "Total Cost of All Movies: " + calculateTotalCost + "\n"
    report += "Total Average Cost of all movies: " + calculateTotalCost/movies.length + "\n-------\n"
    report += "Total Box Office Average: " + caculateBoxAverage + '\n'
    report += "Total Satellite Rights Average: " + caculateSatelliteAverage + "\n"
    report += "Total OTT Average: " + caculateOttAverage + "\n"
     report += "Total Music Right Average: " + caculateMusicAverage + "\n"

    return report
}
console.log(generateMovieReport(movieCollection))
