import { Box, Container, Value } from "./style";

const toMoney = function (e) {
  return (parseInt(e).toFixed() * 0.01).toLocaleString("pt-br", {
    style: "currency",
    currency: "BRL",
  });
};

export const FinanceiroResume = function ({ dashboard }) {
  const totalNaoDoacao = dashboard.reduce((acc, item) => {
    return item.is_donation ? acc : acc + item.value;
  }, 0);

  // soma dos que SÃO doação
  const totalDoacao = dashboard.reduce((acc, item) => {
    return item.is_donation ? acc + item.value : acc;
  }, 0);

  return (
    <Container>
      <Box>
        <span>Receita</span>
        <Value color="green">{toMoney(totalDoacao)}</Value>
      </Box>
      <Box>
        <span>Custo</span>
        <Value color="red">{toMoney(totalNaoDoacao)}</Value>
      </Box>
      <Box>
        <span>Saldo disponível</span>
        <Value>{toMoney(totalDoacao - totalNaoDoacao)}</Value>
      </Box>
    </Container>
  );
};
