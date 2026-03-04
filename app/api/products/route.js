import { ecoProducts } from "../../../lib/data";

export async function GET() {
  return Response.json({ products: ecoProducts });
}
