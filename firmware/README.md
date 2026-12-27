# APEIRON ONE — Firmware scaffold

This directory contains a hardware-agnostic controller core for the first prototype.

It deliberately does not include GPIO, PWM, ADC or motor-driver code yet. Those adapters should be added only after the selected parts and pin map are frozen.

## Intended target

- Raspberry Pi Pico 2 W or compatible microcontroller;
- two brushed DC motor channels;
- two quadrature encoder inputs;
- IMU over I2C or SPI;
- battery voltage/current inputs;
- physical emergency-stop input.

## Controller guarantees

The controller core must:

- output zero drive in INIT, FAULT and E_STOP;
- reject expired commands;
- enforce linear and angular limits;
- detect command sequence regressions;
- require an explicit E-stop acknowledgement before READY;
- keep the edge computer outside the motor safety loop.

## Integration order

1. add a unit-test harness for controller state;
2. map the selected board pins;
3. implement encoder capture;
4. implement motor-driver output;
5. implement battery and fault inputs;
6. connect the physical E-stop;
7. run wheels-off-ground tests;
8. run low-speed loaded tests.

No motor should be connected until the E-stop and watchdog paths have been tested with a mock output.
