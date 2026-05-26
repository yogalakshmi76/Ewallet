import axios from "axios";

const BASE_URL = "http://localhost:8080/wallet";

export const makePayment = (data) => {
  return axios.post(`${BASE_URL}/pay`, data);
};

export const getTransactions = (userId) => {
  return axios.get(`${BASE_URL}/transactions/${userId}`);
};