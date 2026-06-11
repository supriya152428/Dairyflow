function StatCard({ icon, title, value, subtitle }) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-md p-6 hover:shadow-xl hover:-translate-y-1 transition duration-300">
      <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-gray-800 flex items-center justify-center text-2xl mb-4">
        {icon}
      </div>

      <p className="text-gray-500 dark:text-gray-400 text-sm">{title}</p>

      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
        {value}
      </h2>

      <p className="text-emerald-600 dark:text-emerald-400 text-sm mt-2">
        {subtitle}
      </p>
    </div>
  );
}

export default StatCard;