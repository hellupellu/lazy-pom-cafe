import fetchData from "./fetchData";
const TOKEN_KEY = "adminToken";

const loginAdmin = async (email, password) => {
  const result = await fetchData("/auth/login", {
    method: "POST",
    body: { email, password },
  });
  if (result.user.role !== "admin") {
    throw new Error("This account has no admin rights");
  }
  localStorage.setItem(TOKEN_KEY, result.token);
};

const logoutAdmin = () => {
  localStorage.removeItem(TOKEN_KEY);
};

const readToken = () => {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
};

const isAdminLoggedIn = () => {
  const payload = readToken();
  return Boolean(
    payload && payload.role === "admin" && payload.exp * 1000 > Date.now(),
  );
};

const getAdminName = () => readToken()?.name ?? "admin";

export { loginAdmin, logoutAdmin, isAdminLoggedIn, getAdminName };
