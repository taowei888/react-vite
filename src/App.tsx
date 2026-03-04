import "./App.css";
/**
 * @ 路径别名配置说明：
 * 1. 在 vite.config.ts 中配置 resolve.alias，确保 Vite 能够解析该路径。
 * 2. 在 tsconfig.app.json 中配置 compilerOptions.paths，确保 TypeScript 和编辑器能识别该路径并提供提示。
 */
import CurrentLesson from "@/lessons/12_hooks_useImperativeHandle";

function App() {
  return (
    <div>
      <CurrentLesson />
    </div>
  );
}

export default App;
