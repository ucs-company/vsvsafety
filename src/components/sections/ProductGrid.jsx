import Card from '../common/Card';
import { ppe, workplaceSafety } from '../../data/products';

export default function ProductGrid() {
  return (
    <section className="py-16 bg-safety-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-safety-dark text-center mb-4">Our Products</h2>
        <p className="text-safety-gray text-center max-w-2xl mx-auto mb-12">
          Comprehensive range of Personal Protective Equipment and Workplace Safety solutions
        </p>

        <h3 className="text-xl font-bold text-safety-blue mb-6 flex items-center gap-2">
          <span className="w-1 h-6 bg-safety-orange inline-block rounded"></span>
          Personal Protective Equipment (PPE)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {ppe.map((item) => (
            <Card key={item.name} title={item.name} desc={item.desc} />
          ))}
        </div>

        <h3 className="text-xl font-bold text-safety-blue mb-6 flex items-center gap-2">
          <span className="w-1 h-6 bg-safety-orange inline-block rounded"></span>
          Workplace Safety
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {workplaceSafety.map((item) => (
            <Card key={item.name} title={item.name} desc={item.desc || 'Contact for details'} />
          ))}
        </div>
      </div>
    </section>
  );
}
