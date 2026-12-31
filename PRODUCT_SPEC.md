# APEIRON ONE: Product definition v0.2

Updated 31 December 2026. Replaces v0.1.

## In one sentence

APEIRON ONE is a low-speed wheeled robot that follows an indoor inspection round, records the same points each time and produces one short report.

## Who it is for

The person responsible for the rounds in a small or mid-size warehouse or light-industry site.

## What the first version is and is not

| Version | Who drives | Where | Status |
| --- | --- | --- | --- |
| **A. Driving base** | A person, by hand | Closed test area | Not built |
| **B. Attended trial** | A person, by hand, walking beside it | One customer site, agreed hours | Needs A to pass |
| **C. Assisted round** | The robot follows a route, a person supervises | One customer site | Needs B and a safety assessment |
| **D. Unattended round** | The robot | Customer sites | Far later. Needs a compliance assessment |

The website shows the direction of the company, including night rounds, tracks and an arm. None of these is part of version A or B.

## Version A: requirements

- two driven wheels with encoders and one passive caster;
- 12 V-class protected battery;
- emergency stop that removes motor power;
- low-level controller that stops the robot when the command link is lost;
- battery, current and fault monitoring;
- top plate with a regular hole pattern, so a sensor mounts without drilling;
- manual control with a stop that is always reachable;
- a log of every run.

Details are in `HARDWARE_ARCHITECTURE.md` and `BOM_v0.1.md`.

## Version B: added for the trial

- a mast with a camera or one other sensor, chosen for the first job;
- a list of named inspection points;
- a record for each point: time, reading or image, operator note;
- a one-page report after each round.

## Ready for a trial when

1. forward, reverse, turn and stop work under manual control;
2. the emergency stop removes motor power every time, under load;
3. loss of the command link stops the robot every time;
4. speed never exceeds the limit set for the trial;
5. the sensor can be changed without touching the chassis;
6. runtime has been measured in repeated runs;
7. temperatures of driver, motors and wiring are within their documented limits;
8. a hazard analysis for the actual site has been written and reviewed;
9. the test log lists known limitations.

Mass, speed, runtime and payload stay blank until they are measured.

## What the trial must tell us

- Does the round take less staff time, counting set-up and charging?
- Did the report show something the usual round missed?
- Did someone act on it?
- What got in the way: doors, ramps, thresholds, pallets, people, Wi-Fi?
- Will the site pay for a second month?

## Out of scope for now

Unattended operation, outdoor use, stairs, lifts, hazardous (ATEX) areas, freezers, moving goods, the arm and tracks.

## Images and people

- Point the camera at equipment, not at workstations.
- Keep only the images that belong to an inspection point.
- Tell staff before the trial what is recorded, why and for how long.
- Do not use the robot to monitor staff.

## Claims

Do not describe APEIRON ONE as autonomous, certified or ready for production until testing and a compliance assessment support it.
