import { useState, useEffect } from "react";
import { Heading1, Paragraph } from "../../components/Typograph";
import { InputField } from "../../components/Input";
import { ServiceAluno, ServiceCurso } from "../../service/api";
import { Button } from "../../components/Button";
import { Content } from "../Home/style";
import { useParams } from "react-router-dom";

export const MASK_PHONE = (e) => {
  const input = e.target;
  let value = e.target.value;
  input.setAttribute("minlength", 14);
  input.setAttribute("maxlength", 14);
  value = value.replace(/\D/g, ""); //Removaluee tudo o que não é dígito
  value = value.replace(/^(\d\d)(\d)/g, "($1) $2"); //Coloca parênteses em valueolta dos dois primeiros dígitos
  value = value.replace(/(\d{4})(\d)/, "$1-$2"); //Coloca hífen entre o quarto e o quinto dígitos
  return (input.value = value);
};

export const MASK_CPF = (e) => {
  const input = e.target;
  let value = e.target.value;
  input.setAttribute("minlength", 14);
  input.setAttribute("maxlength", 14);
  value = value.replace(/\D/g, ""); //Remove tudo o que não é dígito
  value = value.replace(/(\d{3})(\d)/, "$1.$2"); //Coloca um ponto entre o terceiro e o quarto dígitos
  value = value.replace(/(\d{3})(\d)/, "$1.$2"); //Coloca um ponto entre o terceiro e o quarto dígitos
  value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2"); //Coloca um hífen entre o terceiro e o quarto dígitos
  return (input.value = value);
};

export const MASK_CEP = (e) => {
  const input = e.target;
  let value = e.target.value;
  input.setAttribute("minlength", 9);
  input.setAttribute("maxlength", 9);
  value = value.replace(/D/g, ""); //Remove tudo o que não é dígito
  value = value.replace(/^(\d{5})(\d)/, "$1-$2"); //Esse é tão fácil que não merece explicações
  return (input.value = value);
};

const toMoney = function (e) {
  return (parseInt(e).toFixed() * 0.01).toLocaleString("pt-br", {
    style: "currency",
    currency: "BRL",
  });
};

export const MASK_MONEY = (e) => {
  const input = e.target;

  let value = e.target.value.replace(/[^0-9]/g, "");
  value = parseInt(value);

  input.setAttribute("minlength", 10);
  input.setAttribute("maxlength", 10);

  return (input.value = toMoney(value));
};

const formToJson = function (form) {
  return Object.assign(
    ...Array.from(new FormData(form).entries(), ([x, y]) => ({
      [x]: y,
    }))
  );
};

export const CourseUpdate = function () {
  const serviceCouse = new ServiceCurso();
  const { id } = useParams();
  const [feedback, setFeedback] = useState("");
  const [data, setData] = useState({});
  const [courses, setCourses] = useState([]);

  const getData = async () => {
    const r = await serviceCouse.find(id);
    setData(r);
  };

  const updateCourse = async (e) => {
    e.preventDefault();
    const data = formToJson(e.target);

    const payload = {
      ...data,
      is_active: data.is_active == "on" ? true : false,
    };

    const response = await serviceCouse.update(id, payload);

    if (response.error || !response.course) {
      if (response?.error?.sqlMessage?.includes("cpf_UNIQUE")) {
        setFeedback("Não é possível cadastra aluno com o mesmo CPF");
      } else {
        setFeedback("CPF, telefone e celular precisam ser diferentes");
      }
    } else {
      alert("Curso cadastrado com sucesso");
    }
  };

  useEffect(() => {
    getData();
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
        <Heading1>Atualizar Curso</Heading1>
      </Content>
      <Content
        style={{
          height: "100%",
          overflow: "auto",
          flex: "unset",
        }}
      >
        <form
          onSubmit={updateCourse}
          style={{
            width: "calc(100vw - 100px)",
            maxWidth: "800px",
          }}
        >
          <Heading1>Dados do curso</Heading1>
          <br />
          <br />
          <div
            style={{
              display: "grid",
              gap: 20,
              gridTemplateColumns: "1fr 1fr",
              marginBottom: "20px",
            }}
          >
            <InputField
              id="name"
              label="Nome do curso"
              type="text"
              name="name"
              required={true}
              defaultValue={data.course.name}
              className="focused"
            />
            <InputField
              id="teacher"
              label="Professor"
              name="teacher"
              type="text"
              required={true}
              defaultValue={data.course.teacher}
              className="focused"
            />

            <InputField
              id="descricao"
              label="Descrição"
              name="description"
              type="text"
              required={true}
              style={{ gridColumn: "1 / 3" }}
              defaultValue={data.course.description}
              className="focused"
            />

            <InputField
              id="init_date"
              label="Data de início"
              name="init_date"
              type="date"
              required={true}
              defaultValue={data.course.init_date}
              className="focused"
            />

            <InputField
              id="end_date"
              label="Data de termino"
              name="end_date"
              type="date"
              required={true}
              defaultValue={data.course.end_date}
              className="focused"
            />

            <InputField
              id="init_hour"
              label="Hora de inicio"
              name="init_hour"
              type="number"
              maxlength="2"
              required={true}
              defaultValue={data.course.init_hour}
              className="focused"
            />
            <InputField
              id="end_hour"
              label="Hora de termino"
              name="end_hour"
              type="number"
              maxlength="2"
              required={true}
              defaultValue={data.course.end_hour}
              className="focused"
            />

            <InputField
              id="total_hours"
              label="Carga horária"
              name="total_hours"
              type="number"
              maxlength="2"
              required={true}
              defaultValue={data.course.total_hours}
              className="focused"
            />

            <label>
              Ativo ?
              <input
                type="checkbox"
                defaultChecked={data.course.is_active}
                name="is_active"
                width={10}
              />
            </label>
          </div>

          <Button type="submit" style={{ width: "250px", fontSize: "14px" }}>
            Atualizar curso
          </Button>
        </form>
      </Content>
    </div>
  );
};
