import { mockCart } from "../../../lib/cartData";

export async function GET() {
  return Response.json(mockCart);
}
