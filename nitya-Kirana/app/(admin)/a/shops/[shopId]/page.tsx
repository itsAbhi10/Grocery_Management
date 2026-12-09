import { AdminShopDetailClient } from "@/components/admin/shop-detail-client";

export default async function AdminShopDetailPage({
  params,
}: {
  params: Promise<{ shopId: string }>;
}) {
  const { shopId } = await params;
  return <AdminShopDetailClient shopId={shopId} />;
}
