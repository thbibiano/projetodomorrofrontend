class API {
  BASE_URL = process.env.REACT_APP_API_URL + "/api";
  TOKEN_NAME = "Authorization";

  request = (url, config) => {
    return fetch(this.BASE_URL + url, {
      ...config,
      headers: this.getHeaders(),
    }).then((r) => {
      if (r.status === 401) {
        window.location.href = "/login";
      }
      return r;
    });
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
    response = await response.json();
    return response;
  }

  async post(data) {
    let response = await this.request(this.route, {
      method: "POST",
      headers: this.HEADERS,
      body: JSON.stringify(data),
    });
    response = await response.json();
    return response;
  }

  async register(studentId, courseArray) {
    let response = await this.request(this.route + `/register/${studentId}`, {
      headers: this.HEADERS,
      method: "POST",
      body: JSON.stringify({ courses: courseArray }),
    });
    response = await response.json();
    return response;
  }

  async find(id) {
    let response = await this.request(this.route + `/${id}`, {
      headers: this.HEADERS,
    });
    response = await response.json();
    return response;
  }

  async update(id, student, coursesArray) {
    let response = await this.request(this.route + `/update/${id}`, {
      method: "POST",
      headers: this.HEADERS,
      body: JSON.stringify({ student, courses: coursesArray }),
    });
    response = await response.json();
    return response;
  }

  async delete(id) {
    let response = await this.request(this.route + `/${id}`, {
      method: "DELETE",
      headers: this.HEADERS,
    });
    response = await response.json();
    return response;
  }
}

export class ServiceFinanceiro extends API {
  route = "/finance";

  async getReport(id_financedate) {
    let response = await this.request(this.route + "/" + id_financedate, {
      headers: this.HEADERS,
    });
    response = await response.json();
    return response;
  }

  async getDates() {
    let response = await this.request(this.route + "/dates", {
      headers: this.HEADERS,
    });
    response = await response.json();
    return response;
  }
  async saveFinance(data) {
    let response = await this.request(this.route, {
      method: "POST",
      headers: this.HEADERS,
      body: JSON.stringify(data),
    });
    response = await response.json();
    return response;
  }

  async register(studentId, courseArray) {
    let response = await this.request(this.route + `/register/${studentId}`, {
      headers: this.HEADERS,
      method: "POST",
      body: JSON.stringify({ courses: courseArray }),
    });
    response = await response.json();
    return response;
  }

  async find(id) {
    let response = await this.request(this.route + `/${id}`, {
      headers: this.HEADERS,
    });
    response = await response.json();
    return response;
  }

  async update(id, student, coursesArray) {
    let response = await this.request(this.route + `/update/${id}`, {
      method: "POST",
      headers: this.HEADERS,
      body: JSON.stringify({ student, courses: coursesArray }),
    });
    response = await response.json();
    return response;
  }

  async delete(id) {
    let response = await this.request(this.route + `/${id}`, {
      method: "DELETE",
      headers: this.HEADERS,
    });
    response = await response.json();
    return response;
  }
}
export class ServiceCurso extends API {
  route = "/course";

  async get() {
    let response = await this.request(this.route, {
      headers: this.HEADERS,
    });
    response = await response.json();
    return response;
  }

  async post(data) {
    let response = await this.request(this.route, {
      headers: this.HEADERS,
      method: "POST",
      body: JSON.stringify(data),
    });
    response = await response.json();
    return response;
  }

  async find(id) {
    let response = await this.request(this.route + `/${id}`, {
      headers: this.HEADERS,
    });
    response = await response.json();
    return response;
  }

  async update(id, course) {
    let response = await this.request(this.route + `/update/${id}`, {
      method: "POST",
      headers: this.HEADERS,
      body: JSON.stringify({ course }),
    });
    response = await response.json();
    return response;
  }

  async delete(id) {
    let response = await this.request(this.route + `/${id}`, {
      method: "DELETE",
      headers: this.HEADERS,
    });
    response = await response.json();
    return response;
  }
}

export class ServiceMatricula extends API {
  route = "/registration";

  async get() {
    let response = await this.request(this.route, {
      headers: this.HEADERS,
    });
    response = await response.json();
    return response;
  }

  async studentsNotRegistred(courseId) {
    let response = await this.request(this.route + `/${courseId}`, {
      headers: this.HEADERS,
    });
    response = await response.json();
    return response;
  }

  async registerStudents(courseId, studentsArray) {
    let response = await this.request(this.route + `/addStudents/${courseId}`, {
      headers: this.HEADERS,
      method: "POST",
      body: JSON.stringify({ students: studentsArray }),
    });
    response = await response.json();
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
      window.location.href = "/login";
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
    response = await response.json();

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
