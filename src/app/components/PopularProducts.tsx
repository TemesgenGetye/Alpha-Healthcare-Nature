import Image from "next/image";

const popularImages = [
  "/product.png",
  "/product1.png",
  "https://images.unsplash.com/photo-1627384113890-8f8893f2411a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGhvbGlzdGljJTIwaGVhbHRoJTIwYmVhdXR5JTIwcHJvZHVjdHN8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1727060664914-aef0785f51f0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGhvbGlzdGljJTIwaGVhbHRoJTIwYmVhdXR5JTIwcHJvZHVjdHN8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1664794497184-3876c2958f6c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGhvbGlzdGljJTIwaGVhbHRoJTIwYmVhdXR5JTIwcHJvZHVjdHN8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1735939833502-c0b5397b3bc2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fGhvbGlzdGljJTIwaGVhbHRoJTIwYmVhdXR5JTIwcHJvZHVjdHN8ZW58MHx8MHx8fDA%3D",
];

export default function PopularProducts() {
  return (
    <section className="py-16 bg-[#f6f6ea]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Popular Products
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Customer favorites and trending items
          </p>
        </div>

        <div className="relative">
          <div className="flex space-x-6 overflow-x-auto scrollbar-hide pb-4">
            {popularImages.map((image, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-80 bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="relative overflow-hidden h-48">
                  <Image
                    src={image}
                    alt={`Popular Product ${index + 1}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    #{index + 1} Trending
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Premium Organic Product {index + 1}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">
                    High-quality natural ingredients
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-gray-900">
                        ${(29.99 + index * 5).toFixed(2)}
                      </span>
                    </div>
                    <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors">
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
