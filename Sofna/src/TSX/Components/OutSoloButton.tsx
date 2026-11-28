import { useEffect, useState } from "react";
import { useMixerStore } from "../../MixerStore";

interface OutSoloButtonProps {
  BandID: number;
}

const OutSoloButton = ({ BandID }: OutSoloButtonProps) => {
  const isSoloed = useMixerStore((state) => state.outSoloed);
  const toggleSoloed = useMixerStore((state) => state.toggleOutSolo);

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
