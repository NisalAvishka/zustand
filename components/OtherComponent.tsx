"use client";
import { useEffect } from "react";
import { useCounterStore } from "./store";

const getCount = () => {
  const count = useCounterStore.getState().count;
  console.log("Current count value:", count);
};

export const OtherComponent = () => {
  const count = useCounterStore((state) => state.count);
  const incrementAsync = useCounterStore((state) => state.incrementAsync);
  const decrement = useCounterStore((state) => state.decrement);

  useEffect(() => {
    getCount();
  }, []);

  return (
    <div>
      <div className="text-center font-bold text-5xl"> {count}</div>
      <div className="mt-4">
        <button
          className="px-4 py-2 m-2 bg-blue-500 text-white rounded"
          onClick={incrementAsync}
        >
          Increment Async
        </button>
        <button
          className="px-4 py-2 m-2 bg-red-500 text-white rounded"
          onClick={decrement}
        >
          Decrement
        </button>
      </div>
    </div>
  );
};
