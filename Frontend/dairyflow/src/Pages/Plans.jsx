import PlanCard from "../Components/PlanCard";
import milkPlans from "../data/milkPlans";

function Plans() {
  return (
    <div className="min-h-screen bg-gray-50 px-8 py-16">

      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900">
          Choose Your Milk Plan
        </h1>

        <p className="text-gray-600 mt-4">
          Select the best milk plan for your daily needs. Fresh, healthy and delivered to your doorstep.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mt-14">
        {milkPlans.map((plan) => (
          <PlanCard key={plan.id} {...plan} />
        ))}
      </div>

    </div>
  );
}

export default Plans;