import { useState, useRef, useEffect } from "react";
import MessageBubble from "../components/MessageBubble";
import photo from "../assest/photo.jpg";
import { EmojiIcon, SendIcon } from "../icons/svg";

const Chat = () => {
  const [message, setMessage] = useState("");
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      const scrollHeight = textareaRef.current.scrollHeight;
      const maxHeight = 24 * 3; // ~3 lines assuming 24px line-height
      textareaRef.current.style.height = `${Math.min(scrollHeight, maxHeight)}px`;
    }
  }, [message]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      // Logic to send message would go here
      setMessage("");
    }
  };

  return (
    <div className="bg-prmy-bg w-full flex-1 flex flex-col p-4 sm:p-6 md:p-10">
      <div className="bg-gray-900 w-full max-w-5xl h-full m-auto flex flex-col rounded-xl overflow-hidden shadow-2xl">
        <div className="flex-1 w-full overflow-y-auto px-2 sm:px-10 flex flex-col justify-end py-4">
          <MessageBubble
            avatar={photo}
            username={"super human"}
            timestamp={"12:00pm"}
            message={"hello how are you how can i help you cahncaodnaooqcmew"}
          />
          <MessageBubble
            avatar={photo}
            username={"super human"}
            timestamp={"12:00pm"}
            message={"hello how are youn"}
            newBubble={false}
          />

          <MessageBubble
            avatar={photo}
            username={"super human"}
            timestamp={"12:00pm"}
            message={"hello how are you how can i help you cahncaodnaooqcmew"}
          />
        </div>
        <div className="flex items-end gap-2 sm:gap-3 py-3 px-2 sm:px-8 border-t border-gray-800 ">
          <button className="border border-gray-600 text-gray-400 hover:text-white hover:border-neon-cyan px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 hover:cursor-pointer shrink-0">
            New
          </button>
          <div className="flex-1 flex items-end bg-gray-800 rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 gap-2 min-w-0">
            <textarea
              ref={textareaRef}
              rows="1"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent text-white placeholder-gray-500 outline-none text-sm sm:text-sm min-w-0 resize-none overflow-y-auto max-h-[72px] leading-6 py-1"
              placeholder="Send a message..."
            />
            <button
              className="text-gray-400 hover:text-yellow-400 transition-colors duration-200 hover:cursor-pointer shrink-0"
              title="Emoji"
            >
              <EmojiIcon />
            </button>
            {/* GIF icon */}
            <button
              className="bg-gray-600 text-white hover:bg-purple-500 hover:text-white transition-colors duration-200 hover:cursor-pointer font-bold text-[10px] sm:text-xs rounded px-1.5 py-0.5 shrink-0"
              title="GIF"
            >
              GIF
            </button>
          </div>
          <button
            onClick={() => setMessage("")}
            className="bg-neon-cyan hover:shadow-[0_0_15px_#00FFE0] text-prmy-bg p-2 sm:p-2.5 rounded-full transition-all duration-200 hover:cursor-pointer shrink-0"
          >
            <SendIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
