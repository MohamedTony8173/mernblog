import axios from "axios";
// base url domain
const request = axios.create({
  baseURL: "http://localhost:5000",
});

export default request;
