import { Input, Label, Fieldset } from "./style.js";

export const InputField = function ({ ...params }) {
  const { id, label, empty, onChange, ...inputParams } = params;

  const change = (e) => {
    const value = e.target.value;
    if (value.length) {
      e.target.classList.add("focused");
    } else {
      e.target.classList.remove("focused");
    }
    if (onChange) {
      onChange(e);
    }
  };

  return (
    <>
      <Fieldset aria-disabled={empty} style={params.style}>
        <Input id={id} {...inputParams} onChange={change} />
        <Label htmlFor={id}>{label}</Label>
      </Fieldset>
    </>
  );
};
