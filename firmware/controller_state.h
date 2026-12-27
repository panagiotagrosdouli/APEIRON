#pragma once

#include <cstdint>

namespace apeiron {

enum class ControllerState : uint8_t {
  Init,
  Ready,
  Active,
  Fault,
  EStop
};

struct DriveCommand {
  uint32_t sequence = 0;
  uint32_t received_ms = 0;
  uint32_t expires_ms = 250;
  float linear_mps = 0.0f;
  float angular_rps = 0.0f;
};

class ControllerStateMachine {
 public:
  ControllerStateMachine(float max_linear_mps, float max_angular_rps);

  void reset(uint32_t now_ms);
  void acknowledge_estop(bool physical_estop_active);
  void tick(uint32_t now_ms,
            bool physical_estop_active,
            bool sensors_ok,
            bool battery_ok,
            const DriveCommand* command);

  ControllerState state() const { return state_; }
  float linear_output_mps() const { return linear_output_mps_; }
  float angular_output_rps() const { return angular_output_rps_; }
  uint32_t last_sequence() const { return last_sequence_; }

 private:
  static float clamp(float value, float minimum, float maximum);

  const float max_linear_mps_;
  const float max_angular_rps_;
  ControllerState state_ = ControllerState::Init;
  float linear_output_mps_ = 0.0f;
  float angular_output_rps_ = 0.0f;
  uint32_t last_sequence_ = 0;
  bool has_sequence_ = false;
};

}  // namespace apeiron
