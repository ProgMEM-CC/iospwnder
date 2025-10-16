

import { getDeviceUDID } from "./getUdid.ts";
import { exec } from "https://deno.land/x/exec/mod.ts";

function goRecovery(binFolder: string, udid: string): Promise<void> {
    return new Promise((resolve, reject) => {
        exec(`${binFolder}/ideviceenterrecovery ${udid}`)
            .then((response) => {
                if (response.stdout) {
                    console.log(response.stdout);
                }
                if (response.stderr) {
                    console.error(response.stderr);
                }
                resolve();
            })
            .catch((error) => {
                console.error("Error entering recovery mode:", error);
                reject(error);
            });
    });
}

function sendConnectedRecovery(binFolder: string): Promise<void> {
    return getDeviceUDID(`${binFolder}/ideviceinfo`)
        .then((udid) => {
            if (!udid) {
                console.error("No device connected.");
                return Promise.reject("No device connected.");
            }
            return exec(`${binFolder}/ideviceenterrecovery ${udid}`);
        })
        .then((response) => {
            if (response.stdout) {
                console.log(response.stdout);
            }
            if (response.stderr) {
                console.error(response.stderr);
            }
        })
        .catch((error) => {
            console.error("Error sending device to recovery mode:", error);
            return Promise.reject(error);
        });
}

export { sendConnectedRecovery, goRecovery };
