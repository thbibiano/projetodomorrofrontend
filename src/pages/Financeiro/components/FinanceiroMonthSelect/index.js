import { useState } from "react";
import { Button } from "../../../../components/Button";
import { InputField } from "../../../../components/Input";
import { Box, Container, Select, Form } from "./style";
import { ServiceFinanceiro } from "../../../../service/api";
const api = new ServiceFinanceiro();

const formToJson = function (form) {
  return Object.assign(
    ...Array.from(new FormData(form).entries(), ([x, y]) => ({
      [x]: y,
    })),
  );
};

export const FinanceiroMonthSelect = function ({
  dates,
  selectRefDate,
  financeId,
}) {
  const [active, setActive] = useState(false);

  let refDate = new Date(Date.now());

  const openForm = () => {
    setActive(!active);
  };

  const setRefDateInLocalStorage = (date) => {
    localStorage.setItem("refdate", JSON.stringify(date));
    // setDateId(date.id);
    selectRefDate(date.id);
  };

  const addDate = async (e) => {
    e.preventDefault();
    const data = formToJson(e.target);
    const response = await api.saveDate(data);
    selectRefDate(response.id);
    setRefDateInLocalStorage(response);
    setActive(false);
  };

  return (
    <Container>
      <Box>
        <span>Mês de referência</span>
        {!active ? (
          <>
            <Select
              value={financeId}
              onChange={(e) => {
                const selectedId = e.target.value;
                const selectedDate = dates.find((d) => d.id == selectedId);
                setRefDateInLocalStorage(selectedDate);
              }}
            >
              {dates.map((date) => {
                return (
                  <option value={date.id} key={date.id}>
                    {date.month}/{date.year}
                  </option>
                );
              })}
            </Select>
            <Button
              onClick={openForm}
              style={{ height: "35px", width: "60px" }}
            >
              CRIAR
            </Button>
          </>
        ) : (
          <>
            <Form onSubmit={addDate}>
              <InputField
                label="Mês"
                type="number"
                name="month"
                min="1"
                max="12"
                id="datemonth"
                style={{ height: "40px" }}
                required
              />
              <InputField
                id="dateyear"
                label="Ano"
                type="number"
                name="year"
                min="2000"
                max={refDate.getFullYear()}
                id="dateyear"
                style={{ height: "40px" }}
                required
              />
              <Button
                style={{ minWidth: "60px", height: "40px" }}
                type="submit"
              >
                CRIAR
              </Button>
            </Form>
          </>
        )}
      </Box>
    </Container>
  );
};
