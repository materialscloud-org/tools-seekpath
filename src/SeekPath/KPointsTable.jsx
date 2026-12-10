// The high-symmetry k-points: in scaled units (of the reciprocal cell vectors) on the left,
// in 1/Å on the right.
import { prettify } from "../formatting";
import CoordinatesTable from "./CoordinatesTable";

const components = (names) =>
  names.map((name) => (
    <>
      k<sub>{name}</sub>
    </>
  ));

export default function KPointsTable({ data }) {
  return (
    <CoordinatesTable
      groups={[
        {
          title: "High-symmetry k-points (scaled units)",
          columns: components([1, 2, 3]),
        },
        {
          title: "High-symmetry k-points (1/Å)",
          columns: components(["x", "y", "z"]),
        },
      ]}
      labelHeader="Label"
      rows={Object.entries(data.kpoints_rel).map(([label, rel]) => [
        prettify(label),
        ...rel,
        ...data.kpoints[label],
      ])}
    />
  );
}
