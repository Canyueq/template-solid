import { createSignal } from "solid-js";
import UserAdd from "./user.add";
import { createStore } from "solid-js/store";
import { UserForm } from "./user.type";
import { page } from "./user.api";

const User = () => {
  const [id, setId] = createSignal<number>(0);
  const [open, setOpen] = createSignal<Boolean>(false);
  const [table, setTable] = createStore<UserForm[]>([]);
  const [pagination, setPagination] = createStore();
  const handleInput = (e: InputEvent) => {
    // 获取输入框DOM元素
    const input = e.target as HTMLInputElement;
    // console.log(input.value);
    // 将输入值转为数字（空值或非数字时设为0，避免NaN）
    const numericId = input.value ? Number(input.value) : 0;
    setId(numericId);
  };
  const getList = async () => {
    await page(pagination).then(async (res) => {
      const data = await res.json();
      console.log(data);
      const tabel = [...table, data];
      setTable(tabel);
    });
  };
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  return (
    <>
      <input value={id()} on:input={handleInput} placeholder="输入要查询的id" />
      <button on:click={getList}>查询用户</button>
      <button on:click={handleOpen}>新增用户</button>
      {open() && <UserAdd close={handleClose} />}
      <table>
        {table.map((item) => (
          <div>
            <span>用户账号：{item.username}</span>
            <span>用户姓名：{item.name}</span>
            <span>用户年龄：{item.age}</span>
          </div>
        ))}
      </table>
    </>
  );
};
export default User;
