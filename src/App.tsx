import { useEffect, useState } from "react";
import cupImg from "./assets/cup.jpeg";

const products: {
  id: number;
  name: string;
  description: string;
  img: string;
}[] = [
  {
    id: 1,
    name: "Product 1",
    description: "Desc 1",
    img: cupImg,
  },
  {
    id: 2,
    name: "Product 2",
    description: "Desc 2",
    img: cupImg,
  },
  {
    id: 3,
    name: "Product 3",
    description: "Desc 3",
    img: cupImg,
  },
  {
    id: 4,
    name: "Product 4",
    description: "Desc 4",
    img: cupImg,
  },
  {
    id: 5,
    name: "Product 5",
    description: "Desc 5",
    img: cupImg,
  },
];

function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);

  // Adjust the number of items per page based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setItemsPerPage(1);
      else if (window.innerWidth < 1024) setItemsPerPage(2);
      else setItemsPerPage(3);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Function to move to the next slide
  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % products.length);
  };

  // Function to move to the previous slide
  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const slideWidth = 100 / itemsPerPage;

  return (
    <div className="flex flex-col items-center p-6">
      <h1 className="text-2xl font-bold mb-4">Product Carousel</h1>

      <div className="w-full max-w-6xl overflow-hidden relative">
        {/* Flex container for the slides */}
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            width: "100%",
            transform: `translateX(-${activeIndex * slideWidth}%)`,
          }}
        >
          {products.map((p) => (
            <div
              key={p.id}
              className="flex-shrink-0 p-2"
              style={{ width: `${slideWidth}%` }}
            >
              <div className="border rounded-xl shadow-md hover:scale-105 transition-transform duration-300 bg-white">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-48 object-contain rounded-t-xl"
                />
                <div className="p-4 text-center">
                  <h3 className="font-semibold text-lg">{p.name}</h3>
                  <p className="text-sm text-gray-600">{p.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex gap-4">
        <button
          onClick={prevSlide}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          Prev
        </button>
        <button
          onClick={nextSlide}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
