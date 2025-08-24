import styled from "styled-components";

export const Button = styled.button`
  color: black;
  box-shadow: inset 0 -1px 0 hsl(220, 30%, 80%);
  border: 1px solid hsl(220, 35%, 97%);
  background-color: var(--color-4);
  font-weight: 500;
  line-height: 1.75;
  border-radius: 8px;
  font-size: 13px;
  font-family: "Inter", sans-serif;
  width: ${(props) => props.width};
  padding: 0;
  height: 45px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  justify-content: center;
  color: var(--color-2);

  a {
    text-decoration: none;
    color: var(--color-2);
    width: 100%;
    display: block;
    line-height: 45px;
    display: block;
  }
`;
