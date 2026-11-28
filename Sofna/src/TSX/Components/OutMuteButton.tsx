import { useEffect, useState } from "react";
import { useMixerStore } from "../../MixerStore";

import { invoke } from "@tauri-apps/api/core";

interface BandButtonProps {
  BandID: number;
}

const MuteButton = ({ BandID }: BandButtonProps) => {
  const isMuted = useMixerStore((state) => state.outMuted[BandID]);
  const toggleMuted = useMixerStore((state) => state.toggleOutMute);

  const outputs = [
    "N/A",
    "N/A",
    "N/A",
    "N/A",
    "v-out-1",
    "v-out-2",
    "v-out-3",
    "v-out-4",
  ];

  async function handleToggleMute() {
    try {
      await invoke("mute_output", { nodeId: outputs[BandID] });
      console.log("Toggled Mute!");
    } catch (error) {
      console.error("Error:", error);
    }
  }

  const OnButtonClick = () => {
    if (outputs[BandID] !== "N/A") {
      handleToggleMute();
    }
    toggleMuted(BandID);
    if (isMuted) {
      setButtonColor("bg-red-700");
    } else {
      setButtonColor("bg-stone-700");
    }
  };

  useEffect(() => {
    if (isMuted) {
      setButtonColor("bg-red-700");
    } else {
      setButtonColor("bg-stone-700");
    }
  });

  const [buttonColor, setButtonColor] = useState("bg-stone-700");
  const bandButtons = `m-auto border rounded-md w-[85%] text-center text-stone-300 ${buttonColor}`;
  return (
    <button className={bandButtons} onClick={OnButtonClick}>
      Mute
    </button>
  );
};

export default MuteButton;
