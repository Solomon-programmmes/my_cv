import TextPatch from "./components/utility/TextPatch";

import "./App.css";
import HighlightBox from "./components/utility/HighlightBox";
import HardCard from "./components/hardCard/HardCard";
import Flap from "./components/utility/Flap";

function App() {
  return (
    <>
      <section className="content-grid ">
        <div className="envelope relative bg-(--content-bg) w-full h-full overflow-hidden">
          <div className="absolute inset-y-0 left-0 z-10 h-full">
            <Flap />
          </div>
          <span className="absolute inset-y-0 right-0 z-10">
            <div className="h-full -scale-x-100">
              <Flap />
            </div>
          </span>
          <HardCard styling="grid grid-cols-2 h-fit ">
            <span className="w-full h-full flex flex-col pl-10">
              <TextPatch />
            </span>
            <span className="w-full h-full flex flex-col items-end pr-10">
              <HighlightBox width="280" angle="90" />
            </span>
          </HardCard>
          <HardCard styling="grid grid-cols-2 h-fit -scale-x-100 ">
            <span className="w-full h-full flex flex-col pl-10">
              <TextPatch />
            </span>
            <span className="w-full h-full flex flex-col items-end pr-10">
              <HighlightBox width="280" angle="90" />
            </span>
          </HardCard>
          <HardCard styling="grid grid-cols-2 h-fit ">
            <span className="w-full h-full flex flex-col pl-10">
              <TextPatch />
            </span>
            <span className="w-full h-full flex flex-col items-end pr-10">
              <HighlightBox width="280" angle="90" />
            </span>
          </HardCard>
          <HardCard styling="grid grid-cols-2 h-fit ">
            <span className="w-full h-full flex flex-col pl-10">
              <TextPatch />
            </span>
            <span className="w-full h-full flex flex-col items-end pr-10">
              <HighlightBox width="280" angle="90" />
            </span>
          </HardCard>
        </div>
      </section>
    </>
  );
}

export default App;
