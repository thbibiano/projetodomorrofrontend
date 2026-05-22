import { useEffect, useState, useCallback } from "react";
import { Heading1 } from "../../components/Typograph";
import { ServiceFinanceiro } from "../../service/api";
import { Content } from "../Home/style";
import { Link } from "react-router-dom";
import { Button } from "../../components/Button";
import { FinanceiroResume } from "./components/FinanceiroResumo";
import { FinanceiroLista } from "./components/FinanceiroLista";
import { FinanceiroMonthSelect } from "./components/FinanceiroMonthSelect";
const api = new ServiceFinanceiro();

let dateIdLocalStorage = null;

const localStorageRefDate = localStorage.getItem("refdate");
if (
  !!localStorageRefDate &&
  localStorageRefDate != "undefined" &&
  localStorageRefDate != "null"
) {
  const refDate = JSON.parse(localStorage.getItem("refdate"));
  dateIdLocalStorage = refDate.id;
}

export const FinanceiroPage = function () {
  const [data, setData] = useState({ dates: [], financeId: 0 });
  const [dashboard, setDashboard] = useState([]);

  const mountDashbord = useCallback(async () => {
    const response = await api.getReport(data.financeId ?? 0);
    if (response) {
      setDashboard(response);
    }
  }, [data.financeId]);

  const getFinanceData = async (id) => {
    const response = await api.getDates();
    if (response && response.length) {
      const index = response.findIndex((item) => item.id == id);
      if (!dateIdLocalStorage) {
        localStorage.setItem(
          "refdate",
          JSON.stringify(response[response.length - 1]),
        );
      }
      setData({
        dates: response,
        financeId: index > 0 ? response[index ?? 0].id : dateIdLocalStorage,
      });
    }
  };

  const deleteFinance = async (id) => {
    await api.deleteFinance(id);
    mountDashbord();
  };

  const selectRefDate = async (id) => {
    await getFinanceData(id);
  };

  useEffect(() => {
    mountDashbord();
  }, [mountDashbord]);

  useEffect(() => {
    getFinanceData();
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "30px",
        height: "100%",
      }}
    >
      <Content>
        <Heading1>Financeiro</Heading1>
      </Content>
      <Content
        style={{
          height: "100%",
          overflow: "auto",
          flex: "unset",
          padding: "0",
        }}
      >
        <FinanceiroMonthSelect
          setData={setData}
          dates={data.dates}
          selectRefDate={selectRefDate}
          financeId={data.financeId}
        />
        <FinanceiroResume dashboard={dashboard} />
        <FinanceiroLista dashboard={dashboard} deleteFinance={deleteFinance} />
      </Content>
      <Content>
        <Button type="submit" style={{ width: "250px", fontSize: "14px" }}>
          <Link to="/financeiro/new">ADICIONAR NOVO</Link>
        </Button>
      </Content>
    </div>
  );
};
