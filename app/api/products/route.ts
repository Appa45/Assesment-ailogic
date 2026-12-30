import { products } from "@/app/catalog";

export function GET() {
  return Response.json(products);
}
