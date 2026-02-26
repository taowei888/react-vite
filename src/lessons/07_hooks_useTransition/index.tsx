import { useState, useTransition } from "react";

/**
 * useTransition + Vite 插件 Mock 实战
 * 1. Vite 插件：拦截 /api/list 请求并使用 mockjs 返回大数据量。
 * 2. useTransition：在异步请求返回后，将大数据量渲染标记为“过渡更新”。
 * 3. 体验：打字实时响应 (紧急更新)，列表延迟渲染 (过渡更新)。
 */

interface UserItem {
  id: number;
  name: string;
  address: string;
}

export default function UseTransitionLesson() {
  const [searchQuery, setSearchQuery] = useState("");
  const [userList, setUserList] = useState<UserItem[]>([]);
  const [isPending, startTransition] = useTransition();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    // [紧急更新] 立即更新搜索框，保证输入不卡顿
    setSearchQuery(value);

    // 发起异步请求
    fetch(`/api/list?keyWord=${value}`)
      .then((res) => res.json())
      .then((data) => {
        // [过渡更新] 将请求回来的 1000 条数据渲染标记为低优先级
        // 这样 React 即使在渲染这个大列表，也不会阻塞用户的下一次输入
        startTransition(() => {
          setUserList(data.list);
        });
      });
  };

  return (
    <div style={{ padding: "20px", textAlign: "left" }}>
      <h2>useTransition + Vite 插件 Mock 演示</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearch}
          placeholder="快速输入搜索关键词..."
          style={{
            padding: "10px",
            width: "300px",
            border: "1px solid #646cff",
          }}
        />
        {isPending && (
          <span style={{ marginLeft: "10px", color: "#646cff" }}>
            同步数据中...
          </span>
        )}
      </div>

      <div
        style={{
          height: "400px",
          overflowY: "auto",
          border: "1px solid #333",
          opacity: isPending ? 0.5 : 1,
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#1a1a1a", textAlign: "left" }}>
              <th style={{ padding: "10px" }}>ID</th>
              <th>姓名 (关键词+随机)</th>
              <th>地址</th>
            </tr>
          </thead>
          <tbody>
            {userList.map((user) => (
              <tr key={user.id} style={{ borderBottom: "1px solid #222" }}>
                <td style={{ padding: "10px" }}>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: "20px", color: "#888", fontSize: "0.9rem" }}>
        <p>
          💡 <b>Vite 插件学习点：</b>
        </p>
        <ul style={{ color: "#aaa" }}>
          <li>
            <b>拦截器</b>：在 <code>vite.config.ts</code> 中使用{" "}
            <code>configureServer</code> 钩子实现简单的后端 API。
          </li>
          <li>
            <b>Mockjs</b>：通过 <code>'list|1000'</code>{" "}
            快速生成符合结构的模拟数据。
          </li>
        </ul>
      </div>
    </div>
  );
}
