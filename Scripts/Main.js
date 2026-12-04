var MousePos = [window.innerWidth * 0.25, window.innerHeight * 0.35]
// On elements loaded, run script.
addEventListener("DOMContentLoaded", () => {
    GeneralOnReady()
})
function GeneralOnReady() {
    InitEvents()
    document.getElementById("Iris").style.marginLeft = 0.0
    document.getElementById("Iris").style.marginTop = 0.0
    document.getElementById("Iris").style.left = 0.0
    document.getElementById("Iris").style.top = 0.0
}
function InitCursor() {
    const Cursor = document.createElement("img")
    Cursor.id = "Cursor"
    Cursor.src = "/Assets/HandPoint.png"
    Cursor.style.position = "absolute"
    Cursor.style.left = 0.0
    Cursor.style.top = 0.0
    Cursor.style.userSelect = "none"
    document.body.append(Cursor)
}
function InitEvents() {
    document.addEventListener("pointerdown", Click)
    document.addEventListener("pointerup", Unclick)
    document.addEventListener("pointermove", UpdatePos)
    document.addEventListener("pointerenter", InitCursor)
    document.addEventListener("pointerleave", () => {
        document.getElementById("Cursor").remove()
    })
}
function lerp(from, to, amount) {
    return from * (1 - amount) + to * amount;
}
function UpdatePos(E) {
    MousePos = [E.clientX, E.clientY]
    document.getElementById("Cursor").style.left = MousePos[0] + "px"
    document.getElementById("Cursor").style.top = MousePos[1] + "px"
}
function Click() {
    document.getElementById("Cursor").src = "/Assets/HandPress.png"
}
function Unclick() {
    document.getElementById("Cursor").src = "/Assets/HandPoint.png"
}
setInterval(() => {
    var X = window.innerWidth
    var Y = window.innerHeight
    var LookX = lerp(parseFloat(document.getElementById("Iris").style.marginLeft), Number((MousePos[0] - (X * 0.5)) * 0.05), 0.04)
    var LookY = lerp(parseFloat(document.getElementById("Iris").style.marginTop), Number((MousePos[1] - (Y * 0.5)) * 0.05), 0.04)
    document.getElementById("Iris").style.marginLeft = LookX + "px"
    document.getElementById("Iris").style.marginTop = LookY + "px"
}, 10)