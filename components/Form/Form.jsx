import { createContext } from "react";
import cn from "../utlis/cn";

//Creating form Context for double column Value
export const FormDoubleValueContext = createContext(false);

export const Form = ({ onSubmit, children, double = false }) => {
  return (
    <FormDoubleValueContext.Provider value={{ double }}>
      <form
        onSubmit={onSubmit}
        className={cn(` rounded-lg w-full px-5 mx-auto`, {
          "max-w-5xl": double,
          "max-w-md": !double,
        })}
      >
        {children}
      </form>
    </FormDoubleValueContext.Provider>
  );
};

// shadow-[0_15px_60px_#0FFBF9]
