import { Main } from "./style";

export const Table = function ({ data, columns = [] }) {
  return (
    <Main>
      <thead>
        <tr>
          {columns.map((item) => (
            <th key={item.headerName}>{item.headerName}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.cpf}>
            {columns.map((column) => {
              if (!column.action) {
                console.log(column, item[column.field]);
                return (
                  <td key={column.field}>
                    {column.format
                      ? column.format(item[column.field])
                      : `${item[column.field]}`}
                  </td>
                );
              } else {
                return (
                  <td key={column.field}>
                    <button
                      style={{ cursor: "pointer" }}
                      onClick={() => column.action(item.id)}
                    >
                      {column.name}
                    </button>
                  </td>
                );
              }
            })}
          </tr>
        ))}
      </tbody>
    </Main>
  );
};
