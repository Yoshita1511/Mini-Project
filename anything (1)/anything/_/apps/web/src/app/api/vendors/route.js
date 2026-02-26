import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    const category = searchParams.get("category");

    let query = "SELECT * FROM vendors WHERE 1=1";
    const params = [];

    if (search) {
      params.push(`%${search}%`);
      query += ` AND (name ILIKE $${params.length} OR description ILIKE $${params.length})`;
    }

    if (category) {
      params.push(category);
      query += ` AND category = $${params.length}`;
    }

    query += " ORDER BY rating DESC";

    const vendors = await sql(query, params);
    return Response.json(vendors);
  } catch (error) {
    console.error("Error fetching vendors:", error);
    return Response.json({ error: "Failed to fetch vendors" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      name,
      category,
      description,
      address,
      latitude,
      longitude,
      image_url,
    } = body;

    // Validate required fields
    if (!name || !category || !address || !latitude || !longitude) {
      return Response.json(
        {
          error:
            "Missing required fields: name, category, address, latitude, longitude",
        },
        { status: 400 },
      );
    }

    // Validate coordinates
    if (
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      return Response.json({ error: "Invalid coordinates" }, { status: 400 });
    }

    const result = await sql(
      `INSERT INTO vendors (name, category, description, address, latitude, longitude, image_url, rating)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 0)
       RETURNING *`,
      [
        name,
        category,
        description || null,
        address,
        latitude,
        longitude,
        image_url || null,
      ],
    );

    return Response.json(result[0], { status: 201 });
  } catch (error) {
    console.error("Error creating vendor:", error);
    return Response.json({ error: "Failed to create vendor" }, { status: 500 });
  }
}
