import { prisma } from "@/lib/prisma";

// 讀資料
export async function GET() {
  const items = await prisma.item.findMany();
  return Response.json(items);
}

// 寫資料（先做測試用）
export async function POST() {
  const item = await prisma.item.create({
    data: {
      name: "紅色旗面",
      category: "旗面",
      quantity: 10,
    },
  });

  return Response.json(item);
}
