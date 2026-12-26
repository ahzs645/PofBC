/-
  Parcel area in a Prince George housing screen. Independent teaching example.
  The source dates describe the copies reviewed. Check amendments before reuse.

  BC Local Government Zoning Bylaw Regulation, B.C. Reg. 262/2023,
  s. 2(1)(a)–(b) and (3)(c), consolidated to 22 December 2026
  https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/262_2023#section2
  Local Government Act, RSBC 2015 c. 1, ss. 481.3(4)–(5) and 481.4(1)(e),
  consolidated to 15 December 2026
  https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/r15001_14#section481.3
  https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/r15001_14#section481.4
  Compare PGMaps with a zone link present
  https://github.com/ahzs645/PGMaps/blob/85f307e44c338023c5e066df27dc37e265f2d430/src/maps/bcassessment/bylaws/housing.ts#L60-L83
  https://github.com/ahzs645/PGMaps/blob/85f307e44c338023c5e066df27dc37e265f2d430/src/maps/bcassessment/bylaws/housing.test.ts#L32-L42

  The input is an exact area in hundredths of a square metre. No rounding.
  areaBand compares the three- and four-unit minimums, subject to a single
  exclusion for parcels larger than 4,050 m². transitSizeMet compares only
  the minimum area for the separate six-unit provision. The flag can remain
  true for an exempt parcel. No inference about zoning, boundaries, population,
  service, bus stops, other exemptions, building approval or a specific parcel.

  The two guide comparisons below use isolated wording on PDF pages 79 and 13
  of the 20 January 2026 Provincial Policy Manual and Site Standards. The table
  on PDF page 12 uses the same 280 m² boundary as the regulation.
  https://www2.gov.bc.ca/assets/gov/housing-and-tenancy/tools-for-government/local-governments-and-housing/ssmuh_provincial_policy_manual.pdf

  These proofs check arithmetic on the encoded readings. They do not verify
  external software or establish a legal interpretation.
  Regenerate with Lean 4.23.0
  lean --run ParcelArea.lean > parcel-area.generated.json
-/
import Std

namespace ParcelArea

def areaBand (a : Nat) : Option Nat :=
  if a > 405000 then none
  else if a ≤ 28000 then some 3
  else some 4

def transitSizeMet (a : Nat) : Bool := decide (28100 ≤ a)

theorem three_iff (a : Nat) : areaBand a = some 3 ↔ a ≤ 28000 := by
  unfold areaBand
  split
  · simp
    omega
  · split <;> simp_all

theorem four_iff (a : Nat) :
    areaBand a = some 4 ↔ 28000 < a ∧ a ≤ 405000 := by
  unfold areaBand
  split
  · simp
    omega
  · split <;> simp_all <;> omega

theorem larger_parcel_iff (a : Nat) : areaBand a = none ↔ 405000 < a := by
  unfold areaBand
  split
  · simp_all
  · split <;> simp_all <;> omega

theorem between_thresholds (a : Nat) :
    (areaBand a = some 4 ∧ transitSizeMet a = false) ↔
    28000 < a ∧ a < 28100 := by
  simp [four_iff, transitSizeMet]
  omega

theorem guide_three_difference (a : Nat) :
    (areaBand a = some 3 ∧ ¬ a < 28000) ↔ a = 28000 := by
  rw [three_iff]
  omega

theorem guide_transit_difference (a : Nat) :
    (transitSizeMet a = true ∧ ¬ a > 28100) ↔ a = 28100 := by
  simp [transitSizeMet]
  omega

def screen (a : Nat) := (areaBand a, transitSizeMet a)

example : screen 27999 = (some 3, false) := by decide
example : screen 28000 = (some 3, false) := by decide
example : screen 28001 = (some 4, false) := by decide
example : screen 28099 = (some 4, false) := by decide
example : screen 28100 = (some 4, true) := by decide
example : screen 28101 = (some 4, true) := by decide
example : screen 405000 = (some 4, true) := by decide
example : screen 405001 = (none, true) := by decide

def row (a : Nat) : String :=
  let band := ((areaBand a).map toString).getD "null"
  "  {\"hundredths\":" ++ toString a ++ ",\"areaBand\":" ++ band ++
  ",\"transitSizeMet\":" ++ toString (transitSizeMet a) ++ "}"

end ParcelArea

def main : IO Unit := do
  let areas := [27999, 28000, 28001, 28099, 28100, 28101, 405000, 405001]
  IO.println ("[\n" ++ String.intercalate ",\n" (areas.map ParcelArea.row) ++ "\n]")
