import { CreateListClient } from "@/components/customer/create-list-client";

export default async function CreateListPage({
  searchParams,
}: {
  searchParams: Promise<{
    shopId?: string;
    listId?: string;
    mode?: string;
    items?: string;
    reorder?: string;
  }>;
}) {
  const sp = await searchParams;
  return (
    <CreateListClient
      initialShopId={sp.shopId}
      initialListId={sp.listId}
      initialMode={sp.mode}
      initialItemsParam={sp.items}
      initialReorderId={sp.reorder}
    />
  );
}
