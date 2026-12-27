# APEIRON ONE — Candidate BOM v0.2

## Decision

For the first physical prototype, use a 12 V-class differential-drive base with two encoder gearmotors and a microcontroller-only control loop. An edge computer and LiDAR remain optional.

This is a candidate engineering BOM, not a purchase order. Prices are planning references and exclude shipping, import costs and possible VAT differences.

## Candidate parts

| Qty | Candidate | Function | Planning price | Decision |
| ---: | --- | --- | ---: | --- |
| 2 | Pololu 50:1 Metal Gearmotor 37Dx70L mm 12V with 64 CPR encoder, item 4753 | Drive motors and wheel feedback | US$60.95 each | Preferred reference |
| 1 | Pololu Dual G2 High-Power Motor Driver 18v18 Shield, item 2515 | Dual brushed-motor driver | US$74.95 | Preferred reference |
| 1 | Raspberry Pi Pico 2 W | Low-level controller | From US$5 | Preferred reference |
| 1 | Adafruit BNO085 breakout, product 4754 | IMU / orientation estimate | US$29.50 | Preferred reference |
| 1 | 12.8V 20Ah LiFePO4 battery with BMS | Main energy source | Allow €85–€185 | Select by discharge rating |
| 1 | 12V-to-5V 5A buck converter | Logic supply | About €10 | Candidate reference |
| 2 | 100mm robot wheel with 5mm hub | Driven wheels | About €12.24 each | Candidate reference |
| 1 | Passive caster | Third support point | Allow €12 | Local sourcing |
| 1 | Latching mushroom emergency stop | Physical drive-power isolation | Allow €7–€15 | Select DC rating |
| 1 | Main fuse and holder | Battery protection | Allow €10 | Size after current review |
| 1 | Main switch and keyed connectors | Service isolation and wiring | Allow €20 | Select after enclosure layout |
| 1 | Chassis plate and modular top plate | Mechanical structure | Allow €45 | Fabricate locally |
| 2 | Motor brackets | Motor mounting | Allow €20–€30 | Fabricate or source |
| 1 set | Fasteners, spacers, cable glands and wire | Assembly and harness | Allow €35 | Select after layout |
| 1 | 14.6V LiFePO4 charger | Battery charging | Allow €30–€45 | Must match selected battery |
| 1 | Enclosure and labels | Electronics protection and safety marking | Allow €25 | Fabricate locally |

## Source notes

- The Pololu 50:1 encoder gearmotor is specified for 12V, with 200 rpm no-load speed, 5.5A stall current and 3200 counts per gearbox output revolution. [Manufacturer page](https://www.pololu.com/product/4753)
- The Pololu dual driver supports 6.5–30V and 18A continuous per channel, with current sensing and limiting. [Manufacturer page](https://www.pololu.com/product/2515/specs)
- Raspberry Pi Pico 2 W provides multiple UART/SPI/I2C interfaces, PWM channels and ADC inputs suitable for the low-level controller. [Manufacturer page](https://www.raspberrypi.com/products/raspberry-pi-pico-2/)
- The BNO085 breakout provides fused orientation output and digital interfaces. [Manufacturer page](https://www.adafruit.com/product/4754)
- The 12.8V/6Ah battery references found during research commonly list 6A maximum discharge. That is not acceptable for this motor pair because the two motors can theoretically demand 11A at stall. [Example battery listing](https://gosolar.gr/en/product/lifepo4-6ah-12-8v-lithium-battery-with-bms/)

## Power-budget gate

The motors are specified at 5.5A stall each. Therefore:

- the selected battery BMS must support at least 15A continuous discharge; 20A is preferred;
- the motor driver must be evaluated thermally under representative load;
- the main fuse and wiring must be chosen from measured operating and startup current;
- the emergency stop must remove motor-driver power, not only send a software command;
- no claim of safe stall operation is allowed before testing.

The first test should use current limiting and wheels off the ground. Do not assume both motors can stall indefinitely.

## Budget verdict

A robust prototype using the preferred reference parts is likely to land around **€600–€700 before shipping and taxes**, depending mainly on the motors, battery and locally fabricated mechanical parts.

The existing €500 figure should remain an illustrative ceiling only. To stay below €500, the project would need lower-cost motor candidates or donated/fabricated parts, which increases validation risk. The preferred engineering choice is to keep the encoder motors and reduce scope elsewhere before compromising the drive feedback.

## Procurement gate

Before ordering, record for every candidate:

1. exact part number;
2. datasheet or manufacturer page;
3. voltage and current limits;
4. connector and mechanical compatibility;
5. delivery time;
6. price including VAT and shipping;
7. replacement availability.

No battery or motor-driver purchase is approved until the current budget, fuse rating, cable gauge and emergency-stop topology have been reviewed together.
