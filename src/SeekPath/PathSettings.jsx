// The recommended path, and the two settings: time reversal and the points per line of the downloads.
import { formatPath } from "../formatting";

const MIN_POINTS_PER_LINE = 2;
const MAX_POINTS_PER_LINE = 100;

export default function PathSettings({
  data,
  withTimeReversal,
  onTimeReversalChange,
  pointsPerLine,
  onPointsPerLineChange,
}) {
  return (
    <dl className="grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm">
      <dt className="text-slate-400">Recommended path</dt>
      <dd className="text-slate-800">
        <span className="font-mono">{formatPath(data.path)}</span>
        {data.augmented_path && (
          <span className="ml-1.5 inline-flex items-center rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">
            augmented
          </span>
        )}
      </dd>
      <dt className="text-slate-400">Time reversal</dt>
      <dd className="text-slate-800">
        {/* With an inversion centre k and -k are already equivalent, so
            time reversal cannot change the path. */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <label
            className={`inline-flex select-none items-center gap-1.5 ${
              data.has_inversion_symmetry
                ? "cursor-not-allowed text-slate-400"
                : "cursor-pointer"
            }`}
            title="When off, and the structure has no inversion symmetry, the path is augmented with -k segments (HPKOT)"
          >
            <input
              type="checkbox"
              checked={withTimeReversal}
              onChange={(e) => onTimeReversalChange(e.target.checked)}
              disabled={data.has_inversion_symmetry}
              className="accent-blue-600"
            />
            <span>Assume time-reversal symmetry</span>
          </label>
          {data.has_inversion_symmetry && (
            <span className="text-xs text-slate-500">
              (structure has an inversion centre, so the path is unaffected)
            </span>
          )}
        </div>
      </dd>
      <dt className="text-slate-400">Points per line</dt>
      <dd className="text-slate-800">
        <label className="flex select-none items-center gap-2">
          <input
            type="range"
            min={MIN_POINTS_PER_LINE}
            max={MAX_POINTS_PER_LINE}
            step={1}
            value={pointsPerLine}
            onChange={(e) =>
              onPointsPerLineChange(parseInt(e.target.value, 10) || 0)
            }
            aria-label="Points per line"
            className="w-48 accent-blue-600"
          />
          <span className="w-12 font-mono">{pointsPerLine}</span>
        </label>
      </dd>
    </dl>
  );
}
