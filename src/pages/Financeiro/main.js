import { useEffect, useState } from "react";
import { Heading1 } from "../../components/Typograph";
import { ServiceFinanceiro } from "../../service/api";
import { Content } from "../Home/style";
import { slugify } from "../../util/slugify";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../../components/Button";
import { FinanceiroResume } from "./components/FinanceiroResumo";
import { FinanceiroLista } from "./components/FinanceiroLista";
import { FinanceiroMonthSelect } from "./components/FinanceiroMonthSelect";

let dateIdLocalStorage = null;

if (!!localStorage.getItem("refdate")) {
  const refDate = JSON.parse(localStorage.getItem("refdate"));
  dateIdLocalStorage = refDate.id;
}

// const [dateId, setDateId] = useState(dateIdLocalStorage);
export const FinanceiroPage = function () {
  const [data, setData] = useState({ dates: [], financeId: 0 });
  const [dashboard, setDashboard] = useState([]);
  const navigate = useNavigate();
  const api = new ServiceFinanceiro();

  const mountDashbord = async (e) => {
    const response = await api.getReport(data.financeId);
    setDashboard(response);
  };

  const getFinanceData = async () => {
    const response = await api.getDates();
    setData({
      dates: response,
      financeId: dateIdLocalStorage || response[0].id,
    });
  };

  const selectRefDate = async (id) => {
    setData({ ...data, financeId: id });
  };

  useEffect(() => {
    mountDashbord();
  }, [data.financeId]);

  useEffect(() => {
    getFinanceData();
  }, []);

  const seeMore = (id) => {
    navigate(`/cursos/${id}`);
  };

  const columns = [
    {
      field: "name",
      headerName: "Nome",
      minWidth: 150,
    },
    {
      field: "teacher",
      headerName: "Professor",
      minWidth: 80,
    },
    {
      field: "is_active",
      headerName: "Ativo ?",
      minWidth: 80,
    },
    {
      action: seeMore,
      headerName: "",
      name: "Ver mais",
      flex: 0.5,
      minWidth: 80,
    },
  ];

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
          dates={data.dates}
          selectRefDate={selectRefDate}
          financeId={data.financeId}
        />
        <FinanceiroResume dashboard={dashboard} />
        <FinanceiroLista dashboard={dashboard} />
      </Content>
      <Content>
        <Button type="submit" style={{ width: "250px", fontSize: "14px" }}>
          <Link to="/financeiro/new">ADICIONAR NOVO</Link>
        </Button>
      </Content>
    </div>
  );
};
