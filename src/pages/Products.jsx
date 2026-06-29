import Card from '../components/common/Card';
import { ppe, workplaceSafety } from '../data/products';

export default function Products() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-safety-blue to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Our Products</h1>
          <p className="text-blue-100 text-lg max-w-3xl">
            Comprehensive range of safety equipment manufactured to the highest standards
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-safety-dark mb-8 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-safety-orange inline-block rounded"></span>
            Personal Protective Equipment (PPE)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {ppe.map((item) => (
              <Card key={item.name} title={item.name} desc={item.desc} />
            ))}
          </div>

          <h2 className="text-2xl font-bold text-safety-dark mb-8 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-safety-orange inline-block rounded"></span>
            Workplace Safety
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {workplaceSafety.map((item) => (
              <Card key={item.name} title={item.name} desc={item.desc || 'Contact for details'} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
