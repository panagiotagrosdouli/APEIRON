#include <cassert>

#include "controller_state.h"

using apeiron::ControllerState;
using apeiron::ControllerStateMachine;
using apeiron::DriveCommand;

int main() {
  ControllerStateMachine controller(0.30f, 1.00f);
  controller.reset(0);

  controller.tick(10, false, true, true, nullptr);
  assert(controller.state() == ControllerState::Ready);
  assert(controller.linear_output_mps() == 0.0f);

  DriveCommand command;
  command.sequence = 1;
  command.received_ms = 100;
  command.expires_ms = 250;
  command.linear_mps = 0.80f;
  command.angular_rps = -2.00f;

  controller.tick(120, false, true, true, &command);
  assert(controller.state() == ControllerState::Active);
  assert(controller.linear_output_mps() == 0.30f);
  assert(controller.angular_output_rps() == -1.00f);

  controller.tick(400, false, true, true, &command);
  assert(controller.state() == ControllerState::Ready);
  assert(controller.linear_output_mps() == 0.0f);
  assert(controller.angular_output_rps() == 0.0f);

  DriveCommand next = command;
  next.sequence = 2;
  next.received_ms = 500;
  next.linear_mps = 0.10f;
  next.angular_rps = 0.0f;
  controller.tick(520, false, true, true, &next);
  assert(controller.state() == ControllerState::Active);

  DriveCommand repeated = next;
  controller.tick(530, false, true, true, &repeated);
  assert(controller.state() == ControllerState::Fault);
  assert(controller.linear_output_mps() == 0.0f);

  controller.reset(600);
  controller.tick(610, true, true, true, nullptr);
  assert(controller.state() == ControllerState::EStop);
  assert(controller.linear_output_mps() == 0.0f);

  controller.acknowledge_estop(false);
  assert(controller.state() == ControllerState::Ready);

  controller.tick(700, false, false, true, nullptr);
  assert(controller.state() == ControllerState::Fault);

  return 0;
}
