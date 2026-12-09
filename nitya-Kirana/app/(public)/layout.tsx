export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EA] text-[#302B25]">
      <main className="flex-1">{children}</main>
    </div>
  );
}
