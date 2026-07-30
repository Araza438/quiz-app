const Controls = ({ prev, next, isNextDisabled, isLastQuestion, submit}) => {
  return (
    <div className="flex justify-center gap-8 mt-8">

      <button
        onClick={prev}
        className="px-8 py-2 bg-white rounded-lg shadow hover:bg-gray-100"
      >
        Prev
      </button>

       
      {isLastQuestion ? (
        <button
          onClick={submit}
          disabled={isNextDisabled}
          className={`px-8 py-2 rounded-lg shadow transition ${
            isNextDisabled
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-green-600 text-white hover:bg-green-700"
          }`}
        >
          Submit
        </button>
      ) : (
        <button
          onClick={next}
          disabled={isNextDisabled}
          className={`px-8 py-2 rounded-lg shadow transition ${
            isNextDisabled
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          Next
        </button>
      )}

    </div>
  );
};

export default Controls;