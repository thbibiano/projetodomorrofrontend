import styled from "styled-components";

export const Container = styled.div`
  padding: 20px;
  box-sizing: border-box;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
`;

export const Box = styled.span`
  border: 1px solid var(--color-1);
  flex: 1;
  border-radius: 5px;
  padding: 20px;
  box-sizing: border-box;
  span {
    display: block;
    color: var(--color-4);
    font-size: 15px;
    margin-bottom: 25px;
    font-weight: 700;
  }
`;

export const Value = styled.p`
  display: block;
  color: var(--color-5);
  font-size: 25px;
  margin-top: 15px;
  ${({ color }) => color === "green" && "color: green;"}
  ${({ color }) => color === "red" && "color: red;"}
`;
