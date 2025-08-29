export default function Section({ className="", children }) {
  return (
    <section className={`py-10 md:py-14 lg:py-16 ${className}`}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
