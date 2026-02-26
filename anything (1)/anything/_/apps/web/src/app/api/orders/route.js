import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const vendor_id = searchParams.get("vendor_id");
    const status = searchParams.get("status");
    const customer_name = searchParams.get("customer_name");

    let query = `
      SELECT o.*, v.name as vendor_name, v.latitude as vendor_lat, v.longitude as vendor_lng
      FROM orders o
      LEFT JOIN vendors v ON o.vendor_id = v.id
      WHERE 1=1
    `;
    const params = [];

    if (vendor_id) {
      params.push(parseInt(vendor_id));
      query += ` AND o.vendor_id = $${params.length}`;
    }

    if (status) {
      params.push(status);
      query += ` AND o.status = $${params.length}`;
    }

    if (customer_name) {
      params.push(`%${customer_name}%`);
      query += ` AND o.customer_name ILIKE $${params.length}`;
    }

    query += " ORDER BY o.created_at DESC";

    const orders = await sql(query, params);
    return Response.json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    return Response.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      customer_name,
      vendor_id,
      total_amount,
      delivery_lat,
      delivery_lng,
    } = body;

    if (!customer_name || !vendor_id || !total_amount) {
      return Response.json(
        {
          error:
            "Missing required fields: customer_name, vendor_id, total_amount",
        },
        { status: 400 },
      );
    }

    // Validate coordinates if provided
    if (delivery_lat && delivery_lng) {
      const lat = parseFloat(delivery_lat);
      const lng = parseFloat(delivery_lng);
      if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
        return Response.json(
          { error: "Invalid delivery coordinates" },
          { status: 400 },
        );
      }
    }

    const result = await sql(
      `INSERT INTO orders (customer_name, vendor_id, total_amount, delivery_lat, delivery_lng, status)
       VALUES ($1, $2, $3, $4, $5, 'pending')
       RETURNING *`,
      [
        customer_name,
        parseInt(vendor_id),
        parseFloat(total_amount),
        delivery_lat ? parseFloat(delivery_lat) : null,
        delivery_lng ? parseFloat(delivery_lng) : null,
      ],
    );

    return Response.json(result[0], { status: 201 });
  } catch (error) {
    console.error("Error creating order:", error);
    return Response.json({ error: "Failed to create order" }, { status: 500 });
  }
}
