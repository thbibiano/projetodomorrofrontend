import styled from "styled-components";

export const FullContainer = styled.main`
  background: var(--color-2);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
`;

export const Logo = styled.h1`
  img {
    display: block;
    width: 200px;
    margin: 0 auto 40px;
    filter: brightness(0);
  }
`;

export const FormContainer = styled.form`
  width: calc(100% - 50px);
  max-width: 500px;
  padding: 50px;
  border-radius: 10px;
  background: var(--color-1);
  fieldset + fieldset {
    margin-top: 20px;
  }
  @media all and (max-width: 567px) {
    padding: 40px 30px;
  }
`;

export const PageDescription = styled.h2`
  color: var(--color-4);
  font-weight: 400;
  max-width: 500px;
  text-align: center;
  margin-bottom: 50px;
  line-height: 20px;
`;

export const Cadastro = styled.div`
  width: calc(100% - 50px);
  max-width: 500px;
  margin-top: 20px;
  text-align: center;

  h3 {
    color: var(--color-5);
    font-size: 15px;
  }

  a {
    color: var(--color-5);
    font-weight: 300;
    text-decoration: none;
  }

  @media all and (max-width: 567px) {
    h3,
    a {
      display: block;
    }
  }
`;
