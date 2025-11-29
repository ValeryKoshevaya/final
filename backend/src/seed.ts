import bcrypt from "bcrypt";
import { getDb } from "./db";

export async function seedDatabase() {
  try {
    const db = getDb();
    console.log("🌱 Seeding database...");

    // Clear existing data (optional, comment out if you want to keep data)
    // await db.exec("DELETE FROM quotes");
    // await db.exec("DELETE FROM books");
    // await db.exec("DELETE FROM users");

    // Check if users exist
    const userCount = await db.get("SELECT COUNT(*) as count FROM users");
    if (userCount.count > 0) {
      console.log("📚 Database already seeded, skipping...");
      return;
    }

    // Create test users
    const user1Password = await bcrypt.hash("password123", 10);
    const user2Password = await bcrypt.hash("password456", 10);

    await db.run(
      "INSERT INTO users (email, password, name) VALUES (?, ?, ?)",
      ["john@example.com", user1Password, "John Doe"]
    );

    await db.run(
      "INSERT INTO users (email, password, name) VALUES (?, ?, ?)",
      ["jane@example.com", user2Password, "Jane Smith"]
    );

    // Create test books
    const books = [
      {
        title: "Гордість і упередження",
        author: "Джейн Остін",
        cover:
          "https://images.unsplash.com/photo-1615976909545-a2d402c7dac3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      },
      {
        title: "Маленький принц",
        author: "Антуан де Сент-Екзюпері",
        cover:
          "https://images.unsplash.com/photo-1752243770773-b359bbc1f38f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      },
      {
        title: "1984",
        author: "Джордж Орвелл",
        cover:
          "https://images.unsplash.com/photo-1507842217343-583f20270057?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      },
      {
        title: "Война и мир",
        author: "Лев Толстой",
        cover:
          "https://images.unsplash.com/photo-1541961017774-22b57099c0bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      },
      {
        title: "Майстер і Маргарита",
        author: "Михайло Булгаков",
        cover:
          "https://images.unsplash.com/photo-1512820790803-83ca734da794?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      },
    ];

    for (const book of books) {
      await db.run(
        "INSERT INTO books (title, author, cover) VALUES (?, ?, ?)",
        [book.title, book.author, book.cover]
      );
    }

    // Create test quotes
    const quotes = [
      {
        text: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
        bookId: 1,
        userId: 1,
      },
      {
        text: "If only we could pull out our brain and use only our heart.",
        bookId: 2,
        userId: 1,
      },
      {
        text: "War is peace. Freedom is slavery. Ignorance is strength.",
        bookId: 3,
        userId: 2,
      },
      {
        text: "The most important thing is to keep the most important thing the most important thing.",
        bookId: 4,
        userId: 2,
      },
    ];

    for (const quote of quotes) {
      const createdAt = new Date().toISOString();
      await db.run(
        "INSERT INTO quotes (text, bookId, userId, createdAt) VALUES (?, ?, ?, ?)",
        [quote.text, quote.bookId, quote.userId, createdAt]
      );
    }

    console.log("✅ Database seeded successfully!");
    console.log("\n📝 Test credentials:");
    console.log("   Email: john@example.com");
    console.log("   Password: password123");
    console.log("\n   Email: jane@example.com");
    console.log("   Password: password456");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
  }
}
