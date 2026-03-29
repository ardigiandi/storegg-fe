import React from "react";
import Label from "../atom/Label";
import Input from "../atom/Input";

const InputField = (props) => {
  const { id, label,type } = props;
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type={type} />
    </div>
  );
};

export default InputField;
