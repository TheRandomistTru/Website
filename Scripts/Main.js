var MousePos = [0, 0]
// On elements loaded, run script.
addEventListener("DOMContentLoaded", () => {

    GeneralOnReady()
})
function GeneralOnReady() {
    document.getElementById("Iris").style.marginLeft = 0.0
    document.getElementById("Iris").style.marginTop = 0.0
    Unclick()
    addEventListener("pointerdown", Click)
    addEventListener("pointerup", Unclick)
    addEventListener("pointermove", UpdatePos)
    document.getElementById("Iris").style.left = 0.0
    document.getElementById("Iris").style.top = 0.0
}
function lerp(from, to, amount) {
    return from * (1 - amount) + to * amount;
}
function UpdatePos(E) {
    MousePos = [E.clientX, E.clientY]
}
function Click() {
    document.getElementById("HTML").style.cursor = "url('/Assets/HandPress.png'), auto"
    document.getElementById("RRLink").style.cursor = "url('/Assets/HandPress.png'), auto"
}
function Unclick() {
    document.getElementById("HTML").style.cursor = "url('/Assets/HandPoint.png'), auto"
    document.getElementById("RRLink").style.cursor = "url('/Assets/HandPoint.png'), auto"
}
setInterval(() => {
    var X = window.innerWidth
    var Y = window.innerHeight
    var LookX = lerp(parseFloat(document.getElementById("Iris").style.marginLeft), Number((MousePos[0] - (X * 0.5)) * 0.05), 0.04)
    var LookY = lerp(parseFloat(document.getElementById("Iris").style.marginTop), Number((MousePos[1] - (Y * 0.5)) * 0.05), 0.04)
    document.getElementById("Iris").style.marginLeft = LookX + "px"
    document.getElementById("Iris").style.marginTop = LookY + "px"
}, 10)