
// Get HTML elements
const lightBtn = document.getElementById("lightBtn");
const darkBtn = document.getElementById("darkBtn");
const profileImage = document.getElementById("profileImage");

// Light Theme Function
function setLight() {

    document.body.classList.add("light-mode");

    // Change profile picture
    profileImage.src = "light.jpg";
}

// Dark Theme Function
function setDark() {

    document.body.classList.remove("light-mode");

    // Change profile picture
    profileImage.src = "dark.jpg";
}

// Light Button Click Event
lightBtn.addEventListener("click", setLight);

// Dark Button Click Event
darkBtn.addEventListener("click", setDark);
