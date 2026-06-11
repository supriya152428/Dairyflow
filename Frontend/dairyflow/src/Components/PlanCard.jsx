import { useApp } from "../context/AppContext";
import toast from "react-hot-toast";

function PlanCard({ id, image, title, icon, price, description, benefits, tag }) {
  const { selectedPlan, setSelectedPlan } = useApp();
  const selected = selectedPlan === id;

  const handleSelect = () => {
    setSelectedPlan(id);
    toast.success(`${title} selected successfully!`);
  };

  return (
    <div
      onClick={handleSelect}
      className={`relative bg-white dark:bg-gray-900 rounded-3xl overflow-hidden cursor-pointer transition duration-300
      ${
        selected
          ? "ring-4 ring-emerald-500 shadow-2xl scale-105"
          : "shadow-md hover:shadow-2xl hover:-translate-y-2"
      }`}
    >
      <span className="absolute top-4 left-4 bg-emerald-600 text-white text-xs px-3 py-1 rounded-full z-10">
        {tag}
      </span>

      <img src={image} alt={title} className="w-full h-52 object-cover" />

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          {icon} {title}
        </h3>

        <p className="text-gray-500 dark:text-gray-300 mt-2 text-sm">
          {description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {benefits?.map((item, index) => (
            <span
              key={index}
              className="bg-emerald-50 dark:bg-gray-800 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-full text-xs"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-5 flex justify-between items-center">
          <p className="text-2xl font-bold text-emerald-600">₹{price}/L</p>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleSelect();
            }}
            className="bg-gradient-to-r from-emerald-500 to-sky-500 text-white px-4 py-2 rounded-full hover:scale-105 transition"
          >
            {selected ? "Selected ✓" : "Choose Plan"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default PlanCard;