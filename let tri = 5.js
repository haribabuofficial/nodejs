let tri = 5

let s = new String
for (i = 1; i <= tri; i++) {
    s += '*'
    console.log(s)
};

console.log('----------------------------------------')


for (j = tri; j>= 1; j--) {
    let d = new String
    for (k = j; k >= 1;k--) {
        d += '*'
    }
    console.log(d)
}

console.log('----------------------------------------')

for (i = 1; i<= tri ; i++) {
    let d = '*'
    console.log(d.repeat(i))
};

console.log('----------------------------------------')

for (j = tri; j>=1; j--) {
    let d = '*'
    console.log(d.repeat(j))
}


console.log('----------------------------------------')

console.log('triange')


for (j = tri -1 ; j >= 0 ; j--) {
    let d = '-'
    console.log(d.repeat(j) + '*'.repeat(tri-j) )
};

console.log('----------------')
/*
for (i = 1; i <= tri; i++) {
    let d = '-'
    console.log("*".repeat(i) + d.repeat(tri - i))
}
*/
console.log('----------------')

for (j = tri ; j > 0 ; j--) {
    let d = '-'
    console.log(d.repeat(j) + '*'.repeat(tri-j))
};

console.log('-----------------------')


for (i = 1; i <= 5; i++) {
    console.log(''.repeat(tri-i) + '*'.repeat(2*i -1))
}




//number triangle

tri = 5

console.log('a)')

for (let i =1; i<= tri; i++) {
    let o = ''
    for (let j = 1; j <= i; j++) {
        o = o + j
    }
    console.log(o)
};


console.log('----------------------------------------');


console.log('a2')

for (let i = 1; i <= tri; i++) {
    let o = ''
    for (let j = 1; j <= i; j++) {
        o = o + i
    }
    console.log(o)
}



console.log('----------------------------------------');



console.log('b)')

for (let i = tri; i >= 1; i--) {
    let o = ''
    for (let j = 1; j <= i; j++) {
        o = o + j
    }
    console.log(o)
};



console.log('----------------------------------------');


console.log('b2')

let a1 = 0

for (let i = tri; i >= 1; i--) {
    let o = ''
    a1 += 1
    for (let j = 1; j <= i; j++) {
        o = o + a1
    }
    console.log(o)
};


console.log('----------------------------------------');


console.log('c)')

for (i = 1; i <= tri; i++) {
    o = ''
    for (j = i; j < i+i; j++) {
        o = o + j
    }
    console.log(o)
}


console.log('----------------------------------------');


console.log('d)')

let a = 0
for (i = 1; i <= tri; i++) {
    let o = ''
    for (j = i; j < i+i; j++) {
        a += 1
        o = o + a
        
    }
    console.log(o)
}


console.log('-----------------------------------------');


console.log('e)')

for (i = tri-1; i >= 0; i--) {
    let space = '-'.repeat(i)
    let o = ''
    for (j = 1; j <= tri - i; j++) {
        o = o + j
    }
    console.log(space + o)
}


console.log('-----------------------------------------');


console.log('f)')

for (i = 0; i < tri; i++) {
    let space = '-'.repeat(i)
    let o = ''
    for (j = 1; j <= tri-i; j++) {
        o = o +j
    }
    
    console.log(space + o)
}


console.log('-----------------------------------------');


console.log('g)')

/*
for (i = 1; i <= tri; i++) {
    let space = '-'.repeat(tri-i)
    let star = '*'.repeat(2*i-1)
    
    console.log(space + star)
}
*/

for (i = 1; i <= tri; i++) {
    let space = '-'.repeat(tri-i)
    let o = ''
    for (j = 1; j <= 2*i-1; j++) {
        o = o + j
    }
    console.log(space + o)
}


console.log('-----------------------------------------');


console.log('e)')


/*
for (i = tri; i >= 1; i--) {
    let space = '-'.repeat(tri-i)
    let star = '*'.repeat(2*i-1)
    
    console.log(space + star)
}
*/


for (i = tri; i >= 1; i--) {
    let space = '-'.repeat(tri-i)
    let o = ''
    for (j = 1; j <= 2*i-1; j++) {
        o = o + j
    }
    console.log(space + o)
}

console.log('-----------------------------------------');


console.log('f)')

for (i = 1; i <= tri; i++) {
    let space = '-'.repeat(tri-i)
    let o = ''
    for (j = 1; j <= 2*i-1; j++) {
        o = o + j
    }
    console.log(space + o)
}
for (i = tri-1; i >= 1; i--) {
    let space = '-'.repeat(tri-i)
    let o = ''
    for (j = 1; j <= 2*i-1; j++) {
        o = o + j
    }
    console.log(space + o)
}















// 5

console.log('Q5')


let fullName = 'John Doe'

console.log('Length: ' + fullName.length)
console.log(`First letter: ${fullName.slice(0, 1)}`)
console.log(`First letter: ${fullName[0]}`)
console.log(`Last letter: ${fullName[7]}`)

console.log(`Replace: ${fullName.replace('Doe', 'Smith')}`)


console.log(`Hello, my name is ${fullName.split(' ')[0]} and I am 15 years old.`)


console.log('----------------------------------------')

console.log(6)
 
let fruits = ['apple', 'orange', 'banana', 'fig', 'pineapple']

console.log('Length: ' + fruits.length)
console.log(`First fruit: ${fruits[0]}`)
console.log(`Last fruit: ${fruits[fruits.length-1]}`)


let student = {
    name: "Alice",
    age: 20, 
    skills: ['JS']
};

console.log(student.name)

student.grade = 'A'
console.log(student);

student.skills[1] = 'node js'
console.log(student);

student.skills.push('metor js')
console.log(student); 

console.log('----------------------------------------');


console.log('Q7')

for (let a1 = 1; a1 <= 10; a1++) {
    console.log(a1)
};

console.log('-----')


let a2 = 1

while (a2 <= 10) {
    console.log(a2)
    a2++
};


console.log('-----')


let a3 = 1
do {
    console.log(a3)
    a3++
} while (a3 <= 10)


console.log('-----');


let a4 = ['apple', 'orange', 'banana', 'fig', 'pineapple'];

let a5 = []

for (let i = 0; i <= a4.length - 1; i++) {
    a5.push(a4[i].toUpperCase())
}

console.log(a5)


console.log('-----')


console.log('-----');

let a6 = 0

let a7 = []

for (let i = 1; i <= 100; i++) {
    a6 = a6 + i
    a7.push(a6)
};

console.log(a6)

console.log('-----');


let a8 = {
    a: 'what',
    b: 'r',
    c: 'u',
    d: 'doing'
};

for (let i in a8) {
    console.log(`${i} : ${a8[i]}`)
}
console.log('-----')



console.log('Q8')

function greet(name) {
    console.log(`"Hello, ${name}"`)
}

greet('Hari')


console.log('-----')


function square(num) {
    console.log(`Square of ${num} is ${num ** 2}`)
};

square(5)


console.log('-----')


function add(a, b) {
    console.log(`Sum of two number is ${a+b}`)
}

add(5, 6)

console.log('-----')


function Even(num) {
    if (num % 2 == 0) {
        return 'true'
    } else {
        return 'false'
    }
}

console.log(Even(4))
console.log(Even(5))


console.log('-----')


console.log('function')

l1 = [1, 3, 5, 2343, 534, 79];

console.log(Math.max(...l1))

console.log('----------------------------------');


