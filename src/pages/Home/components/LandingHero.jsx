const LandingHero = () => {
  return (
    <section className="max-w-6xl mx-auto flex flex-col lg:flex-row justify-center gap-30 mt-25 items-center">
      <img
        src="/assets/cover.png"
        alt=""
        className="w-153 hidden lg:block"
      />
      <div className="flex flex-col gap-7.5 items-start px-4 lg:px-0">
        <h1 className="text-[28px] font-bold text-navy w-70">
          Win the battle. Be the Champion.
        </h1>
        <p className="text-lg text-navy w-86">
          Kami menyediakan jutaan cara untuk membantu players menjadi pemenang
          sejati
        </p>
        <a
          href="#"
          className="bg-abu text-lg w-full lg:w-fit text-center text-navy py-3 px-9 rounded-full"
        >
          Read Story
        </a>
      </div>
    </section>
  );
};

export default LandingHero;
