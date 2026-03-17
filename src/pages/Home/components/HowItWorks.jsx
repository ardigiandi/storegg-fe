const HowItWorks = () => {
  return (
    <section className="max-w-6xl mx-auto mt-25 items-center flex flex-col justify-center px-4">
      <h1 className="w-89.25 text-[32px] font-bold text-center text-navy">
        It’s Really That <br />
        Easy to Win the Game
      </h1>

      <div className="flex flex-col lg:flex-row justify-between mt-5 gap-10">
        <div className="bg-cards w-90 p-7.5 rounded-3xl">
          <img src="/assets/img/icon1.svg" alt="" className="w-20" />
          <h1 className="text-lg text-navy font-semibold mt-7.5">1. Start</h1>
          <p className="w-66.5 text-navy text-base mt-2">
            Pilih salah satu game yang ingin kamu top up
          </p>
        </div>
        <div className="bg-cards w-90 p-7.5 rounded-3xl">
          <img src="/assets/img/icon2.svg" alt="" className="w-20" />
          <h1 className="text-lg text-navy font-semibold mt-7.5">2. Fill Up</h1>
          <p className="w-66.5 text-navy text-base mt-2">
            Top up sesuai dengan nominal yang sudah tersedia
          </p>
        </div>
        <div className="bg-cards w-90 p-7.5 rounded-3xl">
          <img src="/assets/img/icon3.svg" alt="" className="w-20" />
          <h1 className="text-lg text-navy font-semibold mt-7.5">
            3. Be a Winner
          </h1>
          <p className="w-66.5 text-navy text-base mt-2">
            Siap digunakan untuk improve permainan kamu
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
