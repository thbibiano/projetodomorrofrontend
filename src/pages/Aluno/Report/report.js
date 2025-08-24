import { useEffect, useState } from "react";
import { Heading1, Paragraph } from "../../../components/Typograph";
import { ServiceAluno } from "../../../service/api";
import { Table } from "../../../components/Table";
import { Content } from "../../Home/style";
import { InputField } from "../../../components/Input";
import {
  Link,
  redirect,
  navi,
  Navigate,
  useNavigate,
  useParams,
} from "react-router-dom";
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

export default function Report() {
  const { id } = useParams();
  const [data, setData] = useState({});

  const getAluno = async () => {
    const api = new ServiceAluno();
    const data = await api.find(id);
    setData(data);
  };

  useEffect(() => {
    getAluno();
  }, []);

  if (!data.student) {
    return <></>;
  }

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
        <Heading1>
          Aluno: {data.student.name} - {data.student.cpf}
        </Heading1>
      </Content>
      <Content
        style={{
          height: "100%",
          overflow: "auto",
          height: "100%",
          flex: "unset",
        }}
      >
        <Heading1>Dados Pessoais</Heading1>
        <br />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "15px",
          }}
        >
          <Paragraph>
            <strong>Nome: </strong>
            <br />
            {data.student.name}
          </Paragraph>
          <Paragraph>
            <strong>CPF: </strong>
            <br />
            {data.student.cpf}
          </Paragraph>
          <Paragraph>
            <strong>Celular: </strong>
            <br />
            {data.student.celphone}
          </Paragraph>
          <Paragraph>
            <strong>Phone: </strong>
            <br />
            {data.student.phone}
          </Paragraph>
          <Paragraph>
            <strong>Renda: </strong>
            <br />
            {toMoney(data.student.family_income)}
          </Paragraph>
        </div>
        <br />
        <br />
        <Heading1>Endereço</Heading1>
        <br />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "15px",
          }}
        >
          <Paragraph>
            <strong>CEP: </strong>
            <br />
            {data.student.cep}
          </Paragraph>
          <Paragraph>
            <strong>Cidade: </strong>
            <br />
            {data.student.city}
          </Paragraph>
          <Paragraph>
            <strong>Estado: </strong>
            <br />
            {data.student.state}
          </Paragraph>
          <Paragraph>
            <strong>Bairro: </strong>
            <br />
            {data.student.neighborhood}
          </Paragraph>
          <Paragraph>
            <strong>Numero: </strong>
            <br />
            {data.student.house_number}
          </Paragraph>
        </div>
        <br />
        <br />
        <Heading1>Matriculas</Heading1>
        <br />
        <div
          style={{
            display: "flex",
            marginBottom: "25px",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          {data.courses.map((item) => (
            <Paragraph>{item.name}</Paragraph>
          ))}
        </div>
      </Content>
      <Content>
        <Button type="submit" style={{ width: "250px", fontSize: "14px" }}>
          <Link to="/alunos">VOLTAR</Link>
        </Button>
      </Content>
    </div>
  );
}
