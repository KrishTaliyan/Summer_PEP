function Card({ title, image, description }) {
  return (
    <div className="shadow-lg rounded-lg overflow-hidden hover:scale-105 duration-300">
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold mb-2">
          {title}
        </h2>

        <p className="text-gray-600 mb-4">
          {description}
        </p>

        <button className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Read More
        </button>
      </div>
    </div>
  );
}

export default Card;