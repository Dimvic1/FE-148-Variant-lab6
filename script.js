const button = document.getElementById("downloadButton");
const users = document.getElementById("users");
const statusMessage = document.getElementById("status");

button.addEventListener("click", function () {

    button.disabled = true;
    statusMessage.textContent = "Завантаження...";

    fetch("https://randomuser.me/api/")
        .then(function (response) {

            if (!response.ok) {
                throw new Error("Помилка завантаження");
            }

            return response.json();
        })

        .then(function (data) {

            const user = data.results[0];

            const card = document.createElement("div");
            card.classList.add("user-card");

            const picture = document.createElement("img");
            picture.src = user.picture.large;
            picture.alt = "Фотографія користувача";

            const name = document.createElement("p");
            name.textContent = "Name: " +
                user.name.first + " " + user.name.last;

            const country = document.createElement("p");
            country.textContent = "Country: " +
                user.location.country;

            const postcode = document.createElement("p");
            postcode.textContent = "Postcode: " +
                user.location.postcode;

            const phone = document.createElement("p");
            phone.textContent = "Phone: " +
                user.phone;

            card.append(picture, name, country, postcode, phone);
            users.appendChild(card);

            statusMessage.textContent = "Success!";
        })

        .catch(function (error) {

            statusMessage.textContent = "Помилка отримання інформації";
            console.error(error);
        })

        .finally(function () {

            button.disabled = false;
        });
});