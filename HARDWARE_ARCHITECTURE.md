# APEIRON ONE — Hardware Architecture v0.1

## Scope

This document defines the first physical prototype architecture. It is an engineering starting point, not a production design and not a safety certification.

## Chosen prototype topology

The first prototype uses:

- two powered wheels with independent encoders;
- one passive caster;
- differential drive;
- a rigid modular top plate;
- a 12 V-class battery domain;
- a low-level controller that remains responsible for drive control;
- an optional edge computer for higher-level experiments;
- a physical emergency stop in the motor-power path.

This topology keeps the first prototype mechanically simple and makes the control system observable and testable.

## System architecture

```mermaid
flowchart LR
  BAT[12V battery + BMS] --> FUSE[Fuse + main switch]
  FUSE --> ESTOP[Latched emergency stop]
  ESTOP --> DRIVER[Dual motor driver]
  DRIVER --> MOTORS[Left/right geared motors]
  BAT --> DCDC[DC/DC converter]
  DCDC --> MCU[Low-level controller]
  MCU --> DRIVER
  ENCODERS[Wheel encoders] --> MCU
  IMU[IMU] --> MCU
  MCU --> EDGE[Optional edge computer]
  EDGE --> UI[Manual control / telemetry]
```

The edge computer may request motion, but the low-level controller owns the motor interface, watchdog and fault state. Loss of the edge-computer link must result in a stopped platform.

## Power and safety path

The first prototype must include:

1. protected battery pack with a documented BMS;
2. main fuse sized from measured system current;
3. physical main isolation;
4. latching emergency stop that removes motor-driver power;
5. separate protected logic supply;
6. clearly labelled connectors and polarity;
7. strain relief for battery and motor wiring.

The emergency stop is a prototype safety function. It must be tested under representative load before any pilot use. No autonomous or unattended operation is permitted in this version.

## Control interfaces

| Subsystem | Preferred interface | Notes |
| --- | --- | --- |
| Motor driver | PWM/DIR or CAN | Current feedback preferred |
| Encoders | Quadrature inputs | Both wheels required |
| IMU | I2C or SPI | Timestamp measurements |
| Battery monitor | ADC or digital monitor | Voltage and current |
| Edge computer | USB, UART, Ethernet or CAN | Must tolerate disconnect |
| External sensor mount | USB, UART, Ethernet or CAN | Connector and power budget documented |

## Software responsibilities

### Low-level controller

- read wheel encoders;
- command motor driver;
- enforce speed and current limits;
- monitor battery and fault inputs;
- implement watchdog timeout;
- expose telemetry;
- transition to stopped state on emergency stop, fault or lost command link.

### Edge computer

- provide manual-control interface;
- run optional ROS 2 or equivalent middleware;
- log telemetry;
- host experiments and sensor processing;
- never bypass the low-level controller's limits.

## Mechanical interface

The top plate should use a repeatable hole pattern and leave reserved space for:

- sensor mast or module;
- edge computer enclosure;
- battery access;
- emergency-stop label;
- cable routing;
- future payload fixtures.

The sensor mount must be replaceable without drilling or changing the chassis.

## First test sequence

1. continuity and polarity check without battery;
2. logic-power bring-up with motor power isolated;
3. emergency-stop verification;
4. motor-driver bring-up with wheels off the ground;
5. encoder direction and count verification;
6. low-speed unloaded drive test;
7. low-speed loaded drive test;
8. link-loss and watchdog test;
9. thermal observation;
10. battery runtime measurement;
11. repeatability test from a clean configuration.

## Engineering gates

The prototype cannot move to a pilot until:

- the emergency stop works repeatedly;
- the controller stops on command-link loss;
- both encoders report correct direction;
- measured motor-driver and wiring temperatures are acceptable;
- the battery and fuse remain within their documented limits;
- the test log records failures and limitations.
