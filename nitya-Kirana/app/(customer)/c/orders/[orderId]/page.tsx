import { OrderTrackerClient } from "@/components/customer/order-tracker-client";

export default async function OrderTrackerPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  return <OrderTrackerClient orderId={orderId} />;
}
