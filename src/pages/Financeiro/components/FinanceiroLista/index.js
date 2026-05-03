import { Table } from "../../../../components/Table";
import { Box, Container } from "./style";
const toMoney = function (e) {
  return (parseInt(e).toFixed() * 0.01).toLocaleString("pt-br", {
    style: "currency",
    currency: "BRL",
  });
};

export const FinanceiroLista = function ({ dashboard, deleteFinance }) {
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
    {
      action: deleteFinance,
      headerName: "",
      name: "excluir",
      minWidth: 80,
    },
  ];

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
