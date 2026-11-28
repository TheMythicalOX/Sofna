import OutBand from "./Components/OutBand";
const Outputs = () => {
  return (
    <div className="bg-stone-600 gap-1 m-1 col-span-4 row-span-4 flex">
      <OutBand BandID={0}></OutBand>
      <OutBand BandID={1}></OutBand>
      <OutBand BandID={2}></OutBand>
      <OutBand BandID={3}></OutBand>
      <OutBand BandID={4}></OutBand>
      <OutBand BandID={5}></OutBand>
      <OutBand BandID={6}></OutBand>
      <OutBand BandID={7}></OutBand>
    </div>
  );
};

export default Outputs;
