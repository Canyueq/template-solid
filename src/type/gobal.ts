export type BaseRes<T> = {
  code: number;
  msg: string;
  data: T;
};
//由于基础请求没有定式，所以仅定义基础分页请求
export type BasePageReq = {
  page: number;
  size: number;
};
export type BasepageRes<T> = BaseRes<{ total: number; recods: T }>;
