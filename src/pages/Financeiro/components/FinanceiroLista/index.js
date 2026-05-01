import { Table } from "../../../../components/Table";
import { Box, Container, Value } from "./style";
const toMoney = function (e) {
  return (parseInt(e).toFixed() * 0.01).toLocaleString("pt-br", {
    style: "currency",
    currency: "BRL",
  });
};
const columns = [
  {
    field: "name",
    headerName: "Nome",
    minWidth: 150,
  },
  {
    field: "value",
    headerName: "Valor",
    format: toMoney,
    minWidth: 150,
  },
];

export const FinanceiroLista = function ({ dashboard }) {
  const separados = dashboard.reduce(
    (acc, item) => {
      if (item.is_donation) {
        acc.doacoes.push(item);
      } else {
        acc.naoDoacoes.push(item);
      }
      return acc;
    },
    { doacoes: [], naoDoacoes: [] },
  );
  return (
    <Container>
      <Box>
        <span>Doações</span>
        <Table data={separados.doacoes} columns={columns}></Table>
      </Box>
      <Box>
        <span>Despesas</span>
        <Table data={separados.naoDoacoes} columns={columns}></Table>
      </Box>
    </Container>
  );
};
