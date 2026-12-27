# APEIRON ONE — Raspberry Pi Pico 2 W Proposed Pin Map

## Status

Proposed map for the first prototype. It must be checked against the selected motor driver, encoder voltage levels, current-sense circuit and physical PCB wiring before power is applied.

The Pico 2 W exposes GPIO, UART, I2C and ADC functions through the 40-pin interface. GP26, GP27 and GP28 are ADC-capable. ADC inputs must be kept within the board's 3.3V limits.

Reference: [official Pico 2 W pinout](https://pip-assets.raspberrypi.com/categories/1088-raspberry-pi-pico-2-w/documents/RP-008305-DS-1-pico-2-w-pinout.pdf) and [official datasheet](https://pip-assets.raspberrypi.com/categories/1088-raspberry-pi-pico-2-w/documents/RP-008304-DS-4-pico-2-w-datasheet.pdf).

## Proposed allocation

| GPIO | Physical pin | Function | Direction | Notes |
| --- | ---: | --- | --- | --- |
| GP0 | 1 | Debug UART TX | Output | UART0 debug |
| GP1 | 2 | Debug UART RX | Input | UART0 debug |
| GP2 | 4 | Left motor PWM | Output | Driver logic level must be verified |
| GP3 | 5 | Left motor direction | Output | Safe default low |
| GP4 | 6 | Right motor PWM | Output | Driver logic level must be verified |
| GP5 | 7 | Right motor direction | Output | Safe default low |
| GP6 | 9 | Left encoder A | Input | 3.3V-compatible encoder output |
| GP7 | 10 | Left encoder B | Input | 3.3V-compatible encoder output |
| GP8 | 11 | Right encoder A | Input | 3.3V-compatible encoder output |
| GP9 | 12 | Right encoder B | Input | 3.3V-compatible encoder output |
| GP10 | 14 | IMU SDA | Bidirectional | I2C1 |
| GP11 | 15 | IMU SCL | Output | I2C1 |
| GP12 | 16 | Physical E-stop input | Input | Pull-up; independent hardware isolation remains required |
| GP13 | 17 | Motor-driver fault input | Input | Optional driver diagnostic |
| GP14 | 19 | Motor-driver enable | Output | Must default disabled |
| GP15 | 20 | Status output | Output | LED or buzzer driver |
| GP16 | 21 | Edge-link UART TX | Output | Optional UART0 alternate |
| GP17 | 22 | Edge-link UART RX | Input | Optional UART0 alternate |
| GP18 | 24 | Spare / future CAN interface | — | Keep available |
| GP19 | 25 | Spare / future CAN interface | — | Keep available |
| GP20 | 26 | Spare | — | Keep available |
| GP21 | 27 | Spare | — | Keep available |
| GP22 | 29 | Service input/output | — | Keep available |
| GP26 | 31 | Battery voltage sense | Input | ADC0 through a measured resistor divider |
| GP27 | 32 | Battery current sense | Input | ADC1; use a compatible current-sense circuit |
| GP28 | 34 | Motor/driver temperature | Input | ADC2; optional thermistor circuit |

## Power

- Feed the Pico through the selected regulated 5V-to-VSYS path, never directly from the 12V battery.
- Use the 3V3 output only for compatible logic/sensor loads.
- Keep motor power physically separate from logic power.
- Use common ground where required by the driver interface, with wiring sized and routed deliberately.
- The physical E-stop must isolate motor-driver power; GP12 is only the controller's status input.
- Do not connect a battery-voltage divider to GP26 until the maximum divider output has been measured below the ADC limit.

## Bring-up order

1. power the Pico from a current-limited regulated supply;
2. verify 3.3V logic and ground continuity;
3. verify UART and I2C without the motor driver;
4. verify encoder input levels with a signal source;
5. verify PWM and direction with the driver disconnected from motors;
6. verify E-stop input and motor-driver enable;
7. connect one motor with wheels off the ground;
8. connect the second motor only after current and thermal checks pass.

## Reserved Pico 2 W functions

Do not allocate GP23, GP24, GP25 or GP29 without checking the Pico 2 W wireless and system functions. They are reserved in this map.
