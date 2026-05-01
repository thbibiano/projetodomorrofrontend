import { Dashboard } from "./style";
import { Sidebar } from "../../components/Sidebar";
import { Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "../../util/protectedRoute";
import { StudentPage } from "../Aluno/main";
import { StudentFormPage } from "../Aluno/add";
import { StudentReport } from "../Aluno/report";
import { StudentUpdate } from "../Aluno/update";
import { CoursePage } from "../Curso/main";
import { CourseReport } from "../Curso/report";
import { CourseFormPage } from "../Curso/add";
import { FinanceiroPage } from "../Financeiro/main";
import { FinanceiroNew } from "../Financeiro/add";

import Logo from "../../components/Sidebar/assets/logo.png";
import { CourseUpdate } from "../Curso/update";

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
                        alt="Projeto morro"
                        style={{ filter: "brightness(0)", opacity: "0.1" }}
                      />
                    </div>
                  );
                }}
              />
              <Route path="/alunos" Component={StudentPage} />
              <Route path="/alunos/new" Component={StudentFormPage} />
              <Route path="/alunos/:id" Component={StudentReport} />
              <Route path="/alunos/atualizar/:id" Component={StudentUpdate} />
              <Route path="/cursos" Component={CoursePage} />
              <Route path="/cursos/:id" Component={CourseReport} />
              <Route path="/cursos/new" Component={CourseFormPage} />
              <Route path="/cursos/atualizar/:id" Component={CourseUpdate} />
              <Route path="/financeiro" Component={FinanceiroPage} />
              <Route path="/financeiro/new" Component={FinanceiroNew} />
            </Route>
          </Routes>
        </div>
      </Dashboard>
    </>
  );
}
