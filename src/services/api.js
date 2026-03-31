import axios from "axios";

const API = axios.create({
 baseURL: "http://52.53.152.76:5000/api"
});

export default API
