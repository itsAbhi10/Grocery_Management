import { ShopDetailClient } from "@/components/customer/shop-detail-client";

export default async function ShopDetailPage({
  params,
}: {
  params: Promise<{ shopId: string }>;
}) {
  const { shopId } = await params;
  return <ShopDetailClient shopId={shopId} />;
}
