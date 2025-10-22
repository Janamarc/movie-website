function searchmovie() {

    let moviename = document.getElementById('searchbox').value;

    if (moviename !== "") {
        let result = movies.filter(function (movie) {
            return movie.name.toUpperCase().includes(moviename.toUpperCase())
        })
        displayMovies(result);
    }
    else {
        displayMovies(movies);
    }





}


let movies = [
    {
        name: "My oxford dairy",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkUmXpXnzD9N7xftkv7lXe5izlFVvz7p0Dww&s",
        imd: 10
    
        
       
    },

    {
        name: "The accountant2",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTza6xK8dx7XdbF9kWmFt--qURNE4rSeKmxSg&s",
        imd: 9


    },


    {
        name: "Armageddon code",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmFf6dEmwvMTFXkWRWCg-swlAn5jxYY0gQqw&s",
        imd: 9
        

    },


    {
        name: "Justice league",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4tPuDOc2F-ZL2f6orjqgmGWm3AceeAFYveg&s",
        imd: 9

    },


    {
        name: "Aqua mam",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSbE3-I3OPkJtiL8_AqjxONls0zP3YuUXz1Q&s",
        imd: 9.5

    },


    {
        name: "Mr.T",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrObe9A13nVqmMQ4HjzZppPEsUGASO3I2oIw&s",
        imd:9

    },

    {
        name: "Johnny english",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI9qIOKAoYB6i-RIgx4sCn43Zv120PgWGOpQ&s",
        imd: 7

    },


    {
        name: "Beauty and the beast",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBeqimvfcz3yWWXo9GMGvGf8Gi47mXuUC3Yg&s",
        imd: 7

    },


    {
        name: "Tenent",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ73_8qYF5YlZYDKexAW4X_h2NbvtvbxX9iuA&s",
        imd: 9.5

    },


    {
        name: "The bridge of spies",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcgM-WaeTNkXwiSW8QvUXWRisbusu3OeW9nw&s",
        imd: 5

    },

    {
        name: "Matrix",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRerWen2QDM4y-Qv7PFVMR1Hc9jbn53hoctOw&s",
        imd: 7

    },


    {
        name: "God father",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRWU4BB_TIirPXQyr6BJpNkh0aYJ3HuhOxlg&s",
        imd: 10

    },





]




/*function displaymovie() {


    let moviediv = document.createElement('div')
    moviediv.classList.add("movie")

    let overlaydiv = document.createElement('div')
    overlaydiv.classList.add("overlay")

    moviediv.appendChild(overlaydiv)


    let vediodiv = document.createElement('div')
    vediodiv.classList.add("vedio")

    overlaydiv.appendChild(vediodiv)

    let contentdiv = document.createElement('div')
    contentdiv.classList.add("content")

    overlaydiv.appendChild(contentdiv)

    let h1 = document.createElement('h1')
    h1.textContent = 'name'
    contentdiv.appendChild(h1)

    let h2 = document.createElement('h2')
    h2.textContent = 'poster'
    contentdiv.appendChild(h2)

    let h3 = document.createElement('h3')
    h3.textContent = 'imd'
    contentdiv.appendChild(h3)

    let img = document.createElement('img')
    img.classList.add("poster")
    img.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRWU4BB_TIirPXQyr6BJpNkh0aYJ3HuhOxlg&s';
    img.alt = 'unable to show';


    moviediv.appendChild(img)
    console.log("poster image src:",img.src);

    console.log(moviediv)
}
displaymovie()*/

function displayMovies(data) {

    document.getElementById('movies').innerHTML = "";

    let movieHTML = ''

    for (let i = 0; i < data.length; i++) {
        movieHTML = movieHTML + `
        <div class="movie">
            <div class="overlay">
                <div class="vedio">
                    
                    

                </div>
                <div class="content">
                    <h1> Name: ${data[i].name}</h1>
                    
                    <h2>IMD: ${data[i].imd}</h2>
                </div>
            </div>
            <img class="poster"
                src= ${data[i].poster}
                alt="unable to show">
        </div>`

    }

    document.getElementById('movies').innerHTML = movieHTML;

    console.log(movieHTML)
}
displayMovies(movies)
