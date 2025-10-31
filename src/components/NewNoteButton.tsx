import React from 'react';

interface NewNoteButtonProps {
  onClick: () => void;
}

const NewNoteButton: React.FC<NewNoteButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-4 right-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full shadow-lg z-10"
    >
      + New Note
    </button>
  );
};

export default NewNoteButton;