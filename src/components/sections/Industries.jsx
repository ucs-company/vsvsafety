import { industries } from '../../data/industries';

export default function Industries() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-safety-dark text-center mb-4">Industries We Serve</h2>
        <p className="text-safety-gray text-center max-w-2xl mx-auto mb-12">
          Our safety solutions are trusted across diverse industrial sectors
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {industries.map((ind) => (
            <span
              key={ind}
              className="bg-safety-gray-light text-safety-dark font-medium px-5 py-2.5 rounded-full text-sm border border-gray-200 hover:border-safety-orange hover:text-safety-orange transition-colors cursor-default"
            >
              {ind}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
