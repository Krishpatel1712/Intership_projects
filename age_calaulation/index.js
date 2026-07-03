const btnEl = document.getElementById("btn");
const birthdayEl = document.getElementById("birthday");
const resultEl = document.getElementById("result");

function calculateAge() {

    const birthdayValue = birthdayEl.value;

    if (birthdayValue === "") {
        alert("Please enter your birthday");
        return;
    }

    const age = getAge(birthdayValue);

    resultEl.innerHTML =
        `🎉 Your Age is <span>${age}</span> Years`;

    resultEl.style.color = randomColor();
}

/* Age Function */

function getAge(birthdayValue) {

    const currentDate = new Date();
    const birthdayDate = new Date(birthdayValue);

    let age =
        currentDate.getFullYear() -
        birthdayDate.getFullYear();

    const month =
        currentDate.getMonth() -
        birthdayDate.getMonth();

    if (
        month < 0 ||
        (month === 0 &&
            currentDate.getDate() <
            birthdayDate.getDate())
    ) {
        age--;
    }

    return age;
}

/* Random Color */

function randomColor() {

    const colors = [
        "#ff6b6b",
        "#feca57",
        "#1dd1a1",
        "#54a0ff",
        "#5f27cd",
        "#ff9ff3"
    ];

    return colors[
        Math.floor(Math.random() * colors.length)
    ];
}

btnEl.addEventListener("click", calculateAge);