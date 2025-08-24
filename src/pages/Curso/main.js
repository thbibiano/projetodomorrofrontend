import { useEffect, useState } from "react";
import { Heading1 } from "../../components/Typograph";
import { ServiceCurso } from "../../service/api";
import { Table } from "../../components/Table";
import { Content } from "../Home/style";
import { InputField } from "../../components/Input";
import { slugify } from "../../util/slugify";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../../components/Button";

export const CoursePage = function () {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const navigate = useNavigate();

  const filter = (e) => {
    const value = slugify(e.target.value);

    if (!value.length) {
      setFilteredData(data);
    }

    const filtered = data.filter((item) => {
      if (slugify(item.name).includes(value)) {
        return item;
      }
      return false;
    });

    setFilteredData(filtered);
  };

  const getCursos = async () => {
    const api = new ServiceCurso();
    const data = await api.get();
    setData(data);
    setFilteredData(data);
  };

  useEffect(() => {
    getCursos();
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
        <Heading1>Cursos</Heading1>
      </Content>
      <Content
        style={{
          height: "100%",
          overflow: "auto",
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
            label="Buscar curso"
            id="Buscar curso"
            onChange={filter}
          />
        </div>

        <Table data={filteredData} columns={columns}></Table>
      </Content>
      <Content>
        <Button type="submit" style={{ width: "250px", fontSize: "14px" }}>
          <Link to="/cursos/new">ADICIONAR NOVO</Link>
        </Button>
      </Content>
    </div>
  );
};
