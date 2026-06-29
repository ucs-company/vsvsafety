import { whyVsv } from '../../data/industries';
import Card from '../common/Card';

export default function WhyVsv() {
  return (
    <section className="py-16 bg-safety-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-safety-dark text-center mb-12">Why VSV Safety?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyVsv.map((item) => (
            <Card key={item.title} title={item.title} desc={item.text} className="text-center" />
          ))}
        </div>
      </div>
    </section>
  );
}
