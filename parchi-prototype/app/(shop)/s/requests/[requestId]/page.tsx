import { ListReviewClient } from "@/components/shop/list-review-client";

export default async function ShopListReviewPage({
  params,
}: {
  params: Promise<{ requestId: string }>;
}) {
  const { requestId } = await params;
  return <ListReviewClient requestId={requestId} />;
}
