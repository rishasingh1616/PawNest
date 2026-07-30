// Quick seed script: creates one admin, one groomer (verified) with a couple
// services, and one vendor (verified) with a few treat/product listings.
// Run with: npm run seed
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
require("dotenv").config();
const connectDB = require("./config/db");
const User = require("./models/User");
const GroomerProfile = require("./models/GroomerProfile");
const Service = require("./models/Service");
const Product = require("./models/Product");

const run = async () => {
  await connectDB();

  await Promise.all([
    User.deleteMany({ email: /@snoutique-demo\.com$/ }),
  ]);

  const admin = await User.create({
    name: "Admin",
    email: "admin@snoutique-demo.com",
    password: "password123",
    role: "admin",
  });

  const groomer = await User.create({
    name: "Riya Sharma",
    email: "riya@snoutique-demo.com",
    password: "password123",
    role: "groomer",
    isVerified: true,
    address: { city: "Delhi", state: "Delhi", pincode: "110001" },
  });

  const groomerProfile = await GroomerProfile.create({
    user: groomer._id,
    bio: "5+ years grooming dogs and cats of every coat type. Calm hands, happy pets.",
    experienceYears: 5,
    specialities: ["dog haircuts", "de-shedding", "cat grooming"],
    serviceAreas: ["110001", "110002"],
    availability: [
      { day: "Mon", slots: ["09:00-11:00", "14:00-16:00"] },
      { day: "Wed", slots: ["09:00-11:00", "14:00-16:00"] },
      { day: "Fri", slots: ["09:00-11:00", "14:00-16:00"] },
    ],
  });

  await Service.create([
    {
      groomer: groomer._id,
      name: "Bath & Brush",
      category: "bath-brush",
      description: "Shampoo wash, blow dry and full brush-out.",
      petTypes: ["dog", "cat"],
      price: 799,
      durationMinutes: 45,
    },
    {
      groomer: groomer._id,
      name: "Full Grooming Package",
      category: "full-package",
      description: "Bath, haircut, nail trim, ear cleaning and cologne finish.",
      petTypes: ["dog"],
      price: 1499,
      durationMinutes: 90,
    },
  ]);

  const vendor = await User.create({
    name: "Bark Bites Co.",
    email: "vendor@snoutique-demo.com",
    password: "password123",
    role: "vendor",
    isVerified: true,
  });

  await Product.create([
    {
      vendor: vendor._id,
      name: "Chicken Jerky Treats (200g)",
      category: "treats",
      description: "Slow-dried chicken jerky, no preservatives.",
      petTypes: ["dog"],
      price: 349,
      stock: 100,
    },
    {
      vendor: vendor._id,
      name: "Salmon Dental Sticks (Pack of 10)",
      category: "treats",
      description: "Helps reduce plaque while satisfying the chew instinct.",
      petTypes: ["dog"],
      price: 299,
      stock: 80,
    },
    {
      vendor: vendor._id,
      name: "Catnip Crunch Bites (100g)",
      category: "treats",
      description: "Freeze-dried catnip treats cats go wild for.",
      petTypes: ["cat"],
      price: 249,
      stock: 60,
    },
  ]);

  console.log("Seed complete:");
  console.log("  admin@snoutique-demo.com / password123");
  console.log("  riya@snoutique-demo.com (groomer) / password123");
  console.log("  vendor@snoutique-demo.com (vendor) / password123");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
