/**
 * 对应文档：doc/2.语法.md
 * 知识点：TSX 基础语法、变量绑定、属性绑定、事件处理、条件渲染与列表渲染
 */

export default function GrammarLesson() {
  // 1. 变量定义
  const username: string = "Gemini CLI";
  const userId: number = 1024;
  const timestamp = () => new Date().toLocaleTimeString();

  // 2. 属性绑定 (className, id, data-*)
  const activeClass: string = "active-item";
  const customStyles = {
    color: "#646cff",
    padding: "10px",
    border: "1px solid #333",
    borderRadius: "4px",
    margin: "10px 0",
  };

  // 3. 事件处理 (泛型函数示例)
  const handleNotify = <T,>(msg: T) => {
    console.log("通知内容:", msg);
    alert(`Hello: ${msg}`);
  };

  // 4. HTML 片段渲染
  const htmlSnippet: string =
    '<span style="color: #ff4757; font-weight: bold;">这段是 HTML 字符串渲染出来的</span>';

  // 5. 列表渲染数据
  const techStack: string[] = ["React", "TypeScript", "Vite", "SWC"];

  // 6. 条件渲染控制
  const isLoggedIn: boolean = true;

  // 7. 对象渲染示例
  const userProfile = {
    role: "Developer",
    level: "Senior",
  };

  return (
    <div style={{ textAlign: "left", lineHeight: "1.6", padding: "20px" }}>
      <h1>TSX 语法基础</h1>

      <section>
        <h3 style={{ borderLeft: "4px solid #646cff", paddingLeft: "10px" }}>
          1. 变量与表达式绑定
        </h3>
        <p>字符串: {"Hello React 19"}</p>
        <p>变量名: {username}</p>
        <p>用户ID: {userId}</p>
        <p>函数调用: {timestamp()}</p>
      </section>

      <section>
        <h3 style={{ borderLeft: "4px solid #646cff", paddingLeft: "10px" }}>
          2. 属性与样式绑定
        </h3>
        {/* className 替代 class */}
        <div className={activeClass} id={`user-${userId}`} data-type="member">
          属性绑定查看 (检查元素查看 ID 和 Class)
        </div>
        {/* style 接收一个对象 */}
        <div style={customStyles}>内联样式对象绑定</div>
      </section>

      <section>
        <h3 style={{ borderLeft: "4px solid #646cff", paddingLeft: "10px" }}>
          3. 事件处理与泛型
        </h3>
        <button onClick={() => handleNotify(username)}>
          点击触发通知 (带参数)
        </button>
      </section>

      <section>
        <h3 style={{ borderLeft: "4px solid #646cff", paddingLeft: "10px" }}>
          4. 渲染 HTML 字符串
        </h3>
        {/* 注意：危险操作，确保内容安全 */}
        <div dangerouslySetInnerHTML={{ __html: htmlSnippet }}></div>
      </section>

      <section>
        <h3 style={{ borderLeft: "4px solid #646cff", paddingLeft: "10px" }}>
          5. 列表渲染 (Map)
        </h3>
        <ul>
          {techStack.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3 style={{ borderLeft: "4px solid #646cff", paddingLeft: "10px" }}>
          6. 条件渲染
        </h3>
        {isLoggedIn ? <p>✅ 已登录状态</p> : <p>❌ 请登录</p>}
        {/* 短路逻辑 */}
        {techStack.length > 0 && <p>技术栈已加载，共 {techStack.length} 项</p>}
      </section>

      <section>
        <h3 style={{ borderLeft: "4px solid #646cff", paddingLeft: "10px" }}>
          7. 对象处理
        </h3>
        <p>渲染属性: {userProfile.role}</p>
        <p>序列化对象: {JSON.stringify(userProfile)}</p>
      </section>

      <section style={{ marginTop: "40px" }}>
        <h2 style={{ color: "#646cff" }}>进阶要点说明</h2>

        <h4>8. 事件对象 (Event) 的类型</h4>
        <p>
          <mark>重要：</mark> 在 TS 中应显式定义事件类型，如{" "}
          <code>React.MouseEvent</code>
        </p>
        <button
          onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
            console.log("点击坐标:", e.clientX, e.clientY);
          }}
        >
          查看原生事件对象 (控制台)
        </button>

        <h4>9. 属性展开 (Spread Attributes)</h4>
        <p>
          <mark>技巧：</mark> 使用 <code>{"{...obj}"}</code> 批量传递属性
        </p>
        {(() => {
          const inputAttrs = {
            type: "text",
            placeholder: "批量属性展开...",
            style: {
              border: "1px solid #646cff",
              padding: "5px",
              borderRadius: "4px",
            },
          };
          return <input {...inputAttrs} />;
        })()}

        <h4>10. 不渲染的内容</h4>
        <p>
          <mark>核心：</mark> <code>true/false/null/undefined</code> 不占据空间
        </p>
        <div
          style={{
            backgroundColor: "#1a1a1a",
            padding: "10px",
            borderRadius: "4px",
          }}
        >
          内容区域: {true} {false} {null} {undefined}
          <span style={{ color: "#888" }}>(此处有布尔值和空值，但不显示)</span>
          <p>
            数字 0 <b>会</b>显示: {0}
          </p>
        </div>

        <h4>11. 显式 Fragment (带 Key)</h4>
        <p>
          <mark>注意：</mark> 只有显式写出 <code>nav</code> 或其他标签/Fragment
          才能承载 key
        </p>
        <div style={{ display: "flex", gap: "20px" }}>
          {["基础", "进阶"].map((item) => (
            <div key={item} style={{ borderBottom: "1px solid #333" }}>
              模块: {item}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
