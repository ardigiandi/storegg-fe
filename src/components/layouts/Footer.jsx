import React from "react";

const Footer = () => {
  return (
    <footer className="bg-cards mt-25 flex flex-col lg:flex-row justify-center gap-20 px-5 lg:px-20 py-10 lg:py-20">
      <div className="flex flex-col gap-7.5 w-86 justify-center items-center lg:justify-start lg:items-start">
        <img src="/assets/logo.png" alt="logo" className="w-15 h-15" />
        <h1 className="text-lg font-normal text-navy text-center lg:text-left">
          StoreGG membantu gamers untuk menjadi pemenang sejati
        </h1>
        <p className="text-lg font-normal text-navy text-left lg:text-center">
          Copyright 2021. All Rights Reserved.
        </p>
      </div>

      <div className="flex flex-wrap justify-between lg:justify-start gap-12 lg:gap-14">
        <div className="flex flex-col gap-3 w-fit lg:w-39.25">
          <h1 className="text-lg text-navy font-semibold">Company</h1>
          <ul className="flex flex-col gap-1.5">
            <li>
              <a
                href="#"
                className="text-base lg:text-lg text-navy font-normal hover:text-purple"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-base lg:text-lg text-navy font-normal hover:text-purple"
              >
                Press Release
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-base lg:text-lg text-navy font-normal hover:text-purple"
              >
                Terms of Use
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-base lg:text-lg text-navy font-normal hover:text-purple"
              >
                Privacy & Policy
              </a>
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-3 w-fit lg:w-39.25">
          <h1 className="text-lg text-navy font-semibold">Support</h1>
          <ul className="flex flex-col gap-1.5">
            <li>
              <a
                href="#"
                className="text-base lg:text-lg text-navy font-normal hover:text-purple"
              >
                Refund Policy
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-base lg:text-lg text-navy font-normal hover:text-purple"
              >
                Unlock Rewards
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-base lg:text-lg text-navy font-normal hover:text-purple"
              >
                Live Chatting
              </a>
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-3 w-fit lg:w-59.5">
          <h1 className="text-lg text-navy font-semibold">Connect</h1>
          <ul className="flex flex-col gap-1.5">
            <li>
              <a
                href="#"
                className="text-base lg:text-lg text-navy font-normal hover:text-purple"
              >
                hi@store.gg
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-base lg:text-lg text-navy font-normal hover:text-purple"
              >
                team@store.gg
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-base lg:text-lg text-navy font-normal hover:text-purple"
              >
                Pasific 12, Jakarta Selatan
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-base lg:text-lg text-navy font-normal hover:text-purple"
              >
                021 - 1122 - 9090
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
