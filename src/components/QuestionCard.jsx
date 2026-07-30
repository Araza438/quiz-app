const QuestionCard = ({ question, index }) => {
  return (
    <div className="bg-white rounded-xl p-6 border border-blue-500">

      <h2 className="font-bold text-xl mb-4">
        Question {index + 1}
      </h2>

      <p className="text-lg">
        {question.question}
      </p>

    </div>
  );
};

export default QuestionCard;