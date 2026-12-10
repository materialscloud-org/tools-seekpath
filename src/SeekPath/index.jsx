import { useCallback, useEffect, useMemo, useState } from "react";
import { McInfoAccordion, McloudSpinner, McResults } from "mc-react-library";

import { computeKPath, downloads, linePoints } from "./Outputs/downloads";
import KPointsTable from "./KPointsTable";
import Outputs from "./Outputs";
import PathSettings from "./PathSettings";
import StructureInfo from "./StructureInfo";
import Viewers from "./Viewers";

const DEFAULT_REFERENCE_DISTANCE = 0.025;
const DEFAULT_POINTS_PER_LINE = 10;

export default function SeekPath({ structure, className = "" }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [primitive, setPrimitive] = useState(null);
  const [withTimeReversal, setWithTimeReversal] = useState(true);
  const [referenceDistance] = useState(DEFAULT_REFERENCE_DISTANCE);
  const [pointsPerLine, setPointsPerLine] = useState(DEFAULT_POINTS_PER_LINE);
  const [outputsOpen, setOutputsOpen] = useState(null); // useState("vasp") // to open vasp on load
  // Closed at first; opened or closed, it stays so for the next structures
  const [infoOpen, setInfoOpen] = useState(false);

  // The zone with the points of the line-mode downloads, not seekpath's
  // explicit k-points (spaced by the reference distance)
  const viewerData = useMemo(
    () =>
      data && {
        ...data,
        explicit_kpoints_rel: linePoints(data, pointsPerLine),
        explicit_kpoints_abs: undefined,
      },
    [data, pointsPerLine],
  );

  const compute = useCallback(
    async (wtr, refDist) => {
      if (!structure) return;
      setLoading(true);
      setError(null);
      setData(null);
      setPrimitive(null);
      try {
        const opts = { withTimeReversal: wtr, referenceDistance: refDist };
        const { data, primitive } = await computeKPath(structure, opts);
        setData(data);
        setPrimitive(primitive);
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      } finally {
        setLoading(false);
      }
    },
    [structure],
  );

  useEffect(() => {
    if (!structure) {
      setData(null);
      setError(null);
      return;
    }
    compute(withTimeReversal, referenceDistance);
  }, [structure, compute]);

  const handleToggleTimeReversal = (wtr) => {
    setWithTimeReversal(wtr);
    compute(wtr, referenceDistance);
  };

  if (!structure) {
    return <></>;
  }

  const files =
    data && primitive ? downloads({ data, primitive }, pointsPerLine) : null;

  return (
    <div className={`space-y-3 px-2 sm:px-4 ${className}`}>
      {/* loading and error states here (above the results: while loading,
          the space of the previous results is kept) */}
      {loading && (
        <div className="flex h-40 items-center justify-center gap-2 text-sm text-slate-500">
          <McloudSpinner className="w-8 shrink-0" />
          Computing high-symmetry k-path…
        </div>
      )}
      {error && (
        <div className="flex items-center justify-center rounded-lg bg-red-50 px-3 py-6 text-sm text-red-600">
          Failed to compute the Brillouin zone: {error}
        </div>
      )}

      <McResults busy={loading} resultKey={data} className="space-y-3">
        {data && primitive && (
          <>
            <h2 className="text-lg font-semibold text-slate-900">Results</h2>
            <McInfoAccordion
              title="Structure information (primitive cell)"
              open={infoOpen}
              onToggle={() => setInfoOpen(!infoOpen)}
            >
              <StructureInfo data={data} primitive={primitive} />
            </McInfoAccordion>
          </>
        )}
        {data && (
          <>
            <Viewers viewerData={viewerData} structure={structure} />
            <KPointsTable data={data} />
            <PathSettings
              data={data}
              withTimeReversal={withTimeReversal}
              onTimeReversalChange={handleToggleTimeReversal}
              pointsPerLine={pointsPerLine}
              onPointsPerLineChange={setPointsPerLine}
            />
            <Outputs
              files={files}
              segments={data.kpath.segments.length}
              open={outputsOpen}
              onOpen={setOutputsOpen}
            />
          </>
        )}
      </McResults>
    </div>
  );
}
