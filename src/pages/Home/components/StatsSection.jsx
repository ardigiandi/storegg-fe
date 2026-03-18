const StatsSection = () => {
  return (
    <section className="max-w-6xl mx-auto mt-25 flex flex-col lg:flex-row justify-center items-center gap-15 lg:gap-0">
      <div className="flex flex-col lg:border-r-[0.1px] border-0 border-gray pr-0 lg:pr-17.25 text-center lg:text-left">
        <h1 className="text-[32px] font-black text-navy">290M+</h1>
        <p className="text-lg font-light text-gray">Players Top Up</p>
      </div>
      <div className="flex flex-col lg:border-r-[0.1px] border-0 border-gray pl-0 pr-0 text-center lg:text-left lg:pl-17.25 lg:pr-17.25">
        <h1 className="text-[32px] font-black text-navy">12.500</h1>
        <p className="text-lg font-light text-gray">Games Available</p>
      </div>
      <div className="flex flex-col lg:border-r-[0.1px] border-0 border-gray pr-0 pl-0 lg:pl-17.25 lg:pr-17.25 text-center lg:text-left">
        <h1 className="text-[32px] font-black text-navy">99,9%</h1>
        <p className="text-lg font-light text-gray">Happy Players</p>
      </div>
      <div className="flex flex-col pl-0 lg:pl-17.25 text-center lg:text-left">
        <h1 className="text-[32px] font-black text-navy">4.7</h1>
        <p className="text-lg font-light text-gray">Rating Worldwide</p>
      </div>
    </section>
  );
};

export default StatsSection;
