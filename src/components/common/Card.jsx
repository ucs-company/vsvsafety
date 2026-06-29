export default function Card({ title, desc, children, className = '' }) {
  return (
    <div className={`bg-white rounded-lg shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow ${className}`}>
      {title && <h3 className="text-lg font-bold text-safety-dark mb-2">{title}</h3>}
      {desc && <p className="text-safety-gray text-sm leading-relaxed">{desc}</p>}
      {children}
    </div>
  );
}
