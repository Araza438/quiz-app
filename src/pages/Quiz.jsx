import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Header from "../components/Header";
import QuestionCard from "../components/QuestionCard";
import Option from "../components/Option";
import Controls from "../components/Controls";
import Navigation from "../components/Navigation";
import Explanation from "../components/Explanation";

import questions from "../data/Questions";

const Quiz = () => {
  const navigate = useNavigate();

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const question = questions[current];
  const isLastQuestion = current === questions.length - 1;

  // Save selected answer
  const handleSelect = (option) => {
    setAnswers((prev) => ({
      ...prev,
      [current]: option,
    }));
  };

  // Next Question
  const next = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    }
  };

  // Previous Question
  const prev = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  // Submit Quiz
  const submit = () => {
    setShowResult(true);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      
      <div className="flex justify-between items-center mb-6">
        <Header />

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* Left Side */}
        <div className="lg:col-span-3">

          <QuestionCard
            question={question}
            index={current}
          />

          {question.options.map((option) => (
            <Option
              key={option}
              option={option}
              selected={answers[current] === option}
              onClick={() => handleSelect(option)}
              correctAnswer={question.answer}
              showResult={showResult}
            />
          ))}

          <Controls
            prev={prev}
            next={next}
            submit={submit}
            isNextDisabled={!answers[current]}
            isLastQuestion={isLastQuestion}
          />

          <Explanation text={question.explanation} />

        </div>

        {/* Right Side Navigation */}
        <Navigation
          questions={questions}
          current={current}
          setCurrent={setCurrent}
          answers={answers}
          showResult={showResult}
        />

      </div>

    </div>
  );
};

export default Quiz;