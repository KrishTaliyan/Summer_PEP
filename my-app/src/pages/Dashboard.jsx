import Card from "../components/Card";
import cards from "../data/cards";

function Dashboard() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-center mb-10">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {cards.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            image={item.image}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;