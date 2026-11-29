import OutSoloButton from "./OutSoloButton";
import OutMuteButton from "./OutMuteButton";
import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { useMixerStore } from "../../MixerStore";

interface OutBandProps {
  BandID: number;
}

const OutBand = ({ BandID }: OutBandProps) => {
  const [faderValue, setFaderValue] = useState(100);
  const outputs = useMixerStore((state) => state.outputs);

  async function handleVolumeChange(volume: number) {
    try {
      await invoke("output_vol", { nodeId: outputs[BandID], volume: volume });
      console.log("Changed Vol!");
    } catch (error) {
      console.error("Error:", error);
    }
  }

  const handleFaderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFaderValue(Number(e.target.value));
    if (outputs[BandID] !== "N/A") {
      handleVolumeChange(Number(e.target.value));
    }
  };
  return (
    <div className="flex-1 border grid grid-rows-12">
      <div className="row-span-1 bg-blue-800">Title</div>
      <div className="row-span-3 bg-blue-900">Effects</div>
      <div className="row-span-8 bg-blue-950 grid grid-rows-4 items-center">
        <input
          type="range"
          onChange={handleFaderChange}
          value={faderValue}
          min={0}
          max={127}
          className="[-webkit-appearance:slider-vertical] h-[90%] w-full m-auto row-span-3"
        />
        <div className="h-[95%] bg-blue-950 grid grid-rows-2 row-span-1">
          <OutSoloButton BandID={BandID}></OutSoloButton>
          <OutMuteButton BandID={BandID}></OutMuteButton>
        </div>
      </div>
    </div>
  );
};

export default OutBand;
