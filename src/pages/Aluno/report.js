import { useCallback, useEffect, useState } from "react";
import { Heading1, Paragraph } from "../../components/Typograph";
import { ServiceAluno } from "../../service/api";
import { Content } from "../Home/style";
import { Link, useParams } from "react-router-dom";
import { Button } from "../../components/Button";

const toMoney = function (e) {
  return (parseInt(e).toFixed() * 0.01).toLocaleString("pt-br", {
    style: "currency",
    currency: "BRL",
  });
};

export const StudentReport = function () {
  const { id } = useParams();
  const [data, setData] = useState({});

  const getAluno = useCallback(async () => {
    const api = new ServiceAluno();
    const data = await api.find(id);
    setData(data);
  }, [id]);

  const deleteStudent = async () => {
    const api = new ServiceAluno();
    const data = await api.delete(id);
    window.location.href = "/alunos";
  };

  useEffect(() => {
    getAluno();
  }, [getAluno]);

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
      <Content style={{ display: "flex", gap: "20px" }}>
        <Button type="submit" style={{ width: "250px", fontSize: "14px" }}>
          <Link to="/alunos">VOLTAR</Link>
        </Button>
        <Button
          style={{
            width: "250px",
            fontSize: "14px",
            background: "var(--color-3)",
          }}
        >
          <Link
            style={{ color: "var(--color-4)" }}
            to={`/alunos/atualizar/${id}`}
          >
            ATUALIZAR
          </Link>
        </Button>
        <Button
          style={{
            width: "250px",
            fontSize: "14px",
            background: "var(--color-6)",
          }}
          onClick={deleteStudent}
        >
          DELETAR
        </Button>
      </Content>
    </div>
  );
};
