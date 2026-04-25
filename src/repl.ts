import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}

export async function startREPL(state: State) {
  state.readline.prompt();

  state.readline.on("line", async (input) => {
    const cleanedInput = cleanInput(input);
    if (cleanedInput.length === 0) {
      state.readline.prompt();
      return;
    }
    const commandName = cleanedInput[0];
    const args = cleanedInput.slice(1);
    const cmd = state.commands[commandName];

    if (!cmd) {
      console.log(
        `Unknown command: "${commandName}". Type "help" for a list of commands.`,
      );
      state.readline.prompt();
      return;
    }

    try {
      await cmd.callback(state, ...args);
    } catch (e) {
      console.log((e as Error).message);
    }
    state.readline.prompt();
  })
}
