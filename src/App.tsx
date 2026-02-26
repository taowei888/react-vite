import "./App.css";
/**
 * @ 路径别名配置说明：
 * 1. 在 vite.config.ts 中配置 resolve.alias，确保 Vite 能够解析该路径。
 * 2. 在 tsconfig.app.json 中配置 compilerOptions.paths，确保 TypeScript 和编辑器能识别该路径并提供提示。
 */
// import Lesson2 from "@/lessons/02_grammar";
// import Lesson3 from "@/lessons/03_hooks_useState";
// import Lesson4 from "@/lessons/04_hooks_useReducer";
// import Lesson5 from "@/lessons/05_hooks_useImmer";
// import Lesson6 from "@/lessons/06_hooks_useSyncExternalStore";
import Lesson7 from "@/lessons/07_hooks_useTransition";

function App() {
  return (
    <div>
      <Lesson7 />
    </div>
  );
}

export default App;
