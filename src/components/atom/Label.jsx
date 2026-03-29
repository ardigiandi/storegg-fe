import React from "react";

const Label = (props) => {
  const { htmlFor, children } = props;

  return (
    <label className="text-lg text-navy font-normal" htmlFor={htmlFor}>
      {children}
    </label>
  );
};

export default Label;
