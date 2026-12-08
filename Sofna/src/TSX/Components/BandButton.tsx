import { useEffect, useState } from "react";
import { useMixerStore } from "../../MixerStore";
import { invoke } from "@tauri-apps/api/core";

interface BandButtonProps {
  OutID: number;
  BandID: number;
}

const bandButton = ({ OutID, BandID }: BandButtonProps) => {
  const inputs = useMixerStore((state) => state.inputs);
  const outputs = useMixerStore((state) => state.outputs);
  const routing = useMixerStore((state) => state.routing);
  const toggleRoute = useMixerStore((state) => state.toggleRoute);

  async function handleConnect(type: "connect_ports" | "disconnect_ports") {
    try {
      await invoke(type, {
        outputPort: `${inputs[BandID]}:monitor_FL`,
        inputPort: `${outputs[OutID]}:playback_FL`,
      });

      await invoke(type, {
        outputPort: `${inputs[BandID]}:monitor_FR`,
        inputPort: `${outputs[OutID]}:playback_FR`,
      });
      console.log("Toggled Connection!");
    } catch (error) {
      console.error("Error:", error);
    }
  }

  const OnButtonClick = () => {
    toggleRoute(BandID, OutID);
    if (routing[BandID][OutID]) {
      setButtonColor("bg-green-700");
    } else {
      setButtonColor("bg-stone-700");
    }

    if (inputs[BandID] !== "N/A" && outputs[OutID] !== "N/A") {
      if (routing[BandID][OutID]) {
        handleConnect("connect_ports");
      } else {
        handleConnect("disconnect_ports");
      }
    }
  };

  useEffect(() => {
    if (routing[BandID][OutID]) {
      setButtonColor("bg-green-700");
    } else {
      setButtonColor("bg-stone-700");
    }
    if (inputs[BandID] !== "N/A" && outputs[OutID] !== "N/A") {
      if (routing[BandID][OutID]) {
        handleConnect("connect_ports");
      } else {
        handleConnect("disconnect_ports");
      }
    }
  });

  const [buttonColor, setButtonColor] = useState("bg-stone-700");
  const bandButtons = `m-auto border rounded-md w-[85%] text-center text-stone-300 ${buttonColor}`;
  return (
    <button className={bandButtons} onClick={OnButtonClick}>
      {outputs[OutID]}
    </button>
  );
};

export default bandButton;
