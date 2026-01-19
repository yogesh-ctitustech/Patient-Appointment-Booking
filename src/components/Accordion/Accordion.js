import React, { useState } from "react";

export const Accordion = (props) => {
  const { key, title, content } = props;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="accordion" key={key}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          className="toggle-button cursor-pointer w-full text-base outline-none text-left font-semibold py-4 hover:text-blue-600 flex items-center"
        >
          <span className="mr-4">{title}</span>
          {isOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 42 42"
              className="w-3 fill-current ml-auto shrink-0"
            >
              <path
                className="plus"
                d="M37.059 16H26V4.941C26 2.224 23.718 0 21 0s-5 2.224-5 4.941V16H4.941C2.224 16 0 18.282 0 21s2.224 5 4.941 5H16v11.059C16 39.776 18.282 42 21 42s5-2.224 5-4.941V26h11.059C39.776 26 42 23.718 42 21s-2.224-5-4.941-5z"
              />
              <path d="M37.059 16H4.941C2.224 16 0 18.282 0 21s2.224 5 4.941 5h32.118C39.776 26 42 23.718 42 21s-2.224-5-4.941-5z" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 42 42"
              className="w-3 fill-current ml-auto shrink-0"
            >
              <path
                className="plus hidden"
                d="M37.059 16H26V4.941C26 2.224 23.718 0 21 0s-5 2.224-5 4.941V16H4.941C2.224 16 0 18.282 0 21s2.224 5 4.941 5H16v11.059C16 39.776 18.282 42 21 42s5-2.224 5-4.941V26h11.059C39.776 26 42 23.718 42 21s-2.224-5-4.941-5z"
              />
              <path d="M37.059 16H4.941C2.224 16 0 18.282 0 21s2.224 5 4.941 5h32.118C39.776 26 42 23.718 42 21s-2.224-5-4.941-5z" />
            </svg>
          )}
        </button>
        {isOpen && (
          <div className="content pb-4 max-h-[1000px] overflow-hidden transition-all duration-300">
            <p className="leading-relaxed">{content}</p>
          </div>
        )}
      </div>
    </>
  );
};
