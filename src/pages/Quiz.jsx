import { useState } from "react";

import Header from "../components/Header";
import QuestionCard from "../components/QuestionCard";
import Option from "../components/Option";
import Controls from "../components/Controls";
import Navigation from "../components/Navigation";
import Explanation from "../components/Explanation";

import questions from "../data/Questions";

const Quiz = () => {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const question = questions[current];
  const isLastQuestion = current === questions.length - 1;

  
  const handleSelect = (option) => {
    setAnswers((prev) => ({
      ...prev,
      [current]: option,
    }));
  };

 
  const next = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    }
  };

  
  const prev = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

 
  const submit = () => {
    setShowResult(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <Header />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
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