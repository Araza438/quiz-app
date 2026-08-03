const Navigation = ({ questions, current, setCurrent, answers, showResult }) => {
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <div className="flex justify-between mb-6">
        <h3 className="font-semibold">
          Question {current + 1}/{questions.length}
        </h3>

        <p className="text-blue-600 font-medium">Need Help?</p>
      </div>

      <div className="grid grid-cols-5 gap-3">
        {questions.map((q, index) => {
          const isAnswered = answers[index];
          const isCorrect = answers[index] === q.answer;

          let btnClass = "bg-gray-300 text-black";

          if (showResult) {
            if (isAnswered) {
              btnClass = isCorrect
                ? "bg-green-500 text-white"
                : "bg-red-500 text-white";
            }
          } else {
            if (current === index) {
              btnClass = "bg-blue-500 text-white";
            } else if (isAnswered) {
              btnClass = "bg-blue-200 text-blue-900";
            }
          }

          return (
            <button
              key={q.id}
              onClick={() => setCurrent(index)}
              className={`w-10 h-10 rounded-full font-semibold transition ${btnClass}`}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Navigation;