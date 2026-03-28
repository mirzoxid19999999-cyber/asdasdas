// 1. Promptlar orqali ma'lumotlarni so'rash
let ism = prompt("Ismingizni kiriting:");
let id = prompt("Space ID'ingizni kiriting:");
let password = prompt("Space parolingizni kiriting:");

// 2. Ma'lumotlarni bitta obyekt holatiga keltirish
let userSpaceData = {
    name: ism,
    id: id,
    password: password
};

// 3. Natijani konsolga chiqarish
console.log(userSpaceData);