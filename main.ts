import {showAskNumberInput,showAskSelect,showAskTextInput} from "./src/inputs.ts";


showAskSelect("Pwndftool for iPhone 7 - Select an option:", [
  "Enter DFU mode",
  "Quit"
]).then((selection) => {
  if (selection === "Enter DFU mode") {
    import("./src/pwnDfu.ts").then(({ pwnDfu }) => {
      // Ask user for the binary folder location
      showAskTextInput("Enter the path to the folder containing the binaries (e.g., /path/to/binaries):").then((binFolder) => {
        // Call the pwnDfu function with the provided binary folder path
        pwnDfu(binFolder);
      });
    });
  } else if (selection === "Quit") {
    console.log("Exiting the tool. Goodbye!");
    Deno.exit(0);
  }
});


