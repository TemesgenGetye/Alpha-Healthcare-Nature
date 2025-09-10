import Image from "next/image";

const collectionImages = [
  "https://plus.unsplash.com/premium_photo-1681364365218-2a882a191f2a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c2tpbmNhcmUlMjBwcm9kdWN0fGVufDB8fDB8fHww",
  "https://plus.unsplash.com/premium_photo-1681364365252-387c05c06c40?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2tpbmNhcmUlMjBwcm9kdWN0fGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2tpbmNhcmUlMjBwcm9kdWN0fGVufDB8fDB8fHww",
];

const collections = [
  {
    title: "Skincare Essentials",
    description: "Complete organic skincare routine",
    productCount: "12 products",
    image: collectionImages[0],
    gradient: "from-green-50 to-green-100",
  },
  {
    title: "Anti-Aging Range",
    description: "Premium age-defying formulas",
    productCount: "8 products",
    image: collectionImages[1],
    gradient: "from-blue-50 to-blue-100",
  },
  {
    title: "Wellness Supplements",
    description: "Natural health boosters",
    productCount: "15 products",
    image: collectionImages[2],
    gradient: "from-purple-50 to-purple-100",
  },
];

export default function ProductCollections() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Product Collections
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our complete range of organic beauty and health products
            designed for your holistic wellness journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div
                className={`relative overflow-hidden bg-gradient-to-br ${collection.gradient} h-64`}
              >
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />

                <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <button className="w-full bg-white text-gray-900 py-3 rounded-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    View Collection
                  </button>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {collection.title}
                </h3>
                <p className="text-gray-600 mb-4">{collection.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {collection.productCount}
                  </span>
                  <button className="text-green-600 font-semibold hover:text-green-700 flex items-center">
                    Shop Collection
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
