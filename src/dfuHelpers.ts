import {
  showAskNumberInput,
  showAskSelect,
  showAskTextInput,
} from "./inputs.ts";

import { getDeviceUDID } from "./getUdid.ts";
import {goRecovery, sendConnectedRecovery} from "./sendRecovery.ts";


function dfuiphone7(binFolder: string) {
  console.log("DFU iPhone 7 function started");
  
  console.log("Sending device to recovery mode to prevent data loss...");

  sendConnectedRecovery(binFolder).then(() => {
    console.log("Device sent to recovery mode successfully.");
    dfuiphone7secondstage();
  }).catch((error) => {
    console.error("Failed to send device to recovery mode:", error);
  });


  
}

function dfuiphone7secondstage() {
  console.log("Second stage of DFU iPhone 7 function started");
  showAskSelect(
    "Wait until you are ready, then select Continue to proceed with DFU mode.",
    ["Continue"]
  ).then((selection) => {
    if (selection === "Continue") {
      console.log("Continuing with DFU mode...");
      //wait 5 seconds for user to get ready and log "Get ready... [5]" with the countdown working
      //after that say "Press and hold the Volume Down button and the Power button for 10 seconds. [10]"
      //then "Release the Power button but keep holding the Volume Down button for another 5 seconds. [5]"
      let countdown = 5;
      const countdownInterval = setInterval(() => {
        if (countdown > 0) {
          console.log(`Get ready... [${countdown}]`);
          countdown--;
        } else {
          clearInterval(countdownInterval);
          console.log("Press and hold the Volume Down button and the Power button for 10 seconds. [10]");
          let pressCountdown = 10;
          const pressInterval = setInterval(() => {
            if (pressCountdown > 0) {
              console.log(`[${pressCountdown}]`);
              pressCountdown--;
            }
            else {
              clearInterval(pressInterval);
              console.log("Release the Power button but keep holding the Volume Down button for another 5 seconds. [5]");
              let releaseCountdown = 5;
              const releaseInterval = setInterval(() => {
                if (releaseCountdown > 0) {
                  console.log(`[${releaseCountdown}]`);
                  releaseCountdown--;
                } else {
                  clearInterval(releaseInterval);
                  console.log("Device should now be in DFU mode.");
                }
              }, 1000);
            }
          }, 1000);
        }
      }
      , 1000);
      
    }
  });
}

export { dfuiphone7 };