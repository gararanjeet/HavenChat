const Landing = () => {
  return (
    <div className="flex justify-center items-center w-full flex-1 bg-prmy-bg">
      <div className="flex flex-col items-center gap-2  ">
        <h1 className="text-6xl font-bold text-white">Talk to anyone.</h1>
        <h1 className="text-6xl font-bold text-neon-cyan text-center">
          Stay no one.
        </h1>
        <button className="bg-neon-cyan text-prmy-bg px-10 py-4 mt-10 rounded-md shadow-[0_0_20px_#00FFE0] hover:shadow-[0_0_40px_#00FFE0] transition-shadow duration-300 hover:cursor-pointer">
          Start Chatting
        </button>
      </div>
    </div>
  );
};

export default Landing;
