import axios from "axios";

const BASE_URL = "http://localhost:8080/wallet";

// GET balance
export const getBalance = (id) => {
  return axios.get(`${BASE_URL}/${id}`);
};

// ADD money
export const addMoneyAPI = (data) => {
  return axios.post(`${BASE_URL}/add`, data);
};