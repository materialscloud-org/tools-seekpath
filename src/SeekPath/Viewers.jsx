// The Brillouin zone (with the k-path) and the structure, side by side.
import { BZVisualizer } from "brillouinzone-visualizer/react";
import "brillouinzone-visualizer/style.css";
import StructureVisualizer from "mc-react-structure-visualizer";

function ViewerTitle({ children }) {
  return (
    <div className="pointer-events-none absolute left-1 top-1 z-10  bg-white/80 px-2 py-1 text-xs font-semibold ">
      {children}
    </div>
  );
}

export default function Viewers({ viewerData, structure }) {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <div className="relative overflow-hidden">
        <ViewerTitle>Brillouin zone</ViewerTitle>
        <BZVisualizer
          seekpath={viewerData}
          showKPoints
          clickToInteract={false}
          // colors={BZ_COLORS}
          controls={false}
          className="h-[480px] w-full overflow-hidden"
        />
      </div>

      <div className="relative overflow-hidden">
        <ViewerTitle>Structure (primitive)</ViewerTitle>
        <div className="h-[480px] w-full">
          <StructureVisualizer
            structure={structure}
            initSupercell={[1, 1, 1]}
          />
        </div>
      </div>
    </div>
  );
}
