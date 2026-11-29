import BandButton from "./BandButton";
import InSoloButton from "./InSoloButton";
import InMuteButton from "./InMuteButton";
import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { useMixerStore } from "../../MixerStore";

interface InBandProps {
  BandID: number;
}

const InBand = ({ BandID }: InBandProps) => {
  const [faderValue, setFaderValue] = useState(100);
  const inputs = useMixerStore((state) => state.inputs);

  async function handleVolumeChange(volume: number) {
    try {
      await invoke("input_vol", { nodeId: inputs[BandID], volume: volume });
      console.log("Changed Vol!");
    } catch (error) {
      console.error("Error:", error);
    }
  }

  const handleFaderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFaderValue(Number(e.target.value));
    if (inputs[BandID] !== "N/A") {
      handleVolumeChange(Number(e.target.value));
    }
  };
  return (
    <div className="flex-1 border grid grid-rows-12">
      <div className="row-span-1 bg-blue-800">Title</div>
      <div className="row-span-3 bg-blue-900">Effects</div>
      <div className="row-span-8 bg-blue-950 grid grid-cols-2 items-center">
        <input
          type="range"
          onChange={handleFaderChange}
          value={faderValue}
          min={0}
          max={127}
          className="[-webkit-appearance:slider-vertical] h-[90%] w-full m-auto"
        />
        <div className="h-[95%] bg-blue-950 grid grid-rows-10">
          <BandButton OutID={0} BandID={BandID}></BandButton>
          <BandButton OutID={1} BandID={BandID}></BandButton>
          <BandButton OutID={2} BandID={BandID}></BandButton>
          <BandButton OutID={3} BandID={BandID}></BandButton>
          <BandButton OutID={4} BandID={BandID}></BandButton>
          <BandButton OutID={5} BandID={BandID}></BandButton>
          <BandButton OutID={6} BandID={BandID}></BandButton>
          <BandButton OutID={7} BandID={BandID}></BandButton>
          <InSoloButton BandID={BandID}></InSoloButton>
          <InMuteButton BandID={BandID}></InMuteButton>
        </div>
      </div>
    </div>
  );
};

export default InBand;
