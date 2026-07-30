const Explanation = ({ text }) => {
  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">

      <h2 className="font-bold text-xl mb-4">
        Explanation
      </h2>

      <p>{text}</p>

    </div>
  );
};

export default Explanation;