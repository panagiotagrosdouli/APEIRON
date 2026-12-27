# APEIRON ONE — Product Definition v0.1

## Product thesis

APEIRON ONE is a modular, low-speed mobile robotics development platform for university laboratories, technical education and controlled robotics prototyping.

The first product is not an autonomous robot. It is a documented and testable base that lets a team teach, measure and prototype without rebuilding the mechanical and software foundation for every experiment.

## First engineering target

The first physical prototype should be a wheeled rover with:

- low-voltage drive system;
- mechanically replaceable sensor mount;
- manual control;
- emergency stop;
- battery and current monitoring;
- documented software interface;
- repeatable indoor test procedure.

Tracked mobility, autonomous navigation and outdoor operation remain later variants.

## MVP acceptance criteria

A prototype is ready for a controlled pilot only when the team can demonstrate:

1. manual forward, reverse and stop control;
2. emergency stop that removes drive power;
3. stable operation at a defined low speed;
4. sensor module replacement without changing the chassis;
5. repeatable battery/runtime measurement;
6. basic telemetry for battery, motor state and faults;
7. a written test log with known limitations.

## Software boundary

The initial software should provide:

- a simple manual-control interface;
- a hardware abstraction layer for drive and sensors;
- a telemetry stream;
- configuration export;
- a simulation or mock-data mode where practical.

Autonomous navigation is explicitly out of scope until the mechanical, electrical and safety tests pass.

## Preliminary product modules

| Module | First version | Purpose |
| --- | --- | --- |
| Mobility | Wheeled rover | Controlled indoor movement |
| Sensor | IMU + wheel odometry | State and motion estimation |
| Optional sensor | 2D LiDAR or stereo camera | Research extension |
| Compute | Microcontroller control node | Deterministic low-level control |
| Optional compute | Edge compute node | Higher-level experiments |
| Power | Standard battery module | Initial prototype |

Values shown in the Studio are concept estimates. They must be replaced with measured values after component selection and testing.

## First pilot

The first pilot should be with one university lab or technical education team. The pilot objective is evidence:

- can a new user assemble and configure the platform;
- can they run the manual-control and telemetry workflow;
- can they design a small experiment without founder intervention;
- which modules do they actually request;
- would they pay for a kit, support or both.

## Safety and claims

APEIRON ONE must not be presented as production-ready, autonomous or safety-certified until the relevant testing and compliance assessment are complete. No user-facing claim should exceed the evidence in the test log.
