const Option = ({option, selected, onClick, correctAnswer, showResult}) => {
  const isCorrect = option === correctAnswer;

  return (
    <div
      onClick={!showResult ? onClick : undefined}
      className={`
        mt-4 p-5 rounded-xl border cursor-pointer transition

        ${showResult
          ? isCorrect
            ? "bg-green-100 border-green-500"
            : selected
              ? "bg-red-100 border-red-500"
              : "bg-white"
          : selected
            ? "bg-blue-500 text-white border-blue-500"
            : "bg-white hover:bg-gray-100 border-gray-300"
        }
      `}
    >
      <div className="flex justify-between items-center">
        <span>{option}</span>

        {showResult && (
          <>
            {isCorrect && (
              <span className="text-green-600 text-xl">✔️</span>
            )}

            {!isCorrect && selected && (
              <span className="text-red-600 text-xl">❌</span>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Option;