import type { UserAdd, UserForm } from "./user.type";
import styles from "./user.module.css";
import { createStore } from "solid-js/store";

const UserAdd = ({ close }: UserAdd) => {
  const [form, setForm] = createStore<UserForm>({
    name: "",
    age: 0,
    username: "",
    passWord: "",
  });
  const handleSubmit = async () => {
    console.log(form);
    await fetch("http://localhost:8080/user", {
      method: "post",
      headers: {
        "Content-Type": "application/json", // 必须指定 JSON 格式
      },
      body: JSON.stringify(form),
    });
  };
  const handleClose = () => {
    close();
    console.log("close");
  };
  const handleInput = (key: any) => (e: any) => {
    setForm(key, e.target.value); // 直接更新指定字段，不用解构
  };
  return (
    <>
      <form class={styles.addForm}>
        <input
          class={styles.formInput}
          value={form.name}
          placeholder="请输入姓名"
          on:input={handleInput("name")}
        />
        <input
          class={styles.formInput}
          value={form.age}
          placeholder="请输入年龄"
          on:input={handleInput("age")}
        />
        <input
          class={styles.formInput}
          value={form.username}
          placeholder="请输入账号"
          on:input={handleInput("username")}
        />
        <button type="button" on:click={handleSubmit}>
          保存
        </button>
        <button type="button" on:click={handleClose}>
          关闭
        </button>
      </form>
    </>
  );
};
export default UserAdd;
