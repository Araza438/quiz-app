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
  const [selected, setSelected] = useState("");

  const question = questions[current];
  const isLastQuestion = current === questions.length - 1;

  const next = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
      setSelected("");
    }
  };

  const prev = () => {
    if (current > 0) {
      setCurrent(current - 1);
      setSelected("");
    }
  };

  const submit = () => {
    alert("Quiz Submitted!");
    setCurrent(0);
    setSelected("");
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
              selected={selected === option}
              onClick={() => setSelected(option)}
            />
          ))}

          <Controls
            prev={prev}
            next={next}
            submit={submit}
            isNextDisabled={!selected}
            isLastQuestion={isLastQuestion}
          />

          <Explanation text={question.explanation} />

        </div>

        <Navigation
          questions={questions}
          current={current}
          setCurrent={setCurrent}
        />

      </div>

    </div>
  );
};

export default Quiz;