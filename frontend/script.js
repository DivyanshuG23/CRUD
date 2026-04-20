const API = "http://localhost:5000/api";

let token = localStorage.getItem("token");

// ===== AUTO LOGIN =====
if (token) {
  showTodo();
  getTodos();
}

// ===== SHOW TODO UI =====
function showTodo() {
  document.getElementById("authBox").style.display = "none";
  document.getElementById("todoBox").style.display = "block";
}

// ===== SIGNUP (AUTO LOGIN) =====
async function signup() {
  try {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    const res = await fetch(`${API}/auth/signup`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        name: nameInput.value,
        email: emailInput.value,
        password: passwordInput.value
      })
    });

    const data = await res.json();

    // SAME EMAIL ERROR
    if (data.msg.includes("already")) {
      alert(data.msg);
      return;
    }

    // AUTO LOGIN AFTER SIGNUP
    const loginRes = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        email: emailInput.value,
        password: passwordInput.value
      })
    });

    const loginData = await loginRes.json();

    if (!loginData.token) {
      alert("Auto login failed ❌");
      return;
    }

    token = loginData.token;
    localStorage.setItem("token", token);

    showTodo();
    getTodos();

  } catch (err) {
    console.log(err);
    alert("Signup error ❌");
  }
}

// ===== LOGIN =====
async function login() {
  try {
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        email: emailInput.value,
        password: passwordInput.value
      })
    });

    const data = await res.json();

    if (!data.token) {
      alert(data.msg || "Login failed ❌");
      return;
    }

    token = data.token;
    localStorage.setItem("token", token);

    showTodo();
    getTodos();

  } catch (err) {
    console.log(err);
    alert("Login error ❌");
  }
}

// ===== GET TODOS =====
async function getTodos() {
  try {
    const res = await fetch(`${API}/todos`, {
      headers: { authorization: token }
    });

    const data = await res.json();

    const list = document.getElementById("list");
    list.innerHTML = "";

    data.forEach(t => {
      list.innerHTML += `
        <li>
          ${t.text}
          <div>
            <button onclick="editTodo('${t._id}', '${t.text}')">✏️</button>
            <button onclick="deleteTodo('${t._id}')">❌</button>
          </div>
        </li>
      `;
    });

  } catch (err) {
    console.log(err);
  }
}

// ===== ADD TODO =====
async function addTodo() {
  try {
    const taskInput = document.getElementById("task");

    if (!taskInput.value) return;

    await fetch(`${API}/todos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: token
      },
      body: JSON.stringify({ text: taskInput.value })
    });

    taskInput.value = "";
    getTodos();

  } catch (err) {
    console.log(err);
  }
}

// ===== DELETE TODO =====
async function deleteTodo(id) {
  try {
    await fetch(`${API}/todos/${id}`, {
      method: "DELETE",
      headers: { authorization: token }
    });

    getTodos();

  } catch (err) {
    console.log(err);
  }
}

// ===== EDIT TODO =====
function editTodo(id, oldText) {
  const newText = prompt("Edit your task:", oldText);

  if (!newText) return;

  updateTodo(id, newText);
}

// ===== UPDATE TODO =====
async function updateTodo(id, text) {
  try {
    await fetch(`${API}/todos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        authorization: token
      },
      body: JSON.stringify({ text })
    });

    getTodos();

  } catch (err) {
    console.log(err);
  }
}

// ===== LOGOUT =====
function logout() {
  localStorage.removeItem("token");
  location.reload();
}