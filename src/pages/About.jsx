import React from "react";

const About = () => {
  return (
    <>
      <div className="min-h-screen bg-white">
        <section className=" text-black py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center" data-aos="fade-up">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              About Our Recipe App
            </h1>
            <p className="text-lg sm:text-xl max-w-3xl mx-auto">
              Discover delicious recipes, explore cuisines, and cook with
              confidence. We're passionate about bringing the joy of cooking to
              everyone!
            </p>
          </div>
        </section>
        <section className="py-12 bg-white px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2
              className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-8"
              data-aos="fade-up"
            >
              Our Mission
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div
                className="flex flex-col justify-center"
                data-aos="fade-right"
              >
                <p className="text-gray-600 text-base sm:text-lg">
                  Our mission is to make cooking accessible and fun for
                  everyone. Whether you're a beginner or a seasoned chef, our
                  app provides easy-to-follow recipes from TheMealDB, tailored
                  to your tastes. We aim to inspire creativity in the kitchen
                  and bring people together through food.
                </p>
              </div>
              <div className="flex justify-center" data-aos="fade-left">
                <img
                  src="https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg"
                  alt="Delicious dish"
                  className="rounded-lg shadow-md w-full max-w-md h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
