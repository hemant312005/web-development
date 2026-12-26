const Productcard = ({ item }) => {
  return (
    <div className="border rounded-lg shadow-md p-4 hover:shadow-xl transition">

      <div className="h-48 flex justify-center items-center">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-contain"
        />
      </div>

      <h2 className="text-lg font-bold mt-4 line-clamp-2">
        {item.title}
      </h2>

      <p className="text-gray-500 text-sm mt-2 line-clamp-3">
        {item.description}
      </p>

      <div className="flex justify-between items-center mt-4">

        <h3 className="text-xl font-bold text-green-600">
          ${item.price}
        </h3>

        <span className="text-sm bg-gray-200 px-3 py-1 rounded">
          {item.category}
        </span>

      </div>

    </div>
  );
};

export default Productcard;