import { Dashboard } from "./style";
import { Sidebar } from "../../components/Sidebar";
import { Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "../../util/protectedRoute";
import Aluno from "../Aluno/Main";
import NewAluno from "../Aluno/New/add";
import ReportAluno from "../Aluno/Report/report";
import Curso from "../Curso";
import Logo from "../../components/Sidebar/assets/logo.png";

export default function Home() {
  return (
    <>
      <Dashboard>
        <Sidebar />
        <div
          style={{ flex: 1, height: "calc(100vh - 60px)", overflow: "hidden" }}
        >
          <Routes>
            <Route element={<ProtectedRoute />}>
              <Route
                path="/"
                Component={() => {
                  return (
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <img
                        src={Logo}
                        width={200}
                        style={{ filter: "brightness(0)", opacity: "0.1" }}
                      />
                    </div>
                  );
                }}
              />
              <Route path="/alunos" Component={Aluno} />
              <Route path="/alunos/new" Component={NewAluno} />
              <Route path="/alunos/:id" Component={ReportAluno} />
              <Route path="/cursos" Component={Curso} />
            </Route>
          </Routes>
        </div>
      </Dashboard>
    </>
  );
}
