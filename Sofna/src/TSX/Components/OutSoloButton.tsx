import { useEffect, useState } from "react";
import { useMixerStore } from "../../MixerStore";
import { invoke } from "@tauri-apps/api/core";

interface OutSoloButtonProps {
  BandID: number;
}

const OutSoloButton = ({ BandID }: OutSoloButtonProps) => {
  const isSoloed = useMixerStore((state) => state.outSoloed);
  const isMuted = useMixerStore((state) => state.outMuted);
  const toggleSoloed = useMixerStore((state) => state.toggleOutSolo);
  const outputs = useMixerStore((state) => state.outputs);

  async function handleToggleMute(ID: number) {
    try {
      await invoke("mute_output", { nodeId: outputs[ID] });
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
      if (outputs[i] != "N/A") {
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

export default OutSoloButton;
