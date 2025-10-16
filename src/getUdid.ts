
import { exec } from "https://deno.land/x/exec/mod.ts";

/** 
 * Returns the UDID of the connected iOS device.
 */
export async function getDeviceUDID(binaryLocation: string): Promise<string | null> {
  try {
    // Run local ideviceinfo command to get the UDID
    const process = exec(`${binaryLocation} -k UniqueDeviceID`);
    const output = await process.output(); // get stdout
    const udid = new TextDecoder().decode(output).trim();
    return udid || null;
  } catch (_err) {
    console.error("Error: Could not get device UDID. Make sure device is connected and trusted.");
    return null;
  }
}
