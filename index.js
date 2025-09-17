const prompt = require("prompt-sync")()

let difficulty
let mode
let score = 0
let lives = 3
let qcount

function getrnum() { 
    if (difficulty === "easy")
        return Math.floor(Math.random() * 10)
    if (difficulty === "medium")
        return Math.floor(Math.random() * 10) + 1
    if (difficulty === "hard")
        return Math.floor(Math.random() * 101)
}

function qgen() {
    let n1 = getrnum()
    let n2 = getrnum()
    let ops = ["+", "-", "*", "/"]
    let op = ops[Math.floor(Math.random() * ops.length)] // our random operator selector. 
    let a

    switch (op) { // Never knew switch could be so useful to control conditions!
        case "+": a = n1 + n2; break
        case "-": a = n1 - n2; break
        case "*": a = n1 * n2; break
        case "/": 
            if (n2 === 0) n2 = 1 // So that we make sure theres no division by zero which is undefined. 
            a = Math.floor(n1 / n2) 
            break
    }
    return { q: `${n1} ${op} ${n2}`, a } // Returning a equation as a string and then an answer as an integer for easy integration. 
}

function popscore(bool) { // Thought this would be an easier way to handle dynamic score changes externally. 
    if (typeof bool === "boolean") { 
        if (mode === "3out") {
            if (bool) score += 10
            else {
                score -= 5
                lives-- // Decrement lives which will help us keep track in our main function. 
            }
        } else if (mode === "max") {
            if (bool) score += 10
            else score -= 5
        }
        return score
    }
    return "invalid input"
}

function doit(cond) {
    let pro
    if (cond == null) {
        pro = parseInt(prompt("Choose your mode:\n1. 3-Out (3 lives)\n2. Max-Score (20 questions)\n> "))
        if (pro === 1) {
            mode = "3out"
            qcount = Infinity
        } else if (pro === 2) {
            mode = "max"
            qcount = 20
        } else {
            console.log("Invalid mode.")
            return
        }
        doit(true)
    } else if (cond) {
        if (!difficulty) {
            pro = parseInt(prompt("Choose your difficulty:\n1. Easy\n2. Medium\n3. Hard\n> "))
            if (pro === 1) difficulty = "easy"
            else if (pro === 2) difficulty = "medium"
            else if (pro === 3) difficulty = "hard"
            else {
                console.log("Invalid difficulty.")
                return
            }
        }

        if ((mode === "max" && qcount > 0) || (mode === "3out" && lives > 0)) {
            let eq = qgen()
            let question = eq.q
            let answer = eq.a
            pro = parseInt(prompt(`What is: ${question}?\n > `))

            let osc = score
            if (pro !== answer) {
                popscore(false)
                console.log(`Wrong! Score: ${osc} - 5 = ${score} | Lives: ${lives}`)
            } else {
                popscore(true)
                console.log(`Correct! Score: ${osc} + 10 = ${score}`)
            }

            if (mode === "max") qcount-- // Decrement from 20 so that we arent infinitely playing. 
            doit(true)
        } else {
            console.log(`Game Over! Final score: ${score} | Lives left: ${lives}`)
        }
    }
}

doit()
