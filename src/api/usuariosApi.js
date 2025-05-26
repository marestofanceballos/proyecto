const token = localStorage.getItem("token") || null;
const url = "http://localhost:3000/api/users"

export const userAdd = async (data) => {
 const datos = {
    email: data.email,
    password: data.password,
    name: data.name,
    surname: data.surname,
    role: "USER_ROLE",
  };

  const resp = await fetch(url, {
    method: "POST",
    body: JSON.stringify(datos),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  });

  const datafull = await resp.json();

  return data;
};
