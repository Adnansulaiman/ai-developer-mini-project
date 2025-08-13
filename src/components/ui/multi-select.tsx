import { useState, useEffect, useRef } from "react";

interface MultiSelectProps {
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  placeholder?: string;
}

export const MultiSelect = ({
  options,
  selected,
  onChange,
  placeholder = "Select...",
}: MultiSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleOption = (option: string) => {
    // Check if the option is already selected
    if (selected.includes(option)) {
      // Remove the option from the selected list
      const updatedSelected = selected.filter((item) => item !== option);
      onChange(updatedSelected);
    } else {
      // Add the option to the selected list
      const updatedSelected = [...selected, option];
      onChange(updatedSelected);
    }
  };

  const removeSelectedItem = (option: string) => {
    const updatedSelected = selected.filter((item) => item !== option);
    onChange(updatedSelected);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Selected Items */}
      <div
        className="border p-2 rounded-md cursor-pointer flex flex-wrap gap-2 items-center"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {selected.length > 0 ? (
          selected.map((item) => (
            <div
              key={item}
              className="flex items-center bg-gray-200 px-2 py-1 rounded-md text-sm"
            >
              {item}
              <button
                className="ml-2 text-red-500 hover:text-red-700"
                onClick={(e) => {
                  e.stopPropagation(); // Prevent dropdown toggle
                  removeSelectedItem(item);
                }}
              >
                &times;
              </button>
            </div>
          ))
        ) : (
          <span className="text-gray-500">{placeholder}</span>
        )}
      </div>

      {/* Dropdown Options */}
      {isOpen && (
        <div className="absolute z-10 bg-white border rounded-md mt-2 w-full max-h-40 overflow-y-auto shadow-lg">
          {options.map((option) => (
            <div
              key={option}
              className={`p-2 cursor-pointer hover:bg-blue-100 ${
                selected.includes(option) ? "bg-blue-200" : ""
              }`}
              onClick={(e) => {
                e.stopPropagation(); // Prevent dropdown toggle
                toggleOption(option);
              }}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};