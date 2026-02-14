import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("password", 10);

  // Seed users
  await prisma.user.upsert({
    where: { email: "manager@slooze.com" },
    update: {},
    create: {
      email: "manager@slooze.com",
      password: hashedPassword,
      name: "Alex Manager",
      role: "MANAGER",
    },
  });

  await prisma.user.upsert({
    where: { email: "storekeeper@slooze.com" },
    update: {},
    create: {
      email: "storekeeper@slooze.com",
      password: hashedPassword,
      name: "Jordan Keeper",
      role: "STORE_KEEPER",
    },
  });

  // Seed products
  const products = [
    {
      name: "Basmati Rice",
      sku: "RICE-001",
      category: "Grains",
      price: 45.99,
      quantity: 250,
      description:
        "Premium long-grain basmati rice, aged 2 years for aromatic flavor.",
      status: "ACTIVE",
    },
    {
      name: "Refined Wheat Flour",
      sku: "FLOUR-001",
      category: "Grains",
      price: 22.5,
      quantity: 180,
      description: "Fine-milled wheat flour suitable for bread and pastries.",
      status: "ACTIVE",
    },
    {
      name: "Organic Cane Sugar",
      sku: "SUGAR-001",
      category: "Sweeteners",
      price: 18.75,
      quantity: 320,
      description: "Unrefined organic cane sugar with natural molasses.",
      status: "ACTIVE",
    },
    {
      name: "Extra Virgin Olive Oil",
      sku: "OIL-001",
      category: "Oils",
      price: 89.99,
      quantity: 5,
      description: "Cold-pressed Italian extra virgin olive oil, 1L bottle.",
      status: "ACTIVE",
    },
    {
      name: "Ground Black Pepper",
      sku: "SPICE-001",
      category: "Spices",
      price: 34.5,
      quantity: 95,
      description: "Freshly ground Malabar black pepper, 500g pack.",
      status: "ACTIVE",
    },
    {
      name: "Turmeric Powder",
      sku: "SPICE-002",
      category: "Spices",
      price: 28.0,
      quantity: 8,
      description: "Pure turmeric powder with high curcumin content.",
      status: "ACTIVE",
    },
    {
      name: "Raw Cashew Nuts",
      sku: "NUT-001",
      category: "Nuts & Dried Fruits",
      price: 120.0,
      quantity: 60,
      description: "W320 grade raw cashew nuts, ideal for processing.",
      status: "ACTIVE",
    },
    {
      name: "Sunflower Oil",
      sku: "OIL-002",
      category: "Oils",
      price: 52.0,
      quantity: 0,
      description: "Refined sunflower oil, 5L can for commercial use.",
      status: "OUT_OF_STOCK",
    },
    {
      name: "Green Cardamom",
      sku: "SPICE-003",
      category: "Spices",
      price: 210.0,
      quantity: 25,
      description: "Elaichi pods, bold grade, from Kerala.",
      status: "ACTIVE",
    },
    {
      name: "Yellow Lentils (Toor Dal)",
      sku: "PULSE-001",
      category: "Pulses",
      price: 32.0,
      quantity: 150,
      description: "Polished toor dal, high protein content.",
      status: "ACTIVE",
    },
    {
      name: "Coconut Oil",
      sku: "OIL-003",
      category: "Oils",
      price: 65.0,
      quantity: 3,
      description: "Cold-pressed virgin coconut oil, 1L glass bottle.",
      status: "ACTIVE",
    },
    {
      name: "Saffron Threads",
      sku: "SPICE-004",
      category: "Spices",
      price: 450.0,
      quantity: 12,
      description: "Premium Kashmiri saffron threads, 5g pack.",
      status: "ACTIVE",
    },
    {
      name: "Chickpeas (Kabuli Chana)",
      sku: "PULSE-002",
      category: "Pulses",
      price: 28.5,
      quantity: 200,
      description: "Large white chickpeas, ideal for hummus and curries.",
      status: "ACTIVE",
    },
    {
      name: "Sea Salt",
      sku: "SALT-001",
      category: "Seasonings",
      price: 12.0,
      quantity: 0,
      description: "Coarse sea salt harvested from coastal evaporation ponds.",
      status: "INACTIVE",
    },
    {
      name: "Palm Sugar",
      sku: "SUGAR-002",
      category: "Sweeteners",
      price: 36.0,
      quantity: 45,
      description: "Traditional palm jaggery blocks, unrefined.",
      status: "ACTIVE",
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { sku: product.sku },
      update: {},
      create: product,
    });
  }

  console.log("✅ Database seeded successfully");
  console.log(
    '   Users: manager@slooze.com / storekeeper@slooze.com (password: "password")',
  );
  console.log(`   Products: ${products.length} commodities`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
