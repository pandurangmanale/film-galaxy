
// Dummy minimal movie data for demo
const movies = {
  all: ["3 Idiots",
          "Shiddat",
          "Dangal",
          "Chhaava",
          "Super 30",
          "Chhichhore",
          "Housefull5",
          "Munjya",
          "Pushpa 2",
          "Jigra",
          "Fighter",
          "K.G.F",
          "War",
          "Baahubali",
          "Kill",
          "Pathan",
          "Singham Returns",
          "Hera Pheri",
          "Dhamaal",
          "Welcome",
          "Wild Wild Punjab",
          "Shaitaan",
          "Tumbbad",
          "Kanchana",
          "Rajmahal",
          "Golmaal Again",
          "Chhaava",
          "Kakan",
          "Natsamrat",
          "Ti sadhya kay karte",
          "Ved",
          "Do Patti",
          "Swades",
          "Pink",
          "Swag",
          "Mrs.",
          "Drishyam",
          "Jaane Jaan", 
          "Kahaani",
          "Lucky Baskhar",
          "Timepass",
          "Dear Comrade",
          "Ratsasan",
          "Sector 36",],
  action: [ "K.G.F",
          "War",
          "Baahubali",
          "Kill",
          "Pathan",
          "Singham Returns",],
  comedy: ["Hera Pheri",
          "Dhamaal",
          "Welcome",
          "Housefull5",
          "Wild Wild Punjab",
          "Golmaal Again"],
  drama: ["Do Patti", "Swades", "Pink", "Swag", "Mrs."],
  thriller: ["Drishyam",
          "Jaane Jaan",
          "Kahaani",
          "Lucky Baskhar",
          "Ratsasan",
          "Sector 36",],
  horror: ["Munjya", "Shaitaan", "Tumbbad", "Kanchana", "Rajmahal"],
  LoveStory: ["Shiddat", "Swades", "Pink", "Munjya", "Mrs."],
  Marathi: [ "Timepass",
          "Kakan",
          "Natsamrat",
          "Ti sadhya kay karte",
          "Ved",],
  south: ["Mrs.", "Pushpa 2", "K.G.F", "Baahubali", "Dear Comrade"]
};

const movieImages = {
  "3 Idiots":
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsH7PYZlHRm1ero9sy8C52it53Ui5i-JTYnQ&s",
        Shiddat:
          "https://m.media-amazon.com/images/M/MV5BNGI4YWY1ODYtYWY3Ny00MzljLWJjOTctYWM2MDBhYWZmMWMyXkEyXkFqcGc@._V1_.jpg",
        Dangal:
          "https://upload.wikimedia.org/wikipedia/en/thumb/9/99/Dangal_Poster.jpg/220px-Dangal_Poster.jpg",
        Chhaava:
          "https://media5.bollywoodhungama.in/wp-content/uploads/2025/01/Chhaava1-322x402.jpg",
        "Super 30":
          "https://upload.wikimedia.org/wikipedia/en/2/29/Super_30_The_Film.jpg",
        Chhichhore:
          "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTmJSglvulElAJO65Xa97tx_QJSoa8RGLsmRBlBaE3Wra8BkNeENWuE391bgP4qps8gUOD4Sw",
        Munjya:
          "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQlaDZlV6w75Ko_C88Oid7D_L1W7qr85wTDuyAAuF1T3gmpuoyV-QZwMBQvI-6sRXe5TTVN",
        "Pushpa 2":
          "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRJm1kQD6ofIR4gHbPs4ZtF45K3m-wB3AmLA4hkuoWTqUQRur_r",
        Jigra:
          "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSp6_Nf5oYTMGHDTJ4mnwpkq39KaTvkKS3WCK3l66oYbQm4W17X",
        Fighter:
          "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQcwzr0jg0l5QLs11G9IZ3ky7H7zOZXCbztL4LgZx3EMwGHdmOs",
        Jigra:
          "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSp6_Nf5oYTMGHDTJ4mnwpkq39KaTvkKS3WCK3l66oYbQm4W17X",
        "K.G.F":
          "https://w0.peakpx.com/wallpaper/841/90/HD-wallpaper-kgf-chapter-2-kgf-rocking-star-yash-yash-thumbnail.jpg",
        War: "https://upload.wikimedia.org/wikipedia/en/6/6f/War_official_poster.jpg",
        Baahubali:
          "https://upload.wikimedia.org/wikipedia/en/thumb/9/93/Baahubali_2_The_Conclusion_poster.jpg/220px-Baahubali_2_The_Conclusion_poster.jpg",
        Kill: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/kill-et00374797-1718179453.jpg",
        Pathan:
          "https://i.pinimg.com/736x/4d/47/3d/4d473d1edded9306190ec66c0c1c4628.jpg",
        "Singham Returns":
          "https://upperstall.com/wp-content/uploads/2015/03/Singham-Returns-header.jpg",
        "Hera Pheri":
          "https://external-preview.redd.it/rrdHQxz1VtP3_RDVUtnfPOjzLuZ3rr8TeSbredZTE1k.jpg?auto=webp&s=389441db7f8bc4535772287b52ba2e27ebbcde06",
        Dhamaal:
          "https://upload.wikimedia.org/wikipedia/en/thumb/6/60/Dhamaal_2007.jpg/220px-Dhamaal_2007.jpg",
        Welcome:
          "https://upload.wikimedia.org/wikipedia/en/f/f4/Welcome_poster_2007.jpg",
        "Wild Wild Punjab":
          "https://m.media-amazon.com/images/M/MV5BZjA3Y2E0ZTEtNjBjMi00ZmMwLTkxZmItZmRiODk4YmMzNWMxXkEyXkFqcGc@._V1_.jpg",
        "Golmaal Again":
          "https://upload.wikimedia.org/wikipedia/en/4/49/Ajay_Devgn%27s_Golmaal_Again_poster.jpg",
        "Do Patti":
          "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTvF4Yr8tOkZlwjwlYetesW9UUw_dBvguAXz19P5oOHR2K0EDg3",
        Swades:
          "https://m.media-amazon.com/images/I/51TJ3nvk1rL._AC_UF894,1000_QL80_.jpg",
        Pink: "https://upload.wikimedia.org/wikipedia/en/a/ae/Pinkmovieposter.jpg",
        Housefull5: "https://static.sociofyme.com/thumb/151557766/151557766.jpg?imgsize=114156&width=420&height=746&resizemode=76",
        Swag: "https://m.media-amazon.com/images/M/MV5BOTAzOGE3MTctN2VlZi00ZWFlLThlYjQtYmM3NDdmOWQ3ZmNiXkEyXkFqcGc@._V1_.jpg",
        "Mrs.":
          "https://upload.wikimedia.org/wikipedia/en/thumb/c/cf/Mrs._film_poster.jpg/220px-Mrs._film_poster.jpg",
        Drishyam:
          "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/264ac129611747.55faffbc79c61.jpg",
        "Jaane Jaan":
          "https://m.media-amazon.com/images/M/MV5BYjM5NjBlMzEtM2MzMS00N2FhLWJiMTAtMmZlNDZiZTA1ZjhjXkEyXkFqcGc@._V1_.jpg",
        Kahaani:
          "https://m.media-amazon.com/images/M/MV5BMTQ1NDI0NzkyOF5BMl5BanBnXkFtZTcwNzAyNzE2Nw@@._V1_.jpg",
        "Lucky Baskhar":
          "https://m.media-amazon.com/images/M/MV5BMjEzN2ZjYjUtZTI3NC00MzMyLWJiNDAtMDBiZGEzNTBiY2RkXkEyXkFqcGc@._V1_.jpg",
        Ratsasan:
          "https://images.moviebuff.com/44cf816e-5688-4cb6-913c-a2dd0ef38a64?w=600",
        Shaitaan:
          "https://upload.wikimedia.org/wikipedia/en/f/f0/Shaitaan_2024_film_theatrical_poster.jpeg",
        Tumbbad: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiilswJYBC5wtq9WGH7XLoVcsY6laCen5SLcQ1TzrCUDd3NzlvN4s8DjtVQtp5SCvS7VxtsooKmIkl3-czauatOV7FwvM0MBRDXTwY9rbrB0Q-gbqZ9KHXJHvLj3AfoURDYphu8Pb48X43X/s1600/42780541_234950654036158_1653513781340274688_n.jpg",
        "Sector 36":
          "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSEFAoyf_gbsZA5geXj4GFyMgRT_8c-FifugilumIK-49tDkYlSxLg3Y97uY6qFcJbiQ0o",
        Kanchana:
          "https://tse2.mm.bing.net/th?id=OIP.DM73hrUzxC_zx_3L-KKy7wHaLH&pid=Api&P=0&h=180",
        Rajmahal:
          "https://tse1.mm.bing.net/th?id=OIP.PNbYY2b19satBnR4BiHtRQHaKf&pid=Api&P=0&h=180",
        Natsamrat:
          "https://media.gqindia.com/wp-content/uploads/2020/03/Natsamrat.jpg",
        Timepass:
          "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p11296155_p_v7_aa.jpg",
        Ved: "https://tse1.mm.bing.net/th?id=OIP.aUkaxHVVttUkEy3ZbhKg5gHaKs&pid=Api&P=0&h=180",
        "Ti sadhya kay karte":
          "http://cdn1.marathistars.com/wp-content/uploads/2016/12/Ti-Sadhya-Kay-Karte.jpg",
        "Dear Comrade":
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSMhYjvhscUSMYrz39DY2QGnv4Etxf1eZOag&s",
        Kakan:
          "https://m.media-amazon.com/images/M/MV5BY2VkZDMzOTAtZTAyMC00OWU2LTg5YzYtODQ3ZTg5ZTFhNWE2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      
};

const movieLinks = {
        "3 Idiots": "https://www.imdb.com/title/tt1187043/",
        Shiddat: "https://www.imdb.com/title/tt11314148/",
        Dangal:
          "https://www.imdb.com/title/tt5074352/",
        Chhaava:
          "https://www.imdb.com/title/tt27922706/",
        "Super 30":
          "https://www.imdb.com/title/tt7485048/",
        Chhichhore:
          "https://www.imdb.com/title/tt9052870/",
        Munjya:
          "https://www.imdb.com/title/tt27995594/",
        "Pushpa 2":
          "https://www.imdb.com/title/tt16539454/",
        Jigra:
          "https://www.imdb.com/title/tt26733317/",
        Fighter:
          "https://www.imdb.com/title/tt13818368/",
        Jigra:
          "https://www.imdb.com/title/tt26733317/",
        "K.G.F":
          "https://www.imdb.com/title/tt7838252/",
        War: "https://www.imdb.com/title/tt7430722/",
        Baahubali:
          "https://www.imdb.com/title/tt2631186/",
        Kill: "https://www.imdb.com/title/tt28259207/",
        Pathan:
          "https://www.imdb.com/title/tt12844910/",
        "Singham Returns":
          "https://www.imdb.com/title/tt2309764/",
        "Hera Pheri":
          "https://www.imdb.com/title/tt0242519/",
        Dhamaal:
          "https://www.imdb.com/title/tt0845448/",
        Welcome:
          "https://www.imdb.com/title/tt0488798/",
        "Wild Wild Punjab":
          "https://www.imdb.com/title/tt31514262/",
        "Golmaal Again":
          "https://www.imdb.com/title/tt1806913/",
        "Do Patti":
          "https://www.imdb.com/title/tt28075881/",
        Swades:
          "https://www.imdb.com/title/tt0367110/",
        Pink: "https://www.imdb.com/title/tt5571734/",
        Swag: "https://www.imdb.com/title/tt28351127/",
        "Mrs.":
          "https://www.imdb.com/title/tt27032419/",
        Drishyam:
          "https://www.imdb.com/title/tt4430212/",
        "Jaane Jaan":
          "https://www.imdb.com/title/tt15748830/",
        Kahaani:
          "https://www.imdb.com/title/tt1821480/",
        "Lucky Baskhar":
          "https://www.imdb.com/title/tt27540542/",
        Ratsasan:
          "https://www.imdb.com/title/tt7060344/",
        Shaitaan:
          "https://www.imdb.com/title/tt27412560/",
        Tumbbad: "https://www.imdb.com/title/tt8239946/",
        "Sector 36":
          "https://www.imdb.com/title/tt21626774/",
        Kanchana:
          "https://www.imdb.com/title/tt2034026/",
        Rajmahal:
          "https://www.imdb.com/title/tt14521408/",
        Natsamrat:
          "https://www.imdb.com/title/tt5311546/",
        Timepass:
          "https://www.imdb.com/title/tt3446426/",
        Ved: "https://www.imdb.com/title/tt20854842/",
        "Ti sadhya kay karte":
          "https://www.imdb.com/title/tt6267944/",
        "Dear Comrade":
          "https://www.imdb.com/title/tt8388508/",
        Kakan:
          "https://www.imdb.com/title/tt4602608/",
      };



function login() {
  document.getElementById("loginContainer").style.display = "none";
  document.getElementById("mainContent").style.display = "block";
  showMovies("all");
}

function showMovies(genre) {
  document.querySelectorAll(".tabs button").forEach(button => {
    button.classList.remove("active");
  });
  document.getElementById(`tab-${genre}`).classList.add("active");
  document.getElementById("selectedGenre").innerText = `Showing: ${genre.charAt(0).toUpperCase() + genre.slice(1)} Movies`;

  const movieList = document.getElementById("movieList");
  movieList.innerHTML = "";

  movies[genre].forEach(movie => {
    const li = document.createElement("li");
    li.style.backgroundImage = `url(${movieImages[movie] || ""})`;
    li.innerHTML = `<span>${movie}</span><button class="watch-button" onclick="showPopup('${movie}')">Get Info</button>`;
    movieList.appendChild(li);
  });
}

function showPopup(movie) {
  const modal = document.getElementById("movieModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalImage = document.getElementById("modalImage");
  const modalDescription = document.getElementById("modalDescription");
  const modalTrailer = document.getElementById("modalTrailer");

  modalTitle.textContent = movie;
  modalDescription.textContent = movieDescriptions[movie] || "No description available.";

  const oldBtn = document.getElementById("ytLinkBtn");
  if (oldBtn) oldBtn.remove();

  const videoURL = movieTrailers[movie] || "";
  const videoId = videoURL.split("v=")[1];
  const thumbnailURL = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  modalImage.src = thumbnailURL;
  modalTrailer.style.display = "none";
  modalTrailer.src = "";

  const btn = document.createElement("a");
  btn.href = videoURL;
  btn.target = "_blank";
  btn.textContent = "▶ Watch on YouTube";
  btn.style.display = "inline-block";
  btn.style.marginTop = "10px";
  btn.style.background = "#ffcc00";
  btn.style.padding = "10px 20px";
  btn.style.borderRadius = "5px";
  btn.style.color = "#000";
  btn.style.fontWeight = "bold";
  btn.id = "ytLinkBtn";

  document.querySelector(".modal-content").appendChild(btn);
  modal.style.display = "block";
}

function searchMovies() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const movieList = document.getElementById('movieList');
  movieList.innerHTML = "";

  const allMovies = movies["all"];
  const filteredMovies = allMovies.filter(movie => movie.toLowerCase().includes(query));

  filteredMovies.forEach(movie => {
    const li = document.createElement("li");
    li.style.backgroundImage = `url(${movieImages[movie] || ""})`;
    li.innerHTML = `<span>${movie}</span>
                    <button class="watch-button" onclick="showPopup('${movie}')">Get Info</button>`;
    movieList.appendChild(li);
  });

  if(filteredMovies.length === 0){
    movieList.innerHTML = "<p style='text-align:center;'>No movies found.</p>";
  }
}

// 🌙 Theme toggle
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("change", function () {
  document.body.classList.toggle("light-mode");
});


// Toggle Menu for Mobile
document.getElementById("navToggle").addEventListener("click", function () {
  document.getElementById("navLinks").classList.toggle("show");
});

// Close menu after clicking a nav item
function closeMenu() {
  document.getElementById("navLinks").classList.remove("show");
}
// ✅ Load theme from localStorage when page loads
document.addEventListener("DOMContentLoaded", function () {
  const savedTheme = localStorage.getItem("theme");
  const themeToggle = document.getElementById("themeToggle");

  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    if (themeToggle) {
      themeToggle.checked = true;
    }
  }
  const movieDescriptions = {
  "3 Idiots": "Three engineering students struggle with pressure from the education system.",
  "Shiddat": "A passionate love story filled with drama and emotion.",
  "Dangal": "The inspiring story of a father who trains his daughters to become wrestlers.",
};

const movieTrailers = {
  "3 Idiots": "https://www.youtube.com/watch?v=e2eaXjb7LQ8",
  "Shiddat": "https://www.youtube.com/watch?v=x60tMH7Pz9s",
  "Dangal": "https://www.youtube.com/embed/x_7YlGv9u1g"
};

window.showPopup = function (movie) {
  document.getElementById("modalTitle").textContent = movie;
  document.getElementById("modalImage").src = movieImages[movie] || "";
  document.getElementById("modalDescription").textContent = movieDescriptions[movie] || "No description available.";
  const rawURL = movieTrailers[movie] || "";
const embedURL = rawURL.replace("watch?v=", "embed/");
document.getElementById("modalTrailer").src = embedURL;
  document.getElementById("movieModal").style.display = "block";
};

window.closePopup = function () {
  document.getElementById("movieModal").style.display = "none";
  document.getElementById("modalTrailer").src = "";
  const oldBtn = document.getElementById("ytLinkBtn");
  if (oldBtn) oldBtn.remove();
};
window.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closePopup();
});



  // ✅ Only add event listener if toggle exists
  if (themeToggle) {
    themeToggle.addEventListener("change", function () {
      if (themeToggle.checked) {
        document.body.classList.add("light-mode");
        localStorage.setItem("theme", "light");
      } else {
        document.body.classList.remove("light-mode");
        localStorage.setItem("theme", "dark");
      }
    });
  }
});

