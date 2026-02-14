export const myrequest = (url: string, method: string, param: any) => {
  return fetch(`http://localhost:7954/${url}`, {
    method: method,
  });
};
export class Request extends Promise {
  public post;
  public put;
  public get;

  constructor() {
    super();
    this.post = (url: string, body: any, config: {}) => {};
    this.put = (url: string, body: any, config: {}) => {};
    this.get = (url: string, config: {}) => {};
  }
}
