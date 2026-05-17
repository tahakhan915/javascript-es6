// const colors = []
// colors.push('red')
// colors[0] = 'ggg'

// console.log(colors)


// class User{
//     constructor(username, email, password){
//         this.username = username;
//         this.email = email;
//         this.password = password;

//     }

//     static countUsers(){
//         console.log("There are 50 users...")
//     }

//     register(){
//         console.log(`${this.username} is now registered`)
//     }
// }

// let bob = new User('taha', 'tahakhan7688@gmail.com', '2222')
// bob.register()

// User.countUsers()


// class Member extends User{
//     constructor(username, email, password, userPackage){
//         super(username, email, password)
//         this.userPackage = userPackage;
//     }
//     getPackage(){
//         console.log(this.username + ' is subscribed ' + this.userPackage + ' package')
//     }

// }

// let mike = new Member('mike', ' mike@gmail.com ', '22222 ', 'standard')

// mike.getPackage()
// mike.register()


// function greet(name = 'taha'){
//     console.log('hello', name)
// }

// greet()


// let numbers = [1, 2, 3]

// let max = Math.max(...numbers)

// console.log(max)


// let username = 'bro code'
// let letters = [...username].join('=')

// console.log(letters)

// let fruits = ['apple', 'orange']
// let newFruits = [...fruits]
// console.log(newFruits)

// let fruits = ['apple', 'mango']
// let vegetable = ['carrots', 'potatoes']
// let foods = [...fruits, ...vegetable, 'eggs'];
// console.log(foods)

// let theString = 'hello'

// console.log(theString.includes('o'))


// console.log(0o543)

// console.log(Number.isNaN(7))
// console.log(Number.isInteger(NaN))


// function Prefixer(prefix){
//     this.prefix = prefix;
// }

// Prefixer.prototype.prefixArray = function(arr){
//     return arr.map(function(x){
//       console.log(this.prefix + x)
//     });
// }



// const obj = {
//   name: "Taha",
//   sayName: () => {
//     console.log(this.name);
//   },
// };

// obj.sayName()

// let arr = [5, 6, 7, 8]
// let arr1 = [5, 6, 7, 8]
// console.log( arr === arr1 )

// const letters = new Set(["a","b","c"]);


// // List all Elements
// let text = "";
// for (x of letters) {
//   text += x;
//   console.log(text)
// }


// let myMap = new Map(
//   [
//     ['a1', 'hello'],
//     ['b2', 'goodbye']
//   ]
// )

// myMap.set('c3' , 'Foo')

// console.log(myMap)

// function getData(method, url){
//   return new Promise(function(resolve, reject){
//     const xhr = new XMLHttpRequest();
//     xhr.open(method, url)
//     xhr.send()


//     xhr.onload = function(){
//       if(this.status >= 200 && this.status < 300){
//         resolve(this.response)
//       }
//       else{
//         reject({
//           status: this.status,
//           statusText: this.statusText
//         })
//       }
//     }
//     xhr.onerror = function(){
//       reject(
//         {
//           status: this.status,
//           statusText: this.statusText
//         }
//       )
//     }

    

//   })
// }


// getData('GET', 'https://jsonplaceholder.typicode.com/users').then((data) => {
//   let items = JSON.parse(data)
//   let output = ''
//   for (let item of items){
//     output += `
//       <li>
//         <h3>${item.id}</h3>
//         <p>Name: ${item.name} </p>
//         <p>City: ${item.address.city}</p>
//       </li>

//     `
//     console.log(output)
    

//   }
//   document.getElementByClass('json-items').innerHTML = output

// }).catch((err)=> {
//   console.log(err)
// })



// function *g1(){
  
//   yield 1;
//   console.log('hello')
//   console.log('world')
//   yield 2;
//   return 'returned...'
// }


// let g = g1()

// console.log(g.next())
// console.log(g.next())
// console.log(g.next())
// console.log(g.next())
// console.log(g.next())

// console.log(g.next())

// const learningPromise = new Promise((resolve, reject) => {
//   const number = prompt('Enter any number')
//   if (number % 2 == 0) resolve('Resolved...')
//   else reject('Rejects...')
// })


// learningPromise.then((success) => {
//   console.log('wooww....', success)
// }).catch((err) => {
//   console.log(err)
// })


// let obj = {
//   something: function(){
//     console.log("hello")
//   }
// }

// console.log(obj.something)


const myMap = new Map()
const func = () => {} 

myMap.set(func, "function")



// myMap.delete(func)
// console.log(myMap)

// console.log(myMap.keys())

// console.log(typeof(myMap.values()))


// for (let [key, val] of myMap){
//   console.log(key, val)
// }


const arr = [1, 2, 3, 4, 5]


// const filterFunc = (num) => {
//   return num > 2
// }

// const numArray = arr.filter(filterFunc)

// console.log(numArray)


// const findElement = arr.find(num => num == 2)

// console.log(findElement)


// const index = arr.findIndex((num) => num > 2)
// console.log(index)

// let sum = 0
// arr.forEach((num) => {
  
//   sum += num
// })

// console.log(sum)


// arr.forEach((item, index, arr) => {
//   arr[index] = item * 10
// })

// console.log(arr)


// const fruits = ['apple', 'mango', 'banana', 'orange']
// const fruit = fruits.at(2)
// console.log(fruit)


// const mapArray = arr.map((num) => {
//   return num * 10
// })

// console.log("map Array", mapArray)

// const ans = arr.some(function test(num){
//   if (num % 2 === 0){
//     console.log(num)
//     console.log('even..')
//     return true
//   }
// })

// console.log(ans)


// const users = [
//   {id: 1, name: 'Ali', active: true},
//   {id: 2, name: 'Aliyan', active: true},
//   {id: 3, name: 'Taha', active: false},

// ]

// const activeUsers = users.filter((items) => {
//   if (items["active"] == true){
//     return true
//   }
// })

// console.log(activeUsers)


// const users = [
//   {name: 'Pen', price: 20},
//   {name: 'Book', price: 120},
//   {name: 'Bag', price: 500},

// ]

// console.log(users.find((items) => {
//   return items["price"] > 100
     
// })["name"])


// const employees = [
//   {name: 'A', salary: 30000},
//   {name: 'B', salary: 40000}
// ]

// const newEmployees = employees.map((items) => {
//   items["salary"] = items["salary"] + (items["salary"] / 10)
//   return items
// })

// console.log(newEmployees)


// const roles = ["admin", "editor", "users", "manager"]

// console.log(roles.some((item) => {
//   return item === "manager"
// }))

// const numbers = [10, 20,30, 40, 50]
// console.log(numbers.at(-1))
// console.log(numbers.at(-2))


// class Person{
//     constructor(name, age){
//         this.name = name;
//         this.age = age;

//     }
// }

// class Employees extends Person{
//     constructor(name, age, position){
//         super(name, age)
//         this.position = position;
//     }
// }

// const person1 = new Person('taha', 22)


// console.log(person1.name)

// const emp1 = new Employees('Taha', 22, 'Mern Dev')
// console.log(emp1.name)
// console.log(emp1.age)
// console.log(emp1.position)


// class BackAccount {
//     #balance = 0;
//     deposit(amount){
//         this.#balance = this.#balance + amount;

//     }

//     getBalance(){
//         console.log("My remaining balance", this.#balance)
//     }
// }

// const acc = new BackAccount()
// acc.deposit(100)
// acc.getBalance()
// acc.deposit(200)
// acc.getBalance()

// class Car{
//     startEngine(){
//         console.log('Engine started...')
//     }

//     drive(){
//         this.startEngine()
//         console.log("driving")
//     }
// }

// const car1 = new Car()

// car1.drive()

// class BankAccount {
//     #accountNumber = 1223223;
//     owner = 'Muhammad Taha'
//     #balance = 1000

//     deposit(balance){
//         this.#balance = this.#balance + balance

//     }

//     withdraw(amount){
//         this.#balance = this
//     }

// }

// class SavingsAccount extends BankAccount{

//     interestRate

//     addInterest()
// }


// const checked = document.getElementById('cbox')
// const password = document.getElementById('password')


// const handleCheckBox = () => {
//     console.log(checked.checked)
//     console.log(password.type)
//     if(checked.checked){
//         password.type = 'text'
//         console.log(password.val)
//     }
   
// }

// const showPassword = () => {
//     password.type = 'text' 
//     console.log(password.val) 



    
    
// }


// const emails = [
//     'test@gmail.com',
//     'invalid-email',
//     'user@yahoo.com'
// ]

// console.log(
//     emails.filter((email) => {
        
//         return email.includes("@gmail.com") || email.includes("@yahoo.com")


//     })
// )

// const fruits = ['apple', 'banana', 'apple', 'orange', 'banana']

// const count = {

// }

// fruits.forEach((item) => {
//     if(count[item]){
//         count[item]++
//     }
//     else{
//         count[item] = 1
//     }
    


// })

// console.log(count)

// const marks = [
//     {name: 'Ali', score: 75},
//     {name: 'Sara', score: 32},
//     {name: 'Ahmed', score: 80}
// ]

// console.log(
//     marks.find((item) => {
//         return item["score"] < 40
//     })
// )

// const orders = [
//     {id: 1, amount: 500, paid: true},
//     {id: 2, amount: 800, paid: false},
//     {id: 3, amount: 300, paid: true}

// ]

// console.log(orders.filter((item) => {
//     return item.paid
// }).map(item => item))

// const obj = {name: "taha"}

// localStorage.setItem("myName", obj)

// console.log(typeof(localStorage.getItem("myName")))


// const user = {
//   name: "Taha",
//   age: 21,
//   role: "Admin"
// };

// const { name, age } = user;

// // console.log(name); // Taha


// // const { role: position } = user;
// // console.log(position);

// console.log(user.id)


// let name = "Taha";
// let age = 21;

// const user = { name, age };
// console.log(user);


// const aarr = [1, 2, 3];
// console.log(...aarr);


// function show(...args) {
//   console.log(args);
// }

// show(10, 20)



function getData() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Data ready"), 2000);
  });
}

async function show() {
  console.log("Start of show");

  let result = await getData();  // ← yahan sirf show function pause hua

  console.log(result);
  console.log("End of show");
}

// show();

console.log(show())

console.log("Main thread is free and running!");

db.posts.insert({
  title: 'Post one',
  body: 'Body of post one',
  category: 'News',
  tags: ['news', 'events'],
  user: {
    name: 'John Doe',
    status: 'author'
  },
  date: Date()

})


db.posts.insertMany([
  {
    title: 'Post Two',
    body: 'Body of post two',
    category: 'Technology',
    date: Date()
  },
  {
    title: 'Post Three',
    body: 'Body of post three',
     category: 'News',
     date: Date()
  },
  {
    title: 'Post Four',
    body: 'Body of post three',
    category: 'Entertainment'
  }
])



db.posts.find({
  title: 'Post One'
}, {
  category: 1,
  tags: 1
}
)

db.posts.updateOne({title: 'Post Two'},
  {
    tile: 'Tiles...'
  }
  
)

db.posts.replaceOne({
  title: 'Posts...'
}, {
  only: 'One'
}
)

db.posts.update({title: 'Post Three'},
  {
    $set: {
      comments: [
        {
          body: 'Comment One',
          user: 'Taha',
          data: Date()
        },
        {
          body: 'Comment Two',
          user: 'Ahsan',
          date: Date()
        }
      ] 

      
      
    }
  }
)


db.posts.find({
  comments: {
    $elemMatch: {
       user: 'Taha'
    }
  }
})



db.posts.createIndex({title: 'text'})

db.posts.find({
  $text: {
    $search: "\"Post o\""
  }
})


db.posts.update({
  title: 'Post one'
}, {
  $set: {
    views: 4
  }
}
)

db.posts.find({$gt: {
  views: 5
}})