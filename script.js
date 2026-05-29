
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const profile = document.getElementById("profile");
const error = document.getElementById("error");

const avatar = document.getElementById("avatar");
const nameEl = document.getElementById("name");
const username = document.getElementById("username");
const bio = document.getElementById("bio");

const repos = document.getElementById("repos");
const followers = document.getElementById("followers");
const following = document.getElementById("following");

const locationEl = document.getElementById("location");
const company = document.getElementById("company");
const profileLink = document.getElementById("profileLink");

async function fetchGitHubUser(user) {

  if (user.trim() === "") {
    alert("Please enter username");
    return;
  }

  try {

    const response = await fetch(
      `https://api.github.com/users/${user}`
    );

    const data = await response.json();

    if (data.message === "Not Found") {

      error.style.display = "block";
      profile.style.display = "none";

      return;
    }

    error.style.display = "none";
    profile.style.display = "block";

    avatar.src = data.avatar_url;

    nameEl.innerHTML = data.name || "No Name";

    username.innerHTML = `@${data.login}`;

    bio.innerHTML = data.bio || "No bio available";

    repos.innerHTML = data.public_repos;

    followers.innerHTML = data.followers;

    following.innerHTML = data.following;

    locationEl.innerHTML = data.location || "Not Available";

    company.innerHTML = data.company || "Not Available";

    profileLink.href = data.html_url;

  } catch (err) {

    error.style.display = "block";
    error.innerHTML = "Something went wrong";

    profile.style.display = "none";

    console.log(err);
  }
}

searchBtn.addEventListener("click", () => {

  fetchGitHubUser(searchInput.value);

});

searchInput.addEventListener("keydown", (e) => {

  if (e.key === "Enter") {

    fetchGitHubUser(searchInput.value);
  }
});

// Default User
fetchGitHubUser("octocat");

