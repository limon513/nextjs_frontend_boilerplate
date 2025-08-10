"use client";
import { useEffect } from "react";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="w-full h-screen flex flex-col lg:flex-row items-center justify-center space-y-16 lg:space-y-0 space-x-8 2xl:space-x-0 bg-black">
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center lg:px-2 xl:px-0 text-center">
        <p className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-wider text-gray-300">
          500
        </p>
        {/* <p className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider text-gray-300 mt-2">
          সার্ভার সমস্যা
        </p> */}
        <p className="text-lg md:text-xl lg:text-2xl text-gray-500 my-2">
          দুঃখিত! কোন সমস্যা হয়েছে
        </p>
        <button
          onClick={() => reset()}
          className="px-6 py-3 rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition cursor-pointer"
        >
          আবার চেষ্টা করুন
        </button>
      </div>

      <div className="w-full lg:w-1/2 lg:h-full flex lg:items-end justify-center px-4">
        {/* Illustration */}
        <svg
          className="w-full text-blue-600"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1119.60911 699"
        >
          <circle cx="292.60911" cy="213" r="213" fill="#f2f2f2" />
          <path
            d="M31.39089,151.64237c0,77.49789,48.6181,140.20819,108.70073,140.20819"
            transform="translate(-31.39089 -100.5)"
            fill="#2f2e41"
          />
          <path
            d="M140.09162,291.85056c0-78.36865,54.255-141.78356,121.30372-141.78356"
            transform="translate(-31.39089 -100.5)"
            fill="currentColor"
          />
          <path
            d="M70.77521,158.66768c0,73.61476,31.00285,133.18288,69.31641,133.18288"
            transform="translate(-31.39089 -100.5)"
            fill="currentColor"
          />
          <path
            d="M140.09162,291.85056c0-100.13772,62.7103-181.16788,140.20819-181.16788"
            transform="translate(-31.39089 -100.5)"
            fill="#2f2e41"
          />
          <path
            d="M117.22379,292.83905s15.41555-.47479,20.06141-3.783,23.713-7.2585,24.86553-1.95278,23.16671,26.38821,5.76263,26.5286-40.43935-2.711-45.07627-5.53549S117.22379,292.83905,117.22379,292.83905Z"
            transform="translate(-31.39089 -100.5)"
            fill="#a8a8a8"
          />
          <path
            d="M168.224,311.78489c-17.40408.14042-40.43933-2.71094-45.07626-5.53548-3.53126-2.151-4.93843-9.86945-5.40926-13.43043-.32607.014-.51463.02-.51463.02s.97638,12.43276,5.61331,15.2573,27.67217,5.67589,45.07626,5.53547c5.02386-.04052,6.7592-1.82793,6.66391-4.47526C173.87935,310.756,171.96329,311.75474,168.224,311.78489Z"
            transform="translate(-31.39089 -100.5)"
            opacity="0.2"
          />
          <ellipse
            cx="198.60911"
            cy="424.5"
            rx="187"
            ry="25.43993"
            fill="#3f3d56"
          />
          <ellipse
            cx="198.60911"
            cy="424.5"
            rx="157"
            ry="21.35866"
            opacity="0.1"
          />
          <ellipse
            cx="836.60911"
            cy="660.5"
            rx="283"
            ry="38.5"
            fill="#3f3d56"
          />
          <ellipse
            cx="310.60911"
            cy="645.5"
            rx="170"
            ry="23.12721"
            fill="#3f3d56"
          />
          <path
            d="M494,726.5c90,23,263-30,282-90"
            transform="translate(-31.39089 -100.5)"
            fill="none"
            stroke="#2f2e41"
            strokeMiterlimit="10"
            strokeWidth="2"
          />
          <path
            d="M341,359.5s130-36,138,80-107,149-17,172"
            transform="translate(-31.39089 -100.5)"
            fill="none"
            stroke="#2f2e41"
            strokeMiterlimit="10"
            strokeWidth="2"
          />
          <path
            d="M215.40233,637.78332s39.0723-10.82,41.47675,24.04449-32.15951,44.78287-5.10946,51.69566"
            transform="translate(-31.39089 -100.5)"
            fill="none"
            stroke="#2f2e41"
            strokeMiterlimit="10"
            strokeWidth="2"
          />
          <path
            d="M810.09554,663.73988,802.218,714.03505s-38.78182,20.60284-11.51335,21.20881,155.73324,0,155.73324,0,24.84461,0-14.54318-21.81478l-7.87756-52.719Z"
            transform="translate(-31.39089 -100.5)"
            fill="#2f2e41"
          />
          {/* Truncated paths below to save space, continue similarly */}
          {/* ... */}
          <rect x="108.60911" y="159" width="208" height="242" fill="#2f2e41" />
          <rect x="87.60911" y="135" width="250" height="86" fill="#3f3d56" />
          <rect x="87.60911" y="237" width="250" height="86" fill="#3f3d56" />
          <rect x="87.60911" y="339" width="250" height="86" fill="#3f3d56" />
          <rect
            x="271.60911"
            y="150"
            width="16"
            height="16"
            fill="#fff"
            opacity="0.4"
          />
          <rect
            x="294.60911"
            y="150"
            width="16"
            height="16"
            fill="#fff"
            opacity="0.8"
          />
          <rect x="317.60911" y="150" width="16" height="16" fill="#fff" />
          <circle cx="318.60911" cy="518" r="27" fill="#fff" />
          <circle cx="318.60911" cy="518" r="9" fill="#3f3d56" />
        </svg>
      </div>
    </div>
  );
}
