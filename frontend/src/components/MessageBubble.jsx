const MessageBubble = ({
  avatar,
  username,
  message,
  timestamp,
  newBubble = true,
}) => {
  return newBubble ? (
    <div className="flex items-start gap-3 pt-3 hover:bg-gray-800/40 transition-colors duration-150 rounded-lg group">
      {/* Avatar */}
      <img
        src={avatar}
        alt={username}
        className="w-10 h-10 rounded-full object-cover shrink-0 mt-0.5"
      />

      {/* Content */}
      <div className="flex flex-col min-w-0 flex-1">
        {/* Username & Timestamp */}
        <div className="flex items-baseline gap-2">
          <span className="text-gray-200 font-medium text-sm">{username}</span>
          <span className="text-gray-600 text-[10px]">{timestamp}</span>
        </div>

        {/* Message */}
        <p className="text-gray-400 text-sm mt-0.5 wrap-break-word">
          {message}
        </p>
      </div>
    </div>
  ) : (
    <div className="flex gap-3 px-4 items-center pt-1 min-w-0">
      <span className="text-gray-700 hover:text-gray-500 hover:cursor-pointer text-xs w-10 shrink-0">
        {timestamp}
      </span>
      <p className="text-gray-400 text-sm mt-0.5 wrap-break-word flex-1 min-w-0">
        {message}
      </p>
    </div>
  );
};

export default MessageBubble;
