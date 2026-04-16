import Chat from "./src/screens/chat";
import Landing from "./src/screens/landing";

const App = () => {
  return (
    <div className="flex flex-col h-screen">
      <div className="bg-prmy-bg w-full h-18 border border-b-gray-800 flex items-center pl-7">
        <h1 className="text-neon-cyan text-xl font-black align-text-bottom">
          HavenChat
        </h1>
      </div>
      <Chat />
      {/* <Landing /> */}
    </div>
  );
};

export default App;
