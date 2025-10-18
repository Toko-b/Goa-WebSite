import React from "react";
import Card from "./Card";

export default function Prices() {
  return (
    <>
      <h1
        className="text-3xl text-white text-shadow-md text-shadow-white text-center mb-15"
        id="prices"
      >
        ფასები
      </h1>
      <div
        className="flex justify-center flex-row w-full "
        style={{
          backgroundImage:
            "radial-gradient(circle farthest-corner at 96.1% 7.2%, rgba(9,178,62,1) 0%, rgba(19,19,19,1) 100.2%)",
        }}
      >
        <div className="flex gap-10 2xl:gap-25 mt-15 mb-15 flex-wrap items-center justify-center lg:gap-20 ">
            <Card
              text="ანუ კვირაში ერთხელ -- კურსის ღირებულება არის ფასდაკლებით: თვეში
              170 ლარი, ნაცვლად 340 ლარისა"
              price="₾170"
              speed="Speed 1"
            ></Card>
            <Card
              text="ანუ კვირაში ორჯერ -- კურსის ღირებულება არის ფასდაკლებით: თვეში
              290 ლარი, ნაცვლად 560 ლარისა"
              price="₾290"
              speed="Speed 2"
            ></Card>
            <Card
              text="ანუ კვირაში სამჯერ -- კურსის ღირებულება არის ფასდაკლებით: თვეში
              390 ლარი, ნაცვლად 740 ლარისა"
              price="₾390"
              speed="Speed 3"
            ></Card>
            <Card
              text="ანუ კვირაში ოთხჯერ -- კურსის ღირებულება არის ფასდაკლებით: თვეში
              490 ლარი, ნაცვლად 860 ლარისა"
              price="₾490"
              speed="Speed 4"
            ></Card>
        </div>
      </div>
    </>
  );
}
