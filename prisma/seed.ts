import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create admin user
  const adminPassword = await argon2.hash('admin123');
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@example.com',
      passwordHash: adminPassword,
      role: 'ADMIN',
      status: 'ACTIVE',
    },
  });
  console.log('Created admin user:', admin.email);

  // Create editor user
  const editorPassword = await argon2.hash('editor123');
  const editor = await prisma.user.upsert({
    where: { email: 'editor@example.com' },
    update: {},
    create: {
      name: 'Editor User',
      email: 'editor@example.com',
      passwordHash: editorPassword,
      role: 'EDITOR',
      status: 'ACTIVE',
    },
  });
  console.log('Created editor user:', editor.email);

  // Create categories
  const categories = [
    { name: 'Politics', slug: 'politics', description: 'Nigerian and international politics' },
    { name: 'Business', slug: 'business', description: 'Business and economy news' },
    { name: 'Sports', slug: 'sports', description: 'Sports news and updates' },
    { name: 'Entertainment', slug: 'entertainment', description: 'Entertainment and celebrity news' },
    { name: 'Technology', slug: 'technology', description: 'Tech news and innovations' },
    { name: 'Health', slug: 'health', description: 'Health and wellness' },
    { name: 'Education', slug: 'education', description: 'Education news and updates' },
    { name: 'Opinion', slug: 'opinion', description: 'Opinion pieces and editorials' },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }
  console.log('Created categories');

  // Create sample tags
  const tags = [
    { name: 'Breaking News', slug: 'breaking-news' },
    { name: 'Nigeria', slug: 'nigeria' },
    { name: 'Elections', slug: 'elections' },
    { name: 'Economy', slug: 'economy' },
    { name: 'Security', slug: 'security' },
  ];

  for (const tag of tags) {
    await prisma.tag.upsert({
      where: { slug: tag.slug },
      update: {},
      create: tag,
    });
  }
  console.log('Created tags');

  // Create ad slots
  const adSlots = [
    { name: 'Homepage Top Banner', location: 'HOME_TOP', description: 'Banner at top of homepage' },
    { name: 'Sidebar Ad', location: 'SIDEBAR', description: 'Sidebar advertisement slot' },
    { name: 'In-Article Ad', location: 'INLINE_ARTICLE', description: 'Ad within article content' },
  ];

  for (const slot of adSlots) {
    await prisma.adSlot.upsert({
      where: { name: slot.name },
      update: {},
      create: slot as any,
    });
  }
  console.log('Created ad slots');

  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
