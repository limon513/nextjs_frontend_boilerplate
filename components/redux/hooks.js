import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = useDispatch;
export const useAppSelector = useSelector;

export const useDebounce = ({ searchTerm, delay }) => {
  const [debounceValue, setDebounceValue] = useState(searchTerm);

  useEffect(() => {
    const handleDebounce = setTimeout(() => {
      setDebounceValue(searchTerm);
    }, delay);

    return () => {
      clearTimeout(handleDebounce);
    };
  }, [searchTerm, delay]);

  return debounceValue;
};
