import { invoke } from "@tauri-apps/api/core";
import "./App.css";

function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-2xl font-bold">行动档案馆</h1>
      <p className="text-base text-text-secondary">Action Archive - 桌面成长助手</p>
      <button
        className="rounded-btn bg-accent px-4 py-2 text-white transition-normal hover:bg-accent-hover"
        onClick={async () => {
          const result = await invoke("greet", { name: "世界" });
          console.log(result);
        }}
      >
        测试 Tauri 命令
      </button>
    </main>
  );
}

export default App;
