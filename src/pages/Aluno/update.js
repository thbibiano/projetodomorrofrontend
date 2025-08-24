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

export const StudentUpdate = function () {
  const serviceStudent = new ServiceAluno();
  const serviceCouse = new ServiceCurso();
  const { id } = useParams();
  const [feedback, setFeedback] = useState("");
  const [data, setData] = useState({});
  const [courses, setCourses] = useState([]);

  const getData = async () => {
    const r = await serviceStudent.find(id);
    const c = await serviceCouse.get();
    setData(r);
    setCourses(c);
  };

  const updateStudent = async (e) => {
    e.preventDefault();
    const data = formToJson(e.target);

    let coursesArray = Object.keys(data);
    coursesArray = coursesArray.filter((item) => item.includes("course"));
    coursesArray = coursesArray.map((item) => item.split("-")[1]);

    const student = {
      ...data,
      family_income: data.family_income.replace(/[^0-9]/g, ""),
    };

    const response = await serviceStudent.update(id, student, coursesArray);

    if (response.error || !response.student) {
      if (response?.error?.sqlMessage?.includes("cpf_UNIQUE")) {
        setFeedback("Não é possível cadastra aluno com o mesmo CPF");
      } else {
        setFeedback("CPF, telefone e celular precisam ser diferentes");
      }
    } else {
      alert("Aluno cadastrado com sucesso");
    }
  };

  useEffect(() => {
    getData();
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
        <Heading1>Cadastrar novo</Heading1>
      </Content>
      <Content
        style={{
          height: "100%",
          overflow: "auto",
          flex: "unset",
        }}
      >
        <form
          onSubmit={updateStudent}
          style={{
            width: "calc(100vw - 100px)",
            maxWidth: "800px",
          }}
        >
          <Heading1>Dados Pessoais</Heading1>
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
              label="Nome do aluno"
              type="text"
              name="name"
              required={true}
              style={{ gridColumn: "1 / 3" }}
              defaultValue={data.student.name}
              className="focused"
            />

            <InputField
              id="phone"
              label="Telefone"
              name="phone"
              type="text"
              required={true}
              onChange={MASK_PHONE}
              className="focused"
              defaultValue={data.student.phone}
            />

            <InputField
              id="celphone"
              label="Celular"
              name="celphone"
              type="text"
              required={true}
              onChange={MASK_PHONE}
              className="focused"
              defaultValue={data.student.celphone}
            />

            <InputField
              id="cpf"
              label="CPF"
              name="cpf"
              type="text"
              required={true}
              onChange={MASK_CPF}
              className="focused"
              defaultValue={data.student.cpf}
            />

            <InputField
              id="family_income"
              label="Renda Familiar R$"
              name="family_income"
              type="text"
              required={true}
              onChange={MASK_MONEY}
              className="focused"
              defaultValue={data.student.family_income}
            />
          </div>

          <Heading1>Endereço</Heading1>
          <br />
          <br />
          <div
            style={{
              display: "grid",
              gap: 20,
              gridTemplateColumns: "1fr 1fr 1fr",
              marginBottom: "20px",
            }}
          >
            <InputField
              id="cep"
              label="CEP"
              name="cep"
              type="text"
              required={true}
              onChange={MASK_CEP}
              className="focused"
              defaultValue={data.student.cep}
            />
            <InputField
              id="city"
              label="Cidade"
              name="city"
              type="text"
              required={true}
              className="focused"
              defaultValue={data.student.city}
            />

            <InputField
              id="state"
              label="Estado"
              name="state"
              type="text"
              required={true}
              className="focused"
              defaultValue={data.student.state}
            />

            <InputField
              id="neighborhood"
              label="Bairro"
              name="neighborhood"
              type="text"
              required={true}
              className="focused"
              defaultValue={data.student.neighborhood}
            />

            <InputField
              id="house_number"
              label="Número"
              name="house_number"
              type="text"
              required={true}
              className="focused"
              defaultValue={data.student.house_number}
            />
          </div>
          <Heading1>Cursos</Heading1>
          <br />
          <br />
          <div
            style={{
              display: "flex",
              marginBottom: "25px",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            {courses.map((item) => {
              const isActive = data.courses.find(
                (course) => course.id == item.id
              );
              return (
                <label style={{ cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    name={"course-" + item.id}
                    defaultChecked={isActive ? true : false}
                  />
                  {item.name}
                </label>
              );
            })}
          </div>

          <Button type="submit" style={{ width: "250px", fontSize: "14px" }}>
            ATUALIZAR DADOS
          </Button>
        </form>
        <Paragraph
          style={{
            margin: "20px 0 40px",
          }}
        >
          {feedback}
        </Paragraph>
      </Content>
    </div>
  );
};
