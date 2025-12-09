let currentText = ''
let keyboardMode = "AZERTY"
let isUpperCase = true

const azerty = [
    "a","z","e","r","t","y","u","i","o","p",
    "q","s","d","f","g","h","j","k","l","m",
    "w","x","c","v","b","n", ",", ":", ";", "?"
]

const qwerty = [
    "q","w","e","r","t","y","u","i","o","p",
    "a","s","d","f","g","h","j","k","l","m",
    "z","x","c","v","b","n", ",", ":", ";", "?"
]

function appendLetter(letter) {
    if (isUpperCase) letter = letter.toUpperCase()
    currentText += letter
    updateScreen()
}

function appendSpace() {
    currentText += " "
    updateScreen()
}

function backspace() {
    currentText = currentText.slice(0, -1)
    updateScreen()
}

function clearText() {
    currentText = ""
    updateScreen()
}

function updateScreen() {
    document.getElementById("screen").value = currentText
}

function getLayout() {
    return keyboardMode === "AZERTY" ? azerty : qwerty
}

function drawKeyboard() {
    const keyboard = document.getElementById("keyboard")
    keyboard.innerHTML = ""

    const layout = getLayout()
    let rowDiv = document.createElement("div")
    rowDiv.classList.add("keyboard-row")

    layout.forEach((letter, index) => {
        const btn = document.createElement("button")
        btn.textContent = isUpperCase ? letter.toUpperCase() : letter
        btn.onclick = () => appendLetter(letter)
        rowDiv.appendChild(btn)

        if ((index + 1) % 10 === 0) {
            keyboard.appendChild(rowDiv)
            rowDiv = document.createElement("div")
            rowDiv.classList.add("keyboard-row")
        }
    })

    if (rowDiv.children.length > 0) keyboard.appendChild(rowDiv)

    const bottomRow = document.createElement("div")
    bottomRow.classList.add("keyboard-row")

    const space = document.createElement("button")
    space.textContent = "Espace"
    space.onclick = appendSpace
    space.style.flex = "4"
    bottomRow.appendChild(space)

    const backspaceBtn = document.createElement("button")
    backspaceBtn.textContent = "←"
    backspaceBtn.onclick = backspace
    backspaceBtn.style.flex = "1"
    bottomRow.appendChild(backspaceBtn)

    keyboard.appendChild(bottomRow)
}

function createControls() {
    const controls = document.getElementById("controls")
    controls.innerHTML = ""

    const switchBtn = document.createElement("button")
    switchBtn.className = "switch"
    updateSwitchText(switchBtn)
    switchBtn.onclick = () => {
        keyboardMode = keyboardMode === "AZERTY" ? "QWERTY" : "AZERTY"
        updateSwitchText(switchBtn)
        drawKeyboard()
    }

    const shiftBtn = document.createElement("button")
    shiftBtn.className = "shift"
    shiftBtn.textContent = isUpperCase ? "Minuscule" : "Majuscule"
    shiftBtn.onclick = () => {
        isUpperCase = !isUpperCase
        shiftBtn.textContent = isUpperCase ? "Minuscule" : "Majuscule"
        drawKeyboard()
    }

    const clearBtn = document.createElement("button")
    clearBtn.className = "clear"
    clearBtn.textContent = "Effacer"
    clearBtn.onclick = clearText

    controls.appendChild(switchBtn)
    controls.appendChild(shiftBtn)
    controls.appendChild(clearBtn)
}

function updateSwitchText(btn) {
    btn.textContent = keyboardMode === "AZERTY" ? "QWERTY" : "AZERTY"
}
createControls()
drawKeyboard()
