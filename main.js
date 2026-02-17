const rootDiv = document.getElementById("root")

const heading = document.createElement("h1")
heading.innerText = "Welcome to codewithColoTech Academy"
rootDiv.appendChild(heading)

const colors = ["red", "green", "blue"]

colors.forEach((c) => {
  renderButton(c)
})

function renderButton(color) {
  const button = document.createElement("button")

  button.innerText = color
  button.style.backgroundColor = color
  button.style.marginRight = "20px"

  /* Event Listeners */
  button.addEventListener('click', ()=>{
    heading.style.color = color
  })

  rootDiv.appendChild(button)
}
