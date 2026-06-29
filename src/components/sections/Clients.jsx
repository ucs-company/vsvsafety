export default function Clients() {
  const placeholders = Array.from({ length: 8 }, (_, i) => i + 1);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-safety-dark text-center mb-4">Our Clients</h2>
        <p className="text-safety-gray text-center max-w-2xl mx-auto mb-12">
          Trusted by leading companies across India
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 items-center justify-items-center">
          {placeholders.map((i) => (
            <div
              key={i}
              className="w-32 h-16 bg-safety-gray-light rounded flex items-center justify-center text-safety-gray text-sm font-medium border border-gray-200"
            >
              Client {i}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
