import React, { useEffect, useState } from "react";
import charCountFunc from "../utils/charCountFunc";
import wordCountFunc from "../utils/wordCountFunc";
import valueCountFunc from "../utils/valueCountFunc";

const Counter = () => {
  const [value, setValue] = useState("");
  const [characterCount, setCharacterCount] = useState(0);
  const [wordCount, setWordCount] = useState(0);

  const handleInput = (e) => {
    if (charCountFunc(e.target.value) <= 100) {
      setValue(e.target.value);
    }
  };

  const handleClear = () => {
    setValue("");
  };

  useEffect(() => {
    setCharacterCount(charCountFunc(value));
    setWordCount(wordCountFunc(value));
  }, [value]);

  return (
    <div className="border-2 border-accent rounded-lg py-4 px-8 flex flex-col justify-center items-center gap-6 shadow-xl shadow-accent/20">
      <h1 className="text-text text-4xl font-roboto font-semibold uppercase">
        Word & Character Counter
      </h1>

      <div className="w-full flex flex-col items-end">
        <p className="text-text text-lg font-roboto font-semibold mx-1">
          {characterCount}/100
        </p>
        <textarea
          name=""
          id=""
          placeholder="Enter text"
          className="w-full border border-accent focus:outline-0 p-2 rounded-lg placeholder:text-text text-text text-lg h-40"
          value={value}
          onChange={handleInput}
        ></textarea>
      </div>

      <div className="outputContainer w-full flex items-center justify-evenly">
        <div className="text-text text-lg font-roboto font-semibold bg-accent px-8 py-2 rounded">
          words {wordCount}
        </div>
        <div className="text-text text-lg font-roboto font-semibold bg-accent px-8 py-2 rounded">
          Characters {characterCount}
        </div>
      </div>

      <div className="clearButton">
        <button
          onClick={handleClear}
          className="text-accent text-lg font-roboto font-semibold bg-text px-8 py-2 rounded active:scale-95 transform duration-200 cursor-pointer"
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default Counter;
