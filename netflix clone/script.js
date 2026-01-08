document.addEventListener("DOMContentLoaded", function() {
    const movieContainer = document.querySelector(".movie-container");
    
    // Horizontal scrolling for movies section
    movieContainer.addEventListener("wheel", (event) => {
        event.preventDefault();
        movieContainer.scrollLeft += event.deltaY;
    });


    const heroButton = document.getElementById("join-btn");
    heroButton.addEventListener("click", () => {
        alert("Welcome to the Netflix Clone!");
    });

    // Alert when selecting a movie
    
    const images = document.querySelectorAll(".movie-container img");
    images.forEach(img => {
        img.addEventListener("click", () => {
            alert(`You selected: ${img.alt}`);
        });
    });
});
