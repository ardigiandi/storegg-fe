import React from "react";

const AuthLayout = (props) => {
  const { children } = props;
  return (
    <section className="flex justify-between h-lvh w-full">
      <div className="flex flex-col justify-center px-5 lg:px-27.75 mt-20 lg:mt-0">
        <img src="/assets/logo.png" alt="" className="w-15 h-15" />
        <div className="mt-12.5 flex flex-col gap-2.5">
          <h1 className="text-[28px] font-bold text-navy">Sign In</h1>
          <p className="text-base text-navy">
            Masuk untuk melakukan proses top up
          </p>
        </div>

        {/* Content */}
        {children}
        
      </div>
      <div className="bg-navy hidden w-180 lg:flex flex-col justify-center items-center gap-7.5">
        <img src="/assets/cover-signin.png" alt="" className="w-100" />
        <h1 className="text-[32px] font-bold text-white w-73.25 text-center">
          Win the battle. Be the Champion.
        </h1>
        <p className="text-base text-white w-86 text-center">
          Kami menyediakan jutaan cara untuk membantu players menjadi pemenang
          sejati
        </p>
      </div>
    </section>
  );
};

export default AuthLayout;
