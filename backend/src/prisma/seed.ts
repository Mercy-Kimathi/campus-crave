import {db } from './db.js';
async function seed(){
    //create a customer
    await db.orm.public.User.create({
        name: 'John Doe',
        email: "john.doe@example.com",
        passwordHash: "temporal-seed-hash",
        role: "CUSTOMER"
    })
    await db.orm.public.User.create({
        name: "Admin User",
        email: "admintest@example.com",
        passwordHash: "temporal-seed-hash",
        role: "ADMIN",
    })
    await db.orm.public.User.create({
        name: "Nicole Rider",
        email: "ridertest@example.com",
        passwordHash: "temporal-seed-hash",
        role: "Rider",
    })
    console.log("seeded to the database")
}
seed()
    .catch(console.error)
    .finally(()=> db.close())

await db.orm.public.Restaurant.create({
        name: "Mum's hotel",
        description: "Good meals",
        address: "Around Market",
        isOpen: true,
    })
await db.orm.public.Restaurant.create({
    name: "Mama Hassan",
    description: "Lots of food",
    address: "Market,Maseno",
    isOpen: true
})

const menuItems = [
    {
        name: "rice beef stew",
        description: "small",
        price: 200,
        isAvailable: true,
        restaurantId: 1,
    },
    {
        name: "rice beef stew",
        description: "delicious",
        price: 230,
        isAvailable: true,
        restaurantId: 2,
    },
    {
        name: "chapati minji",
        description: "small",
        price: 120,
        isAvailable: true,
        restaurantId: 1,
    },
    {
        name: "chapati minji",
        description: "small",
        price: 130,
        isAvailable: true,
        restaurantId: 2,
    }
]
for(const item of menuItems){
    await db.orm.public.MenuItem.create(item);
}

await db.orm.public.Order.create({
    userId: 1,
    restaurantId: 2,
    status: "PENDING",
    totalAmount: 340,
})