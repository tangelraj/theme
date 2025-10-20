import React, { useState } from "react";

const withTheme = (WrappedComponent) => {
  return function ThemedComponent(props) {
    const [theme, setTheme] = useState("light");

    const toggleTheme = () => {
      setTheme(theme === "light" ? "dark" : "light");
    };

    const themeClasses =
      theme === "light"
        ? "bg-white text-gray-900"
        : "bg-gray-900 text-white";

    return (
      <div className={`min-h-screen flex flex-col items-center justify-center ${themeClasses} transition-all duration-500`}>
        <button
          onClick={toggleTheme}
          className="px-4 py-2 mb-4 rounded bg-blue-500 text-white hover:bg-blue-600 transition"
        >
          Toggle Theme
        </button>
        <WrappedComponent {...props} theme={theme} />
      </div>
    );
  };
};

export default withTheme;
