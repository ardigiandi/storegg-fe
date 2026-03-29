import React from "react";

const Input = (props) => {
  const { type, placeholder } = props;
  return (
    <>
      <input
        type={type}
        class="border w-full py-2 px-6 rounded-full border-navy"
        placeholder={placeholder}
      />
    </>
  );
};

export default Input;
