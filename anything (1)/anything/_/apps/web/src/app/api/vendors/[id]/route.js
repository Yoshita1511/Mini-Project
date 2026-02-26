import sql from "@/app/api/utils/sql";

export async function GET(request, { params }) {
  try {
    const { id } = params;

    const result = await sql("SELECT * FROM vendors WHERE id = $1", [
      parseInt(id),
    ]);

    if (result.length === 0) {
      return Response.json({ error: "Vendor not found" }, { status: 404 });
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error("Error fetching vendor:", error);
    return Response.json({ error: "Failed to fetch vendor" }, { status: 500 });
  }
}
