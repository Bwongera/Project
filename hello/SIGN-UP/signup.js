const signUpForm = document.querySelector("#right")

const inputFirstName = document.getElementById("first-name")
const inputLasttName = document.getElementById("last-name")
const inputEmail = document.getElementById("email")
const inputPhone = document.getElementById("phone")

function signUp(event){
    event.preventDefault()

    const data = {
        firstName: inputFirstName.value,
        lastName: inputLasttName.value,
        email: inputEmail.value,
        phone: inputPhone.value
    }
    try{
    let users = JSON.parse(localStorage.getItem("users")) || []
    users.push(data)

    localStorage.setItem("users",JSON.stringify(users))
    alert("User successful registed")
    } catch (error){
        console.log(`Error is : ${error}`)
    }
    
    // console.log(data)
    // alert("Now we are able to next")


}
signUpForm.addEventListener("submit", signUp)