import { useContext } from "react";
import { FormDoubleValueContext } from "./Form";
import cn from "../utlis/cn";

export const FormContainer = ({ children, title }) => {
  const { double } = useContext(FormDoubleValueContext);
  return (
    <div
      className={cn(
        `relative shadow-sm bg-gray-900 px-2 py-8 justify-items-center gap-5 md:mx-auto grid grid-cols-1 rounded-xl `,
        {
          "md:grid-cols-2": double,
        }
      )}
    >
      {title && (
        <h1 className="text-center font-bold text-white text-[1.5rem] mb-3 tiro-bangla-regular">
          {title}
        </h1>
      )}
      <div className="max-w-md">{children}</div>
    </div>
  );
};
