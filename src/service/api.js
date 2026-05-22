class API {
  BASE_URL = process.env.REACT_APP_API_URL + "/api";
  TOKEN_NAME = "Authorization";

  request = async (url, config) => {
    const response = await fetch(this.BASE_URL + url, {
      ...config,
      headers: this.getHeaders(),
    });

    if (response.status == 400) {
      const r = await response.json();
      alert(r.error);
      return false;
    }

    if (response.status == 500) {
      alert("Ocorreu um erro no servidor, tente novamente mais tarde!");
      return false;
    }

    if (response.status == 401) {
      window.location.href = "/login";
      return false;
    }

    if (response.status == 200) {
      return await response.json();
    }
  };

  getToken = () => {
    const storage = localStorage.getItem(this.TOKEN_NAME);
    if (!storage || !storage.length) {
      return false;
    }

    const jsonStorage = JSON.parse(storage)?.token;
    return jsonStorage;
  };

  setToken = (token) => {
    return localStorage.setItem(this.TOKEN_NAME, token);
  };

  getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: "Bearer " + this.getToken(),
  });
}

export class ServiceAluno extends API {
  route = "/student";

  async get() {
    let response = await this.request(this.route, { headers: this.HEADERS });
    return response;
  }

  async post(data) {
    let response = await this.request(this.route, {
      method: "POST",
      headers: this.HEADERS,
      body: JSON.stringify(data),
    });
    return response;
  }

  async register(studentId, courseArray) {
    if (!courseArray.length) {
      return;
    }
    let response = await this.request(this.route + `/register/${studentId}`, {
      headers: this.HEADERS,
      method: "POST",
      body: JSON.stringify({ courses: courseArray }),
    });
    return response;
  }

  async find(id) {
    let response = await this.request(this.route + `/${id}`, {
      headers: this.HEADERS,
    });
    return response;
  }

  async update(id, student, coursesArray) {
    let response = await this.request(this.route + `/update/${id}`, {
      method: "POST",
      headers: this.HEADERS,
      body: JSON.stringify({ student, courses: coursesArray }),
    });
    return response;
  }

  async delete(id) {
    let response = await this.request(this.route + `/${id}`, {
      method: "DELETE",
      headers: this.HEADERS,
    });
    return response;
  }
}

export class ServiceFinanceiro extends API {
  route = "/finance";

  async getReport(id_financedate) {
    let response = await this.request(this.route + "/" + id_financedate);
    return response;
  }
  async getDates() {
    let response = await this.request(this.route + "/dates");
    return response;
  }
  async saveFinance(data) {
    let response = await this.request(this.route, {
      method: "POST",
      body: JSON.stringify(data),
    });
    return response;
  }
  async saveDate(data) {
    let response = await this.request(this.route + "/dates", {
      method: "POST",
      body: JSON.stringify(data),
    });
    return response;
  }
  async deleteFinance(id_financedate) {
    let response = await this.request(this.route + "/" + id_financedate, {
      method: "DELETE",
    });
    return response;
  }
}
export class ServiceCurso extends API {
  route = "/course";

  async get() {
    let response = await this.request(this.route, {
      headers: this.HEADERS,
    });
    return response;
  }

  async post(data) {
    let response = await this.request(this.route, {
      headers: this.HEADERS,
      method: "POST",
      body: JSON.stringify(data),
    });
    return response;
  }

  async find(id) {
    let response = await this.request(this.route + `/${id}`, {
      headers: this.HEADERS,
    });
    return response;
  }

  async update(id, course) {
    let response = await this.request(this.route + `/update/${id}`, {
      method: "POST",
      headers: this.HEADERS,
      body: JSON.stringify({ course }),
    });
    return response;
  }

  async delete(id) {
    let response = await this.request(this.route + `/${id}`, {
      method: "DELETE",
      headers: this.HEADERS,
    });
    return response;
  }
}

export class ServiceMatricula extends API {
  route = "/registration";

  async get() {
    let response = await this.request(this.route, {
      headers: this.HEADERS,
    });
    return response;
  }

  async studentsNotRegistred(courseId) {
    let response = await this.request(this.route + `/${courseId}`, {
      headers: this.HEADERS,
    });
    return response;
  }

  async registerStudents(courseId, studentsArray) {
    let response = await this.request(this.route + `/addStudents/${courseId}`, {
      headers: this.HEADERS,
      method: "POST",
      body: JSON.stringify({ students: studentsArray }),
    });
    return response;
  }
}

export class Auth extends API {
  async login(data) {
    let response = await fetch(process.env.REACT_APP_API_URL + "/login", {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(data),
    });
    response = await response.json();
    console.log(response);

    if (response.token) {
      this.setToken(response.token);
      localStorage.setItem(
        this.TOKEN_NAME,
        JSON.stringify({
          token: response.token,
          email: response.user.email,
          nickname: response.user.nickname,
        }),
      );
      window.location.href = "/";
    } else {
      alert("Usuário ou senha inválidos !");
    }

    return response;
  }

  async forgotmypassword(data) {
    let response = await fetch(
      process.env.REACT_APP_API_URL + "/forgotmypassword",
      {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify(data),
      },
    );

    if (response.status != 200) {
      alert("Usuário não encontrado");
      return false;
    }
    return response;
  }

  validateUser() {
    const token = this.getToken();
    if (!token) {
      return false;
    }
    return true;
  }
}
