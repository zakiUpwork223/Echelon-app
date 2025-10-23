// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient();

// async function main() {
//   // Create users
//   await prisma.user.createMany({
//     data: [
//       {
//         name: 'John Doe',
//         age: '30',
//         gender: 'MALE',
//         contactNumber: '123-456-7890',
//         email: 'john.doe@example.com',
//         password: 'password123',
//         is_emailVerified: true,
//         is_Active: true,
//         is_Deleted: false,
//         role: 'CUSTOMER',
//         createdAt: new Date(),
//         updatedAt: new Date(),
//         deletedAt: false,
//       },
//       {
//         name: 'Jane Smith',
//         age: '25',
//         gender: 'FEMALE',
//         contactNumber: '987-654-3210',
//         email: 'jane.smith@example.com',
//         password: 'password456',
//         is_emailVerified: true,
//         is_Active: true,
//         is_Deleted: false,
//         role: 'CUSTOMER',
//         createdAt: new Date(),
//         updatedAt: new Date(),
//         deletedAt: false,
//       },
//       {
//         name: 'Alice Johnson',
//         age: '40',
//         gender: 'TRANSGENDER',
//         contactNumber: '555-555-5555',
//         email: 'alice.johnson@example.com',
//         password: 'password789',
//         is_emailVerified: true,
//         is_Active: true,
//         is_Deleted: false,
//         role: 'CUSTOMER',
//         createdAt: new Date(),
//         updatedAt: new Date(),
//         deletedAt: false,
//       },
//     ],
//   });

// //   // Create addresses
// //   await prisma.address.createMany({
// //     data: [
// //       {
// //         type: 'HOME',
// //         street: '123 Street',
// //         city: 'City',
// //         country: 'Country',
// //         userId: '4685507a-ab77-4f64-af32-4accf6f4a86c', // Dummy UUID for user ID
// //       },
// //       {
// //         type: 'OFFICE',
// //         street: '456 Avenue',
// //         city: 'Town',
// //         country: 'Country',
// //         userId: 'a09abcae-18cc-44f2-bf76-f45a60ed8740', // Dummy UUID for user ID
// //       },
// //       {
// //         type: 'HOME',
// //         street: '789 Boulevard',
// //         city: 'City',
// //         country: 'Country',
// //         userId: 'd5bb323e-93f5-4e64-967d-444366b0ba6a', // Dummy UUID for user ID
// //       },
// //     ],
// //   });

// //   // Create verify users
// //   await prisma.verifyUser.createMany({
// //     data: [
// //       {
// //         email: 'user1@example.com',
// //         otp: '123456',
// //         verificationTries: 0,
// //       },
// //       {
// //         email: 'user2@example.com',
// //         otp: '654321',
// //         verificationTries: 0,
// //       },
// //     ],
// //   });

// //   // Create restaurants
// //   await prisma.restaurant.createMany({
// //     data: [
// //       {
// //         name: 'Restaurant A',
// //         description: 'A great place to eat!',
// //         address: '123 Main St',
// //         city: 'City',
// //         cuisineType: ['Fast Food'],
// //         contactNumber: '123-456-7890',
// //         coverPhoto: 'https://example.com/restaurantA.jpg',
// //         deliveryCharges: 5.99,
// //         openingTime: '09:00:00',
// //         closingTime: '21:00:00',
// //         locationId: '4367f453-30af-4bfc-bb69-cc5977ff4743', // Use existing location ID
// //         ownerId: '4685507a-ab77-4f64-af32-4accf6f4a86c',
// //         status: 'OPEN',
// //       },
// //       {
// //         name: 'Restaurant B',
// //         description: 'Delicious food served fresh!',
// //         address: '456 Oak St',
// //         city: 'Town',
// //         cuisineType: ['Italian'],
// //         contactNumber: '987-654-3210',
// //         coverPhoto: 'https://example.com/restaurantB.jpg',
// //         deliveryCharges: 3.99,
// //         openingTime: '08:00:00',
// //         closingTime: '20:00:00',
// //         locationId: '9c7b9809-7fba-4f58-9234-d32c9e8ff2f1', // Use existing location ID
// //         ownerId: 'a09abcae-18cc-44f2-bf76-f45a60ed8740',
// //         status: 'OPEN',
// //       },
// //     ],
// //   });

// //   // Create locations
// //   await prisma.location.createMany({
// //     data: [
// //       {
// //         latitude: 37.7749,
// //         longitude: -122.4194,
// //       },
// //       {
// //         latitude: 40.7128,
// //         longitude: -74.006,
// //       },
// //     ],
// //   });

// //   // Create menu items
// //   await prisma.menuItem.createMany({
// //     data: [
// //       {
// //         name: 'Margherita Pizza',
// //         description:
// //           'Classic pizza topped with tomato sauce, mozzarella, and basil',
// //         price: 9.99,
// //         photo: 'https://example.com/margherita.jpg', // Ensure this is a valid URL
// //         restaurantId: '60f49ff4-cdb7-4cb3-8f67-860a59b8a901', // Assuming '1' is a valid restaurantId
// //         categories: ['PIZZA', 'AFGHAN', 'CAKES'],
// //       },
// //       {
// //         name: 'Cheeseburger',
// //         description: 'Juicy beef patty with melted cheese, lettuce, and tomato',
// //         price: 7.99,
// //         photo: 'https://example.com/cheeseburger.jpg', // Ensure this is a valid URL
// //         restaurantId: '9ff42a1b-df47-4615-82e9-29de0c3d17d6', // Assuming '2' is a valid restaurantId
// //         categories: ['BURGERS'],
// //       },
// //     ],
// //   });

// //   // Create menu item variations
// //   await prisma.menuItemVariation.createMany({
// //     data: [
// //       {
// //         name: 'Flavor',
// //         value: 'Cheese',
// //         type: 'FLAVOR',
// //         menuItemId: '593d945b-fcb1-4e94-ae67-35dd756724a4', // Assuming '1' is a valid menuItemId
// //         cartItemId: '',
// //       },
// //       {
// //         name: 'Size',
// //         value: 'Large',
// //         type: 'SIZE',
// //         menuItemId: 'e10ebd4d-164a-4378-ae2a-ee44f76c3ab9', // Assuming '1' is a valid menuItemId
// //         cartItemId: '',
// //       },
// //     ],
// //   });

// //   await prisma.cart.createMany({
// //     data: [
// //       {
// //         customerId: '4685507a-ab77-4f64-af32-4accf6f4a86c',
// //       },
// //       {
// //         customerId: 'd5bb323e-93f5-4e64-967d-444366b0ba6a',
// //       },
// //     ],
// //   });

// //   await prisma.order.createMany({
// //     data: [
// //       {
// //         customerId: '4685507a-ab77-4f64-af32-4accf6f4a86c', // Assuming '7ae57a27-35a2-4e07-902f-7777f073d0a0' is a valid customerId
// //         notes: 'Extra sauce, please',
// //         deliveryAddress: '123 Main St',
// //         amount: 25,
// //         totalAmount: 25,
// //         status: 'PENDING',
// //         payment_method: 'CASH',
// //         cartId: 'a8cd55a7-8646-45e3-be7a-5fba12fe709c', // Assuming '7a6c0879-43b5-4f54-bc1d-33691d0523a3' is a valid cartId
// //       },
// //       {
// //         customerId: 'd5bb323e-93f5-4e64-967d-444366b0ba6a', // Assuming 'b1b7e85d-6a4e-4e7d-a6e5-47c5b49d91d5' is a valid customerId
// //         notes: 'No onions, please',
// //         deliveryAddress: '456 Oak St',
// //         amount: 35,
// //         totalAmount: 35,
// //         status: 'PENDING',
// //         payment_method: 'CARD',
// //         cartId: 'b4b1f70a-9dbf-446c-b0e0-0e5281923409', // Assuming '3e24e89c-1b7b-46f0-947f-0f9351e1ce8b' is a valid cartId
// //       },
// //     ],
// //   });

// //   await prisma.orderItem.createMany({
// //     data: [
// //       {
// //         orderId: '0d3da746-6d6f-498f-856e-6b1426434027', // Assuming 'ebc24768-7469-4a8b-b2e6-f0b26dbaaad6' is a valid orderId
// //         menuItemId: '"593d945b-fcb1-4e94-ae67-35dd756724a4', // Assuming 'd6e2e405-ee7b-4de0-87ff-525d9fcf3948' is a valid menuItemId
// //       },
// //       {
// //         orderId: '530d903d-e85a-4365-903a-34dad07e73e9', // Assuming 'f366e13b-5425-4973-bc3a-10a6f1a4d6a1' is a valid orderId
// //         menuItemId: 'e10ebd4d-164a-4378-ae2a-ee44f76c3ab9', // Assuming 'd6e2e405-ee7b-4de0-87ff-525d9fcf3949' is a valid menuItemId
// //       },
// //     ],
// //   });

// //   await prisma.cartItem.createMany({
// //     data: [
// //       {
// //         itemId: '593d945b-fcb1-4e94-ae67-35dd756724a4', // Assuming 'd6e2e405-ee7b-4de0-87ff-525d9fcf3948' is a valid itemId
// //         quantity: 2,
// //         cartId: 'a8cd55a7-8646-45e3-be7a-5fba12fe709c', // Assuming 'd6e2e405-ee7b-4de0-87ff-525d9fcf3948' is a valid cartId
// //       },
// //       {
// //         itemId: 'e10ebd4d-164a-4378-ae2a-ee44f76c3ab9', // Assuming 'd6e2e405-ee7b-4de0-87ff-525d9fcf3949' is a valid itemId
// //         quantity: 4,
// //         cartId: 'b4b1f70a-9dbf-446c-b0e0-0e5281923409', // Assuming 'd6e2e405-ee7b-4de0-87ff-525d9fcf3949' is a valid cartId
// //       },
// //       // Add more cart items as needed
// //     ],
// //   });

// //   await prisma.user.create({
// //     data: {
// //       name: 'John Doe1',
// //       age: '32',
// //       gender: 'Male',
// //       contactNumber: '123-456-7890',
// //       email: 'john1.doe@example.com',
// //       password: 'password123',
// //       is_emailVerified: true,
// //       is_Active: true,
// //       is_Deleted: false,
// //       role: 'RIDER',
// //       createdAt: new Date(),
// //       updatedAt: new Date(),
// //       deletedAt: false,
// //     },
// //   });

// //   await prisma.vehicle.create({
// //     data: {
// //       type: 'Bike',
// //       registrationNumber: 'ABC123',
// //       userId: '5fc55150-2a7a-4758-b74b-0690f17054c5',
// //       updatedAt: new Date(),
// //       deletedAt: false,
// //       createdAt: new Date(),
// //     },
// //   });

// //   await prisma.delivery.create({
// //     data: {
// //       orderId: '0d3da746-6d6f-498f-856e-6b1426434027',
// //       riderId: '5fc55150-2a7a-4758-b74b-0690f17054c5',
// //       status: 'PENDING',
// //       createdAt: new Date('2024-05-06T00:00:00Z'),
// //       updatedAt: new Date('2024-05-06T00:00:00Z'),
// //       deletedAt: false,
// //     },
// //   });
// }

// main()
//   .catch((e) => {
//     throw e;
//   })
//   .finally(async () => {
//     await prisma.$disconnect();
//   });
