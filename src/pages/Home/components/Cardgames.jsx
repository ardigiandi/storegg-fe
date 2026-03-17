const Cardgames = () => {
  return (
    <section className="max-w-6xl mx-auto mt-25 pl-4 lg:pl-0">
      <h1 className="w-69 text-[32px] font-bold text-navy">
        Our Featured Games This Year
      </h1>

      <div className="mt-7.5 overflow-x-auto">
        <div className="flex gap-6 w-max">
          <div className="group relative w-51.25 h-67.5 rounded-3xl overflow-hidden shrink-0">
            <img
              src="/assets/card1.png"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-white/30 backdrop-blur-3xl opacity-0 group-hover:opacity-100 transition duration-300"></div>

            <div className="absolute inset-0 border-[3px] rounded-3xl border-transparent group-hover:border-navy transition duration-300"></div>

            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center opacity-0 group-hover:opacity-100 transition gap-5 duration-300">
              <img src="/assets/ic_play.svg" />
              <p className="font-semibold text-white text-xl w-30.5">
                Helldivers 2
              </p>
              <p className="text-sm text-white font-light">PC</p>
            </div>
          </div>

          <div className="group relative w-51.25 h-67.5 rounded-3xl overflow-hidden shrink-0">
            <img
              src="/assets/cod.png"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-white/30 backdrop-blur-3xl opacity-0 group-hover:opacity-100 transition duration-300"></div>

            <div className="absolute inset-0 border-[3px] rounded-3xl border-transparent group-hover:border-navy transition duration-300"></div>

            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center opacity-0 group-hover:opacity-100 transition gap-5 duration-300">
              <img src="/assets/ic_play.svg" />
              <p className="font-semibold text-white text-xl w-30.5">
                Call of Duty: Modern
              </p>
              <p className="text-sm text-white font-light">Mobile</p>
            </div>
          </div>

          <div className="group relative w-51.25 h-67.5 rounded-3xl overflow-hidden shrink-0">
            <img
              src="/assets/card2.png"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-white/30 backdrop-blur-3xl opacity-0 group-hover:opacity-100 transition duration-300"></div>

            <div className="absolute inset-0 border-[3px] rounded-3xl border-transparent group-hover:border-navy transition duration-300"></div>

            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center opacity-0 group-hover:opacity-100 transition gap-5 duration-300">
              <img src="/assets/ic_play.svg" />
              <p className="font-semibold text-white text-xl w-30.5">DOTA</p>
              <p className="text-sm text-white font-light">PC</p>
            </div>
          </div>

          <div className="group relative w-51.25 h-67.5 rounded-3xl overflow-hidden shrink-0">
            <img
              src="/assets/card3.png"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-white/30 backdrop-blur-3xl opacity-0 group-hover:opacity-100 transition duration-300"></div>

            <div className="absolute inset-0 border-[3px] rounded-3xl border-transparent group-hover:border-navy transition duration-300"></div>

            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center opacity-0 group-hover:opacity-100 transition gap-5 duration-300">
              <img src="/assets/ic_play.svg" />
              <p className="font-semibold text-white text-xl w-30.5">
                Clash of Clans
              </p>
              <p className="text-sm text-white font-light">Mobile</p>
            </div>
          </div>

          <div className="group relative w-51.25 h-67.5 rounded-3xl overflow-hidden shrink-0">
            <img
              src="/assets/card4.png"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-white/30 backdrop-blur-3xl opacity-0 group-hover:opacity-100 transition duration-300"></div>

            <div className="absolute inset-0 border-[3px] rounded-3xl border-transparent group-hover:border-navy transition duration-300"></div>

            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center opacity-0 group-hover:opacity-100 transition gap-5 duration-300">
              <img src="/assets/ic_play.svg" />
              <p className="font-semibold text-white text-xl w-30.5">
                Mobile Legends: Bang Bang
              </p>
              <p className="text-sm text-white font-light">Mobile</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cardgames;
