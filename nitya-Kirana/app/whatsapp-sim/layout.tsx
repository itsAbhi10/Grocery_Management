export default function WhatsAppSimLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh flex flex-col bg-canvas-cream text-ink overflow-x-hidden">
      <main className="flex-1 flex items-center justify-center p-4">{children}</main>
    </div>
  );
}
