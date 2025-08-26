import { useState, useEffect } from "react";
import { Heading1, Paragraph } from "../../components/Typograph";
import { InputField } from "../../components/Input";
import { ServiceAluno, ServiceCurso } from "../../service/api";
import { Button } from "../../components/Button";
import { Content } from "../Home/style";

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
export const MASK_CEL_PHONE = (e) => {
  const input = e.target;
  let value = e.target.value;
  input.setAttribute("minlength", 15);
  input.setAttribute("maxlength", 15);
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

export const StudentFormPage = function () {
  const service = new ServiceCurso();
  const [feedback, setFeedback] = useState("");
  const [courses, setCourses] = useState([]);

  const getCourses = async () => {
    const r = await service.get();
    setCourses(r);
  };

  const saveAluno = async (e) => {
    e.preventDefault();
    const data = formToJson(e.target);
    const api = new ServiceAluno();

    let coursesArray = Object.keys(data);
    coursesArray = coursesArray.filter((item) => item.includes("course"));
    coursesArray = coursesArray.map((item) => item.split("-")[1]);

    if (!coursesArray.length) {
      setFeedback("O aluno precisa estar cadastrado em um curso");
    } else {
      setFeedback("");
    }

    const payload = {
      ...data,
      family_income: data.family_income.replace(/[^0-9]/g, ""),
    };

    const response = await api.post(payload);

    if (response.error || !response.dataValues) {
      if (response?.error?.sqlMessage?.includes("cpf_UNIQUE")) {
        setFeedback("Não é possível cadastra aluno com o mesmo CPF");
      } else {
        setFeedback("CPF, telefone e celular precisam ser diferentes");
      }
    } else {
      alert("Aluno cadastrado com sucesso");
      const studentId = response.dataValues.id;
      api.register(studentId, coursesArray);
    }
  };

  useEffect(() => {
    getCourses();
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
          onSubmit={saveAluno}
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
              id="name"
              label="Nome do aluno"
              type="text"
              name="name"
              required={true}
              style={{ gridColumn: "1 / 3" }}
            />

            <InputField
              id="phone"
              label="Telefone"
              name="phone"
              type="text"
              required={true}
              onChange={MASK_PHONE}
            />

            <InputField
              id="celphone"
              label="Celular"
              name="celphone"
              type="text"
              required={true}
              onChange={MASK_CEL_PHONE}
            />

            <InputField
              id="cpf"
              label="CPF"
              name="cpf"
              type="text"
              required={true}
              onChange={MASK_CPF}
            />

            <InputField
              id="family_income"
              label="Renda Familiar R$"
              name="family_income"
              type="text"
              required={true}
              onChange={MASK_MONEY}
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
            />
            <InputField
              id="city"
              label="Cidade"
              name="city"
              type="text"
              required={true}
            />

            <InputField
              id="state"
              label="Estado"
              name="state"
              type="text"
              required={true}
            />

            <InputField
              id="neighborhood"
              label="Bairro"
              name="neighborhood"
              type="text"
              required={true}
            />

            <InputField
              id="house_number"
              label="Número"
              name="house_number"
              type="text"
              required={true}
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
              if (item.is_active) {
                return (
                  <label style={{ cursor: "pointer" }}>
                    <input type="checkbox" name={"course-" + item.id} />
                    {item.name}
                  </label>
                );
              } else {
                return <></>;
              }
            })}
          </div>

          <Button type="submit" style={{ width: "250px", fontSize: "14px" }}>
            Cadastrar aluno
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
