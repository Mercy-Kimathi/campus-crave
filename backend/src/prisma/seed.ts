import { POSTGRES_MIN_SERVER_VERSION } from "@prisma/orm-target-postgres/target/server-version";
import { db } from "./db.js";
import { userInfo } from "node:os";
import { stringify } from "node:querystring";

async function seed() {
    const customerData = {
        name: "John Doe",
        email: "john.doe@example.com",
        passwordHash: "temporal-seed-hash",
        role: "CUSTOMER",
    };
    const existingCustomer = await db.orm.public.User.where({ email: customerData.email }).first();
    let customer = existingCustomer;
    if (customer) {
        await db.orm.public.User.where({ email: customerData.email }).update(customerData);
    } else {
        customer = await db.orm.public.User.create(customerData);
    }

    const adminData = {
        name: "Admin User",
        email: "admintest@example.com",
        passwordHash: "temporal-seed-hash",
        role: "ADMIN",
    };
    const existingAdmin = await db.orm.public.User.where({ email: adminData.email }).first();
    if (existingAdmin) {
        await db.orm.public.User.where({ email: adminData.email }).update(adminData);
    } else {
        await db.orm.public.User.create(adminData);
    }

    const riderUserData = {
        name: "Nicole Rider",
        email: "ridertest@example.com",
        passwordHash: "temporal-seed-hash",
        role: "RIDER",
    };
    const existingRiderUser = await db.orm.public.User.where({ email: riderUserData.email }).first();
    let riderUser = existingRiderUser;
    if (riderUser) {
        await db.orm.public.User.where({ email: riderUserData.email }).update(riderUserData);
    } else {
        riderUser = await db.orm.public.User.create(riderUserData);
    }

    const mumsHotelData = {
        name: "Mum's hotel",
        description: "Good meals",
        address: "Around Market",
        isOpen: true,
    };
    const existingMumsHotel = await db.orm.public.Restaurant.where({ name: mumsHotelData.name }).first();
    let mumsHotel = existingMumsHotel;
    if (mumsHotel) {
        await db.orm.public.Restaurant.where({ name: mumsHotelData.name }).update(mumsHotelData);
    } else {
        mumsHotel = await db.orm.public.Restaurant.create(mumsHotelData);
    }

    const mamaHassanData = {
        name: "Mama Hassan",
        description: "Lots of food",
        address: "Market, Maseno",
        isOpen: true,
    };
    const existingMamaHassan = await db.orm.public.Restaurant.where({ name: mamaHassanData.name }).first();
    let mamaHassan = existingMamaHassan;
    if (mamaHassan) {
        await db.orm.public.Restaurant.where({ name: mamaHassanData.name }).update(mamaHassanData);
    } else {
        mamaHassan = await db.orm.public.Restaurant.create(mamaHassanData);
    }

    const oxygenData = {
        name: "Oxygen Premier",
        description: "Top quality food and fast delivery",
        address: "Siriba gate, Maseno",
        isOpen: true,
    };
    const existingOxygen = await db.orm.public.Restaurant.where({ name: oxygenData.name }).first();
    let oxygenPremier =existingOxygen;
    if (oxygenPremier) {
        await db.orm.public.Restaurant.where({ name: oxygenData.name }).update(oxygenData);
    } else {
        oxygenPremier= await db.orm.public.Restaurant.create(oxygenData);
    }

    const menuItems = [
        {
            name: "rice beef stew",
            description: "small",
            price: "200",
            isAvailable: true,
            RestaurantId: mumsHotel.id,
        },
        {
            name: "rice beef stew",
            description: "delicious",
            price: "230",
            isAvailable: true,
            RestaurantId: mamaHassan.id,
        },
        {
            name: "chapati minji",
            description: "small",
            price: "120",
            isAvailable: true,
            RestaurantId: oxygenPremier.id,
        },
        {
            name: "burger",
            description: "small",
            price: "130",
            isAvailable: true,
            RestaurantId: mamaHassan.id,
        },
    ];

    
    const createdMenuItems=[];
    for (const item of menuItems) {
        const existingItem = await db.orm.public.MenuItem
            .where({ name: item.name, RestaurantId: item.RestaurantId })
            .first();
        let createdItem = existingItem;
        if (createdItem) {
            await db.orm.public.MenuItem
                .where({ name: item.name, RestaurantId: item.RestaurantId })
                .update(item);
        } else {
            createdItem = await db.orm.public.MenuItem.create(item);
        }
        createdMenuItems.push(createdItem);
    }

    const firstOrderData = {
        userId: customer.id,
        RestaurantId: mamaHassan.id,
        status: "PENDING",
        totalAmount: "340",
    };
    const existingFirstOrder = await db.orm.public.Order
        .where({ userId: customer.id, RestaurantId: mamaHassan.id, status: "PENDING" })
        .first();
    let firstOrder = existingFirstOrder;
    if (firstOrder) {
        await db.orm.public.Order
            .where({ userId: customer.id, RestaurantId: mamaHassan.id, status: "PENDING" })
            .update(firstOrderData);
    } else {
        firstOrder = await db.orm.public.Order.create(firstOrderData);
    }

    const secondOrderData = {
        userId: riderUser.id,
        RestaurantId: mumsHotel.id,
        status: "CONFIRMED",
        totalAmount: "560",
    };
    const existingSecondOrder = await db.orm.public.Order
        .where({ userId: riderUser.id, RestaurantId: mumsHotel.id, status: "CONFIRMED" })
        .first();
        let secondOrder=existingSecondOrder;
    if (secondOrder) {
        await db.orm.public.Order
            .where({ userId: riderUser.id, RestaurantId: mumsHotel.id, status: "CONFIRMED" })
            .update(secondOrderData);
    } else {
        await db.orm.public.Order.create(secondOrderData);
    }

    const firstOrderItemData= {
        orderId: firstOrder.id,
        menuItemId: createdMenuItems[3].id
    }
 const existingfirstOrderItem = await db.orm.public.OrderItem
                       .where({
                        orderId: firstOrder.id,
                        menuItemId: createdMenuItems[3].id
                       })
                       .first()
            let firstOrderItem= existingfirstOrderItem;
    if (firstOrderItem) {
        await db.orm.public.OrderItem
            .where({orderId: firstOrder.id, menuItemId: createdMenuItems[3].id})
            .update(firstOrder)
            } else {
                await db.orm.public.OrderItem.create(firstOrderItemData)
            }

    const riderData = {
        userId: riderUser.id,
        phone: "0700432045",
        isAvailable: true,
    };
    const existingRider = await db.orm.public.Rider.where({ userId: riderUser.id }).first();
    let rider = existingRider;
    if (rider) {
        await db.orm.public.Rider.where({ userId: riderUser.id }).update(riderData);
    } else {
        rider = await db.orm.public.Rider.create(riderData);
    }

    const deliveryData = {
        orderId: firstOrder.id,
        riderId: rider.id,
        status: "WAITING",
    };
    const existingDelivery = await db.orm.public.Delivery.where({ orderId: firstOrder.id }).first();
    if (existingDelivery) {
        await db.orm.public.Delivery.where({ orderId: firstOrder.id }).update(deliveryData);
    } else {
        await db.orm.public.Delivery.create(deliveryData);
    }

    console.log("Seeded the database");
}

seed()
    .catch((error) => {
        console.error("Failed to seed the database:", error);
        process.exitCode = 1;
    })
    .finally(() => db.close());

  