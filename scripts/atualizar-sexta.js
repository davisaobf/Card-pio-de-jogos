const fs = require("fs");
const path = require("path");
const vm = require("vm");
const readline = require("readline");
const { execSync } = require("child_process");

const ROOT_DIR = path.resolve(__dirname, "..");
const STATUS_FILE = path.join(ROOT_DIR, "status-sexta.js");

function loadCurrentConfig() {
  const raw = fs.readFileSync(STATUS_FILE, "utf8");
  return vm.runInNewContext(`${raw}\nFRIDAY_CONFIG;`);
}

function saveConfig(cfg) {
  const content =
`// STATUS DA PRÓXIMA SEXTA-FEIRA
// Para atualizar manualmente: rode "atualizar-sexta.bat" (dois cliques)
// ou edite os campos abaixo direto no GitHub e faça commit.
const FRIDAY_CONFIG = {
  disponivel: ${Boolean(cfg.disponivel)},
  horario: ${JSON.stringify(cfg.horario)},
  endereco: ${JSON.stringify(cfg.endereco)},
  instrucao: ${JSON.stringify(cfg.instrucao)}
};
`;
  fs.writeFileSync(STATUS_FILE, content, "utf8");
}

function ask(rl, question) {
  return new Promise((resolve) => rl.question(question, (ans) => resolve(ans.trim())));
}

async function main() {
  const current = loadCurrentConfig();

  console.log("\n=== STATUS ATUAL DA SEXTA ===");
  console.log(`Disponivel : ${current.disponivel ? "SIM" : "NAO"}`);
  console.log(`Horario    : ${current.horario}`);
  console.log(`Local      : ${current.endereco}`);
  console.log("=============================\n");

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  try {
    const dispAns = (await ask(rl, `Disponivel nesta sexta? (S/N) [Enter mantem ${current.disponivel ? "S" : "N"}]: `)).toLowerCase();
    let disponivel = current.disponivel;
    if (dispAns === "s" || dispAns === "sim") disponivel = true;
    else if (dispAns === "n" || dispAns === "nao" || dispAns === "não") disponivel = false;

    let horario = current.horario;
    if (disponivel) {
      const horaAns = await ask(rl, `Horario/observacao [Enter mantem "${current.horario}"]: `);
      if (horaAns) horario = horaAns;
    }

    const updated = {
      ...current,
      disponivel,
      horario
    };

    saveConfig(updated);
    console.log("\nArquivo status-sexta.js atualizado.");

    const pushAns = (await ask(rl, "Publicar no GitHub agora? (S/N) [S]: ")).toLowerCase();
    if (pushAns === "" || pushAns === "s" || pushAns === "sim") {
      try {
        const remotes = execSync("git remote", { cwd: ROOT_DIR, encoding: "utf8" }).trim();
        if (!remotes.split(/\r?\n/).includes("origin")) {
          console.log("\nRemoto 'origin' ainda nao configurado. Arquivo salvo localmente.");
          return;
        }

        execSync("git add status-sexta.js", { cwd: ROOT_DIR, stdio: "inherit" });
        const diff = execSync("git diff --cached --name-only", { cwd: ROOT_DIR, encoding: "utf8" }).trim();
        if (!diff) {
          console.log("\nNenhuma alteracao para publicar.");
          return;
        }

        const resumo = disponivel ? `Disponivel (${horario})` : "Indisponivel";
        execSync(`git commit -m ${JSON.stringify(`Atualiza status da sexta: ${resumo}`)}`, {
          cwd: ROOT_DIR,
          stdio: "inherit"
        });
        execSync("git push origin main", { cwd: ROOT_DIR, stdio: "inherit" });
        console.log("\nPublicado. O GitHub Pages atualiza em cerca de 1 minuto.");
      } catch (err) {
        console.error("\nErro ao publicar no GitHub:", err.message);
      }
    } else {
      console.log("\nSalvo apenas localmente (sem push).");
    }
  } finally {
    rl.close();
  }
}

main();
