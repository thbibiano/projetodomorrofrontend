import { useCallback, useEffect, useState } from "react";
import { Heading1, Paragraph } from "../../components/Typograph";
import { ServiceCurso } from "../../service/api";
import { Content } from "../Home/style";
import { Link, useParams } from "react-router-dom";
import { Button } from "../../components/Button";

const toMoney = function (e) {
  return (parseInt(e).toFixed() * 0.01).toLocaleString("pt-br", {
    style: "currency",
    currency: "BRL",
  });
};

export const CourseReport = function () {
  const { id } = useParams();
  const [data, setData] = useState({});

  const getCourse = async () => {
    const api = new ServiceCurso();
    const data = await api.find(id);
    setData(data);
  };

  const deleteCourse = async () => {
    const api = new ServiceCurso();
    const data = await api.delete(id);
    window.location.href = "/cursos";
  };

  useEffect(() => {
    getCourse();
  }, []);

  if (!data.course) {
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
          Curso: {data.course.name} - {data.course.teacher}
        </Heading1>
      </Content>
      <Content
        style={{
          overflow: "auto",
          height: "100%",
          flex: "unset",
        }}
      >
        <Heading1>Informações</Heading1>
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
            {data.course.name}
          </Paragraph>
          <Paragraph style={{ gridColumn: "1 / 4" }}>
            <strong>Descrição: </strong>
            <br />
            {data.course.description}
          </Paragraph>
          <Paragraph>
            <strong>Professor: </strong>
            <br />
            {data.course.teacher}
          </Paragraph>
          <Paragraph>
            <strong>Horário: </strong>
            <br />
            De: {data.course.init_hour}h às {data.course.end_hour}h
          </Paragraph>
          <Paragraph>
            <strong>Carga horária: </strong>
            <br />
            {data.course.total_hours} horas
          </Paragraph>
        </div>
        <br />
        <br />
        <Heading1>Alunos matriculados</Heading1>
        <br />
        <div
          style={{
            display: "flex",
            marginBottom: "25px",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          {data.students.map((item) => (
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
            to={`/cursos/atualizar/${id}`}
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
          onClick={deleteCourse}
        >
          DELETAR
        </Button>
      </Content>
    </div>
  );
};
