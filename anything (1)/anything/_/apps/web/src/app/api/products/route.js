import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const vendor_id = searchParams.get("vendor_id");

    let query = "SELECT * FROM products WHERE is_available = true";
    const params = [];

    if (vendor_id) {
      params.push(parseInt(vendor_id));
      query += ` AND vendor_id = $${params.length}`;
    }

    query += " ORDER BY name ASC";

    const products = await sql(query, params);
    return Response.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    return Response.json(
      { error: "Failed to fetch products" },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { vendor_id, name, description, price, image_url, is_available } =
      body;

    if (!vendor_id || !name || !price) {
      return Response.json(
        { error: "Missing required fields: vendor_id, name, price" },
        { status: 400 },
      );
    }

    const result = await sql(
      `INSERT INTO products (vendor_id, name, description, price, image_url, is_available)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        parseInt(vendor_id),
        name,
        description || null,
        parseFloat(price),
        image_url || null,
        is_available !== undefined ? is_available : true,
      ],
    );

    return Response.json(result[0], { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return Response.json(
      { error: "Failed to create product" },
      { status: 500 },
    );
  }
}
