# Quantum One-Liner Sprint — remake

[![make.fun](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![Rank](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/rizalarkana77/u-adzinsyariif-quantum-one-liner-sprint-fbe18676-remake/rank.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![Reward](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/rizalarkana77/u-adzinsyariif-quantum-one-liner-sprint-fbe18676-remake/reward.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)

This repository holds a fresh remake for the make.fun contest named
Quantum One-Liner Sprint. Running the program produces `entry.txt`
inside the chosen output folder, containing one short line voiced by
a quantum computer.

The angle here is indecision framed as superposition: no opinion is
committed to until somebody measures it. That differs from the first
entry for this contest, which used a qubits-union joke and finished
outside the paid places in round one.

## Run

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node's standard library is the only dependency. The sentence is a
constant in `main.ts`, checked against the one-line, 280-character
gate before it is written, so repeated runs produce identical bytes.
