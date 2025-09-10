import Image from "next/image";

const productImages = [
  "/product.png",
  "/product1.png",
  "https://images.unsplash.com/photo-1624454002302-36b824d7bd0a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fGhvbGlzdGljJTIwaGVhbHRoJTIwYmVhdXR5JTIwcHJvZHVjdHN8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1635868388738-8fb178cf3c87?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDV8fGhvbGlzdGljJTIwaGVhbHRoJTIwYmVhdXR5JTIwcHJvZHVjdHN8ZW58MHx8MHx8fDA%3D",
];

const products = [
  {
    title: "Organic Anti-Aging Cream",
    description: "Premium age-defying formula",
    price: "$49.99",
    originalPrice: "$62.99",
    rating: 5,
    reviews: 128,
    badge: "Best Seller",
    badgeColor: "bg-green-500",
    discount: "-20%",
    discountColor: "bg-red-500",
    image: productImages[0],
    gradient: "from-green-50 to-green-100",
  },
  {
    title: "Vitamin C Serum",
    description: "Brightening & antioxidant",
    price: "$34.99",
    originalPrice: null,
    rating: 5,
    reviews: 89,
    badge: "New",
    badgeColor: "bg-green-500",
    discount: null,
    discountColor: null,
    image: productImages[1],
    gradient: "from-blue-50 to-blue-100",
  },
  {
    title: "Hyaluronic Acid Moisturizer",
    description: "Deep hydration & plumping",
    price: "$42.99",
    originalPrice: null,
    rating: 4,
    reviews: 67,
    badge: "Limited",
    badgeColor: "bg-blue-500",
    discount: null,
    discountColor: null,
    image: productImages[2],
    gradient: "from-purple-50 to-purple-100",
  },
  {
    title: "Retinol Night Cream",
    description: "Advanced anti-aging treatment",
    price: "$79.99",
    originalPrice: null,
    rating: 5,
    reviews: 156,
    badge: "Premium",
    badgeColor: "bg-purple-500",
    discount: null,
    discountColor: null,
    image: productImages[3],
    gradient: "from-orange-50 to-orange-100",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our best-selling organic beauty and health products
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div
                className={`relative overflow-hidden bg-gradient-to-br ${product.gradient} h-64`}
              >
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  priority={index < 4}
                />
                {product.discount && (
                  <div
                    className={`absolute top-4 right-4 ${product.discountColor} text-white px-2 py-1 rounded-full text-xs font-semibold`}
                  >
                    {product.discount}
                  </div>
                )}
                <div
                  className={`absolute top-4 left-4 ${product.badgeColor} text-white px-2 py-1 rounded-full text-xs font-semibold`}
                >
                  {product.badge}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {product.title}
                </h3>
                <p className="text-gray-600 text-sm mb-3">
                  {product.description}
                </p>
                <div className="flex items-center mb-3">
                  <div className="flex text-yellow-400">
                    {[...Array(product.rating)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-4 h-4 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                    {product.rating < 5 && (
                      <svg
                        className="w-4 h-4 text-gray-300"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    )}
                  </div>
                  <span className="text-sm text-gray-500 ml-2">
                    ({product.reviews} reviews)
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-gray-900">
                      {product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-lg text-gray-500 line-through">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>
                  <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors">
                    Add to Cart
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
