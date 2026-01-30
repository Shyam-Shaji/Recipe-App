import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import CardsItems from "../components/CardsItems";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategory } from "../store/category";
import banner from "../assets/Banner.jpg";
import Footer from "../components/Footer";
import MealsCard from "../components/MealsCard";

const Home = () => {
  const dispatch = useDispatch();
  const { categories, loading, error, total } = useSelector(
    (state) => state.category
  );
  const [page, setPage] = useState(1);
  const limit = 6;
  useEffect(() => {
    dispatch(fetchCategory({ page, limit }));
  }, [dispatch, page, limit]);
  console.log("categories: ", categories);
  const totalPages = Math.ceil(total / limit);
  const handlePrev = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNext = () => {
    if (page < totalPages) setPage(page + 1);
  };
  return (
    <>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <main className="container mx-auto p-4 md:p-2">
          {/* Hero-Banner */}
          <div
            className="relative w-full h-[300px] md:h-[500px] bg-cover bg-center flex items-center justify-center text-white"
            style={{ backgroundImage: `url(${banner})` }}
            data-aos="fade-in"
            data-aos-duration="1000"
          >
            {/* Dark overlay for readability */}
            <div className="absolute inset bg-black bg-opacity-40"></div>

            {/* Text content */}
            <div className="relative z-10 text-center px-4">
              <h1 className="text-2xl md:text-4xl font-bold mb-2">
                “Good food is the foundation of genuine happiness.”
              </h1>
              <p className="text-sm md:text-lg">
                Discover new recipes and explore delicious meal ideas.
              </p>
            </div>
          </div>
          {/* categories */}
          <div className="mt-9">
            <h1 className="text-black text-2xl font-bold">Categories</h1>
            {loading && <p>Loading...</p>}
            {error && <p className="text-red-500">{error}</p>}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
              {categories.map((category, index) => (
                <div
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  data-aos-anchor-placement="top-bottom"
                >
                  <CardsItems key={category.idCategory} category={category} />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-9">
            <h1 className="text-black text-3xl font-bold">Meals</h1>

            <MealsCard />
          </div>
          <div>
            <section className=" py-12 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <h2
                  className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-8"
                  data-aos="fade-up"
                >
                  Meet Our Team
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      name: "Jane Doe",
                      role: "Founder & Chef",
                      img: "https://via.placeholder.com/150",
                    },
                    {
                      name: "John Smith",
                      role: "Developer",
                      img: "https://via.placeholder.com/150",
                    },
                    {
                      name: "Emily Brown",
                      role: "Designer",
                      img: "https://via.placeholder.com/150",
                    },
                  ].map((member, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 rounded-lg shadow-md p-6 text-center"
                      data-aos="fade-up"
                      data-aos-delay={index * 100}
                    >
                      <img
                        src={member.img}
                        alt={member.name}
                        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                      />
                      <h3 className="text-xl font-semibold text-gray-900">
                        {member.name}
                      </h3>
                      <p className="text-gray-600">{member.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </main>
        <div className="footer mt-2">
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Home;
