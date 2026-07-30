const Navigation = ({ questions, current, setCurrent }) => {
  return (
    <div className="bg-white rounded-xl shadow p-5">

      <div className="flex justify-between mb-6">
        <h3>
          Question {current + 1}/{questions.length}
        </h3>

        <p>Need Help ?</p>
      </div>

      <div className="grid grid-cols-5 gap-3">

        {questions.map((q, index) => (
          <button
            key={q.id}
            onClick={() => setCurrent(index)}
            className={`w-10 h-10 rounded-full

            ${
              current === index
                ? "bg-red-300"
                : "bg-blue-300"
            }
            `}
          >
            {index + 1}
          </button>
        ))}

      </div>

    </div>
  );
};

export default Navigation;