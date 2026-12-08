import { RequestReviewClient } from "@/components/customer/request-review-client";

export default async function RequestReviewPage({
  params,
}: {
  params: Promise<{ requestId: string }>;
}) {
  const { requestId } = await params;
  return <RequestReviewClient requestId={requestId} />;
}
