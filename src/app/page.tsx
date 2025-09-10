import Image from "next/image";
import Header from "./components/header";
import Footer from "./components/footer";
import TopBar from "./components/topBar";
import ProductCollections from "./components/ProductCollections";
import FeaturedProducts from "./components/FeaturedProducts";
import PopularProducts from "./components/PopularProducts";
import FeatureSection from "./components/FeatureSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar />
      <Header />
      <section
        className="py-16 lg:py-24"
        style={{
          backgroundColor: "#F5F5DC",
          backgroundImage:
            "radial-gradient(circle at 1px 1px, hsla(98.96103896103897, 45.029239766081865%, 33.529411764705884%, 0.1) 1px, transparent 0)",
          backgroundSize: "20px 20px",
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-block">
                  <span className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
                    HEALTHY SKIN
                  </span>
                </div>

                <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
                  Organic Anti-Aging
                  <span className="block">Cosmetic Cream</span>
                </h1>

                <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Quisquam, quos.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6">
                <button
                  className="text-white px-10 py-4 font-bold text-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                  style={{ backgroundColor: "#4A7C2F" }}
                >
                  VIEW ALL
                </button>
                <a
                  href="#"
                  className="text-gray-700 hover:text-green-600 text-sm uppercase underline font-semibold self-center"
                >
                  ANTI AGING CREAM | SHOP NOW
                </a>
              </div>

              <div className="mt-8">
                <Image
                  src="/product1.png"
                  alt="Product jars"
                  width={300}
                  height={200}
                  className="w-auto h-32 object-contain"
                />
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <Image
                src="https://images.unsplash.com/photo-1733145820614-21e953211cee?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fHdvbWVuJTIwdXNpbmclMjBiZWF1dHklMjBwcm9kdWN0c3xlbnwwfHwwfHx8MA%3D%3D"
                alt="Woman with healthy skin holding palm leaf"
                width={600}
                height={800}
                className="w-full max-h-[600px] object-cover"
                priority
              />
              {/* Palm leaf overlay */}
              <div className="absolute top-0 right-0 w-32 h-64 opacity-20">
                <svg
                  viewBox="0 0 100 200"
                  className="w-full h-full"
                  style={{ color: "#4A7C2F" }}
                >
                  <path
                    d="M50 10 Q30 30 20 60 Q10 90 15 120 Q20 150 30 180 Q40 200 50 190 Q60 200 70 180 Q80 150 85 120 Q90 90 80 60 Q70 30 50 10 Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeatureSection />
      <FeaturedProducts />
      <PopularProducts />
      <ProductCollections />
      <Footer />
    </div>
  );
}
