const joinButtons = document.querySelectorAll(".join-club-button");

joinButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        button.textContent = "Joined";
        button.disabled = true;
    });
});
const groupButtons = document.querySelectorAll(".join-group-button");

groupButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        button.textContent = "Joined";
        button.disabled = true;
    });
});
const editButton = document.querySelector("#editProfileButton");

if (editButton) {
    editButton.addEventListener("click", function() {
        const newName = prompt("Enter your name:");
        const newAbout = prompt("Write something about yourself:");

        if (newName) {
            document.querySelector("#profileName").textContent = newName;
        }

        if (newAbout) {
            document.querySelector("#profileAbout").textContent = "About: " + newAbout;
        }
    });
}

const studentSearch = document.querySelector("#studentSearch");
const departmentFilter = document.querySelector("#departmentFilter");
const studentCards = document.querySelectorAll(".student-card");

function filterStudents() {
    const searchTerm = studentSearch.value.toLowerCase();
    const selectedDepartment = departmentFilter.value.toLowerCase();

    studentCards.forEach(function(card) {
        const studentInfo = card.textContent.toLowerCase();

        const matchesSearch = studentInfo.includes(searchTerm);

        const matchesDepartment =
            selectedDepartment === "all" ||
            studentInfo.includes(selectedDepartment);

        if (matchesSearch && matchesDepartment) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

if (studentSearch && departmentFilter) {
    studentSearch.addEventListener("input", filterStudents);
    departmentFilter.addEventListener("change", filterStudents);
}
const connectButtons = document.querySelectorAll(".connect-button");

connectButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        button.textContent = "Request Sent";
        button.disabled = true;
    });
});
// LIKE BUTTON FUNCTIONALITY

const newsFeed = document.querySelector(".news-feed");

if (newsFeed) {
    newsFeed.addEventListener("click", function(event) {

        const button = event.target.closest(".like-button");

        if (!button) {
            return;
        }

        const post = button.closest(".post");
        const likeCount = post.querySelector(".like-count");

        let count = parseInt(likeCount.textContent);
        let liked = button.dataset.liked === "true";

        if (!liked) {
            count++;
            button.textContent = "♥ Liked";
            button.style.color = "#dc2626";
            button.dataset.liked = "true";
        } else {
            count--;
            button.textContent = "♡ Like";
            button.style.color = "";
            button.dataset.liked = "false";
        }

        likeCount.textContent = count + (count === 1 ? " like" : " likes");
    });
}
});
const postInput = document.querySelector("#postInput");
const publishButton = document.querySelector("#publishButton");
const newsFeed = document.querySelector(".news-feed");
if (postInput && publishButton && newsFeed) {
    publishButton.addEventListener("click", function() {

        const message = postInput.value.trim();

        if (message === "") {
            alert("Please write something before publishing.");
            return;
        }

        const newPost = document.createElement("div");
        newPost.className = "post";

        const postText = document.createElement("p");
        postText.textContent = message;

        newPost.appendChild(postText);
        newsFeed.appendChild(newPost);

        postInput.value = "";
    });
}
const addCommentButtons = document.querySelectorAll(".add-comment-button");

addCommentButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        const commentSection = button.closest(".comments-section");
        const commentInput = commentSection.querySelector(".comment-input");
        const commentsList = commentSection.querySelector(".comments-list");

        const message = commentInput.value.trim();

        if (message === "") {
            alert("Please write a comment first.");
            return;
        }

        const comment = document.createElement("p");
        comment.textContent = message;

        commentsList.appendChild(comment);

        commentInput.value = "";
    });
});
