import axios from "axios";

export default axios.create({
  baseURL: "http://45.194.3.137:6123/api",
  headers: {
    "Content-Type": "application/json",
  },
});

 