import styled from "styled-components";

export const Input = styled.input`
  border: 1px solid var(--color-1);
  height: 50px;
  padding: 0px 15px;
  border-radius: 5px;
  transition: 0.3s;
  color: var(--color-4);
  width: 100%;
  background: var(--color-2);
  box-sizing: border-box;
  outline: none;

  &.focused {
    border: 1px solid var(--color-4);
  }

  &.focused ~ label {
    top: 0;
    font-size: 13px;
    color: var(--color-4);
    background: var(--color-2);
  }
`;

export const Label = styled.label`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 15px;
  color: var(--color-3);
  transition: 0.3s;
  background: transparent;
  padding: 0px 8px;
`;

export const Fieldset = styled.fieldset`
  position: relative;
  width: 100%;

  &[aria-disabled="false"] label {
    top: 0;
    font-size: 13px;
    color: #fff;
    opacity: 0.7;
    background: #0e1017;
  }
  // #52bc52

  &[aria-disabled="false"] input {
    border: 1px solid #333b4d99;
  }
`;
