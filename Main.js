// 1. დაწერეთ ფუნცქია რომელიც გადააკონვერტირებს ცელსიუს ფარენჰეიტში და დააბრუნებს პასუხს.

function convert(celsius) {
    return celsius * 9/5 + 32
}

//console.log(convert(-10))

// 2. დაწერე თუნცქია რომელიც მიიღებს სტრინგს არგუმენტად და დააბრუნებს ამ სრინგის შებრუნებულს(reverse)

function reverse(text) {
    let res = ""
    for (let i = text.length - 1; i >= 0; i --) {
        res += text[i]
    }
    return res
}

//console.log(reverse("Giorgi"))

// 3. დაწერეთ ფუნქცია რომელიც პარამეტრად მიიღებს წინადადებას და დათვლის რამდენი სიტყვაა შიგნით

function counter(sentence) {
    let res = 0
    for (let i = 0; i < sentence.length; i ++) {
        if(sentence[i] == " ") res ++
    }
    return res + 1
}

//console.log(counter("es kursi dzalian magaria"))

// 4. დაწერეთ ფუნცქია რომელიც პარამეტრად მიიღებს სიტყვას და დააბრუნებს რამდენი ხმოვანია ამ სიტყვაში

function vowelCounter(word) {
    let res = 0
    for (let i = 0; i < word.length; i ++){
        if (word[i] == "a" || word[i] == "e" || word[i] == "i" || word[i] == "o" || word[i] == "u") {
            res++
        }
    }
    return res
}

//console.log(vowelCounter("hello world"))

// 5. დაწერეთ ფუნცქია რომელიც მიიღებს რიცხს პარამეტრად და დაგიბრუნებთ ამ რიცხვის ფაქტორიალს

function factorial(number) {
    let res = 1
    for (let i = 1; i <= number; i ++){
        res *= i
    }
    return res
}

//console.log(factorial(7))

// 6. დაწერეთ ფუნცქია რომლეიც მიიღებს რიცხს პარამეტრად და დაგიბრუნებთ 0 
// დან ამ რიცხვამდე მხოლოდ ლუწი რიცხვების ჯამს

function evenNumberSum(number) {
    let res = 0
    for (let i = 0; i < number; i ++){
        if (i % 2 == 0) res += i
    }
    return res
}

//console.log(evenNumberSum(10))

// 7. დაწერეთ ფუნცქია რომელიც მიიღებს სტუდენტის ქულას 
// არგუმენტად და დაგირბუნებთ სტუდენტის შეფასებას A,B,C,E,F

function gradeCalculator(point) {
    if (point > 100) return "invalid point"
    else if (point > 91) return "A"
    else if (point > 81) return "B"
    else if (point > 71) return "C"
    else if (point > 61) return "D"
    else if (point > 51) return "E"
    else return "F"
}

//console.log(gradeCalculator(93))

// 8. დაწერეთ ფუნცქია რომელიც მიიღებს პაროლს პარამეტრად თქვენი მიზანია შეამოწმოთ 
//    თუ არის 8 სიმბოლოზე მეტი შეიცავს რიცხვს და ერთი დიდ ასოს(capital letter)

function passwordChecker(password) {
    let hasCapital = false
    let hasNumber = false

    for (let i = 0; i < password.length; i ++){
        if (password.charCodeAt(i) >= 65 && password.charCodeAt(i) <= 90) hasCapital = true
        if (password.charCodeAt(i) >= 48 && password.charCodeAt(i) <= 57) hasNumber = true;
    }

    return password.length > 8 && hasCapital && hasNumber
}

//console.log(passwordChecker("Giorgi123"))










