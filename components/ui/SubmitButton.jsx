import React from "react";

const SubmitButton = ({ isLoading = false, onClick }) => {
  return (
    <button
      disabled={isLoading ? true : false}
      onClick={onClick}
      className="inline-block rounded-full border-2 border-yellow-400 text-yellow-400 hover:border-yellow-300 hover:bg-yellow-400 hover:bg-opacity-10 hover:text-yellow-300 focus:border-yellow-300 focus:text-yellow-300 active:border-yellow-200 active:text-yellow-200 dark:border-yellow-400 dark:text-yellow-400 dark:hover:bg-yellow-400/10 px-6 pb-2 pt-2.5 text-xs font-medium uppercase leading-normal transition duration-150 ease-in-out focus:outline-none focus:ring-0 cursor-pointer"
      type="submit"
    >
      {isLoading ? (
        <>
          <div
            role="status"
            className="inline-block h-3 w-3 mr-2 animate-spin rounded-full border-2 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
          >
            <span className="sr-only">প্রক্রিয়াধীন...</span>
          </div>
          প্রক্রিয়াধীন...
        </>
      ) : (
        "সাবমিট"
      )}
    </button>
  );
};

export default SubmitButton;
