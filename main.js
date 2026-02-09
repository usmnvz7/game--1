const box = document.querySelector(".box")
const count = 638
const colors = ["red", "blue","green", "yellow","purple","orange", "pink","brown","gray","cyan", "magenta"]



for(let i = 0; i < count; i++){
    let item = document.createElement("div")
    item.classList.add("item")
    
    item.addEventListener("mouseenter", () => setColor (item))
    item.addEventListener("mouseleave", () => removeColor (item))

    box.append(item)
}

function setColor(el){
    el.style.background = getRandomColor()
}

function removeColor(el){
    el.style.background = "rgb(25,25,25)"
}


function getRandomColor(){
 let index = Math.floor(Math.random() * colors.length)
 return colors[index]
}