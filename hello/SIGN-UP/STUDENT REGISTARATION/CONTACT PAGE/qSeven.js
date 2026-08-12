const sendMessageForm = document.getElementById("contact-form")
const result = document.querySelector("p")
const userTable = document.getElementById("userTable");

const inputName = document.getElementById("name")
const inputEmail = document.getElementById("email")
const textArea = document.getElementById("message")

const validateName = document.getElementById("validate-name")
const validateEmail = document.getElementById("validate-email")
const validateMessage = document.getElementById("validate-message")

sendMessageForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (inputName.value === "") {
        validateName.innerHTML = 'Please enter your name'
    } else if (inputEmail.value === "") {
        validateEmail.innerHTML = 'Please enter your email'
    } else if (textArea.value === "") {
        validateMessage.innerHTML = 'Please enter your message'
    } else {
        const user = {
            names: inputName.value,
            email: inputEmail.value,
            message: textArea.value
        }
        let users = JSON.parse(localStorage.getItem("users")) || []
        users.push(user)

        localStorage.setItem("users", JSON.stringify(users))
        result.innerHTML = "your message successfull sent!";
        result.style.color = "green"

        sendMessageForm.reset();

    }
});

function getUsers() {
    const allUsers = localStorage.getItem("users");

    if (!allUsers) {
        console.log("No user found");
        return;
    }

    const users = JSON.parse(allUsers);
    console.log(users)

    users.forEach((user, index) => {
        userTable.innerHTML += `
      <tr>
      
      <td>${index + 1}</td>
      <td>${user.names}</td>
      <td>${user.email}</td>
      <td>${user.message}</td>
      </tr>
      
       `;
    });
}

getUsers();