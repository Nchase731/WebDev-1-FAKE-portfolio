const form = document.getElementById("contactme")
function sumbitButton(event){
    event.preventDefault()
    alert("Message Sent")
}
form.addEventListener("submit",sumbitButton)