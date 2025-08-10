import VerifyMeComponent from "@/components/common/verifyMe/VerifyMeComponent";
import React, { Suspense } from "react";

const page = () => {
  return (
    <>
      <Suspense fallback={<></>}>
        <VerifyMeComponent />
      </Suspense>
    </>
  );
};

export default page;
