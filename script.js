{//1
console.log(25 + 4)
console.log(25 - 4)
console.log(25 * 4)
console.log(25 / 4)

//2
console.log(100 % 30)

//3
console.log(7 ** 2)

//4
console.log(2 ** 5)

//5
let a = 50
console.log(a / 5)

//6
console.log(45 % 6)

//7
console.log(0.5 * 8)

//8
console.log(200 - 75)

//9
console.log(10 + 20 + 30)

//10
console.log(9 % 2)
}

{
//11
let a = 5
console.log(a++)
console.log(a)

//12
let b = 5
console.log(++b)
console.log(b)

//13
let c = 10
let d = c++
console.log(c, d)

//14
let e = 10
let f = ++e
console.log(e, f)

//15
let g = 1
let h = g++ + g++
console.log(g, h)

//16
let i = 1
let j = ++i + ++i
console.log(i, j)

//17
let k = 3
k = k++
console.log(k)

//18
let l = 3
l = ++l
console.log(l)

//19
let x = 5
let y = --x
console.log(x, y)

//20
let p = 5
let q = p--
console.log(p, q)

//21
let r = 2
let s = r++ + ++r + r++
console.log(r, s)

//22
let t = 4
let u = --t + t-- + --t
console.log(t, u)

//23
let v = 1
let w = ++v + v++ + ++v
console.log(v, w)

//24
let m = 5
let n = m++ + m++ + m++
console.log(m, n)

//25
let z = 10
z += z++
console.log(z)
}

{
    //26
let a = 10
a += 5
console.log(a)

//27
let b = 20
b -= 8
console.log(b)

//28
let c = 7
c *= 3
console.log(c)

//29
let d = 40
d /= 5
console.log(d)

//30
let e = 25
e %= 4
console.log(e)

//31
let f = 5
f += 3
f *= 2
console.log(f)

//32
let g = 10
g -= 2
g /= 4
console.log(g)

//33
let h = 8
h %= 3
console.log(h)

//34
let i = 6
i += i
console.log(i)

//35
let j = 2
j *= j + 3
console.log(j)

}
{
console.log(5 == "5")
console.log(5 === "5")
console.log(0 == false)
console.log(0 === false)
console.log(null == undefined)
console.log(null === undefined)
console.log("10" > 5)
console.log("2" > "10")
console.log(true == 1)
console.log(true === 1)
}
{
console.log(true && false)
console.log(true || false)
console.log(false || false)
console.log(!true)
console.log(!(5 > 2))
console.log(5 > 3 && 10 > 5)
console.log(5 > 3 && 10 < 5)
console.log(5 < 3 || 10 < 5)
console.log(5 < 3 || 10 > 5)
console.log((5 > 2 && 3 > 1) || (10 < 2))
}
{
    //56
let age = 20
console.log(age >= 18 ? "Adult" : "Minor")

//57
let marks = 60
console.log(marks >= 50 ? "Pass" : "Fail")

//58
let num = 7
console.log(num % 2 === 0 ? "Even" : "Odd")

//59
let score = 85
console.log(score >= 90 ? "A" : score >= 75 ? "B" : "C")

//60
let number = -3
console.log(number >= 0 ? "Positive" : "Negative")
}
{
    console.log("Hello" + " " + "World")

let first = "Kevin"
let last = "B"
console.log(first + " " + last)

console.log(`${first} ${last}`)

console.log("10" + 5)

console.log(5 + "10")
}
{
    console.log("5" + 2)
console.log("5" - 2)
console.log("5" * 2)
console.log(true + 1)
console.log(false + "1")
}
{
console.log(Number("123"))
console.log(Number("abc"))
console.log(Number(true))
console.log(Boolean(""))
console.log(Boolean("hello"))
}