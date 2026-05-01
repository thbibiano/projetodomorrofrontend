import styled from "styled-components";

export const Container = styled.div`
  padding: 20px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
`;

export const Box = styled.div`
  border: 1px solid var(--color-1);
  flex: 1;
  border-radius: 5px;
  padding: 20px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 20px;
  span {
    display: block;
    color: var(--color-5);
    font-size: 15px;
  }
`;

export const Select = styled.select`
  display: block;
  width: 150px;
  height: 35px;
  border: 1px solid var(--color-1);
  flex: 1;
  border-radius: 5px;
  outline: none;
  padding: 0px 10px;
  box-sizing: border-box;
  color: var(--color-4);
  cursor: pointer;
`;

export const Form = styled.form`
  display: flex;
  flex: 1;
  gap: 20px;
`;
