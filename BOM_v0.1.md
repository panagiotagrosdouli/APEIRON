# APEIRON ONE — Preliminary BOM v0.1

## Purpose

This is a procurement-neutral bill of materials for the first prototype. It contains selection requirements, not approved purchases. Quantities are for one prototype unless stated otherwise.

## Mechanical

| Qty | Item | Minimum selection requirement | Status |
| ---: | --- | --- | --- |
| 1 | Chassis plate | Rigid, lightweight, serviceable; supports repeatable top-plate mounting | Select |
| 1 | Modular top plate | Replaceable sensor/payload mounting surface with documented hole pattern | Select |
| 2 | Driven wheels | Compatible with selected motor shaft; high-grip indoor tread | Select |
| 1 | Passive caster | Sized for chassis load and stable at low speed | Select |
| 2 | Motor brackets | Rigid alignment; replaceable without chassis modification | Select |
| 1 | Electronics enclosure | Protects controller, driver and low-voltage wiring; accessible for service | Select |
| 1 | Battery enclosure | Secures pack and prevents accidental terminal contact | Select |
| 1 set | Fasteners and spacers | Consistent thread standard; captive or serviceable where practical | Select |
| 1 set | Cable glands and strain relief | Rated for moving and battery cables | Select |

## Drive and control

| Qty | Item | Minimum selection requirement | Status |
| ---: | --- | --- | --- |
| 2 | Geared DC motors with encoders | 12 V-class; torque and stall current measured or documented; quadrature encoder | Select |
| 1 | Dual-channel motor driver | Voltage/current margin above expected load; current feedback preferred; PWM/DIR or CAN | Select |
| 1 | Low-level controller board | At least two encoder inputs, watchdog support, ADC, I2C/SPI and serial/CAN expansion | Select |
| 1 | IMU | Digital interface; documented sample rate; mechanically isolated mounting option | Select |
| 1 | Battery monitor | Voltage and current measurement with a documented calibration procedure | Select |
| 1 | Optional edge computer | Linux-capable board with documented interface and thermal enclosure | Later |
| 1 | Optional range/vision sensor | 2D LiDAR or stereo camera with documented power and data interface | Later |

## Power and safety

| Qty | Item | Minimum selection requirement | Status |
| ---: | --- | --- | --- |
| 1 | Battery pack | 12 V-class nominal; protected BMS; documented continuous current; serviceable connector | Select |
| 1 | Main fuse and holder | Sized from measured fault and operating current; enclosed | Select |
| 1 | Main power switch | Rated above measured DC load | Select |
| 1 | Latching emergency-stop switch | Positive-action device suitable for the prototype voltage/current | Select |
| 1 | Motor-power isolation element | Removes motor-driver power when emergency stop is active | Select |
| 1 | DC/DC converter | Battery input range supported; regulated logic output; thermal margin | Select |
| 1 set | Power distribution and connectors | Keyed, labelled and strain-relieved; no exposed battery terminals | Select |
| 1 set | Wire, ferrules and sleeving | Gauge selected from measured current and cable length; abrasion protection | Select |

## Software and test equipment

| Qty | Item | Minimum selection requirement | Status |
| ---: | --- | --- | --- |
| 1 | Firmware repository | Versioned low-level control, telemetry and fault handling | Build |
| 1 | Manual-control interface | Stop control visible and reachable during testing | Build |
| 1 | Telemetry logger | Records commands, encoder state, battery data and faults | Build |
| 1 | Multimeter | Current and voltage verification | Available / source |
| 1 | Current measurement method | In-line or clamp method appropriate for DC prototype testing | Source |
| 1 | Temperature measurement method | Contact or non-contact method with documented limitations | Source |
| 1 | Test fixtures | Wheel-off-ground support and controlled test area | Build |

## Selection calculations

Before ordering, record:

- total vehicle mass estimate;
- target maximum speed;
- wheel radius;
- expected rolling load;
- motor torque requirement;
- motor stall current;
- driver continuous and peak current;
- battery capacity and expected runtime;
- fuse rating and cable gauge;
- logic-power budget;
- sensor and compute power budget.

Do not choose a driver, fuse, battery or cable only from nominal motor wattage. Use measured or documented current and include startup/stall conditions.

## No-purchase gate

No component purchase is approved by this document. The next step is to fill the selection column with candidate part numbers, datasheets, cost, lead time and compatibility notes, then review the complete power budget and mechanical envelope.
