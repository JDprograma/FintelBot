import { execSync } from "child_process";

console.log("🚀 Instalando dependencias...");

execSync("npm install recharts lucide-react", { stdio: "inherit" });

console.log("✅ Instalación completada. Reinicia el servidor con npm run dev");
