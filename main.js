let h = document.querySelector(".yellow")
let g = document.querySelector(".red")
let i = document.querySelector(".green")
let p = document.querySelector(".blue")
let l = document.querySelector(".purple")
let body = document.querySelector("body")



h.addEventListener("mouseover", function () {
body.style.background = "yellow"
})

g.addEventListener("mouseover", function () {
body.style.background = "red"
})

i.addEventListener("mouseover", function () {
body.style.background = "greenyellow"
})

p.addEventListener("mouseover", function () {
body.style.background = "lightskyblue"
})

l.addEventListener("mouseover", function () {
body.style.background = "darkorchid"
})