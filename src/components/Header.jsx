import React from "react";
import Goa from "../assets/icon-Goa.jpg";

export default function Header() {
  return (
    <header className="h-screen w-full bg-[url(./assets/bg-coding.webp)] bg-cover bg-left flex justify-center items-center flex-col gap-10 bg-no-repeat min-[320px]:bg-center">
      <nav className="fixed w-full h-20 top-0 bg-neutral-500 opacity-50 min-[320px]:justify-between px-15 md:px-25 flex justify-center items-center">
        <img src={Goa} alt="" className="h-20" />
        <div className="flex gap-5">
          <a href="#prices">ფასები</a>
          <a
            href="#how-it-works"
            className="text-green-500 text-shadow-2xs text-shadow-green-300"
          >
            როგორ მუშაობს
          </a>
        </div>
      </nav>
      <h1 className="min-[320px]:text-xl md:text-2xl text-center text-3xl  text-sky-800 font-bold text-shadow-md text-shadow-sky-600">
        საქართველოში ყველაზე სანდო და ერთადერთი აკადემია, <br />
        რომელიც პერსონალურად მოგიდგება და დაგეხმარება <br />
        ნებისმიერი ცხოვრებისეული პრობლემის მოგვარებაში. <br /> დაგისახავ დიად
        მიზნებს და ბოლომდე მოგეხმარები მათ <br /> მიღწევაში
      </h1>
      <button className="bg-emerald-700 px-15 py-5 text-white font-medium rounded-xl shadow-xl shadow-emerald-500/60 cursor-pointer">
        <a
          href="https://www.facebook.com/nika11keshelava"
          className="after:content-['დაიწყე სწავლა']"
        >
          დაიწყე სწავლა
        </a>
      </button>
    </header>
  );
}
