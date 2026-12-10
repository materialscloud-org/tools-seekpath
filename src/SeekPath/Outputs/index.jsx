// The input files for the codes, one copy accordion each (one open at a time).
import { CRYSTAL_MAX_BAND_LINES } from "matsci-parse";
import { McCopyAccordion } from "mc-react-library";
import { Fragment } from "react";

// [key, title, file name, key in downloads()]
const OUTPUTS = [
  ["pw", "Quantum ESPRESSO pw.x input", "PW.in", "pw"],
  ["cp2k", "CP2K input", "cp2k_bands.inp", "cp2k"],
  ["d3", "CRYSTAL D3 BAND", "BAND", "crystalD3"],
  ["vasp", "VASP KPOINTS for LDA/GGA", "KPOINTS", "kpoints"],
  [
    "vaspHybrid",
    "VASP KPOINTS for LDA/GGA/Hybrid/GW",
    "KPOINTS",
    "kpointsHybrid",
  ],
  ["json", "Raw data (JSON)", "seekpath.json", "json"],
];

/** `open`: the key of the open accordion (or null); `onOpen(key or null)` */
export default function Outputs({ files, segments, open, onOpen }) {
  return OUTPUTS.map(([key, title, filename, file]) => (
    <Fragment key={key}>
      {key === "d3" && segments > CRYSTAL_MAX_BAND_LINES && (
        <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">
          This path has {segments} segments, and CRYSTAL&apos;s BAND reads at
          most {CRYSTAL_MAX_BAND_LINES}: the CRYSTAL file below has them all,
          with a warning in its title. Assuming time-reversal symmetry halves
          the path.
        </p>
      )}
      <McCopyAccordion
        title={title}
        text={files?.[file] ?? ""}
        filename={filename}
        open={open === key}
        onToggle={() => onOpen(open === key ? null : key)}
      />
    </Fragment>
  ));
}
