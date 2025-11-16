import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { post1, add1 } from "./Redux";

const Textchat = () => {
  let date = new Date();
  let dispatch = useDispatch();

  let loading = useSelector((state) => state.AI.loading);
  let light = useSelector((state) => state.AI.light);

  function sub(e) {
    e.preventDefault();
    let formData = new FormData(e.target);
    let obj = Object.fromEntries(formData.entries());
    obj.date = `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;

    if (obj.message !== "") {
      dispatch(add1(obj));
      dispatch(post1(obj));
      if (!loading) {
        e.target.reset();
      }
    }
  }

  return (
    <div
      className={`w-full border-t ${
        light ? "bg-white border-gray-300" : "bg-black border-[#261339]"
      }`}
    >
      <footer className="p-2 sm:p-3 md:p-4">
        <form onSubmit={sub}>
          <div
            className={`flex items-center gap-2 rounded-xl px-2 sm:px-3 py-2 sm:py-3 
              ${light ? "bg-gray-100" : "bg-gray-800"}`}
          >
            {/* Upload Button */}
            <button
              type="button"
              className="p-2 hover:bg-gray-700 rounded-lg text-[#BF83FC] flex-shrink-0"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="2"
                  d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                />
              </svg>
            </button>

            {/* Input Field */}
            <input
              type="text"
              name="message"
              autoComplete="off"
              readOnly={loading}
              placeholder="Type your message..."
              className="flex-1 bg-transparent focus:outline-none 
                text-gray-100 placeholder-gray-400 
                text-sm sm:text-base px-1"
            />

            {/* Loading Spinner */}
            {loading && (
              <button
                type="button"
                className="p-2 hover:bg-gray-700 rounded-lg text-[#BF83FC] flex-shrink-0"
              >
                <img
                  src="03-42-15-221_512.webp"
                  className="h-5 w-5 sm:h-6 sm:w-6"
                  alt="loading"
                />
              </button>
            )}

            {/* Action Buttons (Hidden on smaller screens) */}
            <button
              type="button"
              className="hidden sm:flex p-2 hover:bg-gray-700 rounded-lg text-[#BF83FC]"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="2"
                  d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                />
                <path
                  strokeWidth="2"
                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </button>

            <button
              type="button"
              className="hidden md:flex p-2 hover:bg-gray-700 rounded-lg text-[#BF83FC]"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="2"
                  d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                />
              </svg>
            </button>

            {/* Send Button */}
            <button
              type="submit"
              className="p-2 hover:bg-gray-700 rounded-lg text-[#BF83FC] flex-shrink-0"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </form>
      </footer>
    </div>
  );
};

export default Textchat;
