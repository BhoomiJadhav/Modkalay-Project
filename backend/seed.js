import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Admin from './models/Admin.js';
import Workshop from './models/Workshop.js';
import MenuItem from './models/MenuItem.js';
import Video from './models/Video.js';
import GalleryImage from './models/GalleryImage.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/modakalay';

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  await Admin.deleteMany({});
  await Workshop.deleteMany({});
  await MenuItem.deleteMany({});
  await Video.deleteMany({});
  await GalleryImage.deleteMany({});

  await Admin.create({
    email: process.env.ADMIN_EMAIL || 'admin@modakalay.com',
    password: process.env.ADMIN_PASSWORD || 'admin123',
    name: 'Modakalay Admin',
  });

  const futureDate = (days) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d;
  };

  await Workshop.insertMany([
    {
      title: 'Beginner Modak Making Workshop',
      description: 'Learn the art of crafting perfect ukadiche modaks from scratch. Perfect for beginners!',
      date: futureDate(14),
      time: '10:00 AM - 1:00 PM',
      location: 'Modakalay Studio, Pune',
      price: 999,
      maxSeats: 15,
      seatsLeft: 8,
      image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600',
      featured: true,
    },
    {
      title: 'Fusion Modak Masterclass',
      description: 'Explore chocolate, dry fruit & exotic fusion modaks. Advanced techniques included.',
      date: futureDate(28),
      time: '3:00 PM - 6:00 PM',
      location: 'Modakalay Studio, Pune',
      price: 1499,
      maxSeats: 12,
      seatsLeft: 12,
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600',
      featured: false,
    },
    {
      title: 'Ganesh Chaturthi Special Workshop',
      description: 'Celebrate the festival with traditional modak making. Family-friendly session!',
      date: futureDate(45),
      time: '9:00 AM - 12:00 PM',
      location: 'Online via Zoom',
      price: 799,
      maxSeats: 50,
      seatsLeft: 35,
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600',
      featured: true,
    },
  ]);

  await MenuItem.insertMany([
    {
      name: 'Ukadiche Modak',
      description: 'Traditional steamed rice flour modak with fresh coconut-jaggery filling',
      price: 45,
      category: 'classic',
      image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400',
      popular: true,
    },
    {
      name: 'Fried Modak',
      description: 'Crispy golden modaks with a rich sweet filling — a Maharashtrian favourite',
      price: 50,
      category: 'classic',
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
      popular: true,
    },
    {
      name: 'Chocolate Modak',
      description: 'Indulgent chocolate ganache wrapped in soft modak dough',
      price: 65,
      category: 'fusion',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
      popular: true,
    },
    {
      name: 'Dry Fruit Modak',
      description: 'Premium modak loaded with almonds, cashews, pistachios & dates',
      price: 80,
      category: 'premium',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
      popular: false,
    },
    {
      name: 'Mango Modak',
      description: 'Seasonal delight with Alphonso mango pulp and khoya filling',
      price: 70,
      category: 'seasonal',
      image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400',
      popular: true,
    },
    {
      name: 'Kesar Pista Modak',
      description: 'Saffron-infused modak with crushed pistachio — royal treat',
      price: 85,
      category: 'premium',
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400',
      popular: false,
    },
  ]);

  await Video.insertMany([
    {
      title: 'How to Make Perfect Ukadiche Modak',
      description: 'Our most viral video — 2M+ views!',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      platform: 'youtube',
      thumbnail: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600',
      views: '2.1M',
      featured: true,
      order: 1,
    },
    {
      title: 'Chocolate Modak Recipe — Fusion Twist',
      description: 'Watch us create the trending chocolate modak',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      platform: 'youtube',
      thumbnail: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600',
      views: '890K',
      featured: true,
      order: 2,
    },
    {
      title: 'Behind the Scenes — Workshop Day',
      description: 'A glimpse into our popular modak making workshop',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      platform: 'instagram',
      thumbnail: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600',
      views: '450K',
      featured: false,
      order: 3,
    },
    {
      title: '5 Modak Shapes You Must Try',
      description: 'Creative shaping techniques for Ganesh Chaturthi',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      platform: 'youtube',
      thumbnail: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600',
      views: '1.3M',
      featured: true,
      order: 4,
    },
  ]);

  await GalleryImage.insertMany([
    { title: 'Fresh Modaks', url: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500', category: 'products', order: 1 },
    { title: 'Workshop Session', url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=500', category: 'workshop', order: 2 },
    { title: 'Festival Display', url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500', category: 'products', order: 3 },
    { title: 'Team at Work', url: 'https://images.unsplash.com/photo-1577215193375-080b07b81f79?w=500', category: 'team', order: 4 },
  ]);

  console.log('Seed complete!');
  console.log('Admin login: admin@modakalay.com / admin123');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
