interface Response<T>{
  data: T;
  status: number;
}

const transactionResponse: Response<string> = {
    data: "transbdhs",
    status: 200
}
const transactionStatus: Response<number> = {
    data: 200,
    status: 200
}