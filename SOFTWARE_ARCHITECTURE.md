# APEIRON ONE — Software Architecture v0.1

## Scope

The first software layer separates safe low-level drive control from user-facing experiments.

The browser simulator in `simulator.html` validates the manual-control experience only. It does not connect to a robot and does not transmit commands.

## Layers

1. **Control interface** — manual commands, stop control and telemetry display.
2. **Command transport** — serial, USB, CAN or another documented link.
3. **Low-level controller** — watchdog, limits, encoder feedback and motor-driver interface.
4. **Hardware abstraction** — motors, encoders, IMU, battery monitor and emergency-stop input.
5. **Experiment layer** — optional edge computer, ROS 2 nodes and sensor processing.

The experiment layer must never bypass the low-level controller's limits.

## Drive command contract

The first controller should accept a normalized command equivalent to:

```json
{
  "type": "drive",
  "seq": 42,
  "linear_mps": 0.12,
  "angular_rps": 0.35,
  "expires_ms": 250
}
```

Required rules:

- `linear_mps` and `angular_rps` are bounded by firmware limits;
- `seq` is monotonic for one active control session;
- `expires_ms` is short and bounded;
- an expired command becomes zero drive;
- invalid, missing or out-of-order commands become a fault or stop event;
- an emergency stop cannot be cleared by a drive command.

## Telemetry contract

The controller should publish a compact record equivalent to:

```json
{
  "type": "telemetry",
  "seq": 42,
  "state": "ACTIVE",
  "battery_v": 12.8,
  "battery_a": 1.4,
  "left_encoder": 1280,
  "right_encoder": 1312,
  "linear_mps": 0.11,
  "angular_rps": 0.33,
  "faults": []
}
```

Telemetry is evidence for testing, not a safety certification.

## Controller state machine

| State | Entry condition | Allowed output | Exit condition |
| --- | --- | --- | --- |
| INIT | Power-on or reset | Motors disabled | Self-check passed |
| READY | Self-check passed | Zero drive only | Valid command and E-stop clear |
| ACTIVE | Valid non-zero command | Bounded motor output | Stop, timeout, fault or E-stop |
| FAULT | Invalid sensor, watchdog or power fault | Motors disabled | Fault acknowledged and self-check passed |
| E_STOP | Physical E-stop active | Motor power isolated | Physical reset, then explicit READY transition |

## Safety invariants

The firmware must enforce:

- zero output during INIT, FAULT and E_STOP;
- a watchdog timeout that stops motion when commands stop arriving;
- a maximum linear and angular speed;
- a maximum command acceleration or slew rate;
- encoder sanity checks;
- battery undervoltage and overcurrent handling;
- physical emergency-stop input independent of the browser UI;
- no automatic transition from E_STOP to ACTIVE;
- no autonomous mode in the first prototype.

## Manual-control MVP

The first manual-control workflow should support:

1. visible state and fault status;
2. forward/reverse/turn commands;
3. a stop command;
4. a physical emergency stop on hardware;
5. command-link timeout;
6. live telemetry;
7. a test log export.

The simulator implements the first four UI behaviours and a software E-stop visualisation. Hardware validation must use the physical E-stop and measured telemetry.

## Verification tests

Before connecting motors:

- test command parsing with malformed records;
- test sequence and expiry handling;
- test watchdog timeout;
- test E_STOP latching;
- test impossible encoder values;
- test battery fault transitions;
- test zero-output behaviour in every non-active state.

After connecting motors:

- test wheels off the ground;
- test low-speed forward and reverse;
- test independent wheel direction;
- test command-link loss;
- test physical E-stop under representative load;
- record current, temperature, speed and faults.
