import { dfuiphone7 } from "./dfuHelpers.ts";
import {exec } from "https://deno.land/x/exec/mod.ts";

function pwnDfu(binFolder: string) {
    dfuiphone7(binFolder);
    const process = exec(
        `${binFolder}/gaster pwn`,
    );
    process.stdout.on("data", (data) => {
        console.log(data);
    });
    process.stderr.on("data", (data) => {
        console.error(data);
    });

}

export { pwnDfu };

