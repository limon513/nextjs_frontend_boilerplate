import { useContext } from "react";
import { FormDoubleValueContext } from "./Form";
import cn from "../utlis/cn";
import { Button } from "antd";
import ButtonWithoutLinkWeapper from "../ui/ButtonWithoutLinkWraper";
import SubmitButton from "../ui/SubmitButton";

export const FormSubmit = ({ isLoading }) => {
  const { double } = useContext(FormDoubleValueContext);
  return (
    <>
      <div
        className={cn(
          `shadow-sm grid grid-cols-1 md:grid-cols-2 justify-items-center gap-8`,
          {
            "md:grid-cols-2": double,
          }
        )}
      >
        <div className="w-full sm:w-3/4 md:w-1/2 lg:w-[180px] col-start-1 md:col-start-2 flex justify-end">
          {/* <ButtonWithoutLinkWeapper
            label={isLoading ? "Submitting..." : "Submit"}
            disable={isLoading ? true : false}
            outline={false}
          ></ButtonWithoutLinkWeapper> */}
          <SubmitButton isLoading={isLoading} />
        </div>
      </div>
    </>
  );
};
