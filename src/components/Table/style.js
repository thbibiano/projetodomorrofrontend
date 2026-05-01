import styled from "styled-components";

export const Main = styled.table`
  width: 100%;

  tr {
    border-bottom: 1px solid #ddd;
    th {
      font-weight: 700;
      padding: 10px;
      color: var(--color-4);
      font-size: 13px;
      text-align: left;
    }
  }
  td {
    padding: 10px;
    color: var(--color-4);
    font-size: 13px;
  }
`;
