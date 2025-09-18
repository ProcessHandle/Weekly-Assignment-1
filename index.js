const prompt = require("prompt-sync")()

let difficulty
let mode
let score = 0
let lives = 3
let qcount

function getrnum(ma, mi) {
    return Math.floor(Math.random() * (ma - mi + 1)) + mi // Adapted to handle different cases dynamically.
}

function qgen() {
    let n1
    let n2
    let ops
    let op
    let a

    if (difficulty === "easy") {
        n1 = getrnum(9, 0)
        n2 = getrnum(9, 0)
        ops = ["+", "-"]
    } else if (difficulty === "medium") {
        if (Math.random() < 0.5) { // 50/50 chance to get a harder equation
            n1 = getrnum(99, 0)
            n2 = getrnum(99, 0)
            ops = ["+", "-"]
        } else {
            n1 = getrnum(99, 1)
            n2 = getrnum(9, 1)
            ops = ["*", "/", "%"]
        }
    } else if (difficulty === "hard") {
        if (Math.random() < 0.5) { // 50/50 chance to get a harder equation
            n1 = getrnum(999, 0) // 3 digits this time
            n2 = getrnum(999, 0)
            ops = ["+", "-"]
        } else {
            n1 = getrnum(99, 10) // 2 digits this time
            n2 = getrnum(9, 1)
            ops = ["*", "/", "%"]
        }
    }
    op = ops[Math.floor(Math.random() * ops.length)] // our random operator selector by using array length as our max. 

    switch (op) { // Never knew switch could be so useful to control conditions!
        case "+": a = n1 + n2; break
        case "-": a = n1 - n2; break
        case "*": a = n1 * n2; break
        case "/":
            if (n2 === 0) n2 = 1 // So that we make sure theres no division by zero which is undefined. 
            a = Math.floor(n1 / n2)
            break
        case "%": a = n1 % n2; break

    }
    return { q: `${n1} ${op} ${n2}`, a } // Returning a equation as a string and then an answer as an integer for easy integration. 
}

function popscore(bool) { // Thought this would be an easier way to handle dynamic score changes externally. 
    if (typeof bool === "boolean") {
        if (mode === "3out") {
            if (bool) score += 10
            else lives-- // Decrement lives which will help us keep track in our main function. 
        } else if (mode === "max") {
            if (bool) score += 10
            else score -= 5
        }
        return score
    }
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
            console.log("Invalid choice. Try again")
            doit()
        }
        doit(true)
    } else if (cond) {
        if (!difficulty) {
            pro = parseInt(prompt("Choose your difficulty:\n1. Easy\n2. Medium\n3. Hard\n> "))
            if (pro === 1) difficulty = "easy"
            else if (pro === 2) difficulty = "medium"
            else if (pro === 3) difficulty = "hard"
            else {
                console.log("Invalid difficulty start over.")
                doit()
            }
        }

        if ((mode === "max" && qcount > 0) || (mode === "3out" && lives > 0)) {
            let eq = qgen()
            let question = eq.q
            let answer = eq.a
            pro = prompt(`What is: ${question}?\n > `)

            let osc = score
            if (pro === "skip") {
                if (mode === "3out") {
                    popscore(false)
                    console.log(`Skipping question at the cost of 1 life. The answer was: ${answer} | Score: = ${score} | Lives: ${lives+1} - 1`) // Offset because im lazy
                } else {
                    console.log(`Skipping question. The answer was: ${answer} | Score: = ${score} | Lives: ${lives}`)
                    doit(true)
                }
            } else {
                let reparse = parseInt(pro)
                if (reparse !== answer) {
                    popscore(false);
                    console.log(`Wrong! The answer was: ${answer} | Score: ${osc} - 5 = ${score} | Lives: ${lives}`);
                } else {
                    popscore(true);
                    console.log(`Correct! Score: ${osc} + 10 = ${score} | Lives: ${lives}`);
                }
            }

            if (mode === "max") qcount-- // Decrement from 20 so that we arent infinitely playing. 
            doit(true)
        } else {
            console.log(`Game Over! Final score: ${score} | Lives left: ${lives}`)
        }
    }
}

doit()
