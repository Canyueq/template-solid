import { Request } from "~/utils/request";
const request = new Request();
export const getById = (id: number) => {
  return fetch(`http://localhost:7954/user/${id}`, {
    method: "get",
  });
};
export const page = (data: any) => {
  return request.get("/page", { params: data });
};
