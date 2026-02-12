const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');

mongoose.connect('mongodb://localhost:27017/catalog_creator')
    .then(() => console.log('Connected to MongoDB for seeding'))
    .catch(err => {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    });

const seedData = async () => {
    try {
        await Product.deleteMany({});
        await Category.deleteMany({});

        const categories = await Category.insertMany([
            { name: 'Electronics' },
            { name: 'Clothing' },
            { name: 'Home & Garden' },
            { name: 'Books' }
        ]);

        const products = [
            {
                name: 'Smartphone X',
                description: 'Latest model with high-res camera',
                price: 999,
                rating: 4.5,
                stock: 50,
                brand: 'TechBrand',
                category: categories[0]._id,
                image_url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c21hcnRwaG9uZXxlbnwwfHwwfHx8MA%3D%3D'
            },
            {
                name: 'Laptop Pro',
                description: 'Powerful laptop for professionals',
                price: 1499,
                rating: 4.8,
                stock: 30,
                brand: 'TechBrand',
                category: categories[0]._id,
                image_url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bFYwdG9wfGVufDB8fDB8fHww'
            },
            {
                name: 'Cotton T-Shirt',
                description: 'Comfortable 100% cotton t-shirt',
                price: 25,
                rating: 4.2,
                stock: 100,
                brand: 'FashionCo',
                category: categories[1]._id,
                image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dCUyMHNoaXJ0fGVufDB8fDB8fHww'
            },
            {
                name: 'Jeans',
                description: 'Classic blue jeans',
                price: 60,
                rating: 4.4,
                stock: 80,
                brand: 'FashionCo',
                category: categories[1]._id,
                image_url: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8amVhbnN8ZW58MHx8MHx8fDA%3D'
            },
            {
                name: 'Garden Shovel',
                description: 'Durable steel shovel',
                price: 35,
                rating: 4.6,
                stock: 20,
                brand: 'GardenPro',
                category: categories[2]._id,
                image_url: 'https://images.unsplash.com/photo-1622345517228-56942c4c34a2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2hvdmVsfGVufDB8fDB8fHww'
            },
            {
                name: 'Sci-Fi Novel',
                description: 'Best-selling science fiction book',
                price: 15,
                rating: 4.9,
                stock: 200,
                brand: 'BookPress',
                category: categories[3]._id,
                image_url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGJvb2t8ZW58MHx8MHx8fDA%3D'
            },
            {
                name: 'Wireless Headphones',
                description: 'Noise cancelling headphones',
                price: 199,
                rating: 4.7,
                stock: 45,
                brand: 'AudioTech',
                category: categories[0]._id,
                image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aGVhZHBob25lc3xlbnwwfHwwfHx8MA%3D%3D'
            },
            {
                name: 'Coffee Maker',
                description: 'Programmable coffee maker',
                price: 80,
                rating: 4.3,
                stock: 30,
                brand: 'HomeBrew',
                category: categories[2]._id,
                image_url: 'https://plus.unsplash.com/premium_photo-1675276332194-e0e64335ce67?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29mZmVlJTIwbWFrZXJ8ZW58MHx8MHx8fDA%3D'
            }
        ];

        await Product.insertMany(products);

        console.log('Database seeded successfully!');
        process.exit();
    } catch (err) {
        console.error('Error seeding database:', err);
        process.exit(1);
    }
};

seedData();
