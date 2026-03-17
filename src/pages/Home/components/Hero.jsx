const Hero = () => {
  return (
    <section className="max-w-6xl mx-auto flex justify-between items-center mt-25">
      <div className="flex flex-col w-117.75 px-4">
        <span className="text-lg text-gray font-normal">Halo gamers,</span>
        <h1 className="text-[42px] font-bold mt-2 text-navy">
          Topup & Get a New Experience in Gaming
        </h1>
        <p className="text-lg text-navy font-normal mt-7.5">
          Kami menyediakan jutaan cara untuk membantu players menjadi pemenang
          sejati
        </p>
        <div className="flex flex-col lg:flex-row items-center gap-6 mt-10">
          <a
            href="#"
            className="bg-purple py-3 px-12 w-full lg:w-fit text-center text-white rounded-full text-lg"
          >
            Get Started
          </a>
          <a
            href="#"
            className="text-lg w-full lg:w-fit text-center text-purple underline"
          >
            Learn More
          </a>
        </div>
      </div>
      <div className="hidden lg:block">
        <img src="/assets/hero.png" alt="" className="w-149.75" />
      </div>
    </section>
  );
};

export default Hero;
