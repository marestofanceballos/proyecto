const token = localStorage.getItem("token") || null;
const url = "http://localhost:3000/api/auth"


export const login = async (data) => {
  const datos = {
    email: data.email,
    password: data.password,
  };

  const res = await fetch( url + "/login", {
    method: "POST",
    body: JSON.stringify(datos),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  });

  const info = await res.json();
  if (info.token) {
    localStorage.setItem("token", info.token);
  }

  return info;
};
