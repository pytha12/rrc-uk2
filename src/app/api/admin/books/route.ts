import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import type { Book } from "@/data/mockData";
import { requireAdminApi } from "@/lib/admin-guard";
import { appendAuditLog, readCmsDb, writeCmsDb } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;
  const db = readCmsDb();
  return NextResponse.json({ books: db.books, orders: db.orders });
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi(request, ["SUPER_ADMIN", "EDITOR"]);
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as Partial<Book>;
    if (!body.title?.trim() || typeof body.price !== "number") {
      return NextResponse.json({ error: "Title and numeric price are required." }, { status: 400 });
    }

    const db = readCmsDb();
    const id = `book-${Date.now()}`;
    const slug = body.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const newBook: Book = {
      id,
      slug,
      title: body.title.trim(),
      subtitle: body.subtitle?.trim() || "New Edition by Dr. Beulah",
      author: body.author?.trim() || "Dr. Beulah",
      price: Number(body.price),
      format: body.format === "eBook" ? "eBook" : "Paperback",
      availableFormats: ["Paperback", "eBook"],
      pages: Number(body.pages) || 200,
      isbn: body.isbn?.trim() || `978-1-914820-${Math.floor(10 + Math.random() * 89)}-0`,
      publishedYear: Number(body.publishedYear) || new Date().getFullYear(),
      category: body.category || "Restoration",
      featured: Boolean(body.featured),
      bestseller: Boolean(body.bestseller),
      synopsis:
        body.synopsis?.trim() ||
        "An inspiring new edition authored by Dr. Beulah for personal growth and spiritual renewal.",
      keyTakeaways: body.keyTakeaways?.length
        ? body.keyTakeaways
        : ["Practical spiritual encouragement", "Guided reflection prompts", "Community study questions"],
      accentFrom: "#161B24",
      accentTo: "#0A0D12",
      coverMotif: body.coverMotif || "rays",
    };

    if (newBook.featured) {
      db.books = db.books.map((b) => ({ ...b, featured: false }));
    }
    db.books = [newBook, ...db.books];

    appendAuditLog(db, {
      actorEmail: auth.session.email,
      actorRole: auth.session.role,
      action: "BOOK_CREATED",
      resource: newBook.title,
      severity: "info",
      ip: auth.ip,
      detail: `Added "${newBook.title}" (£${newBook.price.toFixed(2)})`,
    });
    writeCmsDb(db);
    revalidatePath("/", "layout");

    return NextResponse.json({ book: newBook, books: db.books }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to create book." }, { status: 400 });
  }
}

export async function PUT(request: NextRequest) {
  const auth = await requireAdminApi(request, ["SUPER_ADMIN", "EDITOR"]);
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as Partial<Book> & { id?: string };
    if (!body.id) {
      return NextResponse.json({ error: "Book ID is required." }, { status: 400 });
    }

    const db = readCmsDb();
    const exists = db.books.some((b) => b.id === body.id);
    if (!exists) {
      return NextResponse.json({ error: "Book not found." }, { status: 404 });
    }

    db.books = db.books.map((b) => {
      if (b.id !== body.id) {
        return body.featured ? { ...b, featured: false } : b;
      }
      return {
        ...b,
        ...body,
        price: body.price !== undefined ? Number(body.price) : b.price,
        pages: body.pages !== undefined ? Number(body.pages) : b.pages,
      };
    });

    appendAuditLog(db, {
      actorEmail: auth.session.email,
      actorRole: auth.session.role,
      action: "BOOK_UPDATED",
      resource: body.title || body.id,
      severity: "info",
      ip: auth.ip,
      detail: `Updated bookstore item ${body.id}`,
    });
    writeCmsDb(db);
    revalidatePath("/", "layout");

    return NextResponse.json({ books: db.books });
  } catch {
    return NextResponse.json({ error: "Failed to update book." }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  const auth = await requireAdminApi(request, ["SUPER_ADMIN", "EDITOR"]);
  if (!auth.ok) return auth.response;

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Book ID is required." }, { status: 400 });
  }

  const db = readCmsDb();
  const target = db.books.find((b) => b.id === id);
  if (!target) {
    return NextResponse.json({ error: "Book not found." }, { status: 404 });
  }

  db.books = db.books.filter((b) => b.id !== id);
  appendAuditLog(db, {
    actorEmail: auth.session.email,
    actorRole: auth.session.role,
    action: "BOOK_DELETED",
    resource: target.title,
    severity: "warning",
    ip: auth.ip,
    detail: `Removed "${target.title}" from bookstore catalog`,
  });
  writeCmsDb(db);
  revalidatePath("/", "layout");

  return NextResponse.json({ books: db.books });
}
