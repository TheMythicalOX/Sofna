import { useEffect, useState } from "react";
import { useMixerStore } from "../../MixerStore";

import { invoke } from "@tauri-apps/api/core";

interface BandButtonProps {
  BandID: number;
}

const InMuteButton = ({ BandID }: BandButtonProps) => {
  const isMuted = useMixerStore((state) => state.inMuted[BandID]);
  const toggleMuted = useMixerStore((state) => state.toggleInMute);

  const inputs = [
    "N/A",
    "N/A",
    "N/A",
    "N/A",
    "v-in-1",
    "v-in-2",
    "v-in-3",
    "v-in-4",
  ];

  async function handleToggleMute() {
    try {
      await invoke("mute_input", { nodeId: inputs[BandID] });
      console.log("Toggled Mute!");
    } catch (error) {
      console.error("Error:", error);
    }
  }

  const OnButtonClick = () => {
    if (inputs[BandID] !== "N/A") {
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

export default InMuteButton;
