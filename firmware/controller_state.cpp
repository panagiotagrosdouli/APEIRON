#include "controller_state.h"

namespace apeiron {

ControllerStateMachine::ControllerStateMachine(float max_linear_mps,
                                               float max_angular_rps)
    : max_linear_mps_(max_linear_mps),
      max_angular_rps_(max_angular_rps) {}

float ControllerStateMachine::clamp(float value,
                                    float minimum,
                                    float maximum) {
  if (value < minimum) return minimum;
  if (value > maximum) return maximum;
  return value;
}

void ControllerStateMachine::reset(uint32_t now_ms) {
  (void)now_ms;
  state_ = ControllerState::Init;
  linear_output_mps_ = 0.0f;
  angular_output_rps_ = 0.0f;
  last_sequence_ = 0;
  has_sequence_ = false;
}

void ControllerStateMachine::acknowledge_estop(bool physical_estop_active) {
  if (!physical_estop_active && state_ == ControllerState::EStop) {
    state_ = ControllerState::Ready;
    linear_output_mps_ = 0.0f;
    angular_output_rps_ = 0.0f;
  }
}

void ControllerStateMachine::tick(uint32_t now_ms,
                                  bool physical_estop_active,
                                  bool sensors_ok,
                                  bool battery_ok,
                                  const DriveCommand* command) {
  linear_output_mps_ = 0.0f;
  angular_output_rps_ = 0.0f;

  if (physical_estop_active) {
    state_ = ControllerState::EStop;
    return;
  }

  if (state_ == ControllerState::EStop) {
    return;
  }

  if (!sensors_ok || !battery_ok) {
    state_ = ControllerState::Fault;
    return;
  }

  if (state_ == ControllerState::Init || state_ == ControllerState::Fault) {
    state_ = ControllerState::Ready;
  }

  if (command == nullptr) {
    return;
  }

  const uint32_t age_ms = now_ms - command->received_ms;
  if (age_ms > command->expires_ms) {
    state_ = ControllerState::Ready;
    return;
  }

  if (has_sequence_ && command->sequence <= last_sequence_) {
    state_ = ControllerState::Fault;
    return;
  }

  last_sequence_ = command->sequence;
  has_sequence_ = true;
  linear_output_mps_ =
      clamp(command->linear_mps, -max_linear_mps_, max_linear_mps_);
  angular_output_rps_ =
      clamp(command->angular_rps, -max_angular_rps_, max_angular_rps_);

  if (linear_output_mps_ != 0.0f || angular_output_rps_ != 0.0f) {
    state_ = ControllerState::Active;
  } else {
    state_ = ControllerState::Ready;
  }
}

}  // namespace apeiron
