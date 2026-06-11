function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl hover:-translate-y-1 transition duration-300">
      <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-3xl mb-4">
        {icon}
      </div>

      <h3 className="text-xl font-bold text-gray-900">
        {title}
      </h3>

      <p className="text-gray-600 text-sm mt-3 leading-relaxed">
        {description}
      </p>
    </div>
  );
}

export default FeatureCard;