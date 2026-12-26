/-
  PofBC teaching example. Independent of the BcLaw index.
  Financial Information Regulation, B.C. Reg. 371/93, s. 4 and Schedule 1,
  ss. 6(2)(a)-(c), 7(1)(a)-(b) and 7(2), consolidated to 2026-12-22.
  https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/371_93#section6
  https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/371_93#section7

  Assumes a covered entity, an already classified record and annual Canadian
  cents. An employee is outside 6(2)(a). An elected official illustrates just
  one category in 6(2)(a). A supplier amount is the eligible annual aggregate
  after applying 7(2), excluding employee expenses. No claim about other fields,
  coverage, exceptions, eligibility, other disclosure regimes or actual records.

  The proofs relate a comparison with the first named cent to the strict
  statutory cutoffs as encoded here. They cannot verify our interpretation.
  Regenerate from the repository root with Lean 4.23.0
  lean --run src/laws/Disclosure.lean > src/laws/disclosure.generated.json
-/
import Std

namespace Disclosure

inductive Category where
  | employee | elected | supplier
  deriving DecidableEq

inductive Listing where
  | named | consolidated
  deriving DecidableEq

def firstNamedCent : Category → Nat
  | .employee => 7500001
  | .elected  => 0
  | .supplier => 2500001

def listing (who : Category) (cents : Nat) : Listing :=
  if firstNamedCent who ≤ cents then .named else .consolidated

theorem employee_named (n : Nat) :
    listing .employee n = .named ↔ n > 75000 * 100 := by
  simp [listing, firstNamedCent]
  omega

theorem elected_named (n : Nat) : listing .elected n = .named := by
  simp [listing, firstNamedCent]

theorem supplier_named (n : Nat) :
    listing .supplier n = .named ↔ n > 25000 * 100 := by
  simp [listing, firstNamedCent]
  omega

theorem below_first (who : Category) (n : Nat) :
    listing who n = .consolidated ↔ n < firstNamedCent who := by
  simp [listing]

theorem monotone (who : Category) (x y : Nat) (h : x ≤ y)
    (hx : listing who x = .named) : listing who y = .named := by
  simp [listing] at hx ⊢
  exact Nat.le_trans hx h

example : listing .employee 7500000 = .consolidated := by decide
example : listing .employee 7500001 = .named := by decide
example : listing .supplier 2500000 = .consolidated := by decide
example : listing .supplier 2500001 = .named := by decide
example : listing .elected 1 = .named := by decide

-- Export integer limits and cases to exercise the reader independently.
def samples (who : Category) : String :=
  let values := [0, 1, 2499999, 2500000, 2500001, 7499999, 7500000, 7500001, 8000000]
  let cases := values.map fun n =>
    "[" ++ toString n ++ "," ++ toString (decide (listing who n = .named)) ++ "]"
  "{\"first\":" ++ toString (firstNamedCent who) ++ ",\"cases\":[" ++
    String.intercalate "," cases ++ "]}"

end Disclosure

def main : IO Unit :=
  IO.println ("{\"employee\":" ++ Disclosure.samples .employee ++
    ",\"elected\":" ++ Disclosure.samples .elected ++
    ",\"supplier\":" ++ Disclosure.samples .supplier ++ "}")
