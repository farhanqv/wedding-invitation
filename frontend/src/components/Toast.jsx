import { useState, useEffect } from "react";

const Toast = ({ message, type = "success", duration = 3000, onClose }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setVisible(false); // start fade out
    }, duration - 1000); // start fading before removal

    const removeTimer = setTimeout(() => {
      onClose?.(); // unmount/clear after fade-out finishes
    }, duration);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [duration, onClose]);

  const colorClass =
    type === "success"
      ? "bg-green-500/70"
      : type === "error"
      ? "bg-red-500/70"
      : "bg-gray-500/70";

  return (
    <div
      className={`fixed top-4 right-4 z-50 text-white px-4 py-2 rounded shadow backdrop-blur-sm
        transition-opacity duration-300
        ${visible ? "opacity-100" : "opacity-0"}
        ${colorClass}`}
    >
      {message}
    </div>
  );
};

export default Toast;
