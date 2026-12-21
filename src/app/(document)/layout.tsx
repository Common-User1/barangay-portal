// Layout para sa mga dokumentong i-pi-print: walang header o sidebar
export default function DocumentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-muted print:bg-white">
      <main id="main-content">{children}</main>
    </div>
  );
}
