import authHandler from "./utils/authorization.js";
import { setCookie } from "./utils/cookie.js";
import { postData } from "./utils/HttpReq.js";

const inputsBox = document.querySelectorAll("input");
const loginButton = document.querySelector("button");

const submitHandler = async (event) => {
  event.preventDefault();
  const username = inputsBox[0].value;
  const password = inputsBox[1].value;

  const data = {
    username,
    password,
  };

  const response = await postData("auth/login", data);
  setCookie(response.token);
  location.assign("index.html");
};

const init = () => {
  authHandler();
};

loginButton.addEventListener("click", submitHandler);
document.addEventListener("DOMContentLoaded", init);
