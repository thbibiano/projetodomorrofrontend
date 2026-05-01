import { useState, useEffect } from "react";
import { Heading1, Paragraph } from "../../components/Typograph";
import { InputField } from "../../components/Input";
import { ServiceFinanceiro } from "../../service/api";
import { Button } from "../../components/Button";
import { Content } from "../Home/style";
import { Select } from "./components/FinanceiroMonthSelect/style";
import { Link } from "react-router-dom";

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
    })),
  );
};

export const FinanceiroNew = function () {
  const service = new ServiceFinanceiro();
  const [feedback, setFeedback] = useState("");
  const [courses, setCourses] = useState([]);

  if (!localStorage.getItem("refdate")) {
    window.location.href("/financeiro");
  }

  const { month, year, id } = JSON.parse(localStorage.getItem("refdate"));

  const saveFinanceReport = async (e) => {
    e.preventDefault();
    const data = formToJson(e.target);
    data.value = data.value.replace(/\D/g, "");
    data.month = month;
    data.year = year;
    const response = await service.saveFinance(data);
    setFeedback("Dado financeiro cadastrado com sucesso");
  };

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
        <Heading1>Registrar doações e despesas</Heading1>
      </Content>
      <Content
        style={{
          height: "100%",
          overflow: "auto",
          flex: "unset",
        }}
      >
        <form
          onSubmit={saveFinanceReport}
          style={{
            width: "calc(100vw - 100px)",
            maxWidth: "800px",
          }}
        >
          <Heading1>
            MÊS DE REFERENCIA - {month}/{year}
          </Heading1>
          <br />
          <br />

          <div
            style={{
              display: "grid",
              gap: 20,
              gridTemplateColumns: "1fr",
              marginBottom: "20px",
            }}
          >
            <InputField
              id="name"
              label="Título"
              type="text"
              name="name"
              required={true}
            />
            <InputField
              id="value"
              label="Valor (R$)"
              name="value"
              type="text"
              required={true}
              onChange={MASK_MONEY}
            />
            <Select name="is_donation">
              <option value={true}>Doação</option>
              <option value={false}>Despesa</option>
            </Select>
          </div>

          <Button type="submit" style={{ width: "250px", fontSize: "14px" }}>
            REGISTRAR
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
