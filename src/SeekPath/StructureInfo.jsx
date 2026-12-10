// The primitive cell: lattice information, with the cell vectors on its right, and the atoms.
import { cartesian } from "matsci-parse";

import { BRAVAIS_HASH } from "../BravaisModal";
import { formatSpaceGroupSymbol } from "../formatting";
import CoordinatesTable from "./CoordinatesTable";

export default function StructureInfo({ data, primitive }) {
  return (
    <div className="space-y-4 text-sm">
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
          <dt className="text-slate-400">Bravais lattice</dt>
          <dd className="text-slate-800">
            <span className="font-mono">{data.bravais_lattice}</span>
          </dd>
          <dt className="text-slate-400">Extended Bravais symbol</dt>
          <dd className="text-slate-800">
            <span className="font-mono">{data.bravais_lattice_extended}</span>{" "}
            <span className="text-slate-500">
              ({data.has_inversion_symmetry ? "with" : "without"} inversion
              symmetry)
            </span>{" "}
            <a href={BRAVAIS_HASH} className="text-blue-600 hover:underline">
              What is this?
            </a>
          </dd>
          <dt className="text-slate-400">Space group</dt>
          <dd className="text-slate-800">
            {formatSpaceGroupSymbol(data.spacegroup_international)}{" "}
            <span className="text-slate-500">
              (number {data.spacegroup_number})
            </span>
          </dd>
        </dl>
        <CoordinatesTable
          groups={[
            { title: "Primitive cell vectors (Å)", columns: ["x", "y", "z"] },
          ]}
          rows={[0, 1, 2].map((i) => [
            <>
              v<sub>{i + 1}</sub>
            </>,
            ...primitive.lattice.basis.data.slice(3 * i, 3 * i + 3),
          ])}
        />
      </div>
      <CoordinatesTable
        groups={[
          {
            title: "Atom coordinates (fractional)",
            columns: [1, 2, 3].map((i) => (
              <>
                r<sub>{i}</sub>
              </>
            )),
          },
          {
            title: "Atom coordinates (Cartesian, Å)",
            columns: ["x", "y", "z"],
          },
        ]}
        labelHeader="Element"
        rows={primitive.sites.map((site) => [
          site.species.symbol,
          ...site.frac,
          ...cartesian(primitive.lattice, site),
        ])}
      />
    </div>
  );
}
