# Solidity Calls Wasm Template

Pattern:

```solidity
interface IWasmCalculator {
    function power(uint256 base, uint256 exponent) external view returns (uint256);
}

contract UsesWasmCalculator {
    IWasmCalculator public immutable calculator;

    constructor(address calculatorAddress) {
        calculator = IWasmCalculator(calculatorAddress);
    }

    function compute(uint256 base, uint256 exponent) external view returns (uint256) {
        return calculator.power(base, exponent);
    }
}
```

Test reminder:

```solidity
address calculator = vm.deployCode("out/PowerCalculator.wasm/foundry.json");
UsesWasmCalculator app = new UsesWasmCalculator(calculator);
```

Adapt names and ABI to the actual Rust/Wasm contract. Do not assume this interface exists unless generated or implemented.

