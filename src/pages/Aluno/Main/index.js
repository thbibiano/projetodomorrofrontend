import { useEffect, useState } from "react";
import { Heading1 } from "../../../components/Typograph";
import { ServiceAluno } from "../../../service/api";
import { Table } from "../../../components/Table";
import { Content } from "../../Home/style";
import { InputField } from "../../../components/Input";
import { Link, redirect, navi, Navigate, useNavigate } from "react-router-dom";
import { Button } from "../../../components/Button";

function slugify(value) {
  return value
    .toString()
    .toLowerCase()
    .replace(/[àÀáÁâÂãäÄÅåª]+/g, "a")
    .replace(/[èÈéÉêÊëË]+/g, "e") // Special Characters #2
    .replace(/[ìÌíÍîÎïÏ]+/g, "i") // Special Characters #3
    .replace(/[òÒóÓôÔõÕöÖº]+/g, "o") // Special Characters #4
    .replace(/[ùÙúÚûÛüÜ]+/g, "u") // Special Characters #5
    .replace(/[ýÝÿŸ]+/g, "y") // Special Characters #6
    .replace(/[ñÑ]+/g, "n") // Special Characters #7
    .replace(/[çÇ]+/g, "c") // Special Characters #8
    .replace(/[ß]+/g, "ss") // Special Characters #9
    .replace(/[Ææ]+/g, "ae") // Special Characters #10
    .replace(/[Øøœ]+/g, "oe") // Special Characters #11
    .replace(/[%]+/g, "pct") // Special Characters #12
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/[^\w\-]+/g, "") // Remove all non-word chars
    .replace(/\-\-+/g, "-") // Replace multiple - with single -
    .replace(/^-+/, "") // Trim - from start of text
    .replace(/-+$/, ""); // Trim - from end of text
}

const toMoney = function (e) {
  return (parseInt(e).toFixed() * 0.01).toLocaleString("pt-br", {
    style: "currency",
    currency: "BRL",
  });
};

export default function Aluno() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const navigate = useNavigate();
  const getAlunos = async () => {
    const api = new ServiceAluno();
    const data = await api.get();
    const formatedData = data.map((item) => {
      return { ...item, family_income: toMoney(item.family_income) };
    });
    setData(formatedData);
    setFilteredData(formatedData);
  };

  const filter = (e) => {
    const value = slugify(e.target.value);

    if (!value.length) {
      setFilteredData(data);
    }

    const filtered = data.filter((item) => {
      if (slugify(item.name).includes(value)) {
        return item;
      }
    });

    setFilteredData(filtered);
  };

  useEffect(() => {
    getAlunos();
  }, []);

  const seeMore = (id) => {
    navigate(`/alunos/${id}`);
  };

  const columns = [
    {
      field: "name",
      headerName: "Nome",
      flex: 0.5,
      minWidth: 80,
    },
    {
      field: "cpf",
      headerName: "CPF",
      flex: 0.5,
      minWidth: 80,
    },
    {
      field: "family_income",
      headerName: "Renda",
      flex: 0.5,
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
        <Heading1>Alunos</Heading1>
      </Content>
      <Content
        style={{
          height: "100%",
          overflow: "auto",
          height: "100%",
          flex: "unset",
          padding: "0",
        }}
      >
        <div
          style={{
            margin: "15px auto 20px",
            display: "block",
            width: "calc(100% - 30px)",
          }}
        >
          <InputField
            type="text"
            name="search"
            label="Buscar aluno"
            id="Buscar aluno"
            onChange={filter}
          />
        </div>

        <Table data={filteredData} columns={columns} />
      </Content>
      <Content>
        <Button type="submit" style={{ width: "250px", fontSize: "14px" }}>
          <Link to="/alunos/new">ADICIONAR NOVO</Link>
        </Button>
      </Content>
    </div>
  );
}
