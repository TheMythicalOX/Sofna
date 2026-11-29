import { useEffect, useState } from "react";
import { useMixerStore } from "../../MixerStore";
import { invoke } from "@tauri-apps/api/core";

interface InSoloButtonProps {
  BandID: number;
}

const InSoloButton = ({ BandID }: InSoloButtonProps) => {
  const isSoloed = useMixerStore((state) => state.inSoloed);
  const isMuted = useMixerStore((state) => state.inMuted);
  const toggleSoloed = useMixerStore((state) => state.toggleInSolo);
  const inputs = useMixerStore((state) => state.inputs);

  async function handleToggleMute(ID: number) {
    try {
      await invoke("mute_input", { nodeId: inputs[ID] });
      console.log("Toggled Mute!");
    } catch (error) {
      console.error("Error:", error);
    }
  }

  const OnButtonClick = () => {
    let i = 0;
    isSoloed.forEach((e) => {
      if (e && i !== BandID) {
        toggleSoloed(i);
      }
      i++;
    });
    toggleSoloed(BandID);
    if (isSoloed[BandID]) {
      setButtonColor("bg-yellow-700");
    } else {
      setButtonColor("bg-stone-700");
    }

    for (let i: number = 0; i <= 7; i++) {
      if (inputs[i] != "N/A") {
        if (isSoloed) {
          if (!isMuted[i] && i !== BandID) {
            handleToggleMute(i);
          } else if (i === BandID && isMuted[i]) {
            handleToggleMute(i);
          }
        } else {
          if (!isMuted) {
            handleToggleMute(i);
          }
        }
      }
    }
  };

  useEffect(() => {
    if (isSoloed[BandID]) {
      setButtonColor("bg-yellow-700");
    } else {
      setButtonColor("bg-stone-700");
    }
  });

  const [buttonColor, setButtonColor] = useState("bg-stone-700");
  const bandButtons = `m-auto border rounded-md w-[85%] text-center text-stone-300 ${buttonColor}`;
  return (
    <button className={bandButtons} onClick={OnButtonClick}>
      Solo
    </button>
  );
};

export default InSoloButton;
